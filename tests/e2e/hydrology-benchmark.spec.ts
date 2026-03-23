/**
 * Hydrology Phase 0 benchmark smoke tests.
 *
 * Reuses the existing benchmark HUD and validates that
 * water-focused scenes boot, stabilise, and expose liquid metrics.
 */
import { test, expect } from "@playwright/test";
import {
  buildBenchmarkURL,
  waitForBootStage,
  waitForStableMetrics,
  canvasHasContent,
  collectConsoleErrors,
} from "./helpers";

test.setTimeout(180_000);

const HYDROLOGY_SCENES = [
  {
    scene: "sunlit-beach",
    minLiquidMeshes: 1,
    expectsFlow: false,
  },
  {
    scene: "island",
    minLiquidMeshes: 1,
    expectsFlow: false,
  },
  {
    scene: "hydrology-well-fill",
    minLiquidMeshes: 1,
    expectsFlow: true,
  },
  {
    scene: "hydrology-dam-break",
    minLiquidMeshes: 1,
    expectsFlow: true,
  },
  {
    scene: "hydrology-cave-flood",
    minLiquidMeshes: 1,
    expectsFlow: true,
  },
  {
    scene: "hydrology-waterfall-containment",
    minLiquidMeshes: 1,
    expectsFlow: true,
  },
  {
    scene: "hydrology-cascade-basin",
    minLiquidMeshes: 1,
    expectsFlow: true,
  },
] as const;

for (const cfg of HYDROLOGY_SCENES) {
  test(`hydrology phase 0 scene stabilises: ${cfg.scene}`, async ({ page }) => {
    const consoleErrors = collectConsoleErrors(page);
    const url = buildBenchmarkURL({
      preset: "baseline",
      scene: cfg.scene,
      extraParams: {
        "terrain-label": "hydrology-phase0",
      },
      minFPS: 1,
    });

    await page.goto(url, { waitUntil: "domcontentloaded" });
    await waitForBootStage(page, "demo:world-started", 60_000);

    const snapshot = await waitForStableMetrics(page, 120_000);
    expect(snapshot).not.toBeNull();
    expect(snapshot.sceneId).toBe(cfg.scene);
    expect(snapshot.preset).toBe("baseline");
    expect(snapshot.label).toBe("hydrology-phase0");
    expect(snapshot.sampleCount).toBeGreaterThan(0);

    const hasContent = await canvasHasContent(page);
    expect(hasContent).toBe(true);

    expect(snapshot.liquidMeshes).toBeGreaterThanOrEqual(cfg.minLiquidMeshes);
    expect(snapshot.liquidVisibleMeshes).toBeGreaterThanOrEqual(1);
    expect(snapshot.liquidVertices).toBeGreaterThan(0);
    expect(snapshot.hydrologyFlowEnabled).toBe(cfg.expectsFlow);
    expect(snapshot.hydrologyTickCount).toBeGreaterThan(0);
    expect(snapshot.hydrologyWorldAgeMs).toBeGreaterThanOrEqual(0);
    if (cfg.expectsFlow) {
      expect(snapshot.hydrologyLiquidSchedules).toBeGreaterThanOrEqual(0);
      expect(snapshot.hydrologyPendingUpdates).toBeGreaterThanOrEqual(0);
    }

    const fatal = consoleErrors.filter(
      (e) =>
        !e.includes("SharedArrayBuffer") &&
        !e.includes("Cross-Origin") &&
        !e.includes("DevTools") &&
        !e.includes("404") &&
        !e.includes("Event") &&
        !e.includes("GPU stall") &&
        !e.includes("Could not load texture") &&
        !e.includes("detached or out-of-bounds ArrayBuffer"),
    );
    expect(fatal, `Fatal errors: ${fatal.join("\n")}`).toHaveLength(0);

    await page.screenshot({
      path: `tests/e2e/screenshots/hydrology-phase0-${cfg.scene}.png`,
      fullPage: false,
    });
  });
}