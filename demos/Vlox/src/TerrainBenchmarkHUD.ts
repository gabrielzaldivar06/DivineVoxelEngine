import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import type { TerrainBenchmarkScene } from "./TerrainBenchmarkScenes";

type BenchmarkHUDOptions = {
  terrainSettings: Record<string, unknown>;
  benchmarkScene: TerrainBenchmarkScene;
  rendererMode?: string;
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
    const liquidMeshes = scene.meshes.filter((mesh) => isLiquidMesh(mesh));
    const liquidVisibleMeshes = liquidMeshes.filter((mesh) => mesh.isVisible).length;
    const liquidVertices = liquidMeshes.reduce(
      (total, mesh) => total + (mesh.getTotalVertices?.() ?? 0),
      0
    );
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
      liquidMeshes: liquidMeshes.length,
      liquidVisibleMeshes,
      liquidVertices,
      meshBudget,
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
      if (now - lastHUDUpdate > 300) {
        lastHUDUpdate = now;
        renderHUD();
      }
    },
  };
}