import { Matrix, Vector3 } from "@babylonjs/core/Maths/math.vector";
import { Ray } from "@babylonjs/core/Culling/ray";
import { Scene } from "@babylonjs/core/scene";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { VoxelBuildSpace } from "@divinevoxel/vlox/Builder/VoxelBuildSpace";
import type { RayProvider } from "@divinevoxel/vlox/Builder/RayProvider";
import { PaintVoxelData } from "@divinevoxel/vlox/Voxels";
import { VoxelLUT } from "@divinevoxel/vlox/Voxels/Data/VoxelLUT";
import { VoxelLevelReader } from "@divinevoxel/vlox/Voxels/Cursor/VoxelLevelReader";
import { VoxelShapeTemplate } from "@divinevoxel/vlox/Templates/Shapes/VoxelShapeTemplate";
import { BoxVoxelShapeSelection } from "@divinevoxel/vlox/Templates/Shapes/Selections/BoxVoxelShapeSelection";
import { FullVoxelTemplate } from "@divinevoxel/vlox/Templates/Full/FullVoxelTemplate";
import type { DivineVoxelEngineRender } from "@divinevoxel/vlox/Contexts/Render";

type EditorMode = "paint" | "erase";

type WorldSimulationState = {
  simulationPaused: boolean;
  flowEnabled: boolean;
};

type WorldThreadLike = {
  runTaskAsync<TaskData = any, ReturnData = any>(
    id: string,
    data: TaskData,
    transfers?: any[] | null,
  ): Promise<ReturnData>;
};

type VoxelPreset = {
  key: string;
  label: string;
  voxel: PaintVoxelData;
};

type VoxelGameplayEditorOptions = {
  startEnabled?: boolean;
};

const presets: VoxelPreset[] = [
  {
    key: "1",
    label: "Rock",
    voxel: PaintVoxelData.Create({
      id: "dve_dream_stone",
      modString: "grassy=false",
    }),
  },
  {
    key: "2",
    label: "Grass Surface",
    voxel: PaintVoxelData.Create({
      id: "dve_dream_stone",
      modString: "grassy=true",
    }),
  },
  {
    key: "3",
    label: "Dirt",
    voxel: PaintVoxelData.Create({ id: "dve_dirt" }),
  },
  {
    key: "4",
    label: "Sand",
    voxel: PaintVoxelData.Create({ id: "dve_sand" }),
  },
  {
    key: "5",
    label: "Water",
    voxel: PaintVoxelData.Create({
      id: "dve_liquid_dream_ether",
      level: 7,
      levelState: 0,
    }),
  },
];

const SURFACE_EDIT_PADDING = 2;
const SURFACE_SHELL_LEVEL_MIN = 9;
const SURFACE_SHELL_LEVEL_MAX = 14;
const CARDINAL_NEIGHBORS: ReadonlyArray<[number, number, number]> = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];

function getVoxelSubstance(rawId: number) {
  if (!rawId) return "dve_air";
  const trueId = VoxelLUT.voxelIdToTrueId[rawId];
  return VoxelLUT.substance.getStringId(VoxelLUT.substanceMap[trueId]);
}

function isSolidRawVoxel(rawId: number) {
  return rawId !== 0 && getVoxelSubstance(rawId) === "dve_solid";
}

function isLiquidPaintVoxel(voxel: PaintVoxelData) {
  return getVoxelSubstance(VoxelLUT.getVoxelIdFromString(voxel.id)) === "dve_liquid";
}

function clearTemplateVoxel(template: FullVoxelTemplate, index: number) {
  template.ids[index] = 0;
  template.light[index] = 0;
  template.level[index] = 0;
  template.secondary[index] = 0;
  template.radiation[index] = 0;
}

function setTemplateVoxel(template: FullVoxelTemplate, index: number, raw: [number, number, number, number]) {
  template.ids[index] = raw[0];
  template.light[index] = 0;
  template.level[index] = raw[2];
  template.secondary[index] = raw[3];
  template.radiation[index] = 0;
}

function createFilledFullTemplate(size: number, raw: [number, number, number, number]) {
  const template = new FullVoxelTemplate(
    FullVoxelTemplate.CreateNew([size, size, size]),
  );

  for (let x = 0; x < size; x++) {
    for (let y = 0; y < size; y++) {
      for (let z = 0; z < size; z++) {
        const index = template.getIndex(x, y, z);
        setTemplateVoxel(template, index, raw);
      }
    }
  }

  return template;
}

function createBoxTemplate(size: number) {
  return new VoxelShapeTemplate(
    VoxelShapeTemplate.CreateNew({
      shapeSelection: BoxVoxelShapeSelection.CreateNew({
        width: size,
        height: size,
        depth: size,
      }),
    }),
  );
}

function centerPosition(x: number, y: number, z: number, size: number) {
  const offset = Math.floor(size / 2);
  return [x - offset, y - offset, z - offset] as [number, number, number];
}

export class VoxelGameplayEditor {
  enabled = true;
  mode: EditorMode = "paint";
  brushSize = 1;
  activePresetIndex = 0;
  placementDistance = 12;
  lastErrorMessage = "";
  /** Debug flag — set `__DVE_GAMEPLAY_EDITOR__.debugSkipRewrite = true` in console to bypass level rewrite */
  debugSkipRewrite = false;
  /** Debug flag — set `__DVE_GAMEPLAY_EDITOR__.debugSimplePaint = true` to use simple paintVoxel instead of structured edit */
  debugSimplePaint = false;

  private readonly ray: Ray;
  private readonly identity = Matrix.Identity();
  private readonly rayProvider: RayProvider = {
    origin: { x: 0, y: 0, z: 0 },
    direction: { x: 0, y: 0, z: 1 },
    length: 160,
  };
  private readonly space: VoxelBuildSpace;
  private readonly panel: HTMLDivElement;
  private readonly worldThread: WorldThreadLike | null;
  private pointerDown = false;
  private pointerCanvasX: number | null = null;
  private pointerCanvasY: number | null = null;
  private lastPaintKey = "";
  private applyInFlight = false;
  private queuedApply = false;
  private queuedMode: EditorMode = "paint";
  private queuedAllowFreePlacement = false;
  private strokeAllowFreePlacement = false;
  private strokeEditedPositions = new Set<string>();
  private simulationPaused = false;
  private simulationBusy = false;

  constructor(
    private readonly appContainer: HTMLElement,
    private readonly scene: Scene,
    private readonly camera: FreeCamera,
    DVER: DivineVoxelEngineRender,
    options: VoxelGameplayEditorOptions = {},
  ) {
    this.enabled = options.startEnabled ?? true;
    this.ray = new Ray(Vector3.Zero(), Vector3.Zero());
    this.space = new VoxelBuildSpace(DVER, this.rayProvider);
    this.worldThread = ((DVER as any).threads?.world as WorldThreadLike | undefined) ?? null;
    this.panel = this.createPanel();
    this.appContainer.append(this.panel);
    this.bindEvents();
    this.renderPanel();
    void this.syncSimulationState();
  }

  get activePreset() {
    return presets[this.activePresetIndex];
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    this.renderPanel();
  }

  private createPanel() {
    const panel = document.createElement("div");
    panel.style.position = "absolute";
    panel.style.top = "16px";
    panel.style.left = "16px";
    panel.style.zIndex = "20";
    panel.style.padding = "12px 14px";
    panel.style.width = "320px";
    panel.style.border = "1px solid rgba(255,255,255,0.18)";
    panel.style.borderRadius = "14px";
    panel.style.background = "rgba(10,14,20,0.76)";
    panel.style.backdropFilter = "blur(10px)";
    panel.style.color = "#f3f5f7";
    panel.style.fontFamily = "Consolas, 'Courier New', monospace";
    panel.style.fontSize = "12px";
    panel.style.lineHeight = "1.45";
    panel.style.userSelect = "none";
    panel.style.whiteSpace = "pre-line";
    panel.style.pointerEvents = "none";
    return panel;
  }

  private updatePointerFromEvent(event: PointerEvent | MouseEvent) {
    const canvas = this.scene.getEngine().getRenderingCanvas();
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    this.pointerCanvasX = event.clientX - rect.left;
    this.pointerCanvasY = event.clientY - rect.top;
  }

  private bindEvents() {
    window.addEventListener("keydown", (event) => {
      if (event.repeat) return;
      if (event.code === "KeyE") {
        this.enabled = !this.enabled;
        this.endStroke();
        this.renderPanel();
        event.preventDefault();
        return;
      }

      if (!this.enabled) return;

      if (event.code === "KeyQ") {
        this.mode = "paint";
        this.renderPanel();
        event.preventDefault();
        return;
      }
      if (event.code === "KeyR") {
        this.mode = "erase";
        this.renderPanel();
        event.preventDefault();
        return;
      }
      if (event.code === "KeyP") {
        event.preventDefault();
        void this.toggleSimulationPause();
        return;
      }
      if (event.code === "BracketLeft") {
        this.brushSize = Math.max(1, this.brushSize - 1);
        this.renderPanel();
        event.preventDefault();
        return;
      }
      if (event.code === "BracketRight") {
        this.brushSize = Math.min(8, this.brushSize + 1);
        this.renderPanel();
        event.preventDefault();
        return;
      }
      if (event.code === "Minus") {
        this.placementDistance = Math.max(2, this.placementDistance - 1);
        this.renderPanel();
        event.preventDefault();
        return;
      }
      if (event.code === "Equal") {
        this.placementDistance = Math.min(48, this.placementDistance + 1);
        this.renderPanel();
        event.preventDefault();
        return;
      }

      const presetIndex = presets.findIndex((preset) => preset.key === event.key);
      if (presetIndex >= 0) {
        this.activePresetIndex = presetIndex;
        this.renderPanel();
        event.preventDefault();
      }
    });

    const canvas = this.scene.getEngine().getRenderingCanvas();
    if (!canvas) return;

    canvas.addEventListener("pointerdown", (event) => {
      if (!this.enabled || event.button !== 0) return;
      canvas.focus();
      this.updatePointerFromEvent(event);
      this.beginStroke(event.altKey);
      this.pointerDown = true;
      event.preventDefault();
      void this.queueApply(
        event.shiftKey ? "erase" : this.mode,
        this.strokeAllowFreePlacement || event.altKey,
      );
    });

    canvas.addEventListener("pointermove", (event) => {
      this.updatePointerFromEvent(event);
      if (!this.enabled || !this.pointerDown) return;
      if ((event.buttons & 1) === 0) {
        this.endStroke();
        return;
      }
      void this.queueApply(
        event.shiftKey ? "erase" : this.mode,
        this.strokeAllowFreePlacement || event.altKey,
      );
    });

    window.addEventListener("pointerup", (event) => {
      if (event.button !== 0) return;
      this.endStroke();
    });
  }

  private async syncSimulationState() {
    if (!this.worldThread) return;
    try {
      const state = await this.worldThread.runTaskAsync<null, WorldSimulationState>(
        "get-simulation-state",
        null,
      );
      this.simulationPaused = state.simulationPaused;
      this.renderPanel();
    } catch {
    }
  }

  private async toggleSimulationPause() {
    if (!this.worldThread || this.simulationBusy) return;
    this.simulationBusy = true;
    this.renderPanel();
    try {
      const state = await this.worldThread.runTaskAsync<
        { paused: boolean },
        WorldSimulationState
      >("set-simulation-paused", {
        paused: !this.simulationPaused,
      });
      this.simulationPaused = state.simulationPaused;
    } catch {
    } finally {
      this.simulationBusy = false;
      this.renderPanel();
    }
  }

  private beginStroke(allowFreePlacement = false) {
    this.strokeAllowFreePlacement = allowFreePlacement;
    // Don't clear dedup state if an apply is in-flight — the running
    // queueApply loop relies on strokeEditedPositions to prevent
    // runaway cascades when pick() returns the freshly-painted voxel.
    if (!this.applyInFlight) {
      this.strokeEditedPositions.clear();
      this.lastPaintKey = "";
    }
  }

  private endStroke() {
    this.pointerDown = false;
    this.strokeAllowFreePlacement = false;
    // Keep dedup state alive while applyInFlight — the running
    // queueApply loop will call apply() one more time after
    // pointerup and needs to honour the dedup set.
    if (!this.applyInFlight) {
      this.strokeEditedPositions.clear();
      this.lastPaintKey = "";
    }
  }

  private reportApplyError(error: unknown) {
    this.lastErrorMessage = "Last error: edit failed, check console";
    console.error("[DVE Gameplay Editor] Failed to apply edit", error);
    this.endStroke();
    this.renderPanel();
  }

  private getPositionKey(x: number, y: number, z: number) {
    return `${x}:${y}:${z}`;
  }

  private shouldUseStructuredSolidEditing(
    mode: EditorMode,
    picked: Awaited<ReturnType<VoxelBuildSpace["pick"]>>,
    useFreePlacement: boolean,
  ) {
    if (mode === "erase") return true;
    if (useFreePlacement || !picked) return false;
    return !isLiquidPaintVoxel(this.activePreset.voxel);
  }

  private createPaintVoxel(
    picked: Awaited<ReturnType<VoxelBuildSpace["pick"]>>,
    elevateSolidLevel = false,
  ) {
    const voxel = PaintVoxelData.Create(this.activePreset.voxel);
    if (picked) {
      this.space.getPlaceState(voxel, picked);
    }
    if (elevateSolidLevel && !isLiquidPaintVoxel(voxel)) {
      voxel.level = SURFACE_SHELL_LEVEL_MAX;
      voxel.levelState = 0;
    }
    return voxel;
  }

  private getPlacementTarget(
    mode: EditorMode,
    picked: Awaited<ReturnType<VoxelBuildSpace["pick"]>>,
    useFreePlacement: boolean,
  ) {
    if (mode === "erase") {
      return picked ? picked.position : null;
    }

    // Paint always places ADJACENT to the hit surface (normalPosition)
    // so existing terrain is never overwritten.
    if (picked) {
      return picked.normalPosition;
    }

    if (useFreePlacement) {
      return {
        x: this.ray.origin.x + this.ray.direction.x * this.placementDistance,
        y: this.ray.origin.y + this.ray.direction.y * this.placementDistance,
        z: this.ray.origin.z + this.ray.direction.z * this.placementDistance,
      };
    }

    return null;
  }

  private getStructuredEditBounds(x: number, y: number, z: number) {
    const [coreMinX, coreMinY, coreMinZ] = centerPosition(
      x,
      y,
      z,
      this.brushSize,
    );

    return {
      coreMin: { x: coreMinX, y: coreMinY, z: coreMinZ },
      coreMax: {
        x: coreMinX + this.brushSize - 1,
        y: coreMinY + this.brushSize - 1,
        z: coreMinZ + this.brushSize - 1,
      },
      sampleMin: {
        x: coreMinX - SURFACE_EDIT_PADDING,
        y: coreMinY - SURFACE_EDIT_PADDING,
        z: coreMinZ - SURFACE_EDIT_PADDING,
      },
      sampleMax: {
        x: coreMinX + this.brushSize + SURFACE_EDIT_PADDING,
        y: coreMinY + this.brushSize + SURFACE_EDIT_PADDING,
        z: coreMinZ + this.brushSize + SURFACE_EDIT_PADDING,
      },
    };
  }

  private rewriteSolidSurfaceLevels(template: FullVoxelTemplate) {
    const size = template.bounds.size;
    // Only rewrite levels for positions that have all 6 neighbors inside the
    // template (skip the outermost layer to avoid boundary artifacts).
    const minB = 1;
    const maxXB = size.x - 1;
    const maxYB = size.y - 1;
    const maxZB = size.z - 1;
    for (let lx = minB; lx < maxXB; lx++) {
      for (let ly = minB; ly < maxYB; ly++) {
        for (let lz = minB; lz < maxZB; lz++) {
          const index = template.getIndex(lx, ly, lz);
          const rawId = template.ids[index];
          if (!isSolidRawVoxel(rawId)) continue;

          let exposedFaces = 0;
          for (const [dx, dy, dz] of CARDINAL_NEIGHBORS) {
            const nx = lx + dx;
            const ny = ly + dy;
            const nz = lz + dz;
            // All neighbors are guaranteed in-bounds since we start at minB=1
            // and end before max-1, so no boundary check needed.
            const neighborIndex = template.getIndex(nx, ny, nz);
            if (!isSolidRawVoxel(template.ids[neighborIndex])) {
              exposedFaces++;
            }
          }

          let nextLevel = template.level[index];
          if (exposedFaces === 0) {
            nextLevel = VoxelLevelReader.setLevel(nextLevel, 0);
          } else {
            const shellLevel = Math.max(
              SURFACE_SHELL_LEVEL_MIN,
              Math.min(SURFACE_SHELL_LEVEL_MAX, 15 - Math.min(exposedFaces, 6)),
            );
            nextLevel = VoxelLevelReader.setLevel(nextLevel, shellLevel);
          }
          template.level[index] = nextLevel;
        }
      }
    }
  }

  private async applyStructuredSolidEdit(
    mode: EditorMode,
    x: number,
    y: number,
    z: number,
    picked: Awaited<ReturnType<VoxelBuildSpace["pick"]>>,
  ) {
    const bounds = this.getStructuredEditBounds(x, y, z);
    const template = await this.space.createTemplate({
      min: bounds.sampleMin,
      max: bounds.sampleMax,
    });

    let raw: [number, number, number, number] | null = null;
    if (mode === "paint") {
      const voxel = this.createPaintVoxel(picked);
      raw = PaintVoxelData.ToRaw(voxel);
      console.log(
        "[DVE Editor] structuredSolidEdit paint",
        { mode, x, y, z },
        "preset:", this.activePreset.label,
        "voxel.id:", voxel.id,
        "voxel.state:", voxel.state,
        "voxel.mod:", voxel.mod,
        "voxel.modString:", voxel.modString,
        "raw:", [...raw],
      );
      if (raw[0] === 0) {
        console.warn("[DVE Editor] BUG: ToRaw produced id=0 (air) for", voxel.id);
      }
    } else {
      console.log("[DVE Editor] structuredSolidEdit erase", { x, y, z });
    }

    const coreIndex = template.getIndex(
      bounds.coreMin.x - bounds.sampleMin.x,
      bounds.coreMin.y - bounds.sampleMin.y,
      bounds.coreMin.z - bounds.sampleMin.z,
    );
    const prevCoreId = template.ids[coreIndex];
    const prevCoreLevel = template.level[coreIndex];

    for (let wx = bounds.coreMin.x; wx <= bounds.coreMax.x; wx++) {
      for (let wy = bounds.coreMin.y; wy <= bounds.coreMax.y; wy++) {
        for (let wz = bounds.coreMin.z; wz <= bounds.coreMax.z; wz++) {
          const lx = wx - bounds.sampleMin.x;
          const ly = wy - bounds.sampleMin.y;
          const lz = wz - bounds.sampleMin.z;
          const index = template.getIndex(lx, ly, lz);
          if (mode === "erase") {
            clearTemplateVoxel(template, index);
          } else if (raw) {
            // Preserve the original levelState (bits 4-7) from the world capture
            // so the marching-cubes surface shape stays consistent.
            const origLevel = template.level[index];
            const origLevelState = VoxelLevelReader.getLevelState(origLevel);
            setTemplateVoxel(template, index, raw);
            // Restore the original levelState into the core's level data
            template.level[index] = VoxelLevelReader.setLevelState(
              template.level[index],
              origLevelState,
            );
          }
        }
      }
    }

    if (!this.debugSkipRewrite) {
      this.rewriteSolidSurfaceLevels(template);
    } else {
      console.warn("[DVE Editor] skipping rewriteSolidSurfaceLevels (debug)");
    }

    const afterCoreId = template.ids[coreIndex];
    const afterCoreLevel = template.level[coreIndex];
    console.log(
      "[DVE Editor] core voxel before→after:",
      "prevId:", prevCoreId, "→", afterCoreId,
      "prevLevel:", prevCoreLevel,
      "(level=" + VoxelLevelReader.getLevel(prevCoreLevel) +
        ",levelState=" + VoxelLevelReader.getLevelState(prevCoreLevel) + ")",
      "→", afterCoreLevel,
      "(level=" + VoxelLevelReader.getLevel(afterCoreLevel) +
        ",levelState=" + VoxelLevelReader.getLevelState(afterCoreLevel) + ")",
      "isSolid:", afterCoreId !== 0 && getVoxelSubstance(afterCoreId) === "dve_solid",
    );

    await this.space.replaceTemplate(
      [bounds.sampleMin.x, bounds.sampleMin.y, bounds.sampleMin.z],
      template.toJSON(),
    );
  }

  private updateRay() {
    const pointerX = this.pointerCanvasX ?? this.scene.pointerX;
    const pointerY = this.pointerCanvasY ?? this.scene.pointerY;
    this.scene.createPickingRayToRef(
      pointerX,
      pointerY,
      this.identity,
      this.ray,
      this.camera,
    );
    this.rayProvider.origin.x = this.ray.origin.x;
    this.rayProvider.origin.y = this.ray.origin.y;
    this.rayProvider.origin.z = this.ray.origin.z;
    this.rayProvider.direction.x = this.ray.direction.x;
    this.rayProvider.direction.y = this.ray.direction.y;
    this.rayProvider.direction.z = this.ray.direction.z;
  }

  private async queueApply(mode: EditorMode, allowFreePlacement = false) {
    this.queuedMode = mode;
    this.queuedAllowFreePlacement = allowFreePlacement;
    this.queuedApply = true;
    if (this.applyInFlight) return;

    this.applyInFlight = true;
    try {
      while (this.queuedApply) {
        this.queuedApply = false;
        await this.apply(this.queuedMode, this.queuedAllowFreePlacement);
        // Yield to the render loop between edits so the scene
        // stays responsive during drag-painting.
        if (this.queuedApply) {
          await new Promise<void>((r) => requestAnimationFrame(() => r()));
        }
      }
    } catch (error) {
      this.reportApplyError(error);
    } finally {
      this.queuedApply = false;
      this.applyInFlight = false;
      // Now safe to clean dedup state that was deferred by
      // beginStroke / endStroke while we were in-flight.
      if (!this.pointerDown) {
        this.strokeEditedPositions.clear();
        this.lastPaintKey = "";
      }
    }
  }

  private async apply(mode: EditorMode, allowFreePlacement = false) {
    this.updateRay();
    const picked = await this.space.pick();
    const useFreePlacement = mode === "paint" && (!picked || allowFreePlacement);
    if (!picked && mode === "erase") return;

    const target = this.getPlacementTarget(mode, picked, useFreePlacement);
    if (!target) return;
    const x = Math.round(target.x);
    const y = Math.round(target.y);
    const z = Math.round(target.z);
    const targetKey = this.getPositionKey(x, y, z);
    if (this.strokeEditedPositions.has(targetKey)) return;

    if (!useFreePlacement && picked) {
      const pickedKey = this.getPositionKey(
        picked.position.x,
        picked.position.y,
        picked.position.z,
      );
      if (this.strokeEditedPositions.has(pickedKey)) {
        return;
      }
    }

    const paintKey = `${mode}:${x}:${y}:${z}:${this.brushSize}:${this.activePresetIndex}`;
    if (paintKey === this.lastPaintKey) return;
    this.lastPaintKey = paintKey;
    this.lastErrorMessage = "";

    console.log(
      "[DVE Editor] apply",
      { mode, useFreePlacement, brushSize: this.brushSize },
      "target:", x, y, z,
      "picked:", picked ? `${picked.position.x},${picked.position.y},${picked.position.z}` : "null",
      "pickedRaw:", picked ? [...picked.voxelData] : "null",
    );

    // ── ERASE ──────────────────────────────────────────────
    if (mode === "erase") {
      if (this.brushSize === 1) {
        await this.space.eraseVoxel([x, y, z]);
      } else {
        const [sx, sy, sz] = centerPosition(x, y, z, this.brushSize);
        const template = createBoxTemplate(this.brushSize);
        await this.space.eraseTemplate([sx, sy, sz], template.toJSON());
      }
      this.strokeEditedPositions.add(targetKey);
      return;
    }

    // ── PAINT ──────────────────────────────────────────────
    // Always use direct paintVoxel / paintTemplate through
    // SimulationBrush – the template capture-modify-replace
    // path is disabled until its level/light handling is fixed.
    const voxel = this.createPaintVoxel(picked, true);
    console.log(
      "[DVE Editor] paint voxel",
      "id:", voxel.id,
      "level:", voxel.level,
      "levelState:", voxel.levelState,
    );

    if (this.brushSize === 1) {
      await this.space.paintVoxel([x, y, z], voxel);
    } else {
      const [sx, sy, sz] = centerPosition(x, y, z, this.brushSize);
      const template = createBoxTemplate(this.brushSize);
      template.setVoxels(voxel);
      await this.space.paintTemplate([sx, sy, sz], template.toJSON());
    }
    this.strokeEditedPositions.add(targetKey);
    // Also mark the picked surface so the next pick that lands on
    // the freshly-painted voxel is blocked (prevents vertical tower cascade).
    if (picked) {
      this.strokeEditedPositions.add(
        this.getPositionKey(
          picked.position.x,
          picked.position.y,
          picked.position.z,
        ),
      );
    }
  }

  private renderPanel() {
    const status = this.enabled ? "ON" : "OFF";
    const mode = this.mode === "paint" ? "Paint" : "Erase";
    const simulationMode = this.simulationPaused ? "Pause" : "Play";
    const simulationStatus = this.simulationBusy ? " switching..." : "";
    const presetLines = presets
      .map((preset, index) => {
        const active = index === this.activePresetIndex ? ">" : " ";
        return `${active} ${preset.key} ${preset.label}`;
      })
      .join("\n");

    this.panel.textContent = [
      `Voxel Edit ${status}`,
      "",
      "E toggle editor",
      "Q paint | R erase | Shift+Click temporary erase",
      "P toggle simulation pause/play",
      "Left click / drag replace | Alt+Click force free place",
      "Right drag camera",
      "[ / ] brush size | - / = distance",
      "",
      `Mode: ${mode}`,
      `Simulation: ${simulationMode}${simulationStatus}`,
      `Brush: ${this.brushSize}x${this.brushSize}x${this.brushSize}`,
      `Free Distance: ${this.placementDistance}`,
      `Selected: ${this.activePreset.label}`,
      this.lastErrorMessage,
      "",
      presetLines,
    ].join("\n");
    this.panel.style.opacity = this.enabled ? "1" : "0.56";
  }
}

export function mountVoxelGameplayEditor(
  appContainer: HTMLElement,
  scene: Scene,
  camera: FreeCamera,
  DVER: DivineVoxelEngineRender,
  options: VoxelGameplayEditorOptions = {},
) {
  const editor = new VoxelGameplayEditor(appContainer, scene, camera, DVER, options);
  (window as any).__DVE_GAMEPLAY_EDITOR__ = editor;
  return editor;
}