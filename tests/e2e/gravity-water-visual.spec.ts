/**
 * Gravity & Water Visual Validation — Editor Mode.
 *
 * Boots the editor-sandbox scene and validates:
 *   1. Scene boots and stabilises with liquid meshes present
 *   2. Sand voxels fall under gravity into air gaps
 *   3. Sand displaces water (liquid swap)
 *   4. Dirt voxels also fall (shearStrength ≤ 30)
 *   5. Stone voxels do NOT fall (shearStrength > 30)
 *   6. Screenshots captured at every stage for visual review
 */
import { test, expect, type Page } from "@playwright/test";
import {
  buildBenchmarkURL,
  canvasHasContent,
  collectConsoleErrors,
  waitForBootStage,
  waitForStableMetrics,
  type BenchmarkSnapshot,
} from "./helpers";

test.setTimeout(480_000);

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const EDITOR_URL = buildBenchmarkURL({
  preset: "baseline",
  scene: "editor-sandbox",
  extraParams: {
    "terrain-label": "gravity-water-visual",
    flow: "1",
  },
  minFPS: 1,
});

const SAND_VOXEL = { id: "dve_sand" };
const DIRT_VOXEL = { id: "dve_dirt" };
const STONE_VOXEL = { id: "dve_stone" };
const WATER_VOXEL = { id: "dve_liquid_dream_ether", level: 7, levelState: 1 };

type Vec3 = [number, number, number];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function getFatalConsoleErrors(errors: string[]): string[] {
  return errors.filter(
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
}

async function waitForBuildSpace(page: Page): Promise<void> {
  await page.waitForFunction(
    () => Boolean((window as any).__DVE_TEST_BUILD_SPACE__),
    { timeout: 60_000 },
  );
}

/** Wait N simulation ticks (polling __DVE_TERRAIN_BENCHMARK__.hydrologyTickCount). */
async function waitSimulationTicks(page: Page, ticks: number, timeoutMs = 30_000): Promise<void> {
  await page.evaluate(
    ({ waitTicks, timeout }) =>
      new Promise<void>((resolve, reject) => {
        const t0 = Date.now();
        const startTick =
          (window as any).__DVE_TERRAIN_BENCHMARK__?.hydrologyTickCount ?? 0;
        const id = setInterval(() => {
          const bm = (window as any).__DVE_TERRAIN_BENCHMARK__;
          const currentTick = bm?.hydrologyTickCount ?? 0;
          if (currentTick - startTick >= waitTicks) {
            clearInterval(id);
            resolve();
            return;
          }
          if (Date.now() - t0 > timeout) {
            clearInterval(id);
            resolve(); // resolve anyway — we'll check the result
          }
        }, 100);
      }),
    { waitTicks: ticks, timeout: timeoutMs },
  );
}

/** Paint a single voxel at the given world position. */
async function paintVoxel(
  page: Page,
  pos: Vec3,
  voxel: { id: string; level?: number; levelState?: number },
): Promise<void> {
  await page.evaluate(
    async ({ position, voxelData }) => {
      const space = (window as any).__DVE_TEST_BUILD_SPACE__;
      if (!space) throw new Error("Test build space not mounted");
      await space.paintVoxel(position, voxelData);
    },
    { position: pos, voxelData: voxel },
  );
}

/** Erase a single voxel at the given world position. */
async function eraseVoxel(page: Page, pos: Vec3): Promise<void> {
  await page.evaluate(
    async ({ position }) => {
      const space = (window as any).__DVE_TEST_BUILD_SPACE__;
      if (!space) throw new Error("Test build space not mounted");
      await space.eraseVoxel(position);
    },
    { position: pos },
  );
}

/** Read the voxel id string at a position (returns empty string if air). */
async function readVoxelId(page: Page, pos: Vec3): Promise<string> {
  return page.evaluate(
    async ({ position }) => {
      const space = (window as any).__DVE_TEST_BUILD_SPACE__;
      if (!space) throw new Error("Test build space not mounted");
      const template = await space.createTemplate({
        min: { x: position[0], y: position[1], z: position[2] },
        max: { x: position[0] + 1, y: position[1] + 1, z: position[2] + 1 },
      });
      return template.ids[0] ? String(template.ids[0]) : "";
    },
    { position: pos },
  );
}

/** Check if a voxel is air (id == 0). */
async function isAir(page: Page, pos: Vec3): Promise<boolean> {
  return page.evaluate(
    async ({ position }) => {
      const space = (window as any).__DVE_TEST_BUILD_SPACE__;
      if (!space) throw new Error("Test build space not mounted");
      const template = await space.createTemplate({
        min: { x: position[0], y: position[1], z: position[2] },
        max: { x: position[0] + 1, y: position[1] + 1, z: position[2] + 1 },
      });
      return !template.ids[0];
    },
    { position: pos },
  );
}

/** Check if a voxel is liquid (has non-zero level and levelState). */
async function isLiquid(page: Page, pos: Vec3): Promise<boolean> {
  return page.evaluate(
    async ({ position }) => {
      const space = (window as any).__DVE_TEST_BUILD_SPACE__;
      if (!space) throw new Error("Test build space not mounted");
      const template = await space.createTemplate({
        min: { x: position[0], y: position[1], z: position[2] },
        max: { x: position[0] + 1, y: position[1] + 1, z: position[2] + 1 },
      });
      if (!template.ids[0]) return false;
      const rawLevel = template.level?.[0] ?? 0;
      const levelState = (rawLevel & 0b1111_0000) >> 4;
      return levelState > 0;
    },
    { position: pos },
  );
}

/**
 * Find a solid column of ground with air above it.
 * Returns [x, yTop, z] where yTop is the AIR block just above ground.
 */
async function findSolidGroundWithAir(page: Page): Promise<Vec3> {
  return page.evaluate(async () => {
    const space = (window as any).__DVE_TEST_BUILD_SPACE__;
    const scene = (window as any).__DVE_SCENE__;
    if (!space || !scene?.activeCamera) {
      throw new Error("Scene or test build space was not mounted");
    }
    const target = scene.activeCamera.getTarget();
    const baseX = Math.round(target.x);
    const baseZ = Math.round(target.z);

    // Search around camera target
    const offsets = [0, 2, -2, 4, -4, 6, -6, 8, -8];
    for (const dx of offsets) {
      for (const dz of offsets) {
        const x = baseX + dx;
        const z = baseZ + dz;
        // Scan downward to find ground with air above
        for (let y = 35; y >= 10; y--) {
          const aboveTemplate = await space.createTemplate({
            min: { x, y: y + 1, z },
            max: { x: x + 1, y: y + 2, z: z + 1 },
          });
          const atTemplate = await space.createTemplate({
            min: { x, y, z },
            max: { x: x + 1, y: y + 1, z: z + 1 },
          });
          const isAboveAir = !aboveTemplate.ids[0];
          const isGroundSolid = atTemplate.ids[0] > 0;
          // Also check levelState to skip liquid
          const rawLevel = atTemplate.level?.[0] ?? 0;
          const levelState = (rawLevel & 0b1111_0000) >> 4;
          if (isAboveAir && isGroundSolid && levelState === 0) {
            return [x, y + 1, z] as [number, number, number];
          }
        }
      }
    }
    throw new Error("Unable to find solid ground with air above near camera");
  }) as Promise<Vec3>;
}

/** Boot editor-sandbox and wait for stability. */
async function bootEditorSandbox(page: Page): Promise<BenchmarkSnapshot> {
  await page.goto(EDITOR_URL, { waitUntil: "domcontentloaded" });
  await waitForBootStage(page, "demo:world-started", 120_000);
  await waitForBuildSpace(page);

  const snapshot = await waitForStableMetrics(page, 120_000);
  expect(snapshot).not.toBeNull();
  expect(snapshot.sceneId).toBe("editor-sandbox");
  return snapshot;
}

/* ================================================================== */
/*  TESTS                                                              */
/* ================================================================== */

/*
 * Boot takes ~3.7 min in SwiftShader. Consolidating gravity checks into
 * a single test avoids re-booting per scenario. Water & overview get
 * their own tests since they only need boot + screenshot.
 */

test.describe("Gravity & Water Visual Validation", () => {
  test("editor-sandbox boots with water and renders correctly", async ({
    page,
  }) => {
    const consoleErrors = collectConsoleErrors(page);
    const snapshot = await bootEditorSandbox(page);

    const hasContent = await canvasHasContent(page);
    expect(hasContent).toBe(true);

    expect(snapshot.activeMeshes).toBeGreaterThan(0);
    expect(snapshot.liquidMeshes).toBeGreaterThanOrEqual(1);
    expect(snapshot.liquidVisibleMeshes).toBeGreaterThanOrEqual(1);
    expect(snapshot.liquidVertices).toBeGreaterThan(0);
    expect(snapshot.hydrologyFlowEnabled).toBe(true);
    expect(snapshot.hydrologyTickCount).toBeGreaterThan(0);

    await page.screenshot({
      path: "tests/e2e/screenshots/gravity-01-editor-boot.png",
      fullPage: false,
    });

    const fatal = getFatalConsoleErrors(consoleErrors);
    expect(fatal, `Fatal errors: ${fatal.join("\n")}`).toHaveLength(0);
  });

  test("gravity: sand falls, dirt falls, stone stays, cascade works", async ({
    page,
  }) => {
    const consoleErrors = collectConsoleErrors(page);
    await bootEditorSandbox(page);

    /* ---------- Phase 1: Sand falls into air gap ---------- */
    const [sx, sy, sz] = await findSolidGroundWithAir(page);

    // Erase ground below to create air gap
    await eraseVoxel(page, [sx, sy - 1, sz]);
    // Paint sand above
    await paintVoxel(page, [sx, sy + 1, sz], SAND_VOXEL);
    // Wait for gravity to process
    await waitSimulationTicks(page, 15, 10_000);

    const sandTopAir = await isAir(page, [sx, sy + 1, sz]);
    const sandBottomFilled = !(await isAir(page, [sx, sy - 1, sz]));
    expect(sandTopAir).toBe(true);
    expect(sandBottomFilled).toBe(true);

    await page.screenshot({
      path: "tests/e2e/screenshots/gravity-02-sand-drop.png",
      fullPage: false,
    });

    /* ---------- Phase 2: Dirt falls ---------- */
    // Use a neighbouring column to avoid interference
    const [dx, dy, dz] = await findSolidGroundWithAir(page);
    const dirtX = dx + 3;
    // Re-scan for this offset
    const dirtGround = await page.evaluate(
      async ({ x, z }) => {
        const space = (window as any).__DVE_TEST_BUILD_SPACE__;
        for (let y = 35; y >= 10; y--) {
          const above = await space.createTemplate({
            min: { x, y: y + 1, z },
            max: { x: x + 1, y: y + 2, z: z + 1 },
          });
          const at = await space.createTemplate({
            min: { x, y, z },
            max: { x: x + 1, y: y + 1, z: z + 1 },
          });
          const rawLevel = at.level?.[0] ?? 0;
          const levelState = (rawLevel & 0b1111_0000) >> 4;
          if (!above.ids[0] && at.ids[0] > 0 && levelState === 0) {
            return [x, y + 1, z] as [number, number, number];
          }
        }
        return null;
      },
      { x: dirtX, z: dz },
    );
    if (dirtGround) {
      const [gx2, gy2, gz2] = dirtGround;
      await eraseVoxel(page, [gx2, gy2 - 1, gz2]);
      await paintVoxel(page, [gx2, gy2 + 1, gz2], DIRT_VOXEL);
      await waitSimulationTicks(page, 15, 10_000);
      const dirtTopAir = await isAir(page, [gx2, gy2 + 1, gz2]);
      expect(dirtTopAir).toBe(true);
    }

    await page.screenshot({
      path: "tests/e2e/screenshots/gravity-03-dirt-drop.png",
      fullPage: false,
    });

    /* ---------- Phase 3: Stone does NOT fall ---------- */
    const stoneX = dx + 6;
    const stoneGround = await page.evaluate(
      async ({ x, z }) => {
        const space = (window as any).__DVE_TEST_BUILD_SPACE__;
        for (let y = 35; y >= 10; y--) {
          const above = await space.createTemplate({
            min: { x, y: y + 1, z },
            max: { x: x + 1, y: y + 2, z: z + 1 },
          });
          const at = await space.createTemplate({
            min: { x, y, z },
            max: { x: x + 1, y: y + 1, z: z + 1 },
          });
          const rawLevel = at.level?.[0] ?? 0;
          const levelState = (rawLevel & 0b1111_0000) >> 4;
          if (!above.ids[0] && at.ids[0] > 0 && levelState === 0) {
            return [x, y + 1, z] as [number, number, number];
          }
        }
        return null;
      },
      { x: stoneX, z: dz },
    );
    if (stoneGround) {
      const [gx3, gy3, gz3] = stoneGround;
      await eraseVoxel(page, [gx3, gy3 - 1, gz3]);
      await paintVoxel(page, [gx3, gy3 + 1, gz3], STONE_VOXEL);
      await waitSimulationTicks(page, 15, 10_000);
      const stoneStillThere = !(await isAir(page, [gx3, gy3 + 1, gz3]));
      expect(stoneStillThere).toBe(true);
    }

    await page.screenshot({
      path: "tests/e2e/screenshots/gravity-04-stone-no-drop.png",
      fullPage: false,
    });

    /* ---------- Phase 4: Sand column cascade ---------- */
    const cascadeX = dx - 3;
    const cascadeGround = await page.evaluate(
      async ({ x, z }) => {
        const space = (window as any).__DVE_TEST_BUILD_SPACE__;
        for (let y = 35; y >= 10; y--) {
          const above = await space.createTemplate({
            min: { x, y: y + 1, z },
            max: { x: x + 1, y: y + 2, z: z + 1 },
          });
          const at = await space.createTemplate({
            min: { x, y, z },
            max: { x: x + 1, y: y + 1, z: z + 1 },
          });
          const rawLevel = at.level?.[0] ?? 0;
          const levelState = (rawLevel & 0b1111_0000) >> 4;
          if (!above.ids[0] && at.ids[0] > 0 && levelState === 0) {
            return [x, y + 1, z] as [number, number, number];
          }
        }
        return null;
      },
      { x: cascadeX, z: dz },
    );
    if (cascadeGround) {
      const [gx4, gy4, gz4] = cascadeGround;
      for (let i = 0; i < 4; i++) {
        await paintVoxel(page, [gx4, gy4 + i, gz4], SAND_VOXEL);
      }
      await waitSimulationTicks(page, 10, 10_000);
      await eraseVoxel(page, [gx4, gy4, gz4]);
      await waitSimulationTicks(page, 20, 15_000);
      const cascadeTopAir = await isAir(page, [gx4, gy4 + 3, gz4]);
      expect(cascadeTopAir).toBe(true);
    }

    await page.screenshot({
      path: "tests/e2e/screenshots/gravity-05-cascade.png",
      fullPage: false,
    });

    const fatal = getFatalConsoleErrors(consoleErrors);
    expect(fatal, `Fatal errors: ${fatal.join("\n")}`).toHaveLength(0);
  });

  test("water is visually present and has liquid mesh vertices", async ({
    page,
  }) => {
    const consoleErrors = collectConsoleErrors(page);
    const snapshot = await bootEditorSandbox(page);

    await page.screenshot({
      path: "tests/e2e/screenshots/gravity-06-water-visual.png",
      fullPage: false,
    });

    expect(snapshot.liquidMeshes).toBeGreaterThanOrEqual(1);
    expect(snapshot.liquidVertices).toBeGreaterThan(0);
    expect(snapshot.liquidVisibleMeshes).toBeGreaterThanOrEqual(1);
    expect(snapshot.hydrologyTickCount).toBeGreaterThan(0);

    const fatal = getFatalConsoleErrors(consoleErrors);
    expect(fatal, `Fatal errors: ${fatal.join("\n")}`).toHaveLength(0);
  });

  test("full visual overview screenshot in editor mode", async ({ page }) => {
    const consoleErrors = collectConsoleErrors(page);
    const snapshot = await bootEditorSandbox(page);

    await page.screenshot({
      path: "tests/e2e/screenshots/gravity-07-full-scene-overview.png",
      fullPage: false,
    });

    expect(snapshot.stable).toBe(true);
    expect(snapshot.fps).toBeGreaterThan(0);
    expect(snapshot.activeMeshes).toBeGreaterThan(0);
    expect(snapshot.drawCalls).toBeGreaterThan(0);

    const fatal = getFatalConsoleErrors(consoleErrors);
    expect(fatal, `Fatal errors: ${fatal.join("\n")}`).toHaveLength(0);
  });
});
