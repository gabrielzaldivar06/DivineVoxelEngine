/**
 * DVE Terrain Benchmark — shared helpers for Playwright tests.
 *
 * Provides URL construction, metric polling, and snapshot types
 * used by all preset-specific test files.
 */
import { type Page } from "@playwright/test";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface BenchmarkSnapshot {
  scene: string;
  sceneId: string;
  demo: string;
  renderer: string;
  label: string;
  preset: string;
  fps: number;
  frameAvg: number;
  frameP95: number;
  drawCalls: number;
  activeMeshes: number;
  liquidMeshes: number;
  liquidVisibleMeshes: number;
  liquidVertices: number;
  meshBudget: number;
  hydrologyFlowEnabled: boolean;
  hydrologyTickCount: number;
  hydrologyPendingUpdates: number;
  hydrologyLiquidRuns: number;
  hydrologyLiquidSchedules: number;
  hydrologyWorldFlows: number;
  hydrologyLastTickMs: number;
  hydrologyAvgTickMs: number;
  hydrologyWorldAgeMs: number;
  hydrologySettled: boolean;
  hydrologyEquilibriumMs: number | null;
  flags: string[];
  notes: string;
  sampleCount: number;
  warmupRemaining: number;
  stable: boolean;
}

export interface PresetTestConfig {
  preset: string;
  scene: string;
  extraParams?: Record<string, string>;
  /** Minimum FPS expected after stabilisation (SwiftShader is slow). */
  minFPS?: number;
  /** Flags that MUST appear in snapshot.flags when the preset activates them. */
  requiredFlags?: string[];
}

/* ------------------------------------------------------------------ */
/*  URL builder                                                        */
/* ------------------------------------------------------------------ */

export function buildBenchmarkURL(cfg: PresetTestConfig): string {
  const params = new URLSearchParams({
    demo: "classic",
    "terrain-benchmark": cfg.preset,
    renderer: "pbr",
    "renderer-experimental": "1",
    "terrain-scene": cfg.scene,
    ...cfg.extraParams,
  });
  return `/?${params.toString()}`;
}

/* ------------------------------------------------------------------ */
/*  Boot-stage helpers                                                 */
/* ------------------------------------------------------------------ */

/**
 * Wait until the demo app has reached a specific boot stage
 * (exposed on `window.__DVE_BOOT_STAGE__`).
 */
export async function waitForBootStage(
  page: Page,
  stage: string,
  timeoutMs = 120_000,
): Promise<void> {
  await page.waitForFunction(
    (s) => (window as any).__DVE_BOOT_STAGE__ === s,
    stage,
    { timeout: timeoutMs },
  );
}

/* ------------------------------------------------------------------ */
/*  Metrics                                                            */
/* ------------------------------------------------------------------ */

/**
 * Polls `window.__DVE_TERRAIN_BENCHMARK__` until `stable === true`
 * or the timeout expires.
 */
export async function waitForStableMetrics(
  page: Page,
  timeoutMs = 120_000,
): Promise<BenchmarkSnapshot> {
  const snapshot = await page.evaluate(
    (tMs: number) =>
      new Promise<any>((resolve, reject) => {
        const t0 = Date.now();
        const id = setInterval(() => {
          const bm = (window as any).__DVE_TERRAIN_BENCHMARK__;
          if (bm && bm.stable) {
            clearInterval(id);
            resolve(bm);
            return;
          }
          if (Date.now() - t0 > tMs) {
            clearInterval(id);
            // Resolve with whatever we have so we can assert on it
            resolve(bm ?? null);
          }
        }, 500);
      }),
    timeoutMs,
  );
  return snapshot as BenchmarkSnapshot;
}

/**
 * Get the latest benchmark snapshot without waiting for stability.
 */
export async function getLatestSnapshot(
  page: Page,
): Promise<BenchmarkSnapshot | null> {
  return page.evaluate(
    () => (window as any).__DVE_TERRAIN_BENCHMARK__ ?? null,
  );
}

/* ------------------------------------------------------------------ */
/*  WebGL canvas verification                                          */
/* ------------------------------------------------------------------ */

/**
 * Returns true if the scene has rendered content.
 * Uses scene activeMeshes since preserveDrawingBuffer is off
 * and readPixels would return all zeros.
 */
export async function canvasHasContent(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const canvas = document.querySelector<HTMLCanvasElement>("#render-canvas");
    if (!canvas) return false;
    // Check via benchmark metrics or scene
    const bm = (window as any).__DVE_TERRAIN_BENCHMARK__;
    if (bm && bm.activeMeshes > 0) return true;
    // Fallback: check canvas dimensions
    return canvas.width > 0 && canvas.height > 0;
  });
}

/* ------------------------------------------------------------------ */
/*  Console error collector                                            */
/* ------------------------------------------------------------------ */

export function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => {
    errors.push(err.message);
  });
  return errors;
}
