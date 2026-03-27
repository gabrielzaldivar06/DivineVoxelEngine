import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import type { TerrainBenchmarkScene } from "./TerrainBenchmarkScenes";

type BenchmarkHUDOptions = {
  terrainSettings: Record<string, unknown>;
  benchmarkScene: TerrainBenchmarkScene;
  rendererMode?: string;
  flowEnabled?: boolean;
  worldThread?: {
    runTaskAsync<TaskData = any, ReturnData = any>(
      id: string,
      data: TaskData,
      transfers?: any[] | null,
    ): Promise<ReturnData>;
  };
};

type HydrologyDebugSnapshot = {
  flowEnabled: boolean;
  simulationPaused: boolean;
  tickCount: number;
  lastTickMs: number;
  avgTickMs: number;
  pendingVoxelUpdates: number;
  liquidRuns: number;
  liquidSchedules: number;
  diagonalSpills: number;
  lateralEqualizations: number;
  terraceHoldCandidates: number;
  worldFlowActivations: number;
  settledTickStreak: number;
  settled: boolean;
  equilibriumTimeMs: number | null;
  worldAgeMs: number;
};

type TerrainBenchmarkSnapshot = {
  scene: string;
  sceneId: string;
  demo: string;
  renderer: string;
  label: string;
  preset: string;
  fps: number;
  frameAvg: number;
  frameP95: number;
  drawCalls: number | string;
  activeMeshes: number;
  liquidMeshes: number;
  liquidVisibleMeshes: number;
  liquidVertices: number;
  /**
   * Budget limit from terrain.maxSceneMeshes.
   * activeMeshes should stay under this value.
   */
  meshBudget: number;
  hydrologyFlowEnabled: boolean;
  hydrologySimulationPaused: boolean;
  hydrologyTickCount: number;
  hydrologyPendingUpdates: number;
  hydrologyLiquidRuns: number;
  hydrologyLiquidSchedules: number;
  hydrologyDiagonalSpills: number;
  hydrologyLateralEqualizations: number;
  hydrologyTerraceHolds: number;
  hydrologyWorldFlows: number;
  hydrologyLastTickMs: number;
  hydrologyAvgTickMs: number;
  hydrologyWorldAgeMs: number;
  hydrologySettled: boolean;
  hydrologyEquilibriumMs: number | null;
  waterDebugMode: string;
  waterDebugOpacity: number;
  flags: string[];
  notes: string;
  sampleCount: number;
  warmupRemaining: number;
  stable: boolean;
};

function formatNumber(value: number) {
  return Number.isFinite(value) ? value.toFixed(2) : "n/a";
}

function isLiquidMesh(mesh: any) {
  const materialId = mesh?.material?.id || mesh?.material?.name || "";
  return typeof materialId === "string" && materialId.includes("liquid");
}

function isLiquidMaterialId(materialId: unknown) {
  return typeof materialId === "string" && materialId.includes("liquid");
}

function getMeshVertexCount(mesh: any) {
  const totalVertices = mesh?.getTotalVertices?.() ?? 0;
  if (totalVertices > 0) return totalVertices;

  const subMeshVertices = Array.isArray(mesh?.subMeshes)
    ? mesh.subMeshes.reduce(
        (sum: number, subMesh: any) => sum + (subMesh?.verticesCount ?? 0),
        0
      )
    : 0;
  if (subMeshVertices > 0) return subMeshVertices;

  const positionData = mesh?.getVerticesData?.("position") as
    | ArrayLike<number>
    | null
    | undefined;
  if (positionData && typeof positionData.length === "number") {
    return Math.floor(positionData.length / 3);
  }

  return 0;
}

function collectLiquidStats(scene: Scene) {
  let liquidMeshes = 0;
  let liquidVisibleMeshes = 0;
  let liquidVertices = 0;
  const countedVoxelScenes = new Set<any>();
  const countedSubMeshes = new Set<any>();

  for (const mesh of scene.meshes as any[]) {
    if (isLiquidMesh(mesh)) {
      liquidMeshes += 1;
      if (mesh.isVisible) liquidVisibleMeshes += 1;
      liquidVertices += getMeshVertexCount(mesh);
    }

    const voxelScene = mesh?.voxelScene;
    const activeMap = voxelScene?.active;
    if (!(activeMap instanceof Map) || countedVoxelScenes.has(voxelScene)) {
      continue;
    }
    countedVoxelScenes.add(voxelScene);

    for (const [subMesh, subBufferMesh] of activeMap as Map<any, any>) {
      if (countedSubMeshes.has(subMesh)) continue;

      const materialId =
        subBufferMesh?.baseMaterialId ||
        subMesh?.getMaterial?.()?.id ||
        subMesh?.getMaterial?.()?.name ||
        "";
      if (!isLiquidMaterialId(materialId)) continue;

      countedSubMeshes.add(subMesh);
      liquidMeshes += 1;
      liquidVisibleMeshes += subBufferMesh?.isEnabled?.() ?? true ? 1 : 0;
      liquidVertices += subBufferMesh?.verticesCount ?? subMesh?.verticesCount ?? 0;
    }
  }

  return {
    liquidMeshes,
    liquidVisibleMeshes,
    liquidVertices,
  };
}

function getEffectiveTerrainFlagNames(
  terrainSettings: Record<string, unknown>,
  rendererMode?: string
) {
  return Object.entries(terrainSettings)
    .filter(([, value]) => value === true)
    .map(([key]) => key);
}

export function mountTerrainBenchmarkHUD(
  container: HTMLElement,
  engine: Engine,
  scene: Scene,
  options: BenchmarkHUDOptions
) {
  const panel = document.createElement("aside");
  panel.className = "terrain-benchmark-panel";
  panel.style.pointerEvents = "none";
  container.append(panel);

  const frameTimes: number[] = [];
  let lastFrame = performance.now();
  let lastHUDUpdate = 0;
  let stableFrameCount = 0;
  // Per-frame draw call tracking: compute delta between HUD updates rather than
  // reading the cumulative PerfCounter total (which grows to millions over a session).
  let _dcTotalFrames = 0;
  let _dcTotalAtLastHUD = 0;
  let _dcFramesAtLastHUD = 0;
  let _dcPerFrame: number | string = "n/a";
  let hydrologySnapshot: HydrologyDebugSnapshot | null = null;
  let hydrologyPollPending = false;
  let hydrologyPollAt = 0;

  function getP95(values: number[]) {
    if (!values.length) return 0;
    const ordered = [...values].sort((a, b) => a - b);
    const index = Math.min(ordered.length - 1, Math.floor(ordered.length * 0.95));
    return ordered[index];
  }

  function getSnapshot(): TerrainBenchmarkSnapshot {
    const fps = engine.getFps();
    const averageFrameTime =
      frameTimes.reduce((total, current) => total + current, 0) /
      Math.max(frameTimes.length, 1);
    const p95 = getP95(frameTimes);
    // Compute per-frame draw calls from the cumulative PerfCounter delta.
    const rawDCTotal = (engine as any)._drawCalls?.current;
    if (Number.isFinite(rawDCTotal)) {
      const dcDelta = (rawDCTotal as number) - _dcTotalAtLastHUD;
      const frameDelta = _dcTotalFrames - _dcFramesAtLastHUD;
      if (frameDelta > 0 && dcDelta >= 0) {
        _dcPerFrame = Math.round(dcDelta / frameDelta);
      }
      _dcTotalAtLastHUD = rawDCTotal as number;
      _dcFramesAtLastHUD = _dcTotalFrames;
    }
    const drawCalls = _dcPerFrame;
    const activeMeshes = scene.getActiveMeshes().length;
    const liquidStats = collectLiquidStats(scene);
    const meshBudget = Number(
      (options.terrainSettings as any).maxSceneMeshes ?? 800
    );
    const sampleCount = frameTimes.length;
    const warmupRemaining = Math.max(0, 180 - sampleCount);
    const hasStableMetrics =
      activeMeshes > 0 &&
      Number.isFinite(Number(drawCalls)) &&
      Number(drawCalls) > 0 &&
      sampleCount >= 120;

    stableFrameCount = hasStableMetrics ? stableFrameCount + 1 : 0;

    const hydrology = hydrologySnapshot;

    return {
      scene: options.benchmarkScene.title,
      sceneId: options.benchmarkScene.id,
      demo: options.benchmarkScene.demo,
      renderer: options.rendererMode || "classic",
      label: String(options.terrainSettings.benchmarkLabel || "default"),
      preset: String(options.terrainSettings.benchmarkPreset || "off"),
      fps,
      frameAvg: averageFrameTime,
      frameP95: p95,
      drawCalls,
      activeMeshes,
      liquidMeshes: liquidStats.liquidMeshes,
      liquidVisibleMeshes: liquidStats.liquidVisibleMeshes,
      liquidVertices: liquidStats.liquidVertices,
      meshBudget,
      hydrologyFlowEnabled: hydrology?.flowEnabled ?? options.flowEnabled ?? false,
      hydrologySimulationPaused: hydrology?.simulationPaused ?? false,
      hydrologyTickCount: hydrology?.tickCount ?? 0,
      hydrologyPendingUpdates: hydrology?.pendingVoxelUpdates ?? 0,
      hydrologyLiquidRuns: hydrology?.liquidRuns ?? 0,
      hydrologyLiquidSchedules: hydrology?.liquidSchedules ?? 0,
      hydrologyDiagonalSpills: hydrology?.diagonalSpills ?? 0,
      hydrologyLateralEqualizations: hydrology?.lateralEqualizations ?? 0,
      hydrologyTerraceHolds: hydrology?.terraceHoldCandidates ?? 0,
      hydrologyWorldFlows: hydrology?.worldFlowActivations ?? 0,
      hydrologyLastTickMs: hydrology?.lastTickMs ?? 0,
      hydrologyAvgTickMs: hydrology?.avgTickMs ?? 0,
      hydrologyWorldAgeMs: hydrology?.worldAgeMs ?? 0,
      hydrologySettled: hydrology?.settled ?? false,
      hydrologyEquilibriumMs: hydrology?.equilibriumTimeMs ?? null,
      waterDebugMode: String((window as any).__DVE_WATER_DEBUG_MODE__ || "off"),
      waterDebugOpacity: Number((window as any).__DVE_WATER_DEBUG_OPACITY__ ?? 0),
      flags: getEffectiveTerrainFlagNames(options.terrainSettings, options.rendererMode),
      notes: options.benchmarkScene.notes,
      sampleCount,
      warmupRemaining,
      stable: stableFrameCount >= 12,
    };
  }

  function renderHUD() {
    const snapshot = getSnapshot();
    const textureAssetRoot = (window as any).__DVE_TEXTURE_ASSET_ROOT__ || "assets/textures";
    const materialSwatches =
      snapshot.sceneId === "material-showcase"
        ? `
      <div style="margin-top:12px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;">
        ${[
          ["Grass", "dve_dream_grass"],
          ["Dirt", "dve_dirt"],
          ["Sand", "dve_sand"],
          ["Rock", "dve_dream_stone"],
        ]
          .map(
            ([label, id]) => `
          <div style="display:flex;align-items:center;gap:8px;border:1px solid rgba(255,255,255,0.14);padding:6px;background:rgba(255,255,255,0.03);">
            <img src="${textureAssetRoot}/${id}.png" alt="${label}" width="28" height="28" style="image-rendering:pixelated;border:1px solid rgba(255,255,255,0.1);background:#111;" />
            <span>${label}</span>
          </div>`
          )
          .join("")}
      </div>`
        : "";

    (window as any).__DVE_TERRAIN_BENCHMARK__ = snapshot;

    panel.innerHTML = `
      <h2>Terrain Benchmark</h2>
      <p><strong>Scene:</strong> ${snapshot.scene}</p>
      <p><strong>Demo:</strong> ${snapshot.demo}</p>
      <p><strong>Renderer:</strong> ${snapshot.renderer}</p>
      <p><strong>Label:</strong> ${snapshot.label}</p>
      <p><strong>FPS:</strong> ${formatNumber(snapshot.fps)}</p>
      <p><strong>Frame Avg:</strong> ${formatNumber(snapshot.frameAvg)} ms</p>
      <p><strong>Frame P95:</strong> ${formatNumber(snapshot.frameP95)} ms</p>
      <p><strong>Draw Calls:</strong> ${snapshot.drawCalls}</p>
      <p><strong>Active Meshes:</strong> ${snapshot.activeMeshes} / ${snapshot.meshBudget}${snapshot.activeMeshes > snapshot.meshBudget ? ' ⚠️ OVER BUDGET' : ''}</p>
      <p><strong>Liquid Meshes:</strong> ${snapshot.liquidVisibleMeshes} visible / ${snapshot.liquidMeshes} total</p>
      <p><strong>Liquid Vertices:</strong> ${snapshot.liquidVertices}</p>
      <p><strong>Hydrology Flow:</strong> ${snapshot.hydrologyFlowEnabled ? "on" : "off"}</p>
      <p><strong>Hydrology Simulation:</strong> ${snapshot.hydrologySimulationPaused ? "paused" : "play"}</p>
      <p><strong>Hydrology Pending:</strong> ${snapshot.hydrologyPendingUpdates}</p>
      <p><strong>Hydrology Liquid Runs:</strong> ${snapshot.hydrologyLiquidRuns}</p>
      <p><strong>Hydrology Liquid Schedules:</strong> ${snapshot.hydrologyLiquidSchedules}</p>
      <p><strong>Hydrology Diagonal Spills:</strong> ${snapshot.hydrologyDiagonalSpills}</p>
      <p><strong>Hydrology Lateral Equalizations:</strong> ${snapshot.hydrologyLateralEqualizations}</p>
      <p><strong>Hydrology Terrace Holds:</strong> ${snapshot.hydrologyTerraceHolds}</p>
      <p><strong>Hydrology World Flows:</strong> ${snapshot.hydrologyWorldFlows}</p>
      <p><strong>Hydrology Tick:</strong> ${formatNumber(snapshot.hydrologyLastTickMs)} ms / avg ${formatNumber(snapshot.hydrologyAvgTickMs)} ms</p>
      <p><strong>Hydrology Age:</strong> ${formatNumber(snapshot.hydrologyWorldAgeMs)} ms</p>
      <p><strong>Hydrology Settled:</strong> ${snapshot.hydrologySettled ? "yes" : "no"}${snapshot.hydrologyEquilibriumMs != null ? ` @ ${formatNumber(snapshot.hydrologyEquilibriumMs)} ms` : ""}</p>
      <p><strong>Water Debug:</strong> ${snapshot.waterDebugMode}${snapshot.waterDebugMode !== "off" ? ` @ ${formatNumber(snapshot.waterDebugOpacity)}` : ""}</p>
      <p><strong>Samples:</strong> ${snapshot.sampleCount}</p>
      <p><strong>Warmup:</strong> ${snapshot.warmupRemaining > 0 ? `warming (${snapshot.warmupRemaining})` : "ready"}</p>
      <p><strong>Stable:</strong> ${snapshot.stable ? "yes" : "no"}</p>
      <p><strong>Preset:</strong> ${snapshot.preset}</p>
      <p><strong>Flags:</strong> ${snapshot.flags.join(", ") || "none"}</p>
      <p class="terrain-benchmark-note">${snapshot.notes}</p>
      ${materialSwatches}
    `;
  }

  return {
    onFrame() {
      const now = performance.now();
      const delta = now - lastFrame;
      lastFrame = now;
      frameTimes.push(delta);
      if (frameTimes.length > 240) {
        frameTimes.shift();
      }
      _dcTotalFrames++;
      const hydrologyPollInterval = hydrologySnapshot?.settled ? 2500 : 500;
      if (
        options.worldThread &&
        !hydrologyPollPending &&
        now - hydrologyPollAt > hydrologyPollInterval
      ) {
        hydrologyPollPending = true;
        hydrologyPollAt = now;
        void options.worldThread
          .runTaskAsync<null, HydrologyDebugSnapshot>("get-hydrology-stats", null)
          .then((snapshot) => {
            hydrologySnapshot = snapshot;
          })
          .catch(() => {})
          .finally(() => {
            hydrologyPollPending = false;
          });
      }
      if (now - lastHUDUpdate > 300) {
        lastHUDUpdate = now;
        renderHUD();
      }
    },
  };
}