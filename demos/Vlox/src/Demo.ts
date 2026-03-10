import InitClassicRenderer from "@divinevoxel/vlox-babylon/Init/Classic/InitDVEBRClassic";
import InitPBRRenderer from "@divinevoxel/vlox-babylon/Init/PBR/InitDVEBRPBR";
import CreateDisplayIndex from "@divinevoxel/vlox-babylon/Init/CreateDisplayIndex";

import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";

import { DVEVoxelData } from "@dvetesting/vlox/Data/VoxelData";
import { Textures } from "@dvetesting/vlox/Data/TextureData";
import { StartRenderer } from "@divinevoxel/vlox/Init/StartRenderer";
import { DebugGenMap } from "@divinevoxel/vlox-babylon/Debug/GenMap/DebugGenMap";

import { InitSkybox } from "@divinevoxel/vlox-babylon/Init/Skybox/InitSkybox";
import { Tools } from "@babylonjs/core/Misc/tools";
import { EngineSettings } from "@divinevoxel/vlox/Settings/EngineSettings";
import { getTerrainPhase0SettingsFromURL } from "./TerrainPhase0";
import { applyTerrainBenchmarkSceneFromURL } from "./TerrainBenchmarkScenes";
import { mountTerrainBenchmarkHUD } from "./TerrainBenchmarkHUD";
import { DecorativeFoliageOverlay } from "./DecorativeFoliageOverlay";
import { getBenchmarkAssets } from "./ImportedMaterialBenchmark";

function getNumericParam(
  params: URLSearchParams,
  key: string,
  fallback: number,
) {
  const value = params.get(key);
  if (value == null) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clampNumber(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export async function Demo() {
  (window as any).__DVE_BOOT_STAGE__ = "demo:start";
  const appContainer = document.createElement("div");
  appContainer.id = "render-canvas-container";
  const canvas = document.createElement("canvas");
  canvas.id = "render-canvas";

  appContainer.append(canvas);

  const halfThreads = Math.ceil((navigator.hardwareConcurrency - 3) / 2);
  const worldWorker = new Worker(
    new URL("./Contexts/World/", import.meta.url),
    {
      type: "module",
    }
  );

  const mesherWorkers: Worker[] = [];
  for (let i = 0; i < halfThreads; i++) {
    mesherWorkers.push(
      new Worker(new URL("./Contexts/Mesher/", import.meta.url), {
        type: "module",
      })
    );
  }
  const generatorWorkers: Worker[] = [];
  for (let i = 0; i < halfThreads; i++) {
    generatorWorkers.push(
      new Worker(new URL("./Contexts/Generator", import.meta.url), {
        type: "module",
      })
    );
  }

  let antialias = false;
  const engine = new Engine(canvas, antialias, {
    alpha: true,
    premultipliedAlpha: false,
  });
  engine.doNotHandleContextLost = true;
  engine.enableOfflineSupport = false;

  engine.setSize(window.innerWidth, window.innerHeight);
  let dirty = false;
  window.addEventListener("resize", function () {
    engine.resize();
    dirty = true;
  });

  const canvasResized = new ResizeObserver(() => {
    engine.resize();
    dirty = true;
  });
  canvasResized.observe(canvas!);
  const params = new URLSearchParams(
    new URL(window.location.href).searchParams
  );
  const scene = new Scene(engine);
  scene.clearColor.set(1, 1, 1, 0);
  const light = new HemisphericLight("", new Vector3(0, 0, 0), scene);
  light.specular.set(0, 0, 0);
  const camera = new FreeCamera("", new Vector3(-1, 64, -1), scene);

  camera.setTarget(new Vector3(8, 0, 8));
  camera.speed = 2;
  camera.maxZ = 500;
  camera.minZ = 0.01;
  camera.attachControl(canvas, true);
  camera.inertia = 0.2;
  scene.activeCamera = camera;
  const terrainPhase0Settings = getTerrainPhase0SettingsFromURL(
    new URL(window.location.href).searchParams
  );
  const isPBRBenchmarkPreset =
    terrainPhase0Settings.benchmarkPreset === "material-import" ||
    terrainPhase0Settings.benchmarkPreset === "pbr-premium" ||
    terrainPhase0Settings.benchmarkPreset === "pbr-surface-lod";
  const defaultTextureUpscale =
    terrainPhase0Settings.benchmarkPreset === "phase-4-geometry"
      ? 3
      : isPBRBenchmarkPreset
        ? 3
        : 1;
  const textureUpscale = clampNumber(
    Math.round(
      getNumericParam(
        params,
        "terrain-texture-upscale",
        defaultTextureUpscale,
      ),
    ),
    1,
    3,
  );
  const textureResolution = [
    16 * textureUpscale,
    16 * textureUpscale,
  ] as [number, number];
  const cameraFovDegrees = clampNumber(
    getNumericParam(
      params,
      "terrain-camera-fov",
      terrainPhase0Settings.benchmarkPreset === "phase-4-geometry"
        ? 62
        : terrainPhase0Settings.benchmarkPreset === "pbr-surface-lod"
          ? 58
          : terrainPhase0Settings.benchmarkPreset === "material-import"
            ? 62
          : terrainPhase0Settings.benchmarkPreset === "pbr-premium"
            ? 62
            : 70,
    ),
    42,
    90,
  );
  const benchmarkAssets = await getBenchmarkAssets(
    terrainPhase0Settings.benchmarkPreset
  );
  EngineSettings.syncSettings({
    rendererSettings: {
      textureSize: textureResolution,
    },
    terrain: terrainPhase0Settings,
  } as any);
  camera.fov = Tools.ToRadians(cameraFovDegrees);

  const requestedRendererMode =
    params.get("renderer") === "pbr" ||
    isPBRBenchmarkPreset
      ? "pbr"
      : "classic";
  const allowExperimentalPBR =
    params.get("renderer-experimental") === "1" ||
    params.get("renderer-experimental") === "true" ||
    isPBRBenchmarkPreset;
  const rendererMode =
    requestedRendererMode === "pbr" && allowExperimentalPBR ? "pbr" : "classic";

  if (requestedRendererMode === "pbr" && rendererMode !== "pbr") {
    console.warn(
      "DVE renderer mode: requested PBR, but falling back to classic. Add renderer-experimental=1 to force the current experimental PBR path."
    );
  }

  const renderer = await (rendererMode === "pbr"
    ? InitPBRRenderer({
        textureTypes: [],
        substances: [],
        scene: scene,
        textureData: benchmarkAssets.textures,
      })
    : InitClassicRenderer({
        textureTypes: [],
        substances: [],
        scene: scene,
        textureData: benchmarkAssets.textures,
      }));
  (window as any).__DVE_BOOT_STAGE__ = "demo:renderer-ready";
  (window as any).__DVE_SCENE__ = scene;
  (window as any).__DVE_BABYLON_RENDERER__ = renderer;

  /* const renderer = await InitDVErenderer({
    textureTypes: [],
    substances: [],
    scene: scene,
    textureData: Textures,
  }); */

  renderer.sceneOptions.levels.sunLevel = 1;

  const DVER = await StartRenderer({
    renderer,
    worldWorker,
    mesherWorkers,
    generatorWorkers,
    voxels: benchmarkAssets.voxels,
    memoryAndCPU: {
      useSharedMemory: false,
    },
    terrain: terrainPhase0Settings as any,
    getProgress: (progress) => {
      progress.onStartTask((task) => {
        (window as any).__DVE_START_RENDERER_PROGRESS__ = {
          ...(window as any).__DVE_START_RENDERER_PROGRESS__,
          task,
        };
      });
      progress.onUpdate((ratio, status) => {
        (window as any).__DVE_START_RENDERER_PROGRESS__ = {
          ...(window as any).__DVE_START_RENDERER_PROGRESS__,
          ratio,
          completedWorkItems: progress.compltedWorkItems,
          status,
        };
      });
    },
  });
  (window as any).__DVE_BOOT_STAGE__ = "demo:start-renderer-ready";

  (window as any).__DVE_TERRAIN_PHASE0__ = terrainPhase0Settings;
  (window as any).__DVE_TEXTURE_UPSCALE__ = textureUpscale;
  (window as any).__DVE_CAMERA_FOV_DEGREES__ = cameraFovDegrees;
  (window as any).__DVE_RENDERER_MODE__ = rendererMode;
  (window as any).__DVE_RENDERER_REQUESTED__ = requestedRendererMode;
  console.table(terrainPhase0Settings);
  console.info("DVE renderer mode:", rendererMode, "requested:", requestedRendererMode);

  if (rendererMode !== "pbr") {
    InitSkybox({
      renderer,
    });
  }
  const benchmarkScene = applyTerrainBenchmarkSceneFromURL(params, camera);
  const enableDisplayIndex =
    params.get("display-index") === "1" ||
    params.get("display-index") === "true";
  const enableDecorativeOverlay =
    rendererMode === "pbr" &&
    terrainPhase0Settings.benchmarkPreset !== "material-import" &&
    terrainPhase0Settings.benchmarkPreset !== "pbr-premium" &&
    terrainPhase0Settings.benchmarkPreset !== "pbr-surface-lod";
  await DecorativeFoliageOverlay.init(
    scene,
    benchmarkScene,
    enableDecorativeOverlay
  );

  scene.collisionsEnabled = false;
  const benchmarkHUD = mountTerrainBenchmarkHUD(appContainer, engine, scene, {
    terrainSettings: terrainPhase0Settings,
    benchmarkScene,
    rendererMode,
  });
  applyTerrainBenchmarkSceneFromURL(params, camera);
  (window as any).__DVE_BOOT_STAGE__ = "demo:hud-mounted";
  const demo = benchmarkScene.demo;
  if (params.get("debug-map")) {
    DVER.threads.world.runTask("enable-debug-map", []);
    const map = new DebugGenMap(DVER);
    map.init(camera.globalPosition, Vector3.Zero(), 0);
  }

  engine.runRenderLoop(() => {
    scene.render();
    benchmarkHUD.onFrame();
  });

  DVER.threads.generators.runTaskForAll("set-gen-type", demo);

  DVER.threads.world.runTask("start-world", []);
  (window as any).__DVE_BOOT_STAGE__ = "demo:world-started";

  if (enableDisplayIndex) {
    void CreateDisplayIndex(DVEVoxelData, (progress) => {
      progress.onStartTask((task) => {
        (window as any).__DVE_DISPLAY_INDEX_PROGRESS__ = {
          ...(window as any).__DVE_DISPLAY_INDEX_PROGRESS__,
          task,
        };
      });
      progress.onUpdate((ratio, status) => {
        (window as any).__DVE_DISPLAY_INDEX_PROGRESS__ = {
          ...(window as any).__DVE_DISPLAY_INDEX_PROGRESS__,
          ratio,
          completedWorkItems: progress.compltedWorkItems,
          status,
        };
      });
    })
      .then(() => {
        (window as any).__DVE_BOOT_STAGE__ = "demo:display-index-ready";
      })
      .catch((error) => {
        (window as any).__DVE_DISPLAY_INDEX_ERROR__ = error;
        console.error("DVE display index failed", error);
      });
  }

  return appContainer;
}
