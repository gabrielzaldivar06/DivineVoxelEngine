import { expect, test, type Page } from "@playwright/test";
import {
  buildBenchmarkURL,
  canvasHasContent,
  collectConsoleErrors,
  waitForStableMetrics,
} from "./helpers";

test.setTimeout(180_000);

const WATER_VOXEL = {
  id: "dve_liquid_dream_ether",
  level: 7,
  levelState: 1,
};

const LIQUID_TEST_URL = buildBenchmarkURL({
  preset: "baseline",
  scene: "sunlit-beach",
  extraParams: {
    "terrain-label": "liquid-paint-regression",
  },
  minFPS: 1,
});

type Vec3 = [number, number, number];

type Bounds = {
  min: { x: number; y: number; z: number };
  max: { x: number; y: number; z: number };
};

type TemplateSnapshot = {
  nonAir: Array<{
    id: number;
    level: number;
    levelState: number;
  }>;
};

async function waitForBuildSpace(page: Page) {
  await page.waitForFunction(
    () => Boolean((window as any).__DVE_TEST_BUILD_SPACE__),
    { timeout: 60_000 },
  );
}

function getFatalConsoleErrors(errors: string[]) {
  return errors.filter(
    (error) =>
      !error.includes("SharedArrayBuffer") &&
      !error.includes("Cross-Origin") &&
      !error.includes("DevTools") &&
      !error.includes("404") &&
      !error.includes("Event") &&
      !error.includes("GPU stall") &&
      !error.includes("Could not load texture") &&
      !error.includes("detached or out-of-bounds ArrayBuffer"),
  );
}

async function getLiquidVertices(page: Page) {
  return page.evaluate(
    () => (window as any).__DVE_TERRAIN_BENCHMARK__?.liquidVertices ?? 0,
  );
}

async function readTemplateSnapshot(page: Page, bounds: Bounds): Promise<TemplateSnapshot> {
  return page.evaluate(async (inputBounds) => {
    const space = (window as any).__DVE_TEST_BUILD_SPACE__;
    if (!space) throw new Error("Test build space was not mounted");

    const template = await space.createTemplate(inputBounds);
    const nonAir = Array.from(template.ids)
      .map((id: number, index: number) => {
        if (!id) return null;
        const rawLevel = template.level[index] as number;
        return {
          id,
          level: rawLevel & 0b0000_1111,
          levelState: (rawLevel & 0b1111_0000) >> 4,
        };
      })
      .filter(Boolean);

    return { nonAir };
  }, bounds) as Promise<TemplateSnapshot>;
}

async function findDryPatch(page: Page, width: number, depth: number): Promise<Vec3> {
  return page.evaluate(async ({ patchWidth, patchDepth }) => {
    const space = (window as any).__DVE_TEST_BUILD_SPACE__;
    const scene = (window as any).__DVE_SCENE__;
    if (!space || !scene?.activeCamera) {
      throw new Error("Scene or test build space was not mounted");
    }

    const target = scene.activeCamera.getTarget();
    const baseX = Math.round(target.x);
    const baseY = Math.round(target.y);
    const baseZ = Math.round(target.z);
    const offsets = [0, 4, -4, 8, -8, 12, -12, 16, -16];

    for (let y = baseY + 4; y >= Math.max(6, baseY - 6); y--) {
      for (const dx of offsets) {
        for (const dz of offsets) {
          const x = baseX + dx;
          const z = baseZ + dz;

          const top = await space.createTemplate({
            min: { x, y, z },
            max: { x: x + patchWidth, y: y + 1, z: z + patchDepth },
          });
          if (!Array.from(top.ids).every((id: number) => id === 0)) continue;

          const bottom = await space.createTemplate({
            min: { x, y: y - 1, z },
            max: { x: x + patchWidth, y, z: z + patchDepth },
          });
          if (!Array.from(bottom.ids).every((id: number) => id > 0)) continue;

          return [x, y, z] as [number, number, number];
        }
      }
    }

    throw new Error("Unable to find a dry flat patch near the camera target");
  }, { patchWidth: width, patchDepth: depth }) as Promise<Vec3>;
}

async function paintLiquidTemplate(page: Page, origin: Vec3, size: number) {
  await page.evaluate(
    async ({ targetOrigin, targetSize, waterVoxel }) => {
      const space = (window as any).__DVE_TEST_BUILD_SPACE__;
      if (!space) throw new Error("Test build space was not mounted");

      await space.paintTemplate(targetOrigin, {
        type: "shape",
        bounds: { x: targetSize, y: 1, z: targetSize },
        fillMode: "full",
        fillVoxel: waterVoxel,
        faceVoxel: waterVoxel,
        edgeVoxel: waterVoxel,
        pointVoxel: waterVoxel,
        shapeSelection: {
          type: "box-shape",
          origin: { x: 0, y: 0, z: 0 },
          bounds: { x: targetSize, y: 1, z: targetSize },
          width: targetSize,
          height: 1,
          depth: targetSize,
        },
      });
    },
    {
      targetOrigin: origin,
      targetSize: size,
      waterVoxel: WATER_VOXEL,
    },
  );
}

async function paintLiquidPath(page: Page, start: Vec3, end: Vec3) {
  await page.evaluate(
    async ({ pathStart, pathEnd, waterVoxel }) => {
      const space = (window as any).__DVE_TEST_BUILD_SPACE__;
      if (!space) throw new Error("Test build space was not mounted");

      await space.paintPath([0, 0, 0], {
        segments: [
          {
            start: pathStart,
            end: pathEnd,
            voxel: waterVoxel,
          },
        ],
      });
    },
    {
      pathStart: start,
      pathEnd: end,
      waterVoxel: WATER_VOXEL,
    },
  );
}

async function bootStableLiquidScene(page: Page) {
  await page.goto(LIQUID_TEST_URL, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () => Boolean((window as any).__DVE_TERRAIN_BENCHMARK__),
    { timeout: 60_000 },
  );
  await waitForBuildSpace(page);

  const snapshot = await waitForStableMetrics(page, 120_000);
  expect(snapshot).not.toBeNull();
  expect(snapshot.sceneId).toBe("sunlit-beach");
  expect(snapshot.liquidVertices).toBeGreaterThan(0);

  const hasContent = await canvasHasContent(page);
  expect(hasContent).toBe(true);
}

test("paintTemplate keeps liquid metadata and captures visual state", async ({ page }) => {
  const consoleErrors = collectConsoleErrors(page);

  await bootStableLiquidScene(page);

  const templateSize = 5;
  const dryPatch = await findDryPatch(page, templateSize, templateSize);
  const templateOrigin: Vec3 = [dryPatch[0], dryPatch[1] - 1, dryPatch[2]];

  await paintLiquidTemplate(page, templateOrigin, templateSize);

  const templateSnapshot = await readTemplateSnapshot(page, {
    min: { x: templateOrigin[0], y: templateOrigin[1], z: templateOrigin[2] },
    max: {
      x: templateOrigin[0] + templateSize,
      y: templateOrigin[1] + 1,
      z: templateOrigin[2] + templateSize,
    },
  });

  expect(templateSnapshot.nonAir).toHaveLength(templateSize * templateSize);
  for (const voxel of templateSnapshot.nonAir) {
    expect(voxel.id).toBeGreaterThan(0);
    expect(voxel.level).toBe(7);
    expect(voxel.levelState).toBe(1);
  }

  expect(await canvasHasContent(page)).toBe(true);

  await page.screenshot({
    path: "tests/e2e/screenshots/liquid-template-regression-sunlit-beach.png",
    fullPage: false,
  });

  const fatalErrors = getFatalConsoleErrors(consoleErrors);
  expect(fatalErrors, `Fatal errors: ${fatalErrors.join("\n")}`).toHaveLength(0);
});

test("paintPath keeps liquid metadata and captures visual state", async ({ page }) => {
  const consoleErrors = collectConsoleErrors(page);

  await bootStableLiquidScene(page);

  const pathLength = 9;
  const dryPatch = await findDryPatch(page, pathLength, 1);
  const pathStart: Vec3 = [dryPatch[0], dryPatch[1] - 1, dryPatch[2]];
  const pathEnd: Vec3 = [
    pathStart[0] + pathLength - 1,
    pathStart[1],
    pathStart[2],
  ];

  await paintLiquidPath(page, pathStart, pathEnd);

  const pathSnapshot = await readTemplateSnapshot(page, {
    min: { x: pathStart[0], y: pathStart[1], z: pathStart[2] },
    max: { x: pathEnd[0] + 1, y: pathEnd[1] + 1, z: pathEnd[2] + 1 },
  });

  expect(pathSnapshot.nonAir.length).toBeGreaterThanOrEqual(pathLength);
  for (const voxel of pathSnapshot.nonAir) {
    expect(voxel.id).toBeGreaterThan(0);
    expect(voxel.level).toBe(7);
    expect(voxel.levelState).toBe(1);
  }

  expect(await canvasHasContent(page)).toBe(true);

  await page.screenshot({
    path: "tests/e2e/screenshots/liquid-path-regression-sunlit-beach.png",
    fullPage: false,
  });

  const fatalErrors = getFatalConsoleErrors(consoleErrors);
  expect(fatalErrors, `Fatal errors: ${fatalErrors.join("\n")}`).toHaveLength(0);
});