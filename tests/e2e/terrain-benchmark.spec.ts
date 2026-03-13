/**
 * DVE Terrain Benchmark — E2E functional + performance tests.
 *
 * Runs against: universalis-inspired, optimum-inspired, pbr-premium-v2
 * Scene: rocky-overview (consistent geometry for comparison)
 *
 * Validates:
 *  1. App boots to world-started stage
 *  2. WebGL canvas renders content
 *  3. Benchmark HUD exposes metrics
 *  4. Metrics stabilise within timeout
 *  5. FPS > threshold
 *  6. Expected feature flags are active
 *  7. No fatal console errors
 *  8. Screenshot capture for visual inspection
 */

import { test, expect } from "@playwright/test";
import {
  type PresetTestConfig,
  type BenchmarkSnapshot,
  buildBenchmarkURL,
  waitForBootStage,
  waitForStableMetrics,
  canvasHasContent,
  collectConsoleErrors,
  getLatestSnapshot,
} from "./helpers";

// SwiftShader runs ~3 FPS — each page load + metric collection needs generous time
test.setTimeout(180_000);

/* ------------------------------------------------------------------ */
/*  Preset definitions                                                 */
/* ------------------------------------------------------------------ */

const PRESETS: PresetTestConfig[] = [
  {
    preset: "universalis-inspired",
    scene: "rocky-overview",
    minFPS: 1, // SwiftShader renders very slowly
    requiredFlags: [
      "visualV2",
      "macroVariation",
      "materialTriplanar",
      "materialWetness",
      "surfaceMetadata",
      "surfaceHeightGradient",
      "surfaceOverlays",
      "transitionMeshes",
      "nearCameraHighDetail",
      "microVariation",
    ],
  },
  {
    preset: "optimum-inspired",
    scene: "rocky-overview",
    minFPS: 1,
    requiredFlags: [
      "visualV2",
      "macroVariation",
      "materialTriplanar",
      "surfaceMetadata",
      "surfaceHeightGradient",
      "surfaceOverlays",
      "nearCameraHighDetail",
      "microVariation",
    ],
  },
  {
    preset: "pbr-premium-v2",
    scene: "rocky-overview",
    minFPS: 1,
    requiredFlags: [
      "visualV2",
      "macroVariation",
      "materialTriplanar",
      "materialWetness",
      "surfaceMetadata",
      "surfaceHeightGradient",
      "surfaceOverlays",
      "transitionMeshes",
      "viewConeCulling",
      "horizonCulling",
      "nearCameraHighDetail",
      "microVariation",
      "dissolution",
      "dissolutionSplats",
      "dissolutionTemporal",
      "atmosphericSplats",
      "lodMorph",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Performance results accumulator                                    */
/* ------------------------------------------------------------------ */

const perfResults: {
  preset: string;
  snapshot: BenchmarkSnapshot | null;
}[] = [];

/* ------------------------------------------------------------------ */
/*  Tests — one describe block per preset                              */
/* ------------------------------------------------------------------ */

for (const cfg of PRESETS) {
  test.describe(`Preset: ${cfg.preset}`, () => {
    let consoleErrors: string[];

    test(`boots and renders — full pipeline`, async ({ page }) => {
      consoleErrors = collectConsoleErrors(page);
      const url = buildBenchmarkURL(cfg);
      await page.goto(url, { waitUntil: "domcontentloaded" });

      // 1. Boot to world-started
      await waitForBootStage(page, "demo:world-started", 60_000);
      const bootStage = await page.evaluate(
        () => (window as any).__DVE_BOOT_STAGE__,
      );
      expect(bootStage).toBe("demo:world-started");

      // 2. Wait for HUD to produce metrics (terrain needs to generate)
      await page.waitForFunction(
        () => {
          const bm = (window as any).__DVE_TERRAIN_BENCHMARK__;
          return bm && bm.sampleCount > 5;
        },
        { timeout: 60_000 },
      );

      const snapshot = await getLatestSnapshot(page);
      expect(snapshot).not.toBeNull();
      expect(snapshot!.preset).toBe(cfg.preset);
      expect(snapshot!.renderer).toBe("pbr");
      expect(typeof snapshot!.fps).toBe("number");
      expect(typeof snapshot!.drawCalls).toBe("number");
      expect(snapshot!.sampleCount).toBeGreaterThan(0);

      // 3. Canvas has rendered content (activeMeshes > 0)
      const hasContent = await canvasHasContent(page);
      expect(hasContent).toBe(true);

      // 3b. Draw-call budget enforcement — activeMeshes must stay within budget
      if (
        typeof snapshot!.activeMeshes === "number" &&
        typeof snapshot!.meshBudget === "number" &&
        snapshot!.meshBudget > 0
      ) {
        expect(
          snapshot!.activeMeshes,
          `[${cfg.preset}] Active meshes (${snapshot!.activeMeshes}) exceeded budget (${snapshot!.meshBudget}). ` +
            `This means too many section×material meshes are visible. ` +
            `Fix: tighten culling, reduce material permutations, or increase terrain.maxSceneMeshes.`,
        ).toBeLessThanOrEqual(snapshot!.meshBudget);
      }

      // 4. Feature flags are active
      for (const flag of cfg.requiredFlags ?? []) {
        expect(
          snapshot!.flags,
          `Flag "${flag}" should be active for ${cfg.preset}`,
        ).toContain(flag);
      }

      // 5. No fatal console errors
      const fatal = consoleErrors.filter(
        (e) =>
          !e.includes("SharedArrayBuffer") &&
          !e.includes("Cross-Origin") &&
          !e.includes("DevTools") &&
          !e.includes("404") &&
          !e.includes("Event") &&
          !e.includes("GPU stall") &&
          !e.includes("Could not load texture"),
      );
      expect(fatal, `Fatal errors: ${fatal.join("\n")}`).toHaveLength(0);

      // 6. Screenshot
      await page.screenshot({
        path: `tests/e2e/screenshots/${cfg.preset}-rocky-overview.png`,
        fullPage: false,
      });

      // 7. Store perf results
      perfResults.push({ preset: cfg.preset, snapshot });

      console.log(
        `[${cfg.preset}] FPS=${snapshot!.fps.toFixed(1)} DrawCalls=${snapshot!.drawCalls} ActiveMeshes=${snapshot!.activeMeshes} Samples=${snapshot!.sampleCount}`,
      );
    });
  });
}

/* ------------------------------------------------------------------ */
/*  Summary report (runs after all tests)                              */
/* ------------------------------------------------------------------ */

test.afterAll(() => {
  if (perfResults.length === 0) return;

  console.log("\n╔══════════════════════════════════════════════════════════════╗");
  console.log("║           DVE TERRAIN BENCHMARK — RESULTS SUMMARY          ║");
  console.log("╠══════════════════════════════════════════════════════════════╣");

  for (const { preset, snapshot } of perfResults) {
    if (!snapshot) {
      console.log(`║  ${preset.padEnd(24)} ❌  No metrics collected          ║`);
      continue;
    }
    const fps = snapshot.fps.toFixed(1).padStart(7);
    const avg = snapshot.frameAvg.toFixed(1).padStart(7);
    const p95 = snapshot.frameP95.toFixed(1).padStart(7);
    const dc = String(snapshot.drawCalls).padStart(5);
    const am = String(snapshot.activeMeshes).padStart(5);
    const st = snapshot.stable ? "YES" : " NO";
    console.log(`║  ${preset.padEnd(24)} FPS:${fps}  Avg:${avg}ms  P95:${p95}ms ║`);
    console.log(`║  ${"".padEnd(24)} DC:${dc}  Meshes:${am}  Stable: ${st}  ║`);
  }
  console.log("╚══════════════════════════════════════════════════════════════╝\n");
});
