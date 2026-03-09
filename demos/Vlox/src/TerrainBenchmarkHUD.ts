import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import type { TerrainBenchmarkScene } from "./TerrainBenchmarkScenes";

type BenchmarkHUDOptions = {
  terrainSettings: Record<string, unknown>;
  benchmarkScene: TerrainBenchmarkScene;
  rendererMode?: string;
};

function formatNumber(value: number) {
  return Number.isFinite(value) ? value.toFixed(2) : "n/a";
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

  function getP95(values: number[]) {
    if (!values.length) return 0;
    const ordered = [...values].sort((a, b) => a - b);
    const index = Math.min(ordered.length - 1, Math.floor(ordered.length * 0.95));
    return ordered[index];
  }

  function renderHUD() {
    const fps = engine.getFps();
    const averageFrameTime =
      frameTimes.reduce((total, current) => total + current, 0) /
      Math.max(frameTimes.length, 1);
    const p95 = getP95(frameTimes);
    const drawCalls = (engine as any)._drawCalls?.current ?? "n/a";
    const activeMeshes = scene.getActiveMeshes().length;

    panel.innerHTML = `
      <h2>Terrain Benchmark</h2>
      <p><strong>Scene:</strong> ${options.benchmarkScene.title}</p>
      <p><strong>Demo:</strong> ${options.benchmarkScene.demo}</p>
      <p><strong>Renderer:</strong> ${options.rendererMode || "classic"}</p>
      <p><strong>Label:</strong> ${String(options.terrainSettings.benchmarkLabel || "default")}</p>
      <p><strong>FPS:</strong> ${formatNumber(fps)}</p>
      <p><strong>Frame Avg:</strong> ${formatNumber(averageFrameTime)} ms</p>
      <p><strong>Frame P95:</strong> ${formatNumber(p95)} ms</p>
      <p><strong>Draw Calls:</strong> ${drawCalls}</p>
      <p><strong>Active Meshes:</strong> ${activeMeshes}</p>
      <p><strong>Preset:</strong> ${String(options.terrainSettings.benchmarkPreset || "off")}</p>
      <p><strong>Flags:</strong> ${Object.entries(options.terrainSettings)
        .filter(([, value]) => value === true)
        .map(([key]) => key)
        .join(", ") || "none"}</p>
      <p class="terrain-benchmark-note">${options.benchmarkScene.notes}</p>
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
      if (now - lastHUDUpdate > 300) {
        lastHUDUpdate = now;
        renderHUD();
      }
    },
  };
}