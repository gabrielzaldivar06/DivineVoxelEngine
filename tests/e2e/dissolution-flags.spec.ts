/**
 * Targeted dissolution feature flag verification for pbr-premium-v2.
 * Confirms dissolution, dissolutionSplats, dissolutionTemporal,
 * atmosphericSplats, and lodMorph are wired correctly.
 */
import { test, expect } from "@playwright/test";
import { waitForBootStage, getLatestSnapshot } from "./helpers";

test.setTimeout(90_000);

test("pbr-premium-v2 dissolution flags are wired", async ({ page }) => {
  const url =
    "/?demo=classic&terrain-benchmark=pbr-premium-v2&renderer=pbr&renderer-experimental=1&terrain-scene=rocky-overview";
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForBootStage(page, "demo:world-started", 60_000);

  // Wait for metrics
  await page.waitForFunction(
    () => {
      const bm = (window as any).__DVE_TERRAIN_BENCHMARK__;
      return bm && bm.sampleCount > 3;
    },
    { timeout: 30_000 },
  );

  const snapshot = await getLatestSnapshot(page);
  expect(snapshot).not.toBeNull();

  // Verify dissolution-specific flags
  const dissolutionFlags = [
    "dissolution",
    "dissolutionSplats",
    "dissolutionTemporal",
    "atmosphericSplats",
    "lodMorph",
  ];

  for (const flag of dissolutionFlags) {
    expect(
      snapshot!.flags,
      `Flag "${flag}" should be in snapshot.flags`,
    ).toContain(flag);
  }

  // Also check the raw terrain settings from the window
  const terrainSettings = await page.evaluate(
    () => (window as any).__DVE_TERRAIN_PHASE0__,
  );
  expect(terrainSettings.dissolution).toBe(true);
  expect(terrainSettings.dissolutionSplats).toBe(true);
  expect(terrainSettings.dissolutionTemporal).toBe(true);
  expect(terrainSettings.atmosphericSplats).toBe(true);
  expect(terrainSettings.lodMorph).toBe(true);

  console.log("✓ All dissolution flags correctly wired for pbr-premium-v2");
  console.log("  Active flags:", snapshot!.flags.join(", "));
});

test("optimum-inspired does NOT have dissolution flags", async ({ page }) => {
  const url =
    "/?demo=classic&terrain-benchmark=optimum-inspired&renderer=pbr&renderer-experimental=1&terrain-scene=rocky-overview";
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForBootStage(page, "demo:world-started", 60_000);

  await page.waitForFunction(
    () => {
      const bm = (window as any).__DVE_TERRAIN_BENCHMARK__;
      return bm && bm.sampleCount > 3;
    },
    { timeout: 30_000 },
  );

  const snapshot = await getLatestSnapshot(page);
  expect(snapshot).not.toBeNull();

  // Dissolution flags should NOT be active for optimum-inspired
  expect(snapshot!.flags).not.toContain("dissolution");
  expect(snapshot!.flags).not.toContain("dissolutionSplats");
  expect(snapshot!.flags).not.toContain("atmosphericSplats");

  console.log("✓ optimum-inspired correctly has no dissolution flags");
  console.log("  Active flags:", snapshot!.flags.join(", "));
});

test("dissolution can be enabled via URL override", async ({ page }) => {
  const url =
    "/?demo=classic&terrain-benchmark=optimum-inspired&renderer=pbr&renderer-experimental=1&terrain-scene=rocky-overview&dissolution=1&atmospheric-splats=1";
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await waitForBootStage(page, "demo:world-started", 60_000);

  await page.waitForFunction(
    () => {
      const bm = (window as any).__DVE_TERRAIN_BENCHMARK__;
      return bm && bm.sampleCount > 3;
    },
    { timeout: 30_000 },
  );

  const snapshot = await getLatestSnapshot(page);
  expect(snapshot).not.toBeNull();

  // URL override should enable these flags
  expect(snapshot!.flags).toContain("dissolution");
  expect(snapshot!.flags).toContain("atmosphericSplats");

  console.log("✓ URL override correctly enables dissolution flags");
  console.log("  Active flags:", snapshot!.flags.join(", "));
});
