import InitClassicRenderer from "@divinevoxel/vlox-babylon/Init/Classic/InitDVEBRClassic";
import InitPBRRenderer from "@divinevoxel/vlox-babylon/Init/PBR/InitDVEBRPBR";
import CreateDisplayIndex from "@divinevoxel/vlox-babylon/Init/CreateDisplayIndex";

import { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import { PointLight } from "@babylonjs/core/Lights/pointLight";
import type { FreeCameraMouseInput } from "@babylonjs/core";

import { DVEVoxelData } from "@dvetesting/vlox/Data/VoxelData";
import { Textures } from "@dvetesting/vlox/Data/TextureData";
import type { TextureData } from "@divinevoxel/vlox/Textures/Texture.types";
import { StartRenderer } from "@divinevoxel/vlox/Init/StartRenderer";
import { DebugGenMap } from "@divinevoxel/vlox-babylon/Debug/GenMap/DebugGenMap";

import { InitSkybox } from "@divinevoxel/vlox-babylon/Init/Skybox/InitSkybox";
import { Tools } from "@babylonjs/core/Misc/tools";
import { EngineSettings } from "@divinevoxel/vlox/Settings/EngineSettings";
import { VoxelBuildSpace } from "@divinevoxel/vlox/Builder/VoxelBuildSpace";
import { getTerrainPhase0SettingsFromURL } from "./TerrainPhase0";
import { applyTerrainBenchmarkSceneFromURL } from "./TerrainBenchmarkScenes";
import { mountTerrainBenchmarkHUD } from "./TerrainBenchmarkHUD";
import { DecorativeFoliageOverlay } from "./DecorativeFoliageOverlay";
import { getBenchmarkAssets, getImportedMaterialSourceRoot } from "./ImportedMaterialBenchmark";
import { mountImportedMaterialsPanel } from "./ImportedMaterialsPanel";
import { mountVoxelGameplayEditor } from "./VoxelGameplayEditor";

// Touch this file so the demo webpack watcher picks up rebuilt package output.
// Latest touch after coastline mesher damping update.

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

function getBooleanParam(
  params: URLSearchParams,
  key: string,
  fallback: boolean,
) {
  const value = params.get(key);
  if (value == null) return fallback;
  if (value === "1" || value === "true") return true;
  if (value === "0" || value === "false") return false;
  return fallback;
}

const WATER_DEBUG_MODES = new Set([
  "off",
  "ownership",
  "composition",
  "hybrid-base",
  "hybrid-dynamic",
  "hybrid-flow",
  "bridge-raw",
  "context",
  "conflict",
]);

function getWaterDebugMode(params: URLSearchParams) {
  const requested = (params.get("water-debug") || "off").trim().toLowerCase();
  return WATER_DEBUG_MODES.has(requested) ? requested : "off";
}

function remapTextureAssetRoot(
  textures: TextureData[],
  textureAssetRoot: string,
) {
  return textures.map((texture) => {
    const next: TextureData = {
      ...texture,
      ...(texture.base64 || texture.path ? {} : { basePath: textureAssetRoot }),
    };

    if (!texture.variations?.length) {
      return next;
    }

    next.variations = texture.variations.map((variation) => {
      if (typeof variation === "string") {
        return variation;
      }

      return {
        ...variation,
        ...(variation.base64 || variation.path
          ? {}
          : { basePath: textureAssetRoot }),
      };
    });
    return next;
  });
}

type StartupWorldConfig = {
  initialLoad: {
    renderRadius: number;
    generationRadius: number;
    maxRadius: number;
  };
  streaming: {
    renderRadius: number;
    generationRadius: number;
    maxRadius: number;
  };
};

function getStartupWorldConfig(
  benchmarkSceneId: string,
  benchmarkPreset: string,
): StartupWorldConfig {
  const baseStreaming = {
    renderRadius: 150,
    generationRadius: 250,
    maxRadius: 300,
  };

  if (benchmarkSceneId === "island") {
    return {
      initialLoad: {
        renderRadius: benchmarkPreset === "definitivo" ? 88 : 96,
        generationRadius: benchmarkPreset === "definitivo" ? 120 : 128,
        maxRadius: benchmarkPreset === "definitivo" ? 160 : 176,
      },
      streaming: baseStreaming,
    };
  }

  if (benchmarkSceneId === "editor-sandbox") {
    return {
      initialLoad: {
        renderRadius: 88,
        generationRadius: 120,
        maxRadius: 160,
      },
      streaming: baseStreaming,
    };
  }

  if (
    benchmarkSceneId === "hydrology-well-fill" ||
    benchmarkSceneId === "hydrology-dam-break" ||
    benchmarkSceneId === "hydrology-cave-flood" ||
    benchmarkSceneId === "hydrology-mls-mpm-showcase"
  ) {
    return {
      initialLoad: {
        renderRadius: 96,
        generationRadius: 128,
        maxRadius: 160,
      },
      streaming: {
        renderRadius: 112,
        generationRadius: 160,
        maxRadius: 208,
      },
    };
  }

  return {
    initialLoad: {
      renderRadius: 112,
      generationRadius: 160,
      maxRadius: 208,
    },
    streaming: baseStreaming,
  };
}

export async function Demo() {
  (window as any).__DVE_BOOT_STAGE__ = "demo:start";
  const appContainer = document.createElement("div");
  appContainer.id = "render-canvas-container";
  const canvas = document.createElement("canvas");
  canvas.id = "render-canvas";
  canvas.tabIndex = 0;
  canvas.style.outline = "none";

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
  const requestedBenchmarkSceneId = params.get("terrain-scene") || "rocky-overview";
  const editableSceneIds = new Set([
    "hydrology-well-fill",
    "hydrology-dam-break",
    "hydrology-cave-flood",
    "hydrology-waterfall-containment",
    "hydrology-mls-mpm-showcase",
  ]);
  const hydrologySceneIds = new Set([
    "hydrology-well-fill",
    "hydrology-dam-break",
    "hydrology-cave-flood",
    "hydrology-waterfall-containment",
    "hydrology-mls-mpm-showcase",
  ]);
  const terrainPhase0Settings = getTerrainPhase0SettingsFromURL(
    new URL(window.location.href).searchParams
  );
  const enableHydrologyFlow =
    terrainPhase0Settings.benchmarkPreset !== "off" ||
    hydrologySceneIds.has(requestedBenchmarkSceneId) ||
    requestedBenchmarkSceneId === "editor-sandbox" ||
    getBooleanParam(params, "flow", false);
  const scene = new Scene(engine);
  scene.clearColor.set(1, 1, 1, 0);
  // direction=(0,1,0): sky hemisphere points up (BabylonJS convention).
  // (0,0,0) is invalid and produces undefined lighting behaviour.
  // groundColor provides ambient fill for downward-facing surfaces.
  const light = new HemisphericLight("", new Vector3(0, 1, 0), scene);
  light.specular.set(0, 0, 0);
  light.groundColor.set(0.3, 0.32, 0.36);
  const camera = new FreeCamera("", new Vector3(-1, 64, -1), scene);
  const mouse = camera.inputs.attached.mouse as FreeCameraMouseInput | undefined;
  if (mouse) {
    mouse.buttons = [2];
  }

  camera.setTarget(new Vector3(8, 0, 8));
  camera.speed = 2;
  camera.maxZ = 500;
  camera.minZ = 0.01;
  camera.attachControl(canvas, true);
  canvas.focus();
  camera.inertia = 0.2;
  scene.activeCamera = camera;
  const isOptimumInspired =
    terrainPhase0Settings.benchmarkPreset === "optimum-inspired";
  const isUniversalisInspired =
    terrainPhase0Settings.benchmarkPreset === "universalis-inspired";
  const isDefinitivo =
    terrainPhase0Settings.benchmarkPreset === "definitivo";
  const isPBRBenchmarkPreset =
    terrainPhase0Settings.benchmarkPreset === "material-import" ||
    isOptimumInspired ||
    isUniversalisInspired ||
    isDefinitivo ||
    terrainPhase0Settings.benchmarkPreset === "pbr-premium" ||
    terrainPhase0Settings.benchmarkPreset === "pbr-premium-v2" ||
    terrainPhase0Settings.benchmarkPreset === "pbr-surface-lod";
  const textureUpscale = clampNumber(
    Math.round(
      getNumericParam(
        params,
        "terrain-texture-upscale",
        terrainPhase0Settings.defaultTextureUpscale,
      ),
    ),
    1,
    5,
  );
  const textureResolution = [
    16 * textureUpscale,
    16 * textureUpscale,
  ] as [number, number];
  const textureAssetRoot =
    textureUpscale > 1
      ? `assets/textures-upscaled/x${textureUpscale}`
      : "assets/textures";
  const sharpTextureSampling = getBooleanParam(
    params,
    "terrain-sharp-textures",
    terrainPhase0Settings.defaultSharpTextureSampling && textureUpscale > 1,
  );
  const cameraFovDegrees = clampNumber(
    getNumericParam(
      params,
      "terrain-camera-fov",
      terrainPhase0Settings.defaultCameraFov,
    ),
    42,
    90,
  );
  const useImportedBenchmarkAssets = !(
    requestedBenchmarkSceneId === "island" &&
    terrainPhase0Settings.benchmarkPreset === "definitivo"
  );
  const assetBenchmarkPreset = useImportedBenchmarkAssets
    ? terrainPhase0Settings.benchmarkPreset
    : "off";
  const benchmarkAssets = await getBenchmarkAssets(
    assetBenchmarkPreset,
    textureUpscale,
  );
  const benchmarkTextures = remapTextureAssetRoot(
    benchmarkAssets.textures,
    textureAssetRoot,
  );
  (terrainPhase0Settings as any).seaLevel = 30;
  EngineSettings.syncSettings({
    rendererSettings: {
      textureSize: textureResolution,
      sharpTextureSampling,
    },
    propagation: {
      flowEnabled: enableHydrologyFlow,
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
  const allowUnsafeHydrologyPBR =
    params.get("unsafe-hydrology-pbr") === "1" ||
    params.get("unsafe-hydrology-pbr") === "true";
  const shouldForceStableEditableRenderer =
    editableSceneIds.has(requestedBenchmarkSceneId) &&
    requestedRendererMode === "pbr" &&
    !allowUnsafeHydrologyPBR;
  const rendererMode =
    requestedRendererMode === "pbr" &&
    allowExperimentalPBR &&
    !shouldForceStableEditableRenderer
      ? "pbr"
      : "classic";
  const waterDebugMode = getWaterDebugMode(params);
  const waterDebugOpacity = clampNumber(
    getNumericParam(params, "water-debug-opacity", 0.92),
    0,
    1,
  );

  scene.metadata = {
    ...(scene.metadata || {}),
    dveWaterDebugMode: waterDebugMode,
    dveWaterDebugOpacity: waterDebugOpacity,
  };
  (window as any).__DVE_WATER_DEBUG__ = {
    mode: waterDebugMode,
    opacity: waterDebugOpacity,
    availableModes: [...WATER_DEBUG_MODES],
  };

  if (requestedRendererMode === "pbr" && rendererMode !== "pbr") {
    console.warn(
      shouldForceStableEditableRenderer
        ? "DVE renderer mode: editable benchmark scenes force classic renderer because the current experimental PBR path can fail to render editable terrain. Add unsafe-hydrology-pbr=1 to bypass this safeguard."
        : "DVE renderer mode: requested PBR, but falling back to classic. Add renderer-experimental=1 to force the current experimental PBR path."
    );
  }

  const renderer = await (rendererMode === "pbr"
    ? InitPBRRenderer({
        textureTypes: [],
        substances: [],
        scene: scene,
        textureData: benchmarkTextures,
      })
    : InitClassicRenderer({
        textureTypes: [],
        substances: [],
        scene: scene,
        textureData: benchmarkTextures,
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
  (window as any).__DVE_TEST_BUILD_SPACE__ = new VoxelBuildSpace(DVER, {
    origin: { x: 0, y: 0, z: 0 },
    direction: { x: 0, y: 0, z: 1 },
    length: 160,
  });

  (window as any).__DVE_TERRAIN_PHASE0__ = terrainPhase0Settings;
  (window as any).__DVE_TEXTURE_UPSCALE__ = textureUpscale;
  (window as any).__DVE_TEXTURE_ASSET_ROOT__ = textureAssetRoot;
  (window as any).__DVE_SHARP_TEXTURE_SAMPLING__ = sharpTextureSampling;
  (window as any).__DVE_CAMERA_FOV_DEGREES__ = cameraFovDegrees;
  (window as any).__DVE_RENDERER_MODE__ = rendererMode;
  (window as any).__DVE_RENDERER_REQUESTED__ = requestedRendererMode;
  (window as any).__DVE_RENDERER_FALLBACK_REASON__ =
    shouldForceStableEditableRenderer ? "editable-scene-stable-renderer" : null;
  (window as any).__DVE_WATER_DEBUG_MODE__ = waterDebugMode;
  (window as any).__DVE_WATER_DEBUG_OPACITY__ = waterDebugOpacity;
  console.table(terrainPhase0Settings);
  console.info("DVE renderer mode:", rendererMode, "requested:", requestedRendererMode);
  if (waterDebugMode !== "off") {
    console.info(
      "DVE water debug mode:",
      waterDebugMode,
      "opacity:",
      waterDebugOpacity,
    );
  }

  const benchmarkScene = applyTerrainBenchmarkSceneFromURL(params, camera);
  const startupWorldConfig = getStartupWorldConfig(
    benchmarkScene.id,
    String(terrainPhase0Settings.benchmarkPreset || "off"),
  );
  if (benchmarkScene.id !== "material-showcase") {
    InitSkybox({
      renderer,
    });
  }
  if (benchmarkScene.id === "material-showcase") {
    scene.metadata = {
      ...(scene.metadata || {}),
      disableMeshCulling: true,
    };
    scene.fogEnabled = false;
    scene.fogMode = Scene.FOGMODE_NONE;
    scene.clearColor.set(0.1, 0.11, 0.13, 1);
    scene.ambientColor.set(0.42, 0.44, 0.48);
    light.direction.set(0.25, 1, -0.2);
    light.intensity = 1.35;
    for (const mesh of scene.meshes) {
      if (mesh.name === "skyBox") {
        mesh.setEnabled(false);
        mesh.isVisible = false;
      }
    }
    for (const particleSystem of [...scene.particleSystems]) {
      particleSystem.stop();
      particleSystem.dispose(false);
    }
    const showcaseLight = new PointLight(
      "material-showcase-key",
      new Vector3(
        benchmarkScene.cameraTarget[0] + 10,
        benchmarkScene.cameraTarget[1] + 18,
        benchmarkScene.cameraTarget[2] - 14
      ),
      scene
    );
    showcaseLight.intensity = 3.2;
    showcaseLight.range = 120;
    const fillLight = new PointLight(
      "material-showcase-fill",
      new Vector3(
        benchmarkScene.cameraTarget[0] - 16,
        benchmarkScene.cameraTarget[1] + 10,
        benchmarkScene.cameraTarget[2] + 18
      ),
      scene
    );
    fillLight.intensity = 1.45;
    fillLight.range = 96;
  }
  const enableDisplayIndex =
    params.get("display-index") === "1" ||
    params.get("display-index") === "true";
  const enableDecorativeOverlay =
    false &&
    rendererMode === "pbr" &&
    benchmarkScene.id !== "material-showcase" &&
    terrainPhase0Settings.benchmarkPreset !== "material-import" &&
    terrainPhase0Settings.benchmarkPreset !== "optimum-inspired" &&
    terrainPhase0Settings.benchmarkPreset !== "universalis-inspired" &&
    terrainPhase0Settings.benchmarkPreset !== "pbr-premium" &&
    terrainPhase0Settings.benchmarkPreset !== "pbr-premium-v2" &&
    terrainPhase0Settings.benchmarkPreset !== "pbr-surface-lod" &&
    terrainPhase0Settings.benchmarkPreset !== "definitivo";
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
    worldThread: DVER.threads.world,
    flowEnabled: enableHydrologyFlow,
  });
  applyTerrainBenchmarkSceneFromURL(params, camera);

  if (isPBRBenchmarkPreset) {
    const presetsWithImportedMaps = [
      "material-import",
      "optimum-inspired",
      "universalis-inspired",
      "pbr-premium-v2",
      "definitivo",
    ];
    mountImportedMaterialsPanel(appContainer, {
      preset: String(terrainPhase0Settings.benchmarkPreset || "off"),
      hasImportedMaps:
        useImportedBenchmarkAssets &&
        presetsWithImportedMaps.includes(
        String(terrainPhase0Settings.benchmarkPreset)
      ),
      textures: benchmarkAssets.textures,
      voxels: benchmarkAssets.voxels,
      sourceRoot: getImportedMaterialSourceRoot(textureUpscale),
    });
  }

  (window as any).__DVE_BOOT_STAGE__ = "demo:hud-mounted";
  const shouldStartEditorEnabled =
    editableSceneIds.has(requestedBenchmarkSceneId) ||
    editableSceneIds.has(benchmarkScene.id);
  const gameplayEditor = mountVoxelGameplayEditor(appContainer, scene, camera, DVER, {
    startEnabled: shouldStartEditorEnabled,
  });
  gameplayEditor.setEnabled(shouldStartEditorEnabled);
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

  for (const thread of DVER.threads.generators.getThreads()) {
    await thread.waitTillTaskExist("set-gen-type");
    await thread.runTaskAsync("set-gen-type", demo);
  }

  await DVER.threads.world.waitTillTaskExist("start-world");
  DVER.threads.world.runTask("start-world", {
    ...startupWorldConfig,
    origin: {
      x: benchmarkScene.cameraTarget[0],
      y: benchmarkScene.cameraTarget[1],
      z: benchmarkScene.cameraTarget[2],
    },
  });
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
