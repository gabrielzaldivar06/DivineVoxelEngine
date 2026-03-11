"use strict";
(self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || []).push([["src_Demo_ts"],{

/***/ "./src/DecorativeFoliageOverlay.ts"
/*!*****************************************!*\
  !*** ./src/DecorativeFoliageOverlay.ts ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DecorativeFoliageOverlay: () => (/* binding */ DecorativeFoliageOverlay)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/texture */ "../../node_modules/@babylonjs/core/Materials/Textures/texture.js");
/* harmony import */ var _babylonjs_core_Materials_standardMaterial__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Materials/standardMaterial */ "../../node_modules/@babylonjs/core/Materials/standardMaterial.js");
/* harmony import */ var _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Maths/math.color */ "../../node_modules/@babylonjs/core/Maths/math.color.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_Meshes_Builders_planeBuilder__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Meshes/Builders/planeBuilder */ "../../node_modules/@babylonjs/core/Meshes/Builders/planeBuilder.js");
/* harmony import */ var _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _babylonjs_core_Meshes_instancedMesh__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babylonjs/core/Meshes/instancedMesh */ "../../node_modules/@babylonjs/core/Meshes/instancedMesh.js");







function hashNoise(x, z, seed) {
    const value = Math.sin(x * 12.9898 + z * 78.233 + seed * 37.719) * 43758.5453;
    return value - Math.floor(value);
}
function buildCrossMesh(scene, name, width, height, material) {
    const planes = [];
    const rotations = [0, Math.PI / 3, (Math.PI * 2) / 3];
    for (let index = 0; index < rotations.length; index++) {
        const plane = (0,_babylonjs_core_Meshes_Builders_planeBuilder__WEBPACK_IMPORTED_MODULE_4__.CreatePlane)(`${name}-${index}`, { width, height }, scene);
        plane.position.y = height * 0.5;
        plane.rotation.y = rotations[index];
        planes.push(plane);
    }
    const mesh = _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_5__.Mesh.MergeMeshes(planes, true, true, undefined, false, true);
    mesh.name = name;
    mesh.material = material;
    mesh.isVisible = false;
    mesh.isPickable = false;
    mesh.doNotSyncBoundingInfo = true;
    mesh.renderingGroupId = 1;
    return mesh;
}
function createOverlayMaterial(scene, id, texturePath, emissive, diffuse) {
    const material = new _babylonjs_core_Materials_standardMaterial__WEBPACK_IMPORTED_MODULE_1__.StandardMaterial(id, scene);
    const texture = new _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_0__.Texture(texturePath, scene, false, false, _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_0__.Texture.TRILINEAR_SAMPLINGMODE);
    texture.hasAlpha = true;
    material.diffuseTexture = texture;
    material.opacityTexture = texture;
    material.useAlphaFromDiffuseTexture = true;
    material.backFaceCulling = false;
    material.specularColor.set(0, 0, 0);
    material.emissiveColor = emissive;
    material.diffuseColor = diffuse;
    material.ambientColor = diffuse.scale(0.6);
    material.alphaCutOff = 0.28;
    return material;
}
function getTextureAssetPath(relativePath) {
    const textureAssetRoot = window.__DVE_TEXTURE_ASSET_ROOT__;
    if (typeof textureAssetRoot === "string" && textureAssetRoot.length > 0) {
        return `${textureAssetRoot}/${relativePath}`;
    }
    return `assets/textures/${relativePath}`;
}
class DecorativeFoliageOverlay {
    scene;
    benchmarkScene;
    static async init(scene, benchmarkScene, enabled = true) {
        if (!enabled)
            return null;
        const overlay = new DecorativeFoliageOverlay(scene, benchmarkScene);
        await overlay.initialize();
        return overlay;
    }
    pools = new Map();
    sourceMeshes = new Map();
    disposed = false;
    constructor(scene, benchmarkScene) {
        this.scene = scene;
        this.benchmarkScene = benchmarkScene;
    }
    async initialize() {
        const dreamGrassMaterial = createOverlayMaterial(this.scene, "dream-grass-overlay", getTextureAssetPath("dve_dream_grass.png"), new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3(0.26, 0.34, 0.16), new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3(0.82, 0.94, 0.62));
        const dreadGrassMaterial = createOverlayMaterial(this.scene, "dread-grass-overlay", getTextureAssetPath("dve_dread_grass.png"), new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3(0.24, 0.18, 0.15), new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3(0.72, 0.66, 0.5));
        const leavesMaterial = createOverlayMaterial(this.scene, "dream-leaves-overlay", getTextureAssetPath("dve_dream_leaves.png"), new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3(0.24, 0.32, 0.2), new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3(0.72, 0.86, 0.64));
        this.sourceMeshes.set("dream-grass", buildCrossMesh(this.scene, "dream-grass-overlay-source", 1.45, 1.8, dreamGrassMaterial));
        this.sourceMeshes.set("dread-grass", buildCrossMesh(this.scene, "dread-grass-overlay-source", 1.35, 1.65, dreadGrassMaterial));
        this.sourceMeshes.set("dream-leaves", buildCrossMesh(this.scene, "dream-leaves-overlay-source", 2.8, 2.4, leavesMaterial));
        this.createPool("dream-grass", 120);
        this.createPool("dread-grass", 80);
        this.createPool("dream-leaves", 64);
        this.applySamples(this.seedSamples());
    }
    createPool(kind, count) {
        const source = this.sourceMeshes.get(kind);
        const pool = [];
        for (let index = 0; index < count; index++) {
            const instance = source.createInstance(`${kind}-${index}`);
            instance.isVisible = false;
            instance.isPickable = false;
            pool.push(instance);
        }
        this.pools.set(kind, pool);
    }
    seedSamples() {
        const center = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_3__.Vector3(this.benchmarkScene.cameraTarget[0], this.benchmarkScene.cameraTarget[1], this.benchmarkScene.cameraTarget[2]);
        if (this.benchmarkScene.id === "sunlit-beach") {
            center.x += 18;
            center.y += 3;
            center.z -= 4;
        }
        const results = [];
        const configs = this.benchmarkScene.id === "forest-canopy"
            ? [
                { kind: "dream-grass", count: 120, radius: 24, height: 1.3 },
                { kind: "dream-leaves", count: 42, radius: 22, height: 12 },
            ]
            : this.benchmarkScene.id === "ether-valley"
                ? [
                    { kind: "dread-grass", count: 80, radius: 26, height: 1.2 },
                    { kind: "dream-leaves", count: 28, radius: 20, height: 10 },
                ]
                : this.benchmarkScene.id === "sunlit-beach"
                    ? [{ kind: "dream-grass", count: 18, radius: 15, height: 0.75 }]
                    : [{ kind: "dream-grass", count: 28, radius: 12, height: 0.9 }];
        for (const config of configs) {
            for (let index = 0; index < config.count; index++) {
                const seed = index + config.radius * 7;
                const angle = hashNoise(seed, config.count, 1) * Math.PI * 2;
                const distance = Math.sqrt(hashNoise(seed, config.count, 2)) * config.radius;
                const jitterY = (hashNoise(seed, config.count, 3) - 0.5) * (config.kind === "dream-leaves" ? 5 : 0.6);
                const scaleBase = config.kind === "dream-leaves" ? 0.95 : 0.72;
                const scaleVariance = config.kind === "dream-leaves" ? 0.5 : 0.42;
                const scale = scaleBase + hashNoise(seed, config.count, 4) * scaleVariance;
                results.push({
                    kind: config.kind,
                    position: new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_3__.Vector3(center.x + Math.cos(angle) * distance, center.y + config.height + jitterY, center.z + Math.sin(angle) * distance),
                    rotationY: hashNoise(seed, config.count, 5) * Math.PI * 2,
                    scale: new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_3__.Vector3(scale, scale * (config.kind === "dream-leaves" ? 0.95 : 1), scale),
                });
            }
        }
        return results;
    }
    applySamples(samples) {
        const grouped = new Map([
            ["dream-grass", []],
            ["dread-grass", []],
            ["dream-leaves", []],
        ]);
        for (const sample of samples) {
            grouped.get(sample.kind).push(sample);
        }
        for (const [kind, pool] of this.pools) {
            const items = grouped.get(kind);
            for (let index = 0; index < pool.length; index++) {
                const instance = pool[index];
                const sample = items[index];
                if (!sample) {
                    instance.isVisible = false;
                    continue;
                }
                instance.isVisible = true;
                instance.position.copyFrom(sample.position);
                instance.rotation.set(0, sample.rotationY, 0);
                instance.scaling.copyFrom(sample.scale);
            }
        }
    }
    dispose() {
        this.disposed = true;
        for (const pool of this.pools.values()) {
            for (const instance of pool) {
                instance.dispose();
            }
        }
        for (const mesh of this.sourceMeshes.values()) {
            mesh.dispose(false, true);
        }
    }
}


/***/ },

/***/ "./src/Demo.ts"
/*!*********************!*\
  !*** ./src/Demo.ts ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Demo: () => (/* binding */ Demo)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_babylon_Init_Classic_InitDVEBRClassic__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Init/Classic/InitDVEBRClassic */ "../../packages/vlox-babylon/dist/Init/Classic/InitDVEBRClassic.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Init_PBR_InitDVEBRPBR__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Init/PBR/InitDVEBRPBR */ "../../packages/vlox-babylon/dist/Init/PBR/InitDVEBRPBR.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Init_CreateDisplayIndex__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Init/CreateDisplayIndex */ "../../packages/vlox-babylon/dist/Init/CreateDisplayIndex.js");
/* harmony import */ var _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Engines/engine */ "../../node_modules/@babylonjs/core/Engines/engine.js");
/* harmony import */ var _babylonjs_core_scene__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/scene */ "../../node_modules/@babylonjs/core/scene.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_Cameras_freeCamera__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babylonjs/core/Cameras/freeCamera */ "../../node_modules/@babylonjs/core/Cameras/freeCamera.js");
/* harmony import */ var _babylonjs_core_Lights_hemisphericLight__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babylonjs/core/Lights/hemisphericLight */ "../../node_modules/@babylonjs/core/Lights/hemisphericLight.js");
/* harmony import */ var _dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @dvetesting/vlox/Data/VoxelData */ "../../testing/VloxShared/dist/Data/VoxelData.js");
/* harmony import */ var _divinevoxel_vlox_Init_StartRenderer__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @divinevoxel/vlox/Init/StartRenderer */ "../../packages/vlox/dist/Init/StartRenderer.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Debug_GenMap_DebugGenMap__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Debug/GenMap/DebugGenMap */ "../../packages/vlox-babylon/dist/Debug/GenMap/DebugGenMap.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Init_Skybox_InitSkybox__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Init/Skybox/InitSkybox */ "../../packages/vlox-babylon/dist/Init/Skybox/InitSkybox.js");
/* harmony import */ var _babylonjs_core_Misc_tools__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @babylonjs/core/Misc/tools */ "../../node_modules/@babylonjs/core/Misc/tools.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _TerrainPhase0__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./TerrainPhase0 */ "./src/TerrainPhase0.ts");
/* harmony import */ var _TerrainBenchmarkScenes__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./TerrainBenchmarkScenes */ "./src/TerrainBenchmarkScenes.ts");
/* harmony import */ var _TerrainBenchmarkHUD__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./TerrainBenchmarkHUD */ "./src/TerrainBenchmarkHUD.ts");
/* harmony import */ var _DecorativeFoliageOverlay__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./DecorativeFoliageOverlay */ "./src/DecorativeFoliageOverlay.ts");
/* harmony import */ var _ImportedMaterialBenchmark__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./ImportedMaterialBenchmark */ "./src/ImportedMaterialBenchmark.ts");



















function getNumericParam(params, key, fallback) {
    const value = params.get(key);
    if (value == null)
        return fallback;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}
function clampNumber(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
function getBooleanParam(params, key, fallback) {
    const value = params.get(key);
    if (value == null)
        return fallback;
    if (value === "1" || value === "true")
        return true;
    if (value === "0" || value === "false")
        return false;
    return fallback;
}
function remapTextureAssetRoot(textures, textureAssetRoot) {
    return textures.map((texture) => {
        const next = {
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
async function Demo() {
    window.__DVE_BOOT_STAGE__ = "demo:start";
    const appContainer = document.createElement("div");
    appContainer.id = "render-canvas-container";
    const canvas = document.createElement("canvas");
    canvas.id = "render-canvas";
    appContainer.append(canvas);
    const halfThreads = Math.ceil((navigator.hardwareConcurrency - 3) / 2);
    const worldWorker = new Worker(new URL(/* worker import */ __webpack_require__.p + __webpack_require__.u("src_Contexts_World_index_ts"), __webpack_require__.b), {
        type: undefined,
    });
    const mesherWorkers = [];
    for (let i = 0; i < halfThreads; i++) {
        mesherWorkers.push(new Worker(new URL(/* worker import */ __webpack_require__.p + __webpack_require__.u("src_Contexts_Mesher_index_ts"), __webpack_require__.b), {
            type: undefined,
        }));
    }
    const generatorWorkers = [];
    for (let i = 0; i < halfThreads; i++) {
        generatorWorkers.push(new Worker(new URL(/* worker import */ __webpack_require__.p + __webpack_require__.u("src_Contexts_Generator_index_ts"), __webpack_require__.b), {
            type: undefined,
        }));
    }
    let antialias = false;
    const engine = new _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_3__.Engine(canvas, antialias, {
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
    canvasResized.observe(canvas);
    const params = new URLSearchParams(new URL(window.location.href).searchParams);
    const scene = new _babylonjs_core_scene__WEBPACK_IMPORTED_MODULE_4__.Scene(engine);
    scene.clearColor.set(1, 1, 1, 0);
    const light = new _babylonjs_core_Lights_hemisphericLight__WEBPACK_IMPORTED_MODULE_7__.HemisphericLight("", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(0, 0, 0), scene);
    light.specular.set(0, 0, 0);
    const camera = new _babylonjs_core_Cameras_freeCamera__WEBPACK_IMPORTED_MODULE_6__.FreeCamera("", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(-1, 64, -1), scene);
    camera.setTarget(new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(8, 0, 8));
    camera.speed = 2;
    camera.maxZ = 500;
    camera.minZ = 0.01;
    camera.attachControl(canvas, true);
    camera.inertia = 0.2;
    scene.activeCamera = camera;
    const terrainPhase0Settings = (0,_TerrainPhase0__WEBPACK_IMPORTED_MODULE_14__.getTerrainPhase0SettingsFromURL)(new URL(window.location.href).searchParams);
    const isOptimumInspired = terrainPhase0Settings.benchmarkPreset === "optimum-inspired";
    const isUniversalisInspired = terrainPhase0Settings.benchmarkPreset === "universalis-inspired";
    const isPBRBenchmarkPreset = terrainPhase0Settings.benchmarkPreset === "material-import" ||
        isOptimumInspired ||
        isUniversalisInspired ||
        terrainPhase0Settings.benchmarkPreset === "pbr-premium" ||
        terrainPhase0Settings.benchmarkPreset === "pbr-surface-lod";
    const defaultTextureUpscale = terrainPhase0Settings.benchmarkPreset === "phase-4-geometry"
        ? 3
        : terrainPhase0Settings.benchmarkPreset === "material-import"
            ? 5
            : isOptimumInspired || isUniversalisInspired
                ? 3
                : isPBRBenchmarkPreset
                    ? 3
                    : 1;
    const textureUpscale = clampNumber(Math.round(getNumericParam(params, "terrain-texture-upscale", defaultTextureUpscale)), 1, 5);
    const textureResolution = [
        16 * textureUpscale,
        16 * textureUpscale,
    ];
    const textureAssetRoot = textureUpscale > 1
        ? `assets/textures-upscaled/x${textureUpscale}`
        : "assets/textures";
    const sharpTextureSampling = getBooleanParam(params, "terrain-sharp-textures", (terrainPhase0Settings.benchmarkPreset === "material-import" ||
        isOptimumInspired) &&
        textureUpscale > 1);
    const cameraFovDegrees = clampNumber(getNumericParam(params, "terrain-camera-fov", terrainPhase0Settings.benchmarkPreset === "phase-4-geometry"
        ? 62
        : terrainPhase0Settings.benchmarkPreset === "pbr-surface-lod"
            ? 58
            : terrainPhase0Settings.benchmarkPreset === "material-import"
                ? 62
                : isOptimumInspired
                    ? 60
                    : isUniversalisInspired
                        ? 58
                        : terrainPhase0Settings.benchmarkPreset === "pbr-premium"
                            ? 62
                            : 70), 42, 90);
    const benchmarkAssets = await (0,_ImportedMaterialBenchmark__WEBPACK_IMPORTED_MODULE_18__.getBenchmarkAssets)(terrainPhase0Settings.benchmarkPreset, textureUpscale);
    const benchmarkTextures = remapTextureAssetRoot(benchmarkAssets.textures, textureAssetRoot);
    _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_13__.EngineSettings.syncSettings({
        rendererSettings: {
            textureSize: textureResolution,
            sharpTextureSampling,
        },
        terrain: terrainPhase0Settings,
    });
    camera.fov = _babylonjs_core_Misc_tools__WEBPACK_IMPORTED_MODULE_12__.Tools.ToRadians(cameraFovDegrees);
    const requestedRendererMode = params.get("renderer") === "pbr" ||
        isPBRBenchmarkPreset
        ? "pbr"
        : "classic";
    const allowExperimentalPBR = params.get("renderer-experimental") === "1" ||
        params.get("renderer-experimental") === "true" ||
        isPBRBenchmarkPreset;
    const rendererMode = requestedRendererMode === "pbr" && allowExperimentalPBR ? "pbr" : "classic";
    if (requestedRendererMode === "pbr" && rendererMode !== "pbr") {
        console.warn("DVE renderer mode: requested PBR, but falling back to classic. Add renderer-experimental=1 to force the current experimental PBR path.");
    }
    const renderer = await (rendererMode === "pbr"
        ? (0,_divinevoxel_vlox_babylon_Init_PBR_InitDVEBRPBR__WEBPACK_IMPORTED_MODULE_1__["default"])({
            textureTypes: [],
            substances: [],
            scene: scene,
            textureData: benchmarkTextures,
        })
        : (0,_divinevoxel_vlox_babylon_Init_Classic_InitDVEBRClassic__WEBPACK_IMPORTED_MODULE_0__["default"])({
            textureTypes: [],
            substances: [],
            scene: scene,
            textureData: benchmarkTextures,
        }));
    window.__DVE_BOOT_STAGE__ = "demo:renderer-ready";
    window.__DVE_SCENE__ = scene;
    window.__DVE_BABYLON_RENDERER__ = renderer;
    /* const renderer = await InitDVErenderer({
      textureTypes: [],
      substances: [],
      scene: scene,
      textureData: Textures,
    }); */
    renderer.sceneOptions.levels.sunLevel = 1;
    const DVER = await (0,_divinevoxel_vlox_Init_StartRenderer__WEBPACK_IMPORTED_MODULE_9__.StartRenderer)({
        renderer,
        worldWorker,
        mesherWorkers,
        generatorWorkers,
        voxels: benchmarkAssets.voxels,
        memoryAndCPU: {
            useSharedMemory: false,
        },
        terrain: terrainPhase0Settings,
        getProgress: (progress) => {
            progress.onStartTask((task) => {
                window.__DVE_START_RENDERER_PROGRESS__ = {
                    ...window.__DVE_START_RENDERER_PROGRESS__,
                    task,
                };
            });
            progress.onUpdate((ratio, status) => {
                window.__DVE_START_RENDERER_PROGRESS__ = {
                    ...window.__DVE_START_RENDERER_PROGRESS__,
                    ratio,
                    completedWorkItems: progress.compltedWorkItems,
                    status,
                };
            });
        },
    });
    window.__DVE_BOOT_STAGE__ = "demo:start-renderer-ready";
    window.__DVE_TERRAIN_PHASE0__ = terrainPhase0Settings;
    window.__DVE_TEXTURE_UPSCALE__ = textureUpscale;
    window.__DVE_TEXTURE_ASSET_ROOT__ = textureAssetRoot;
    window.__DVE_SHARP_TEXTURE_SAMPLING__ = sharpTextureSampling;
    window.__DVE_CAMERA_FOV_DEGREES__ = cameraFovDegrees;
    window.__DVE_RENDERER_MODE__ = rendererMode;
    window.__DVE_RENDERER_REQUESTED__ = requestedRendererMode;
    console.table(terrainPhase0Settings);
    console.info("DVE renderer mode:", rendererMode, "requested:", requestedRendererMode);
    (0,_divinevoxel_vlox_babylon_Init_Skybox_InitSkybox__WEBPACK_IMPORTED_MODULE_11__.InitSkybox)({
        renderer,
    });
    const benchmarkScene = (0,_TerrainBenchmarkScenes__WEBPACK_IMPORTED_MODULE_15__.applyTerrainBenchmarkSceneFromURL)(params, camera);
    const enableDisplayIndex = params.get("display-index") === "1" ||
        params.get("display-index") === "true";
    const enableDecorativeOverlay = rendererMode === "pbr" &&
        terrainPhase0Settings.benchmarkPreset !== "material-import" &&
        terrainPhase0Settings.benchmarkPreset !== "optimum-inspired" &&
        terrainPhase0Settings.benchmarkPreset !== "universalis-inspired" &&
        terrainPhase0Settings.benchmarkPreset !== "pbr-premium" &&
        terrainPhase0Settings.benchmarkPreset !== "pbr-surface-lod";
    await _DecorativeFoliageOverlay__WEBPACK_IMPORTED_MODULE_17__.DecorativeFoliageOverlay.init(scene, benchmarkScene, enableDecorativeOverlay);
    scene.collisionsEnabled = false;
    const benchmarkHUD = (0,_TerrainBenchmarkHUD__WEBPACK_IMPORTED_MODULE_16__.mountTerrainBenchmarkHUD)(appContainer, engine, scene, {
        terrainSettings: terrainPhase0Settings,
        benchmarkScene,
        rendererMode,
    });
    (0,_TerrainBenchmarkScenes__WEBPACK_IMPORTED_MODULE_15__.applyTerrainBenchmarkSceneFromURL)(params, camera);
    window.__DVE_BOOT_STAGE__ = "demo:hud-mounted";
    const demo = benchmarkScene.demo;
    if (params.get("debug-map")) {
        DVER.threads.world.runTask("enable-debug-map", []);
        const map = new _divinevoxel_vlox_babylon_Debug_GenMap_DebugGenMap__WEBPACK_IMPORTED_MODULE_10__.DebugGenMap(DVER);
        map.init(camera.globalPosition, _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3.Zero(), 0);
    }
    engine.runRenderLoop(() => {
        scene.render();
        benchmarkHUD.onFrame();
    });
    DVER.threads.generators.runTaskForAll("set-gen-type", demo);
    DVER.threads.world.runTask("start-world", []);
    window.__DVE_BOOT_STAGE__ = "demo:world-started";
    if (enableDisplayIndex) {
        void (0,_divinevoxel_vlox_babylon_Init_CreateDisplayIndex__WEBPACK_IMPORTED_MODULE_2__["default"])(_dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_8__.DVEVoxelData, (progress) => {
            progress.onStartTask((task) => {
                window.__DVE_DISPLAY_INDEX_PROGRESS__ = {
                    ...window.__DVE_DISPLAY_INDEX_PROGRESS__,
                    task,
                };
            });
            progress.onUpdate((ratio, status) => {
                window.__DVE_DISPLAY_INDEX_PROGRESS__ = {
                    ...window.__DVE_DISPLAY_INDEX_PROGRESS__,
                    ratio,
                    completedWorkItems: progress.compltedWorkItems,
                    status,
                };
            });
        })
            .then(() => {
            window.__DVE_BOOT_STAGE__ = "demo:display-index-ready";
        })
            .catch((error) => {
            window.__DVE_DISPLAY_INDEX_ERROR__ = error;
            console.error("DVE display index failed", error);
        });
    }
    return appContainer;
}


/***/ },

/***/ "./src/ImportedMaterialBenchmark.ts"
/*!******************************************!*\
  !*** ./src/ImportedMaterialBenchmark.ts ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getBenchmarkAssets: () => (/* binding */ getBenchmarkAssets)
/* harmony export */ });
/* harmony import */ var _ImportedMaterialManifest__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ImportedMaterialManifest */ "./src/ImportedMaterialManifest.ts");
/* harmony import */ var _dvetesting_vlox_Data_TextureData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @dvetesting/vlox/Data/TextureData */ "../../testing/VloxShared/dist/Data/TextureData.js");
/* harmony import */ var _dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @dvetesting/vlox/Data/VoxelData */ "../../testing/VloxShared/dist/Data/VoxelData.js");



const channelTextureTypes = {
    normal: "dve_voxel_normal",
    material: "dve_voxel_material",
};
const placeholderCache = new Map();
const atlasCache = new Map();
const placeholderColors = {
    albedo: [255, 0, 255, 255],
    normal: [128, 128, 255, 255],
    material: [96, 110, 128, 255],
};
function getImportedMaterialSourceRoot(textureUpscale = 1) {
    if (textureUpscale > 1) {
        return `assets/textures-upscaled/x${textureUpscale}/imported-materials/optimum-realism`;
    }
    return _ImportedMaterialManifest__WEBPACK_IMPORTED_MODULE_0__.importedMaterialManifest.sourceRoot;
}
function cloneTextureBase(texture) {
    return {
        ...texture,
        atlas: texture.atlas
            ? {
                tiles: [...texture.atlas.tiles],
                namedTiles: texture.atlas.namedTiles?.map((tile) => ({
                    id: tile.id,
                    index: Array.isArray(tile.index) ? [...tile.index] : tile.index,
                })),
            }
            : undefined,
        animated: texture.animated
            ? {
                ...texture.animated,
                frames: texture.animated.frames?.map((frame) => typeof frame === "number" ? frame : { ...frame }),
            }
            : undefined,
    };
}
function stripSourceFields(texture) {
    const next = cloneTextureBase(texture);
    delete next.base64;
    delete next.basePath;
    delete next.path;
    return next;
}
function getTextureTypeForChannel(channel, texture) {
    return channelTextureTypes[channel] || texture.type;
}
function getPlaceholderKey(channel, tilesX, tilesY) {
    return `${channel}:${tilesX}x${tilesY}`;
}
function createCanvas(width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) {
        throw new Error("Could not create 2D canvas context for imported material benchmark.");
    }
    context.imageSmoothingEnabled = false;
    return { canvas, context };
}
function paintSolidTile(context, color, x, y, width, height) {
    context.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3] / 255})`;
    context.fillRect(x, y, width, height);
}
function createPlaceholderDataUrl(channel, tilesX = 1, tilesY = 1, tileWidth = 16, tileHeight = 16) {
    const cacheKey = getPlaceholderKey(channel, tilesX, tilesY);
    const cached = placeholderCache.get(cacheKey);
    if (cached)
        return cached;
    const { canvas, context } = createCanvas(tileWidth * tilesX, tileHeight * tilesY);
    const color = placeholderColors[channel];
    for (let y = 0; y < tilesY; y++) {
        for (let x = 0; x < tilesX; x++) {
            paintSolidTile(context, color, x * tileWidth, y * tileHeight, tileWidth, tileHeight);
        }
    }
    const dataUrl = canvas.toDataURL("image/png");
    placeholderCache.set(cacheKey, dataUrl);
    return dataUrl;
}
function loadImage(source) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error(`Could not load imported benchmark texture: ${source}`));
        image.src = source;
    });
}
function getTileCoordinates(base, tileId) {
    const atlas = base.atlas;
    if (!atlas)
        return [0, 0];
    if (tileId === "default")
        return [0, 0];
    const tile = atlas.namedTiles?.find((namedTile) => namedTile.id === tileId);
    if (!tile)
        return [0, 0];
    if (Array.isArray(tile.index)) {
        return tile.index;
    }
    return [tile.index % atlas.tiles[0], Math.floor(tile.index / atlas.tiles[0])];
}
async function createAtlasDataUrl(base, channel, sourceRoot) {
    const atlas = base.atlas;
    if (!atlas) {
        return createPlaceholderDataUrl(channel);
    }
    const manifestEntry = _ImportedMaterialManifest__WEBPACK_IMPORTED_MODULE_0__.importedMaterialManifestByTextureId.get(base.id);
    const cacheKey = `${sourceRoot}:${base.id}:${channel}:${atlas.tiles[0]}x${atlas.tiles[1]}`;
    const cached = atlasCache.get(cacheKey);
    if (cached)
        return cached;
    const pending = (async () => {
        const atlasSources = manifestEntry?.atlas;
        const tilesX = atlas.tiles[0];
        const tilesY = atlas.tiles[1];
        const tileEntries = atlasSources ? Object.entries(atlasSources) : [];
        const loadedImages = await Promise.all(tileEntries.map(async ([tileId, source]) => {
            const path = source[channel];
            return [tileId, await loadImage(`${sourceRoot}/${path}`)];
        })).catch(() => []);
        const tileWidth = loadedImages[0]?.[1].width || 16;
        const tileHeight = loadedImages[0]?.[1].height || 16;
        const { canvas, context } = createCanvas(tileWidth * tilesX, tileHeight * tilesY);
        const placeholder = placeholderColors[channel];
        for (let y = 0; y < tilesY; y++) {
            for (let x = 0; x < tilesX; x++) {
                paintSolidTile(context, placeholder, x * tileWidth, y * tileHeight, tileWidth, tileHeight);
            }
        }
        for (const [tileId, image] of loadedImages) {
            const [tileX, tileY] = getTileCoordinates(base, tileId);
            context.drawImage(image, tileX * tileWidth, tileY * tileHeight, tileWidth, tileHeight);
        }
        return canvas.toDataURL("image/png");
    })();
    atlasCache.set(cacheKey, pending);
    return pending;
}
function createBaseTextureSource(base, channel, sourceRoot, type) {
    const clonedBase = stripSourceFields(base);
    const manifestEntry = _ImportedMaterialManifest__WEBPACK_IMPORTED_MODULE_0__.importedMaterialManifestByTextureId.get(base.id);
    if (channel === "albedo" && !manifestEntry) {
        return {
            ...cloneTextureBase(base),
            ...(type ? { type } : {}),
        };
    }
    if (base.atlas) {
        return createAtlasDataUrl(base, channel, sourceRoot).then((base64) => ({
            ...clonedBase,
            ...(type ? { type } : {}),
            base64,
        }));
    }
    if (manifestEntry?.source) {
        return {
            ...clonedBase,
            ...(type ? { type } : {}),
            path: `${sourceRoot}/${manifestEntry.source[channel]}`,
        };
    }
    return {
        ...clonedBase,
        ...(type ? { type } : {}),
        base64: createPlaceholderDataUrl(channel),
    };
}
async function buildTextureVariant(texture, channel, sourceRoot) {
    const type = getTextureTypeForChannel(channel, texture);
    if (!texture.variations?.length) {
        return await createBaseTextureSource(texture, channel, sourceRoot, type);
    }
    const clonedTexture = stripSourceFields(texture);
    const variations = await Promise.all(texture.variations.map(async (variation) => {
        if (typeof variation === "string") {
            const placeholderBase = {
                id: variation,
            };
            return await createBaseTextureSource(placeholderBase, channel, sourceRoot);
        }
        return await createBaseTextureSource(variation, channel, sourceRoot);
    }));
    if (channel === "albedo" && !_ImportedMaterialManifest__WEBPACK_IMPORTED_MODULE_0__.importedMaterialManifestByTextureId.has(texture.id)) {
        return {
            ...cloneTextureBase(texture),
            ...(type ? { type } : {}),
        };
    }
    return {
        ...clonedTexture,
        ...(type ? { type } : {}),
        variations,
    };
}
function getBenchmarkTextureBases(textures) {
    const benchmarkTextures = [...textures];
    const existingIds = new Set(textures.map((texture) => texture.id));
    for (const entry of _ImportedMaterialManifest__WEBPACK_IMPORTED_MODULE_0__.importedMaterialManifest.materials) {
        if (existingIds.has(entry.textureId))
            continue;
        benchmarkTextures.push({ id: entry.textureId });
    }
    return benchmarkTextures;
}
async function createImportedBenchmarkTextures(textures, textureUpscale = 1) {
    const benchmarkTextures = getBenchmarkTextureBases(textures);
    const sourceRoot = getImportedMaterialSourceRoot(textureUpscale);
    const albedo = await Promise.all(benchmarkTextures.map((texture) => buildTextureVariant(texture, "albedo", sourceRoot)));
    const normal = await Promise.all(benchmarkTextures.map((texture) => buildTextureVariant(texture, "normal", sourceRoot)));
    const material = await Promise.all(benchmarkTextures.map((texture) => buildTextureVariant(texture, "material", sourceRoot)));
    return [...albedo, ...normal, ...material];
}
function createImportedBenchmarkVoxels(voxels) {
    const clonedVoxels = structuredClone(voxels);
    const sand = clonedVoxels.find((voxel) => voxel.id === "dve_sand");
    const sandTextureInputs = sand?.properties?.dve_model_data?.inputs?.["*"];
    if (sandTextureInputs && typeof sandTextureInputs === "object" && "texture" in sandTextureInputs) {
        sandTextureInputs.texture = "dve_sand";
    }
    return clonedVoxels;
}
async function getBenchmarkAssets(benchmarkPreset, textureUpscale = 1) {
    if (benchmarkPreset !== "material-import") {
        return {
            textures: _dvetesting_vlox_Data_TextureData__WEBPACK_IMPORTED_MODULE_1__.Textures,
            voxels: _dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_2__.DVEVoxelData,
        };
    }
    return {
        textures: await createImportedBenchmarkTextures(_dvetesting_vlox_Data_TextureData__WEBPACK_IMPORTED_MODULE_1__.Textures, textureUpscale),
        voxels: createImportedBenchmarkVoxels(_dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_2__.DVEVoxelData),
    };
}


/***/ },

/***/ "./src/ImportedMaterialManifest.ts"
/*!*****************************************!*\
  !*** ./src/ImportedMaterialManifest.ts ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   importedMaterialManifest: () => (/* binding */ importedMaterialManifest),
/* harmony export */   importedMaterialManifestByTextureId: () => (/* binding */ importedMaterialManifestByTextureId)
/* harmony export */ });
const importedMaterialEntries = [
    {
        textureId: "dve_dirt",
        voxelIds: ["dve_dirt"],
        source: {
            albedo: "dirt.png",
            normal: "dirt_n.png",
            material: "dirt_s.png",
        },
    },
    {
        textureId: "dve_sand",
        voxelIds: ["dve_sand"],
        source: {
            albedo: "sand.png",
            normal: "sand_n.png",
            material: "sand_s.png",
        },
    },
    {
        textureId: "dve_dread_stone",
        voxelIds: ["dve_dread_stone"],
        atlas: {
            default: {
                albedo: "stone.png",
                normal: "stone_n.png",
                material: "stone_s.png",
            },
            "grassy-top": {
                albedo: "grass_block_top.png",
                normal: "grass_block_top_n.png",
                material: "grass_block_top_s.png",
            },
            "grassy-side": {
                albedo: "grass_block_side.png",
                normal: "grass_block_side_n.png",
                material: "grass_block_side_s.png",
            },
        },
    },
];
const importedMaterialManifest = {
    source: "Optimum Realism R3.5.1 128x",
    sourceRoot: "assets/textures/imported-materials/optimum-realism",
    materials: importedMaterialEntries,
};
const importedMaterialManifestByTextureId = new Map(importedMaterialManifest.materials.map((entry) => [entry.textureId, entry]));


/***/ },

/***/ "./src/TerrainBenchmarkHUD.ts"
/*!************************************!*\
  !*** ./src/TerrainBenchmarkHUD.ts ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   mountTerrainBenchmarkHUD: () => (/* binding */ mountTerrainBenchmarkHUD)
/* harmony export */ });
function formatNumber(value) {
    return Number.isFinite(value) ? value.toFixed(2) : "n/a";
}
function mountTerrainBenchmarkHUD(container, engine, scene, options) {
    const panel = document.createElement("aside");
    panel.className = "terrain-benchmark-panel";
    container.append(panel);
    const frameTimes = [];
    let lastFrame = performance.now();
    let lastHUDUpdate = 0;
    let stableFrameCount = 0;
    function getP95(values) {
        if (!values.length)
            return 0;
        const ordered = [...values].sort((a, b) => a - b);
        const index = Math.min(ordered.length - 1, Math.floor(ordered.length * 0.95));
        return ordered[index];
    }
    function getSnapshot() {
        const fps = engine.getFps();
        const averageFrameTime = frameTimes.reduce((total, current) => total + current, 0) /
            Math.max(frameTimes.length, 1);
        const p95 = getP95(frameTimes);
        const drawCalls = engine._drawCalls?.current ?? "n/a";
        const activeMeshes = scene.getActiveMeshes().length;
        const sampleCount = frameTimes.length;
        const warmupRemaining = Math.max(0, 180 - sampleCount);
        const hasStableMetrics = activeMeshes > 0 &&
            Number.isFinite(Number(drawCalls)) &&
            Number(drawCalls) > 100 &&
            sampleCount >= 120;
        stableFrameCount = hasStableMetrics ? stableFrameCount + 1 : 0;
        return {
            scene: options.benchmarkScene.title,
            demo: options.benchmarkScene.demo,
            renderer: options.rendererMode || "classic",
            label: String(options.terrainSettings.benchmarkLabel || "default"),
            preset: String(options.terrainSettings.benchmarkPreset || "off"),
            fps,
            frameAvg: averageFrameTime,
            frameP95: p95,
            drawCalls,
            activeMeshes,
            flags: Object.entries(options.terrainSettings)
                .filter(([, value]) => value === true)
                .map(([key]) => key),
            notes: options.benchmarkScene.notes,
            sampleCount,
            warmupRemaining,
            stable: stableFrameCount >= 12,
        };
    }
    function renderHUD() {
        const snapshot = getSnapshot();
        window.__DVE_TERRAIN_BENCHMARK__ = snapshot;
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
      <p><strong>Active Meshes:</strong> ${snapshot.activeMeshes}</p>
      <p><strong>Samples:</strong> ${snapshot.sampleCount}</p>
      <p><strong>Warmup:</strong> ${snapshot.warmupRemaining > 0 ? `warming (${snapshot.warmupRemaining})` : "ready"}</p>
      <p><strong>Stable:</strong> ${snapshot.stable ? "yes" : "no"}</p>
      <p><strong>Preset:</strong> ${snapshot.preset}</p>
      <p><strong>Flags:</strong> ${snapshot.flags.join(", ") || "none"}</p>
      <p class="terrain-benchmark-note">${snapshot.notes}</p>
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


/***/ },

/***/ "./src/TerrainBenchmarkScenes.ts"
/*!***************************************!*\
  !*** ./src/TerrainBenchmarkScenes.ts ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   applyTerrainBenchmarkSceneFromURL: () => (/* binding */ applyTerrainBenchmarkSceneFromURL),
/* harmony export */   getTerrainBenchmarkScenes: () => (/* binding */ getTerrainBenchmarkScenes)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");

const benchmarkScenes = {
    "rocky-overview": {
        id: "rocky-overview",
        title: "Rocky Overview",
        demo: "classic",
        cameraPosition: [-30, 96, -30],
        cameraTarget: [32, 38, 32],
        notes: "Exterior baseline para relieve general, horizonte y materiales de roca/suelo.",
    },
    "forest-canopy": {
        id: "forest-canopy",
        title: "Forest Canopy",
        demo: "forest",
        cameraPosition: [14, 104, 8],
        cameraTarget: [52, 34, 52],
        notes: "Encuadre mas abierto para leer hombros, transiciones y culling sin perder densidad del bosque.",
    },
    "ether-valley": {
        id: "ether-valley",
        title: "Ether Valley",
        demo: "dream-ether",
        cameraPosition: [-32, 98, 18],
        cameraTarget: [40, 35, 100],
        notes: "Vista cinematica para amplitud, atmosfera y contraste exotico con lectura comercial del prototipo.",
    },
    "sunlit-beach": {
        id: "sunlit-beach",
        title: "Sunlit Beach",
        demo: "beach",
        cameraPosition: [30, 34, 54],
        cameraTarget: [-34, 24, 62],
        notes: "Costa abierta para validar agua, horizonte, reflejos rasantes y lectura de materiales cerca del shoreline.",
    },
};
function applyCameraPose(camera, position, target) {
    camera.position.set(position[0], position[1], position[2]);
    camera.setTarget(new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_0__.Vector3(target[0], target[1], target[2]));
}
function applyTerrainBenchmarkSceneFromURL(params, camera) {
    const requested = params.get("terrain-scene") ||
        "rocky-overview";
    const scene = benchmarkScenes[requested] || benchmarkScenes["rocky-overview"];
    if (!params.has("demo")) {
        params.set("demo", scene.demo);
    }
    applyCameraPose(camera, scene.cameraPosition, scene.cameraTarget);
    return scene;
}
function getTerrainBenchmarkScenes() {
    return Object.values(benchmarkScenes);
}


/***/ },

/***/ "./src/TerrainPhase0.ts"
/*!******************************!*\
  !*** ./src/TerrainPhase0.ts ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getTerrainPhase0SettingsFromURL: () => (/* binding */ getTerrainPhase0SettingsFromURL)
/* harmony export */ });
const terrainPhase0Presets = {
    off: {},
    baseline: {
        benchmarkLabel: "baseline",
    },
    "material-preview": {
        visualV2: true,
        macroVariation: true,
        materialTriplanar: true,
        materialWetness: true,
        surfaceMetadata: true,
        benchmarkLabel: "material-preview",
    },
    "material-import": {
        visualV2: false,
        macroVariation: false,
        materialTriplanar: false,
        materialWetness: false,
        surfaceMetadata: false,
        surfaceOverlays: false,
        nearCameraHighDetail: false,
        microVariation: false,
        benchmarkLabel: "material-import",
    },
    "optimum-inspired": {
        visualV2: true,
        macroVariation: true,
        materialTriplanar: true,
        materialWetness: false,
        surfaceMetadata: true,
        surfaceOverlays: true,
        nearCameraHighDetail: true,
        microVariation: true,
        benchmarkLabel: "optimum-inspired",
    },
    "universalis-inspired": {
        visualV2: true,
        macroVariation: true,
        materialTriplanar: true,
        materialWetness: true,
        surfaceMetadata: true,
        surfaceOverlays: true,
        transitionMeshes: true,
        nearCameraHighDetail: true,
        microVariation: true,
        benchmarkLabel: "universalis-inspired",
    },
    "phase-3-preview": {
        visualV2: true,
        macroVariation: true,
        materialTriplanar: true,
        materialWetness: true,
        surfaceMetadata: true,
        surfaceOverlays: true,
        transitionMeshes: true,
        nearCameraHighDetail: true,
        microVariation: true,
        benchmarkLabel: "phase-3-preview",
    },
    "pbr-premium": {
        visualV2: true,
        macroVariation: true,
        materialTriplanar: true,
        materialWetness: true,
        surfaceMetadata: true,
        surfaceOverlays: true,
        transitionMeshes: true,
        transitionMeshMinDistance: 20,
        transitionMeshMaxDistance: 44,
        viewConeCulling: true,
        viewConeThreshold: 0.12,
        horizonCulling: true,
        horizonExtraHeight: 48,
        nearCameraHighDetail: true,
        microVariation: true,
        benchmarkLabel: "pbr-premium",
    },
    "pbr-surface-lod": {
        visualV2: true,
        macroVariation: true,
        materialTriplanar: true,
        materialWetness: true,
        surfaceMetadata: true,
        surfaceOverlays: true,
        transitionMeshes: true,
        transitionMeshMinDistance: 18,
        transitionMeshMaxDistance: 36,
        viewConeCulling: true,
        viewConeThreshold: 0.12,
        horizonCulling: true,
        horizonExtraHeight: 42,
        nearCameraHighDetail: true,
        microVariation: true,
        benchmarkLabel: "pbr-surface-lod",
    },
    "phase-4-geometry": {
        visualV2: true,
        macroVariation: true,
        materialTriplanar: true,
        materialWetness: true,
        surfaceMetadata: true,
        surfaceOverlays: true,
        transitionMeshes: true,
        transitionMeshMinDistance: 24,
        transitionMeshMaxDistance: 48,
        viewConeCulling: true,
        viewConeThreshold: 0.12,
        horizonCulling: true,
        horizonExtraHeight: 48,
        nearCameraHighDetail: true,
        microVariation: true,
        benchmarkLabel: "phase-4-geometry",
    },
};
const defaultTerrainPhase0Settings = {
    visualV2: false,
    macroVariation: false,
    materialTriplanar: false,
    materialWetness: false,
    surfaceMetadata: false,
    surfaceOverlays: false,
    transitionMeshes: false,
    transitionMeshMinDistance: 16,
    transitionMeshMaxDistance: 96,
    viewConeCulling: false,
    viewConeThreshold: 0.18,
    horizonCulling: false,
    horizonExtraHeight: 32,
    nearCameraHighDetail: false,
    microVariation: false,
    benchmarkPreset: "off",
    benchmarkLabel: "default",
};
function getNumberParam(params, key, fallback) {
    const value = params.get(key);
    if (value == null)
        return fallback;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
}
function getBooleanParam(params, key, fallback) {
    const value = params.get(key);
    if (value == null)
        return fallback;
    return value === "1" || value === "true" || value === "on";
}
function getTerrainPhase0SettingsFromURL(params) {
    const preset = params.get("terrain-benchmark") || "off";
    const presetSettings = terrainPhase0Presets[preset] || terrainPhase0Presets.off;
    const visualV2 = getBooleanParam(params, "terrain-v2", presetSettings.visualV2 ?? defaultTerrainPhase0Settings.visualV2);
    const nearCameraHighDetail = getBooleanParam(params, "terrain-near-detail", presetSettings.nearCameraHighDetail ?? defaultTerrainPhase0Settings.nearCameraHighDetail);
    return {
        ...defaultTerrainPhase0Settings,
        ...presetSettings,
        benchmarkPreset: preset,
        benchmarkLabel: params.get("terrain-label") || presetSettings.benchmarkLabel || defaultTerrainPhase0Settings.benchmarkLabel,
        visualV2,
        macroVariation: getBooleanParam(params, "terrain-macro-variation", presetSettings.macroVariation ?? visualV2),
        materialTriplanar: getBooleanParam(params, "terrain-triplanar", presetSettings.materialTriplanar ?? defaultTerrainPhase0Settings.materialTriplanar),
        materialWetness: getBooleanParam(params, "terrain-wetness", presetSettings.materialWetness ?? defaultTerrainPhase0Settings.materialWetness),
        surfaceMetadata: getBooleanParam(params, "terrain-surface-metadata", presetSettings.surfaceMetadata ?? defaultTerrainPhase0Settings.surfaceMetadata),
        surfaceOverlays: getBooleanParam(params, "terrain-overlays", presetSettings.surfaceOverlays ?? defaultTerrainPhase0Settings.surfaceOverlays),
        transitionMeshes: getBooleanParam(params, "terrain-transition-meshes", presetSettings.transitionMeshes ?? defaultTerrainPhase0Settings.transitionMeshes),
        transitionMeshMinDistance: getNumberParam(params, "terrain-transition-min-distance", presetSettings.transitionMeshMinDistance ??
            defaultTerrainPhase0Settings.transitionMeshMinDistance),
        transitionMeshMaxDistance: getNumberParam(params, "terrain-transition-max-distance", presetSettings.transitionMeshMaxDistance ??
            defaultTerrainPhase0Settings.transitionMeshMaxDistance),
        viewConeCulling: getBooleanParam(params, "terrain-view-cone-culling", presetSettings.viewConeCulling ?? defaultTerrainPhase0Settings.viewConeCulling),
        viewConeThreshold: getNumberParam(params, "terrain-view-cone-threshold", presetSettings.viewConeThreshold ?? defaultTerrainPhase0Settings.viewConeThreshold),
        horizonCulling: getBooleanParam(params, "terrain-horizon-culling", presetSettings.horizonCulling ?? defaultTerrainPhase0Settings.horizonCulling),
        horizonExtraHeight: getNumberParam(params, "terrain-horizon-extra-height", presetSettings.horizonExtraHeight ?? defaultTerrainPhase0Settings.horizonExtraHeight),
        nearCameraHighDetail,
        microVariation: getBooleanParam(params, "terrain-micro-variation", presetSettings.microVariation ?? nearCameraHighDetail),
    };
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Debug/GenMap/DebugGenMap.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Debug/GenMap/DebugGenMap.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DebugGenMap: () => (/* binding */ DebugGenMap)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _divinevoxel_vlox_Util_TickInterval__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Util/TickInterval */ "../../packages/vlox/dist/Util/TickInterval.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");



class DebugGenMap {
    DVER;
    _onDispose = null;
    constructor(DVER) {
        this.DVER = DVER;
    }
    init(followPosition, followDirection, dimension = 0) {
        const container = document.createElement("div");
        container.style.position = "absolute";
        container.style.zIndex = "200";
        container.style.width = "250px";
        container.style.height = "250px";
        container.style.top = "0";
        container.style.left = "0";
        container.style.padding = "0";
        container.style.margin = "0";
        container.style.color = "white";
        document.body.append(container);
        const canvas = document.createElement("canvas");
        canvas.style.width = "250px";
        canvas.style.height = "250px";
        canvas.width = 250;
        canvas.height = 250;
        canvas.style.position = "relative";
        canvas.style.zIndex = "250";
        container.appendChild(canvas);
        const debugTextContainer = document.createElement("div");
        debugTextContainer.style.backgroundColor = "rgba(0,0,0,.1)";
        debugTextContainer.style.width = "250px";
        const positionText = document.createElement("pre");
        debugTextContainer.appendChild(positionText);
        container.appendChild(debugTextContainer);
        const offscreen = canvas.transferControlToOffscreen();
        this.DVER.threads.world.runTask("set-debug-map-canvas", offscreen, [
            offscreen,
        ]);
        const formatVector = (key, vector, round = false) => {
            return `[ ${key} ] x: ${round ? vector.x.toFixed(2) : vector.x} y: ${round ? vector.y.toFixed(2) : vector.y} z: ${round ? vector.z.toFixed(2) : vector.z}`;
        };
        const sectorPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
        const sectionPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
        const voxelPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
        const interval = new _divinevoxel_vlox_Util_TickInterval__WEBPACK_IMPORTED_MODULE_1__.TickInterval(() => {
            this.DVER.threads.world.runTask("update-debug-map-position", [
                followPosition.x,
                followPosition.y,
                followPosition.z,
            ]);
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(sectorPosition, followPosition);
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(sectionPosition, followPosition);
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(voxelPosition, followPosition);
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FloorInPlace(voxelPosition);
            _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.transformPosition(sectorPosition);
            _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.transformPosition(sectionPosition);
            _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.transformPosition(voxelPosition);
            positionText.innerText = [
                formatVector("world", followPosition, true),
                formatVector("sector", sectorPosition),
                formatVector("section", sectionPosition),
                formatVector("voxel", voxelPosition),
                `[ section index ] ${_divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getIndex(sectionPosition.x, sectionPosition.y, sectionPosition.z)}`,
                `[ voxel index ] ${_divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.getIndex(voxelPosition.x, voxelPosition.y, voxelPosition.z)}`,
            ].join("\n");
        }, 200);
        interval.start();
        /*
        this._onDispose = () => {
          interval.stop();
          engine.dispose();
          container.remove();
        }; */
    }
    dispose() {
        if (this._onDispose)
            this.dispose();
        this._onDispose = null;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Effects/Default/CandleParticles.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Effects/Default/CandleParticles.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CandleParticles: () => (/* binding */ CandleParticles)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Particles_particleSystem__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Particles/particleSystem */ "../../node_modules/@babylonjs/core/Particles/particleSystem.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/texture */ "../../node_modules/@babylonjs/core/Materials/Textures/texture.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Effects_VoxelEffect__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Effects/VoxelEffect */ "../../packages/vlox/dist/Voxels/Effects/VoxelEffect.js");
/* harmony import */ var _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Renderer/DVEBabylonRenderer */ "../../packages/vlox-babylon/dist/Renderer/DVEBabylonRenderer.js");





const smokeTexture = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAT0lEQVQ4jWNgGAW0BzU1Nf/J1kiMZkZSbG1pacFQz0SKq7KzszEMxmrA+/fvGd6/fw9nI9PoAKsXcNk2depU4ryArBmmCZtmvACbC4YpAAABtiTWb256SQAAAABJRU5ErkJggg==";
const flameTexture = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAwBAMAAADeCCZ4AAAAD1BMVEUAAAD/agD/2AD/AAD/9cYWS9TqAAAAAXRSTlMAQObYZgAAAG1JREFUCNd1zdEJhTAQRNEbtoHEvAaiKWDFDuy/qDcDoh8ihMtADiwZBGpHb8CSEGuFsp7KVFgG7CQUW22bgU3CtJ6nYlcOi5aINJMNf7wcYVfStYvusSXxE37uXvIecdj1T7c7FcyiVUQGj/sDkDALQ8S396AAAAAASUVORK5CYII=";
class CandleParticles extends _divinevoxel_vlox_Voxels_Effects_VoxelEffect__WEBPACK_IMPORTED_MODULE_3__.VoxelEffect {
    static id = "candle_particles";
    points;
    flameParticles;
    smokeParticles;
    init() {
        const scene = _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_4__.DVEBabylonRenderer.instance.scene;
        const meshPositoin = this.mesh.getPosition();
        {
            const particles = new _babylonjs_core_Particles_particleSystem__WEBPACK_IMPORTED_MODULE_0__.ParticleSystem("", 1000, scene);
            particles.isAnimationSheetEnabled = true;
            particles.beginAnimationLoop = true;
            this.flameParticles = particles;
            // Set the particle texture
            const texture = new _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_1__.Texture(flameTexture, scene, undefined, false, _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_1__.Texture.NEAREST_NEAREST_MIPNEAREST);
            particles.particleTexture = texture;
            particles.minLifeTime *= 2;
            particles.maxLifeTime *= 2;
            // Define sprite settings
            particles.spriteCellWidth = 8;
            particles.spriteCellHeight = 8;
            particles.startSpriteCellID = 0;
            particles.endSpriteCellID = 7;
            particles.spriteCellChangeSpeed = 4;
            particles.spriteCellLoop = true;
            particles.minSize = 0.25;
            particles.maxSize = 0.25;
            particles.gravity = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_2__.Vector3(0, 0, 0);
            particles.minEmitPower = 0;
            particles.maxEmitPower = 0;
            particles.startPositionFunction = (worldMatrix, positionToUpdate) => {
                const randomEmitter = Math.floor(Math.random() * (this.points.length / 3)) * 3;
                positionToUpdate.x = this.points[randomEmitter] + meshPositoin[0];
                positionToUpdate.y = this.points[randomEmitter + 1] + meshPositoin[1];
                positionToUpdate.z = this.points[randomEmitter + 2] + meshPositoin[2];
            };
            particles.start();
        }
        {
            const particles = new _babylonjs_core_Particles_particleSystem__WEBPACK_IMPORTED_MODULE_0__.ParticleSystem("", 1000, scene);
            this.smokeParticles = particles;
            // Set the particle texture
            const texture = new _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_1__.Texture(smokeTexture, scene, undefined, false, _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_1__.Texture.NEAREST_NEAREST_MIPNEAREST);
            particles.particleTexture = texture;
            particles.minSize = 0.3;
            particles.maxSize = 0.3;
            particles.gravity = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_2__.Vector3(0, 0, 0);
            particles.direction1 = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_2__.Vector3(-0.1, 1, -0.1);
            particles.direction2 = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_2__.Vector3(0.1, 1, 0.1);
            particles.minEmitPower = 0.5;
            particles.maxEmitPower = 1.25;
            particles.startPositionFunction = (worldMatrix, positionToUpdate) => {
                const randomEmitter = Math.floor(Math.random() * (this.points.length / 3)) * 3;
                positionToUpdate.x = this.points[randomEmitter] + meshPositoin[0];
                positionToUpdate.y = this.points[randomEmitter + 1] + meshPositoin[1];
                positionToUpdate.z = this.points[randomEmitter + 2] + meshPositoin[2];
            };
            particles.start();
        }
    }
    setPoints(pointss) {
        this.points = pointss;
        this.flameParticles.emitRate = pointss.length / 3;
        this.smokeParticles.emitRate = pointss.length / 3;
    }
    dispose() {
        this.flameParticles.dispose();
        this.smokeParticles.dispose();
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Effects/InitDefaultEffects.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Effects/InitDefaultEffects.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_Voxels_Effects_VoxelEffectRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Effects/VoxelEffectRegister */ "../../packages/vlox/dist/Voxels/Effects/VoxelEffectRegister.js");
/* harmony import */ var _Default_CandleParticles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Default/CandleParticles */ "../../packages/vlox-babylon/dist/Effects/Default/CandleParticles.js");


/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
    _divinevoxel_vlox_Voxels_Effects_VoxelEffectRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelEffectRegister.register(_Default_CandleParticles__WEBPACK_IMPORTED_MODULE_1__.CandleParticles);
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Init/Classic/InitDVEBRClassic.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Init/Classic/InitDVEBRClassic.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InitDVEBRClassic)
/* harmony export */ });
/* harmony import */ var _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Shaders/DVEBRShaderStore */ "../../packages/vlox-babylon/dist/Shaders/DVEBRShaderStore.js");
/* harmony import */ var _Shaders_Code_VoxelBaseShader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Shaders/Code/VoxelBaseShader */ "../../packages/vlox-babylon/dist/Shaders/Code/VoxelBaseShader.js");
/* harmony import */ var _Shaders_Code_ItemShader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Shaders/Code/ItemShader */ "../../packages/vlox-babylon/dist/Shaders/Code/ItemShader.js");
/* harmony import */ var _Shaders_Code_VoxelParticleShader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Shaders/Code/VoxelParticleShader */ "../../packages/vlox-babylon/dist/Shaders/Code/VoxelParticleShader.js");
/* harmony import */ var _Matereials_Classic_DVEBRClassicMaterial__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Matereials/Classic/DVEBRClassicMaterial */ "../../packages/vlox-babylon/dist/Matereials/Classic/DVEBRClassicMaterial.js");
/* harmony import */ var _Default_CreateDefaultRenderer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Default/CreateDefaultRenderer */ "../../packages/vlox-babylon/dist/Init/Default/CreateDefaultRenderer.js");
/* harmony import */ var _divinevoxel_vlox_Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Util/WorkItemProgress */ "../../packages/vlox/dist/Util/WorkItemProgress.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../Scene/SceneUBO */ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js");
/* harmony import */ var _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @divinevoxel/vlox/Textures/TextureManager */ "../../packages/vlox/dist/Textures/TextureManager.js");










const defaultMaterials = [
    "dve_glow",
    "dve_flora",
    "dve_flora_transparent",
    "dve_solid",
    "dve_transparent",
    "dve_liquid",
];
const TERRAIN_CLASS_UNIFORM_SIZE = 512;
const TerrainMaterialClass = {
    Default: 0,
    Soil: 1,
    Rock: 2,
    Flora: 3,
    Liquid: 4,
    Wood: 5,
    Cultivated: 6,
    Exotic: 7,
};
function classifyTextureKey(key) {
    const id = key.split(":")[0];
    if (id.includes("liquid") || id.includes("foam") || id.includes("ether")) {
        return TerrainMaterialClass.Liquid;
    }
    if (id.includes("grass") ||
        id.includes("leaves") ||
        id.includes("vine") ||
        id.includes("wheat")) {
        return TerrainMaterialClass.Flora;
    }
    if (id.includes("farmland")) {
        return TerrainMaterialClass.Cultivated;
    }
    if (id.includes("dirt") || id.includes("mud") || id.includes("sand")) {
        return TerrainMaterialClass.Soil;
    }
    if (id.includes("log") || id.includes("wood")) {
        return TerrainMaterialClass.Wood;
    }
    if (id.includes("dream") || id.includes("dread")) {
        return TerrainMaterialClass.Exotic;
    }
    if (id.includes("stone") || id.includes("pillar")) {
        return TerrainMaterialClass.Rock;
    }
    return TerrainMaterialClass.Default;
}
function buildTerrainMaterialClassLookup() {
    const texture = _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_9__.TextureManager.getTexture("dve_voxel");
    const lookup = new Array(TERRAIN_CLASS_UNIFORM_SIZE).fill(TerrainMaterialClass.Default);
    for (const [key, index] of Object.entries(texture.textureMap)) {
        if (index >= TERRAIN_CLASS_UNIFORM_SIZE)
            continue;
        lookup[index] = Math.max(lookup[index], classifyTextureKey(key));
    }
    return lookup;
}
function getClassicTerrainUniforms() {
    return /* glsl */ `
uniform float dve_terrain_material_class[${TERRAIN_CLASS_UNIFORM_SIZE}];
`;
}
function getClassicTerrainShaderFunctions() {
    return /* glsl */ `
float dveHash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float dveNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float n000 = dveHash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = dveHash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = dveHash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = dveHash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = dveHash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = dveHash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = dveHash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = dveHash13(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  float nxy0 = mix(nx00, nx10, f.y);
  float nxy1 = mix(nx01, nx11, f.y);
  return mix(nxy0, nxy1, f.z);
}

float dveFbm3(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int octave = 0; octave < 4; octave++) {
    value += dveNoise3(p) * amplitude;
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

float dveWetnessMask(vec3 normalDir, vec3 worldPos) {
  float upward = clamp(normalDir.y * 0.5 + 0.5, 0.0, 1.0);
  float macro = dveFbm3(worldPos * 0.045 + vec3(13.1, 0.0, -7.3));
  float drainage = 1.0 - clamp(abs(normalDir.y), 0.0, 1.0);
  return clamp(upward * 0.55 + macro * 0.35 - drainage * 0.15, 0.0, 1.0);
}

float dveEdgeMask(vec2 faceUV) {
  vec2 centered = abs(faceUV - 0.5) * 2.0;
  float edge = max(centered.x, centered.y);
  return smoothstep(0.7, 0.985, edge);
}

float dveTopExposureMask(vec3 normalDir, vec3 worldPos) {
  float upward = smoothstep(0.18, 0.88, normalDir.y);
  float breakup = dveFbm3(worldPos * 0.03 + vec3(-4.7, 9.2, 2.1));
  return clamp(upward * 0.7 + breakup * 0.35, 0.0, 1.0);
}

float dveCavityMask(vec4 ao, vec3 worldPos) {
  float aoAverage = (ao.x + ao.y + ao.z + ao.w) * 0.25;
  float cavity = clamp(1.0 - aoAverage, 0.0, 1.0);
  float breakup = dveFbm3(worldPos * 0.12 + vec3(6.1, -2.4, 8.7));
  return clamp(cavity * 0.75 + breakup * 0.2, 0.0, 1.0);
}

float dveDistanceBoost(float distanceValue) {
  return 1.0 - smoothstep(24.0, 128.0, distanceValue);
}

float dveCenterMask(vec2 faceUV) {
  vec2 centered = abs(faceUV - 0.5) * 2.0;
  float radial = dot(centered, centered);
  return 1.0 - smoothstep(0.18, 1.12, radial);
}

float dveNearFieldMask(float distanceValue, float startDistance, float endDistance) {
  return 1.0 - smoothstep(startDistance, endDistance, distanceValue);
}
`;
}
function getClassicTerrainShaderAfter(material) {
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain;
    if (!terrain.visualV2 &&
        !terrain.macroVariation &&
        !terrain.materialTriplanar &&
        !terrain.materialWetness &&
        !terrain.surfaceMetadata &&
        !terrain.surfaceOverlays &&
        !terrain.transitionMeshes &&
        !terrain.nearCameraHighDetail &&
        !terrain.microVariation) {
        return "";
    }
    const isLiquid = material.includes("liquid");
    const isTransparent = material.includes("transparent");
    const isGlow = material.includes("glow");
    if (isLiquid) {
        return terrain.visualV2
            ? /* glsl */ `
vec3 dveLiquidTint = mix(vec3(1.08, 1.14, 1.22), vec3(0.52, 0.72, 1.18), dveFbm3(worldPOS * 0.04));
FragColor.rgb *= dveLiquidTint;
`
            : "";
    }
    const surfaceMetadataSetup = /* glsl */ `
float dveMaterialIndex = float(min(int(vUV.z + 0.5), ${TERRAIN_CLASS_UNIFORM_SIZE - 1}));
float dveMaterialClass = dve_terrain_material_class[int(dveMaterialIndex)];
float dveCloseBoost = dveDistanceBoost(vDistance);
float dveSurfaceExposure = clamp(vMetadata.x, 0.0, 1.0);
float dveSurfaceSlope = clamp(vMetadata.y, 0.0, 1.0);
float dveSurfaceCavity = clamp(vMetadata.z, 0.0, 1.0);
float dveSurfaceTop = clamp(vMetadata.w, 0.0, 1.0);
float dveMacroBase = clamp(dveFbm3(worldPOS * 0.035) * 1.2, 0.0, 1.0);
float dveMacroBands = dveFbm3(vec3(worldPOS.x * 0.018, worldPOS.y * 0.045, worldPOS.z * 0.018) + vec3(17.2, -3.1, 8.4));
float dveMacroPatch = dveFbm3(worldPOS * 0.012 + vec3(-9.7, 5.2, 11.1));
float dveBaseCavity = max(dveCavityMask(vAO, worldPOS), dveSurfaceCavity * 0.82);
float dveWetnessBase = clamp(dveWetnessMask(normalDir, worldPOS) * 0.72 + dveSurfaceCavity * 0.14 + (1.0 - dveSurfaceExposure) * 0.08, 0.0, 1.0);
float dveNearField = dveNearFieldMask(vDistance, 10.0, 56.0);
float dveCenterBlend = dveCenterMask(iUV);
float dveMicroNoise = dveFbm3(worldPOS * 0.34 + normalDir * 2.3);
float dveMicroNoiseFine = dveFbm3(worldPOS * 0.72 + vec3(iUV, dveSurfaceSlope) * 2.8);
float dveOrganicMaterial = 0.08;
if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0) {
  dveOrganicMaterial = 0.95;
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  dveOrganicMaterial = 1.0;
}
if (dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0) {
  dveOrganicMaterial = 0.92;
}
if (dveMaterialClass == ${TerrainMaterialClass.Wood}.0) {
  dveOrganicMaterial = 0.48;
}
if (dveMaterialClass == ${TerrainMaterialClass.Exotic}.0) {
  dveOrganicMaterial = 0.72;
}
if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  dveOrganicMaterial = 0.15;
}
`;
    const visualV2Code = terrain.visualV2
        ? /* glsl */ `
float dveTopExposure = ${terrain.surfaceMetadata
            ? "mix(dveTopExposureMask(normalDir, worldPOS), dveSurfaceExposure, 0.85)"
            : "dveTopExposureMask(normalDir, worldPOS)"};
float dveEdgeWear = dveEdgeMask(iUV);
float dveCavity = ${terrain.surfaceMetadata
            ? "dveBaseCavity"
            : "dveCavityMask(vAO, worldPOS)"};
terrainColor = pow(max(terrainColor, vec3(0.0)), vec3(0.9));
terrainColor = mix(terrainColor, terrainColor * vec3(1.12, 1.1, 1.06), dveTopExposure * 0.18);
terrainColor = mix(terrainColor, terrainColor * vec3(0.74, 0.72, 0.7), dveCavity * 0.2);
terrainColor += vec3(0.045, 0.04, 0.03) * dveEdgeWear * (0.1 + dveCloseBoost * 0.08);
float dveEdgeRim = dveEdgeWear * (1.0 - abs(normalDir.y));
terrainColor = mix(terrainColor, terrainColor * vec3(1.06, 1.04, 1.01), dveEdgeRim * 0.08);

if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0) {
  terrainColor *= vec3(1.1, 0.96, 0.86);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.06, 1.02, 0.94), dveTopExposure * 0.2);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.78, 0.68, 0.6), dveCavity * 0.22);
}
if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor *= vec3(0.96, 1.0, 1.06);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.1, 1.08, 1.05), dveEdgeWear * 0.18);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.76, 0.8, 0.88), dveCavity * 0.12);
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor *= vec3(0.9, 1.12, 0.88);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.08, 1.1, 0.98), dveTopExposure * 0.18);
}
if (dveMaterialClass == ${TerrainMaterialClass.Wood}.0) {
  terrainColor *= vec3(1.06, 0.9, 0.78);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.04, 0.96, 0.88), dveEdgeWear * 0.16);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.72, 0.62, 0.54), dveCavity * 0.2);
}
if (dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0) {
  terrainColor *= vec3(1.12, 1.02, 0.9);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.76, 0.68, 0.58), dveCavity * 0.18);
}
if (dveMaterialClass == ${TerrainMaterialClass.Exotic}.0) {
  terrainColor *= vec3(0.94, 0.88, 1.12);
  terrainColor += vec3(0.06, 0.02, 0.1) * dveEdgeWear * 0.2;
}

float dveSlopeWearMask = clamp(dveSurfaceSlope * (1.0 - dveSurfaceCavity * 0.5), 0.0, 1.0);
terrainColor = mix(terrainColor, terrainColor * vec3(0.82, 0.78, 0.74), dveSlopeWearMask * 0.12);
`
        : "";
    const macroVariationCode = terrain.macroVariation && !isTransparent && !isGlow
        ? /* glsl */ `
float dveMacroBlend = clamp(dveMacroBase * 0.52 + dveMacroBands * 0.28 + dveMacroPatch * 0.2, 0.0, 1.0);
float dveMacroTintMask = clamp(mix(dveMacroPatch, dveMacroBands, 0.45) + dveSurfaceExposure * 0.08 - dveSurfaceCavity * 0.06, 0.0, 1.0);
vec3 dveMacroTint = mix(vec3(0.7, 0.64, 0.58), vec3(1.22, 1.14, 1.04), dveMacroBlend);
terrainColor *= dveMacroTint;
terrainColor = mix(terrainColor, terrainColor * vec3(0.86, 0.82, 0.78), (1.0 - dveMacroTintMask) * 0.1 * (0.55 + dveOrganicMaterial * 0.45));
terrainColor = mix(terrainColor, terrainColor * vec3(1.08, 1.05, 1.01), dveMacroTintMask * 0.08);

if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0 || dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.12, 0.98, 0.88), dveMacroBlend * 0.22);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.82, 0.74, 0.66), (1.0 - dveMacroTintMask) * 0.16);
}
if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.86, 0.9, 0.98), dveMacroBlend * 0.2);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.1, 1.06, 1.0), dveMacroBands * 0.12);
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.84, 1.04, 0.82), dveMacroBlend * 0.2);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.1, 1.14, 0.98), dveMacroTintMask * 0.12);
}
if (dveMaterialClass == ${TerrainMaterialClass.Wood}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.08, 0.94, 0.82), dveMacroBands * 0.16);
}
if (dveMaterialClass == ${TerrainMaterialClass.Exotic}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.92, 0.84, 1.1), dveMacroBlend * 0.22);
  terrainColor += vec3(0.04, 0.01, 0.08) * dveMacroTintMask * 0.16;
}
`
        : "";
    const surfaceOverlaysCode = terrain.surfaceOverlays && !isTransparent && !isGlow
        ? /* glsl */ `
float dveOverlayNoise = dveFbm3(worldPOS * 0.11 + vec3(4.3, -1.7, 8.1));
float dveDepositionMask = clamp(dveSurfaceTop * (1.0 - dveSurfaceSlope) * 0.66 + dveSurfaceCavity * 0.08 + dveOverlayNoise * 0.14, 0.0, 1.0);
float dveMossMask = clamp(dveWetnessBase * 0.38 + dveSurfaceCavity * 0.3 + (1.0 - dveSurfaceSlope) * 0.08 - dveSurfaceExposure * 0.12, 0.0, 1.0);
float dveDustMask = clamp(dveSurfaceExposure * 0.3 + (1.0 - dveWetnessBase) * 0.18 + dveOverlayNoise * 0.1, 0.0, 1.0);
float dveCrustMask = clamp(dveSurfaceExposure * 0.18 + dveSurfaceCavity * 0.24 + dveOverlayNoise * 0.18, 0.0, 1.0);

if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.7, 0.9, 0.68), dveMossMask * 0.22);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.1, 1.06, 0.98), dveDepositionMask * 0.16);
}
if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0 || dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.12, 1.08, 0.94), dveDepositionMask * 0.18);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.68, 0.78, 0.62), dveMossMask * 0.12);
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.06, 1.1, 0.96), dveDepositionMask * 0.1);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.78, 0.94, 0.74), dveMossMask * 0.16);
}
if (dveMaterialClass == ${TerrainMaterialClass.Wood}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.76, 0.88, 0.74), dveMossMask * 0.12);
  terrainColor = mix(terrainColor, terrainColor * vec3(1.04, 1.0, 0.9), dveDustMask * 0.08);
}
if (dveMaterialClass == ${TerrainMaterialClass.Exotic}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.02, 0.92, 1.14), dveCrustMask * 0.18);
  terrainColor += vec3(0.05, 0.04, 0.09) * dveCrustMask * 0.12;
}
`
        : "";
    const microVariationCode = terrain.microVariation && !isTransparent
        ? /* glsl */ `
float dveMicroRelief = clamp(dveMicroNoise * 0.62 + dveMicroNoiseFine * 0.38, 0.0, 1.0);
float dveMicroEdge = dveEdgeMask(iUV) * (0.18 + dveSurfaceSlope * 0.22);
float dveMicroBreakup = clamp((dveMicroNoiseFine - 0.5) * 1.3 + 0.5, 0.0, 1.0);
terrainColor = mix(terrainColor, terrainColor * mix(vec3(0.94, 0.92, 0.9), vec3(1.05, 1.04, 1.01), dveMicroRelief), dveNearField * 0.06 * (0.45 + dveOrganicMaterial * 0.55));
terrainColor += vec3(0.03, 0.026, 0.022) * dveCenterBlend * dveNearField * dveSurfaceTop * 0.07 * dveOrganicMaterial;
terrainColor = mix(terrainColor, terrainColor * vec3(0.86, 0.84, 0.82), dveMicroEdge * dveNearField * 0.07 * (0.35 + dveOrganicMaterial * 0.65));

if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.92, 0.94, 0.97), dveMicroBreakup * dveNearField * 0.05);
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.94, 1.03, 0.92), dveMicroBreakup * dveNearField * 0.06);
}
`
        : "";
    const nearCameraHighDetailCode = terrain.nearCameraHighDetail && !isTransparent
        ? /* glsl */ `
float dveNearFocus = dveNearField * (0.42 + dveSurfaceTop * 0.3 + dveOrganicMaterial * 0.18);
terrainColor = mix(terrainColor, terrainColor * vec3(1.04, 1.03, 1.01), dveCenterBlend * dveNearFocus * 0.12);
terrainColor = mix(terrainColor, terrainColor * vec3(0.8, 0.78, 0.76), dveEdgeMask(iUV) * dveNearFocus * 0.08);
`
        : "";
    const transitionMeshesCode = terrain.transitionMeshes && !isTransparent
        ? /* glsl */ `
float dveSoftCap = dveCenterBlend * dveSurfaceTop * (1.0 - dveSurfaceSlope);
float dveShoulder = dveEdgeMask(iUV) * (0.18 + dveSurfaceSlope * 0.4);
float dveTransitionBlend = dveNearField * (0.28 + dveOrganicMaterial * 0.72);
terrainColor = mix(terrainColor, terrainColor * vec3(1.08, 1.06, 1.03), dveSoftCap * dveTransitionBlend * 0.14);
terrainColor = mix(terrainColor, terrainColor * vec3(0.8, 0.78, 0.76), dveShoulder * dveTransitionBlend * 0.08);

if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0 || dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0 || dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor += vec3(0.036, 0.032, 0.025) * dveSoftCap * dveNearField * 0.12;
}
if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.9, 0.92, 0.96), dveShoulder * dveNearField * 0.08);
}
`
        : "";
    const triplanarCode = terrain.materialTriplanar && !isTransparent
        ? /* glsl */ `
float dveCliffMask = smoothstep(0.18, 0.82, ${terrain.surfaceMetadata ? "max(slope, dveSurfaceSlope)" : "slope"});
float dveStrata = dveFbm3(vec3(worldPOS.x * 0.08, worldPOS.y * 0.18, worldPOS.z * 0.08));
float dveStrataBands = smoothstep(0.28, 0.72, abs(fract(worldPOS.y * 0.16 + dveStrata * 0.6) - 0.5) * 2.0);
vec3 dveCliffTint = mix(vec3(0.74, 0.7, 0.66), vec3(1.12, 1.08, 1.02), dveStrata);
terrainColor = mix(terrainColor, terrainColor * dveCliffTint + vec3(0.04, 0.03, 0.02), dveCliffMask * 0.62);
terrainColor += vec3(0.04, 0.025, 0.01) * dveCliffMask;
terrainColor = mix(terrainColor, terrainColor * vec3(1.08, 1.06, 1.02), dveCliffMask * dveStrataBands * 0.18);

if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.12, 1.08, 1.02), dveCliffMask * 0.28);
  terrainColor = mix(terrainColor, terrainColor * vec3(0.84, 0.88, 0.94), dveCliffMask * (1.0 - dveStrataBands) * 0.1);
}
if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0 || dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.06, 0.98, 0.9), dveCliffMask * 0.24);
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.92, 1.06, 0.9), dveCliffMask * 0.12);
}
if (dveMaterialClass == ${TerrainMaterialClass.Exotic}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.96, 0.92, 1.08), dveCliffMask * 0.2);
}
`
        : "";
    const wetnessCode = terrain.materialWetness && !isTransparent && !isGlow
        ? /* glsl */ `
float dveWetness = ${terrain.surfaceMetadata
            ? "dveWetnessBase"
            : "dveWetnessMask(normalDir, worldPOS)"};
terrainColor = mix(terrainColor, terrainColor * vec3(0.52, 0.6, 0.72), dveWetness * 0.32);
vec3 viewDir = normalize(cameraPosition - worldPOS);
float dveSheen = pow(1.0 - max(dot(normalDir, viewDir), 0.0), 3.0);
terrainColor += vec3(0.1, 0.12, 0.16) * dveSheen * dveWetness * 0.28;
terrainColor = mix(terrainColor, terrainColor * vec3(0.68, 0.74, 0.82), dveWetness * dveBaseCavity * 0.05);

if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0 || dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.58, 0.64, 0.76), dveWetness * 0.16);
}
if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor += vec3(0.05, 0.06, 0.08) * dveWetness * 0.12;
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.74, 0.86, 0.74), dveWetness * 0.12);
}
`
        : "";
    const surfaceMetadataCode = terrain.surfaceMetadata && !isTransparent
        ? /* glsl */ `
terrainColor = mix(terrainColor, terrainColor * vec3(1.06, 1.05, 1.02), dveSurfaceExposure * 0.12);
terrainColor = mix(terrainColor, terrainColor * vec3(0.76, 0.74, 0.72), dveSurfaceCavity * 0.18);
terrainColor += vec3(0.035, 0.03, 0.025) * dveSurfaceSlope * (0.16 + dveCloseBoost * 0.18);
terrainColor = mix(terrainColor, terrainColor * vec3(1.04, 1.03, 1.0), dveSurfaceTop * 0.08);

if (dveMaterialClass == ${TerrainMaterialClass.Rock}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(1.08, 1.06, 1.02), dveSurfaceExposure * 0.12);
}
if (dveMaterialClass == ${TerrainMaterialClass.Soil}.0 || dveMaterialClass == ${TerrainMaterialClass.Cultivated}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.82, 0.76, 0.68), dveSurfaceCavity * 0.12);
}
if (dveMaterialClass == ${TerrainMaterialClass.Flora}.0) {
  terrainColor = mix(terrainColor, terrainColor * vec3(0.94, 1.04, 0.92), dveSurfaceExposure * 0.08);
}
`
        : "";
    return /* glsl */ `
vec3 terrainColor = FragColor.rgb;
vec3 normalDir = normalize(vNormal);
float slope = 1.0 - abs(normalDir.y);
${surfaceMetadataSetup}
${visualV2Code}
${macroVariationCode}
${surfaceOverlaysCode}
${microVariationCode}
${nearCameraHighDetailCode}
${transitionMeshesCode}
${triplanarCode}
${wetnessCode}
${surfaceMetadataCode}
FragColor.rgb = terrainColor;
`;
}
async function InitDVEBRClassic(initData) {
    if (initData.textureSize) {
        _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.rendererSettings.textureSize = [
            ...initData.textureSize,
        ];
    }
    const progress = new _divinevoxel_vlox_Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_6__.WorkItemProgress();
    if (initData.getProgress)
        initData.getProgress(progress);
    progress.startTask("Init Classic Renderer");
    await (0,_Default_CreateDefaultRenderer__WEBPACK_IMPORTED_MODULE_5__.CreateTextures)(initData.scene, initData.textureData, progress);
    const terrainMaterialClassLookup = buildTerrainMaterialClassLookup();
    const engine = initData.scene.getEngine();
    _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_8__.SceneUBO.UniformBufferSuppourted = engine.supportsUniformBuffers;
    //items
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.setShaderData("dve_item", [
        "world",
        "viewProjection",
        "dve_item",
        "dve_item_animation",
        "dve_item_animation_size",
    ], ["position", "normal", "textureIndex", "uv"]);
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.storeShader("dve_item", "vertex", _Shaders_Code_ItemShader__WEBPACK_IMPORTED_MODULE_2__.ItemShader.GetVertex());
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.storeShader("dve_item", "frag", _Shaders_Code_ItemShader__WEBPACK_IMPORTED_MODULE_2__.ItemShader.GetFragment());
    //voxel particles
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.setShaderData("dve_voxel_particle", [
        "world",
        "viewProjection",
        "dve_voxel",
        "dve_voxel_animation",
        "dve_voxel_animation_size",
    ], ["position", "normal", "uv", "color"]);
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.storeShader("dve_voxel_particle", "vertex", _Shaders_Code_VoxelParticleShader__WEBPACK_IMPORTED_MODULE_3__.VoxelParticleShader.GetVertex());
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.storeShader("dve_voxel_particle", "frag", _Shaders_Code_VoxelParticleShader__WEBPACK_IMPORTED_MODULE_3__.VoxelParticleShader.GetFragment());
    for (const material of defaultMaterials) {
        const terrainFunctions = getClassicTerrainShaderFunctions();
        const terrainAfter = getClassicTerrainShaderAfter(material);
        _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.setShaderData(material, [
            "world",
            "viewProjection",
            "worldOrigin",
            "cameraPosition",
            "dve_terrain_material_class",
            "dve_voxel",
            "dve_voxel_animation",
            "dve_voxel_animation_size",
        ], ["position", "normal", "voxelData", "metadata", "textureIndex", "uv", "colors"]);
        _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.storeShader(material, "vertex", _Shaders_Code_VoxelBaseShader__WEBPACK_IMPORTED_MODULE_1__.VoxelBaseShader.GetVertex({
            doAO: true,
        }));
        _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_0__.DVEBRShaderStore.storeShader(material, "frag", material.includes("liquid")
            ? _Shaders_Code_VoxelBaseShader__WEBPACK_IMPORTED_MODULE_1__.VoxelBaseShader.GetFragment({
                main: _Shaders_Code_VoxelBaseShader__WEBPACK_IMPORTED_MODULE_1__.VoxelBaseShader.DefaultLiquidFragmentMain(true),
                functions: terrainFunctions,
                uniforms: getClassicTerrainUniforms(),
                inMainAfter: terrainAfter,
            })
            : _Shaders_Code_VoxelBaseShader__WEBPACK_IMPORTED_MODULE_1__.VoxelBaseShader.GetFragment({
                main: _Shaders_Code_VoxelBaseShader__WEBPACK_IMPORTED_MODULE_1__.VoxelBaseShader.DefaultFragmentMain(true),
                functions: terrainFunctions,
                uniforms: getClassicTerrainUniforms(),
                inMainAfter: terrainAfter,
            }));
    }
    const renderer = await (0,_Default_CreateDefaultRenderer__WEBPACK_IMPORTED_MODULE_5__.CreateDefaultRenderer)({
        progress,
        afterCreate: async (_renderer, materials) => {
            for (const material of materials) {
                if (!(material instanceof _Matereials_Classic_DVEBRClassicMaterial__WEBPACK_IMPORTED_MODULE_4__.DVEBRClassicMaterial))
                    continue;
                material.setNumberArray("dve_terrain_material_class", terrainMaterialClassLookup);
            }
        },
        createMaterial: (renderer, scene, matData) => {
            const newMat = new _Matereials_Classic_DVEBRClassicMaterial__WEBPACK_IMPORTED_MODULE_4__.DVEBRClassicMaterial(renderer.sceneOptions, matData.id, {
                scene,
                data: {
                    effectId: matData.shaderId,
                    textureTypeId: matData.textureTypeId || "",
                },
                ...matData,
            });
            newMat.createMaterial(scene);
            return newMat;
        },
        scene: initData.scene,
        textureData: initData.textureData,
        textureTypes: initData.textureTypes,
        substances: initData.substances,
    });
    renderer.sceneOptions.shade.doSun = true;
    renderer.sceneOptions.shade.doRGB = true;
    renderer.sceneOptions.shade.doAO = true;
    renderer.sceneOptions.shade.doColor = true;
    renderer.sceneOptions.levels.baseLevel = 0.2;
    renderer.sceneOptions.levels.sunLevel = 1;
    renderer.sceneOptions.fog.setColor(255, 255, 255);
    renderer.sceneOptions.fog.heightFactor = 0.25;
    renderer.sceneOptions.sky.setColor(130, 174, 255);
    renderer.sceneOptions.sky.horizonStart = 0;
    renderer.sceneOptions.sky.horizon = 64;
    renderer.sceneOptions.sky.horizonEnd = 120;
    renderer.sceneOptions.sky.startBlend = 100;
    renderer.sceneOptions.sky.endBlend = 150;
    if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.visualV2) {
        renderer.sceneOptions.sky.setColor(186, 214, 255);
        renderer.sceneOptions.levels.baseLevel = 0.3;
    }
    if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.macroVariation) {
        renderer.sceneOptions.fog.heightFactor = Math.max(renderer.sceneOptions.fog.heightFactor, 0.32);
    }
    if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.materialTriplanar) {
        renderer.sceneOptions.fog.setColor(255, 228, 204);
        renderer.sceneOptions.fog.heightFactor = 0.4;
    }
    if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.materialWetness) {
        renderer.sceneOptions.sky.setColor(86, 118, 168);
        renderer.sceneOptions.fog.setColor(132, 154, 196);
        renderer.sceneOptions.levels.baseLevel = 0.12;
    }
    if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.surfaceOverlays) {
        renderer.sceneOptions.fog.heightFactor = Math.max(renderer.sceneOptions.fog.heightFactor, 0.45);
    }
    if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.nearCameraHighDetail) {
        renderer.sceneOptions.levels.baseLevel = Math.max(renderer.sceneOptions.levels.baseLevel, 0.18);
    }
    if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.microVariation) {
        renderer.sceneOptions.levels.baseLevel = Math.max(renderer.sceneOptions.levels.baseLevel, 0.22);
    }
    renderer.sceneOptions.ubo.buffer?.update();
    progress.endTask();
    return renderer;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Init/CreateDisplayIndex.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Init/CreateDisplayIndex.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CreateDisplayIndex)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_MeshVoxel__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/MeshVoxel */ "../../packages/vlox/dist/Mesher/Voxels/MeshVoxel.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Cursor/VoxelCursor */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js");
/* harmony import */ var _divinevoxel_vlox_Voxels___WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/ */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Renderer/DVEBabylonRenderer */ "../../packages/vlox-babylon/dist/Renderer/DVEBabylonRenderer.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");
/* harmony import */ var _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Textures/TextureManager */ "../../packages/vlox/dist/Textures/TextureManager.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Indexes_VoxelIndex__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Indexes/VoxelIndex */ "../../packages/vlox/dist/Voxels/Indexes/VoxelIndex.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Indexes_VoxelModelIndex__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Indexes/VoxelModelIndex */ "../../packages/vlox/dist/Voxels/Indexes/VoxelModelIndex.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Indexes_VoxelTextureIndex__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Indexes/VoxelTextureIndex */ "../../packages/vlox/dist/Voxels/Indexes/VoxelTextureIndex.js");
/* harmony import */ var _divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @divinevoxel/vlox/Cache/CacheManager */ "../../packages/vlox/dist/Cache/CacheManager.js");
/* harmony import */ var _Meshes_DVEBRVoxelMesh__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../Meshes/DVEBRVoxelMesh */ "../../packages/vlox-babylon/dist/Meshes/DVEBRVoxelMesh.js");
/* harmony import */ var _Voxels_VoxelImager__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../Voxels/VoxelImager */ "../../packages/vlox-babylon/dist/Voxels/VoxelImager.js");
/* harmony import */ var _divinevoxel_vlox_Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @divinevoxel/vlox/Util/WorkItemProgress */ "../../packages/vlox/dist/Util/WorkItemProgress.js");














const dataTool = new _divinevoxel_vlox_Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelCursor();
let canvas = document.createElement("canvas");
let context = canvas.getContext("2d");
async function loadAndInvertImage(imgSrcData) {
    if (!context)
        throw new Error("Canvas 2D context is required");
    const image = typeof imgSrcData === "string" ? new Image() : imgSrcData;
    if (typeof imgSrcData === "string") {
        image.crossOrigin = "anonymous";
    }
    const ensureReady = () => {
        if (typeof image.decode === "function") {
            return image.decode().catch((err) => {
                if (image.complete && image.naturalWidth > 0)
                    return;
                throw err;
            });
        }
        if (image.complete && image.naturalWidth > 0)
            return Promise.resolve();
        return new Promise((resolve, reject) => {
            const onLoad = () => resolve();
            const onError = (e) => reject(e);
            image.addEventListener("load", onLoad, { once: true });
            image.addEventListener("error", onError, { once: true });
        });
    };
    if (typeof imgSrcData === "string") {
        image.src = imgSrcData;
    }
    await ensureReady();
    const w = image.naturalWidth;
    const h = image.naturalHeight;
    canvas.width = w;
    canvas.height = h;
    context.clearRect(0, 0, w, h);
    context.imageSmoothingEnabled = false;
    context.save();
    context.translate(0, h);
    context.scale(1, -1);
    context.drawImage(image, 0, 0, w, h);
    context.restore();
    return canvas.toDataURL("image/png");
}
const buildMesh = (scene, voxelData, voxelId, stateID) => {
    const meshedVoxel = (0,_divinevoxel_vlox_Mesher_Voxels_MeshVoxel__WEBPACK_IMPORTED_MODULE_1__.MeshVoxel)(voxelData);
    if (!meshedVoxel)
        return false;
    dataTool.setRaw(voxelData).process();
    const renderedMaterial = dataTool.getRenderedMaterial();
    const material = _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_4__.DVEBabylonRenderer.instance.materials.get(renderedMaterial);
    if (!material)
        throw new Error(`Could not load material ${renderedMaterial}`);
    const mesh = new _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_0__.Mesh(crypto.randomUUID(), scene);
    mesh.material = material._material;
    _divinevoxel_vlox_Voxels_Indexes_VoxelModelIndex__WEBPACK_IMPORTED_MODULE_8__.VoxelModelIndex.registerModel(voxelId, stateID, meshedVoxel[0], renderedMaterial, material._material);
    _Meshes_DVEBRVoxelMesh__WEBPACK_IMPORTED_MODULE_11__.DVEBRVoxelMesh.UpdateVertexData(mesh, scene.getEngine(), meshedVoxel[0][0]);
    return mesh;
};
async function CreateDisplayIndex(data, getProgress) {
    const progress = new _divinevoxel_vlox_Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_13__.WorkItemProgress();
    if (getProgress)
        getProgress(progress);
    progress.startTask("Create Display Index");
    progress.setStatus("Building Display Index");
    const voxelIndex = new _divinevoxel_vlox_Voxels_Indexes_VoxelIndex__WEBPACK_IMPORTED_MODULE_7__.VoxelIndex(data);
    if (!_divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__.CacheManager.cacheStoreEnabled &&
        _divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__.CacheManager.cacheLoadEnabled &&
        _divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__.CacheManager.cachedData?.displayIndex) {
        _divinevoxel_vlox_Voxels_Indexes_VoxelTextureIndex__WEBPACK_IMPORTED_MODULE_9__.VoxelTextureIndex.loadData(_divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__.CacheManager.cachedData.displayIndex.textures);
        _divinevoxel_vlox_Voxels_Indexes_VoxelModelIndex__WEBPACK_IMPORTED_MODULE_8__.VoxelModelIndex.loadData(_divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__.CacheManager.cachedData.displayIndex.meshes);
        for (const [voxelId, states] of _divinevoxel_vlox_Voxels_Indexes_VoxelModelIndex__WEBPACK_IMPORTED_MODULE_8__.VoxelModelIndex.voxelModels) {
            for (const [stateId, state] of states) {
                const material = _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_4__.DVEBabylonRenderer.instance.materials.get(state.material);
                if (!material)
                    continue;
                _divinevoxel_vlox_Voxels_Indexes_VoxelModelIndex__WEBPACK_IMPORTED_MODULE_8__.VoxelModelIndex.registerMaterial(voxelId, stateId, material);
            }
        }
        return;
    }
    await _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_4__.DVEBabylonRenderer.instance.scene.whenReadyAsync();
    const voxelImager = new _Voxels_VoxelImager__WEBPACK_IMPORTED_MODULE_12__.VoxelImager(_Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_4__.DVEBabylonRenderer.instance.scene);
    await voxelImager.scene.whenReadyAsync();
    const meshes = new Map();
    const addVoxelData = _divinevoxel_vlox_Voxels___WEBPACK_IMPORTED_MODULE_3__.PaintVoxelData.Create({});
    progress.setWorkLoad(voxelIndex.states.size);
    for (const [voxelId, states] of voxelIndex.states) {
        addVoxelData.id = voxelId;
        for (const [stateId, state] of states.states) {
            progress.setStatus(`making model: ${voxelId} ${stateId}`);
            addVoxelData.state = 0;
            addVoxelData.mod = 0;
            if (state.data.display.type == "model") {
                const stateSchema = _divinevoxel_vlox_Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_5__.VoxelSchemas.getStateSchema(voxelId);
                if (state.data.display.state && stateSchema) {
                    addVoxelData.state = stateSchema.readString(state.data.display.state);
                }
                const modSchema = _divinevoxel_vlox_Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_5__.VoxelSchemas.mod.get(voxelId);
                if (state.data.display.mod && modSchema) {
                    addVoxelData.mod = modSchema.readString(state.data.display.mod);
                }
                const rawData = _divinevoxel_vlox_Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelCursor.VoxelDataToRaw(addVoxelData);
                const mesh = buildMesh(voxelImager.scene, rawData, voxelId, state.data.id);
                if (!mesh)
                    console.error(`Could not make mesh for ${voxelId}`, rawData);
                if (!mesh)
                    continue;
                mesh.setEnabled(false);
                meshes.set(mesh, { id: voxelId, stateId: state.data.id });
            }
            if (state.data.display.type == "texture") {
                const { source, textureType } = state.data.display;
                const path = await loadAndInvertImage(_divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_6__.TextureManager.getTexture(textureType || "dve_voxel").getTexturePath(source));
                _divinevoxel_vlox_Voxels_Indexes_VoxelTextureIndex__WEBPACK_IMPORTED_MODULE_9__.VoxelTextureIndex.registerImage(voxelId, stateId, path);
                continue;
            }
        }
        progress.completeWorkItems(1);
    }
    progress.setWorkLoad(meshes.size);
    for (const [mesh, data] of meshes) {
        mesh.setEnabled(true);
        progress.setStatus(`making image: ${data.id} - ${data.stateId}`);
        const dataUrl = await voxelImager.createImageFromMesh(mesh);
        _divinevoxel_vlox_Voxels_Indexes_VoxelTextureIndex__WEBPACK_IMPORTED_MODULE_9__.VoxelTextureIndex.registerImage(data.id, data.stateId, dataUrl);
        mesh.setEnabled(false);
        progress.completeWorkItems(1);
        mesh.dispose();
    }
    if (_divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__.CacheManager.cacheStoreEnabled) {
        _divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_10__.CacheManager.cachedDisplayData = {
            textures: _divinevoxel_vlox_Voxels_Indexes_VoxelTextureIndex__WEBPACK_IMPORTED_MODULE_9__.VoxelTextureIndex.cacheData(),
            meshes: _divinevoxel_vlox_Voxels_Indexes_VoxelModelIndex__WEBPACK_IMPORTED_MODULE_8__.VoxelModelIndex.cacheData(),
        };
    }
    progress.endTask();
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Init/Default/CreateDefaultRenderer.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Init/Default/CreateDefaultRenderer.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateDefaultRenderer: () => (/* binding */ CreateDefaultRenderer),
/* harmony export */   CreateTextures: () => (/* binding */ CreateTextures)
/* harmony export */ });
/* harmony import */ var _Renderer_DVEBabylonRenderer_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Renderer/DVEBabylonRenderer.js */ "../../packages/vlox-babylon/dist/Renderer/DVEBabylonRenderer.js");
/* harmony import */ var _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Engines/engine */ "../../node_modules/@babylonjs/core/Engines/engine.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_rawTexture__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/rawTexture */ "../../node_modules/@babylonjs/core/Materials/Textures/rawTexture.js");
/* harmony import */ var _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Textures/TextureManager */ "../../packages/vlox/dist/Textures/TextureManager.js");
/* harmony import */ var _Effects_InitDefaultEffects_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Effects/InitDefaultEffects.js */ "../../packages/vlox-babylon/dist/Effects/InitDefaultEffects.js");
/* harmony import */ var _Textures_ImageArrayTexture_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Textures/ImageArrayTexture.js */ "../../packages/vlox-babylon/dist/Textures/ImageArrayTexture.js");
/* harmony import */ var _divinevoxel_vlox_Cache_CacheManager_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Cache/CacheManager.js */ "../../packages/vlox/dist/Cache/CacheManager.js");
/* harmony import */ var _babylonjs_core_Animations_animatable__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babylonjs/core/Animations/animatable */ "../../node_modules/@babylonjs/core/Animations/animatable.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Scene_SceneUBO_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../Scene/SceneUBO.js */ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js");










const defaultSubstances = [
    "dve_glow",
    "dve_flora",
    "dve_flora_transparent",
    "dve_solid",
    "dve_transparent",
    "dve_liquid",
];
async function CreateTextures(scene, textureData, progress) {
    progress.setStatus("Creating Textures");
    if (_divinevoxel_vlox_Cache_CacheManager_js__WEBPACK_IMPORTED_MODULE_6__.CacheManager.cacheLoadEnabled && _divinevoxel_vlox_Cache_CacheManager_js__WEBPACK_IMPORTED_MODULE_6__.CacheManager.cachedData?.textures) {
        _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_3__.TextureManager.registerTexture(_divinevoxel_vlox_Cache_CacheManager_js__WEBPACK_IMPORTED_MODULE_6__.CacheManager.cachedData.textures);
    }
    else {
        _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_3__.TextureManager.registerTexture(textureData);
    }
    await _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_3__.TextureManager.compiledTextures({
        createCache: _divinevoxel_vlox_Cache_CacheManager_js__WEBPACK_IMPORTED_MODULE_6__.CacheManager.cacheStoreEnabled,
        finalSize: _divinevoxel_vlox_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_8__.EngineSettings.settings.rendererSettings.textureSize,
    }, progress);
    for (const [key, type] of _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_3__.TextureManager._compiledTextures) {
        if (!type.images.length)
            continue;
        type.shaderTexture = new _Textures_ImageArrayTexture_js__WEBPACK_IMPORTED_MODULE_5__.ImageArrayTexture(type.images, scene);
        const animatedTexture = type.animatedTexture;
        animatedTexture.build();
        animatedTexture.shaderTexture = new _babylonjs_core_Materials_Textures_rawTexture__WEBPACK_IMPORTED_MODULE_2__.RawTexture(animatedTexture._buffer, animatedTexture._size, animatedTexture._size, _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__.Engine.TEXTUREFORMAT_RED_INTEGER, null, false, undefined, _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__.Engine.TEXTURE_NEAREST_NEAREST, _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__.Engine.TEXTURETYPE_UNSIGNED_SHORT);
        animatedTexture.shaderTexture.metadata = {
            buffer: animatedTexture._buffer,
        };
    }
    progress.setStatus("Done");
    await progress.wait(100);
}
async function CreateDefaultRenderer(initData) {
    const { scene, progress } = initData;
    progress.setStatus("Creating Default Renderer");
    progress.setWorkLoad(4);
    const renderer = _Renderer_DVEBabylonRenderer_js__WEBPACK_IMPORTED_MODULE_0__.DVEBabylonRenderer.instance
        ? _Renderer_DVEBabylonRenderer_js__WEBPACK_IMPORTED_MODULE_0__.DVEBabylonRenderer.instance
        : new _Renderer_DVEBabylonRenderer_js__WEBPACK_IMPORTED_MODULE_0__.DVEBabylonRenderer({
            scene,
        });
    const DefaultSubstances = defaultSubstances.map((id) => {
        return {
            id,
            material: {
                alphaBlending: id == "dve_liquid" ||
                    id == "dve_transparent" ||
                    id == "dve_flora_transparent"
                    ? true
                    : false,
                alphaTesting: id != "dve_liquid" &&
                    id != "dve_transparent" &&
                    id != "dve_flora_transparent"
                    ? false
                    : true,
                backFaceCulling: id == "dve_liquid" || id == "dve_flora" ? false : true,
                stencil: id == "dve_liquid" ? true : undefined,
                mipMapBias: -0.6,
            },
            textureType: "dve_voxel",
            shaderId: id,
            mesh: {
                boundingBoxMaxSize: [1, 1, 1],
                type: "chunk",
            },
        };
    });
    const substances = [...DefaultSubstances, ...initData.substances];
    const materials = [];
    for (const substance of substances) {
        const newMaterial = {
            id: substance.id,
            shaderId: substance.id,
            textureTypeId: "dve_voxel",
            ...substance.material,
        };
        materials.push(newMaterial);
    }
    materials.push({
        id: "dve_item",
        shaderId: "dve_item",
        textureTypeId: "dve_item",
        alphaBlending: false,
        alphaTesting: true,
    }, {
        id: "dve_voxel_particle",
        shaderId: "dve_voxel_particle",
        textureTypeId: "dve_voxel",
        alphaBlending: true,
        alphaTesting: false,
    });
    const mats = [];
    for (const mat of materials) {
        const newMat = initData.createMaterial(renderer, scene, mat);
        renderer.materials.register(mat.id, newMat);
        mats.push(newMat);
    }
    const needUBOSync = !_Scene_SceneUBO_js__WEBPACK_IMPORTED_MODULE_9__.SceneUBO.UniformBufferSuppourted;
    let time = 0;
    scene.onBeforeRenderObservable.add((scene) => {
        if (scene.deltaTime === undefined)
            return;
        for (const [key, type] of _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_3__.TextureManager._compiledTextures) {
            if (type.animatedTexture.tick(scene.deltaTime)) {
                type.animatedTexture.shaderTexture.update(type.animatedTexture._buffer);
            }
        }
        renderer.sceneOptions.ubo.updateTime(time);
        time += 0.1;
        if (needUBOSync) {
            renderer.sceneOptions.ubo.observers.beforeSync.notifyObservers(null);
            for (const mat of mats) {
                mat.syncUBO();
            }
            renderer.sceneOptions.ubo._clearDirtyUniforms();
        }
        else {
            renderer.sceneOptions.ubo.update();
        }
    });
    (0,_Effects_InitDefaultEffects_js__WEBPACK_IMPORTED_MODULE_4__["default"])();
    initData.afterCreate && (await initData.afterCreate(renderer, mats));
    progress.completeWorkItems(4);
    progress.setStatus("Done");
    await progress.wait(100);
    return renderer;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Init/PBR/InitDVEBRPBR.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Init/PBR/InitDVEBRPBR.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InitDVEPBR)
/* harmony export */ });
/* harmony import */ var _Matereials_PBR_DVEBRPBRMaterial__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Matereials/PBR/DVEBRPBRMaterial */ "../../packages/vlox-babylon/dist/Matereials/PBR/DVEBRPBRMaterial.js");
/* harmony import */ var _Default_CreateDefaultRenderer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Default/CreateDefaultRenderer */ "../../packages/vlox-babylon/dist/Init/Default/CreateDefaultRenderer.js");
/* harmony import */ var _babylonjs_core_Lights_directionalLight__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Lights/directionalLight */ "../../node_modules/@babylonjs/core/Lights/directionalLight.js");
/* harmony import */ var _babylonjs_core_Lights_hemisphericLight__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Lights/hemisphericLight */ "../../node_modules/@babylonjs/core/Lights/hemisphericLight.js");
/* harmony import */ var _babylonjs_core_Lights_Shadows_shadowGenerator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Lights/Shadows/shadowGenerator */ "../../node_modules/@babylonjs/core/Lights/Shadows/shadowGenerator.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_PostProcesses_RenderPipeline_Pipelines_ssrRenderingPipeline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babylonjs/core/PostProcesses/RenderPipeline/Pipelines/ssrRenderingPipeline */ "../../node_modules/@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/ssrRenderingPipeline.js");
/* harmony import */ var _babylonjs_core_Materials_imageProcessingConfiguration__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babylonjs/core/Materials/imageProcessingConfiguration */ "../../node_modules/@babylonjs/core/Materials/imageProcessingConfiguration.js");
/* harmony import */ var _babylonjs_core_Materials_material__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @babylonjs/core/Materials/material */ "../../node_modules/@babylonjs/core/Materials/material.js");
/* harmony import */ var _babylonjs_core_PostProcesses_RenderPipeline_Pipelines_defaultRenderingPipeline__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @babylonjs/core/PostProcesses/RenderPipeline/Pipelines/defaultRenderingPipeline */ "../../node_modules/@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/defaultRenderingPipeline.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_hdrCubeTexture__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/hdrCubeTexture */ "../../node_modules/@babylonjs/core/Materials/Textures/hdrCubeTexture.js");
/* harmony import */ var _babylonjs_core_scene__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @babylonjs/core/scene */ "../../node_modules/@babylonjs/core/scene.js");
/* harmony import */ var _babylonjs_core_Lights_Shadows_shadowGeneratorSceneComponent__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent */ "../../node_modules/@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent.js");
/* harmony import */ var _babylonjs_core_Rendering_depthRendererSceneComponent__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @babylonjs/core/Rendering/depthRendererSceneComponent */ "../../node_modules/@babylonjs/core/Rendering/depthRendererSceneComponent.js");
/* harmony import */ var _babylonjs_core_Rendering_geometryBufferRendererSceneComponent__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @babylonjs/core/Rendering/geometryBufferRendererSceneComponent */ "../../node_modules/@babylonjs/core/Rendering/geometryBufferRendererSceneComponent.js");
/* harmony import */ var _babylonjs_core_Rendering_prePassRendererSceneComponent__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @babylonjs/core/Rendering/prePassRendererSceneComponent */ "../../node_modules/@babylonjs/core/Rendering/prePassRendererSceneComponent.js");
/* harmony import */ var _LevelParticles__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./LevelParticles */ "../../packages/vlox-babylon/dist/Init/PBR/LevelParticles.js");
/* harmony import */ var _divinevoxel_vlox_Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @divinevoxel/vlox/Util/WorkItemProgress */ "../../packages/vlox/dist/Util/WorkItemProgress.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Skybox_InitSkybox__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../Skybox/InitSkybox */ "../../packages/vlox-babylon/dist/Init/Skybox/InitSkybox.js");




















function applyTerrainPhase1SkyProfile(renderer) {
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__.EngineSettings.settings.terrain;
    const isPBRPremium = terrain.benchmarkPreset === "pbr-premium";
    const isMaterialImport = terrain.benchmarkPreset === "material-import";
    renderer.sceneOptions.shade.doSun = true;
    renderer.sceneOptions.shade.doRGB = true;
    renderer.sceneOptions.shade.doAO = true;
    renderer.sceneOptions.shade.doColor = true;
    renderer.sceneOptions.levels.baseLevel = 0.2;
    renderer.sceneOptions.levels.sunLevel = 1;
    renderer.sceneOptions.fog.setColor(255, 255, 255);
    renderer.sceneOptions.fog.heightFactor = 0.25;
    renderer.sceneOptions.sky.setColor(130, 174, 255);
    renderer.sceneOptions.sky.horizonStart = 0;
    renderer.sceneOptions.sky.horizon = 64;
    renderer.sceneOptions.sky.horizonEnd = 120;
    renderer.sceneOptions.sky.startBlend = 100;
    renderer.sceneOptions.sky.endBlend = 150;
    if (terrain.visualV2) {
        renderer.sceneOptions.sky.setColor(186, 214, 255);
        renderer.sceneOptions.levels.baseLevel = 0.3;
    }
    if (terrain.macroVariation) {
        renderer.sceneOptions.fog.heightFactor = Math.max(renderer.sceneOptions.fog.heightFactor, 0.32);
    }
    if (terrain.materialTriplanar) {
        renderer.sceneOptions.fog.setColor(255, 228, 204);
        renderer.sceneOptions.fog.heightFactor = 0.4;
    }
    if (terrain.materialWetness) {
        renderer.sceneOptions.sky.setColor(86, 118, 168);
        renderer.sceneOptions.fog.setColor(132, 154, 196);
        renderer.sceneOptions.levels.baseLevel = 0.12;
    }
    if (terrain.surfaceOverlays) {
        renderer.sceneOptions.fog.heightFactor = Math.max(renderer.sceneOptions.fog.heightFactor, 0.45);
    }
    if (terrain.nearCameraHighDetail) {
        renderer.sceneOptions.levels.baseLevel = Math.max(renderer.sceneOptions.levels.baseLevel, 0.18);
    }
    if (terrain.microVariation) {
        renderer.sceneOptions.levels.baseLevel = Math.max(renderer.sceneOptions.levels.baseLevel, 0.22);
    }
    if (isMaterialImport) {
        renderer.sceneOptions.levels.baseLevel = Math.max(renderer.sceneOptions.levels.baseLevel, 0.24);
        renderer.sceneOptions.fog.heightFactor = Math.max(renderer.sceneOptions.fog.heightFactor, 0.3);
    }
    if (isPBRPremium) {
        renderer.sceneOptions.sky.setColor(134, 170, 214);
        renderer.sceneOptions.fog.setColor(148, 166, 194);
        renderer.sceneOptions.fog.heightFactor = Math.max(renderer.sceneOptions.fog.heightFactor, 0.48);
        renderer.sceneOptions.levels.baseLevel = Math.max(renderer.sceneOptions.levels.baseLevel, 0.18);
    }
    renderer.sceneOptions.ubo.buffer?.update();
}
function applyTerrainPhase1RendererProfile(pipeline, ssr, sunLight) {
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__.EngineSettings.settings.terrain;
    const isPBRPremium = terrain.benchmarkPreset === "pbr-premium";
    const isMaterialImport = terrain.benchmarkPreset === "material-import";
    if (!terrain.visualV2 &&
        !terrain.materialTriplanar &&
        !terrain.materialWetness &&
        !isMaterialImport &&
        !isPBRPremium) {
        return;
    }
    if (isMaterialImport) {
        pipeline.imageProcessing.contrast = 1.08;
        pipeline.imageProcessing.exposure = 1.16;
        pipeline.bloomThreshold = 0.56;
        ssr.strength = 0.7;
        ssr.roughnessFactor = 0.2;
        sunLight.intensity = 8.8;
    }
    if (terrain.visualV2) {
        pipeline.imageProcessing.contrast = 1.12;
        pipeline.imageProcessing.exposure = 1.04;
        pipeline.bloomThreshold = 0.5;
        ssr.strength = 0.72;
        ssr.roughnessFactor = 0.18;
        sunLight.intensity = 8.2;
    }
    if (terrain.materialWetness) {
        pipeline.imageProcessing.exposure = 1.02;
        pipeline.bloomThreshold = 0.56;
        ssr.strength = 0.78;
        ssr.roughnessFactor = 0.14;
        sunLight.intensity = 8.0;
    }
    if (isPBRPremium) {
        pipeline.imageProcessing.contrast = 1.08;
        pipeline.imageProcessing.exposure = 1.3;
        pipeline.imageProcessing.toneMappingEnabled = false;
        pipeline.bloomThreshold = 0.62;
        ssr.samples = 6;
        ssr.strength = 0.66;
        ssr.roughnessFactor = 0.24;
        sunLight.intensity = 9.6;
    }
}
function applyTerrainPhase1Atmosphere(scene, isPBRPremium) {
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__.EngineSettings.settings.terrain;
    const isMaterialImport = terrain.benchmarkPreset === "material-import";
    if (!terrain.visualV2 &&
        !terrain.materialTriplanar &&
        !terrain.materialWetness &&
        !isMaterialImport &&
        !isPBRPremium) {
        return;
    }
    scene.fogMode = _babylonjs_core_scene__WEBPACK_IMPORTED_MODULE_11__.Scene.FOGMODE_EXP2;
    scene.fogDensity = isPBRPremium
        ? 0.00245
        : terrain.materialWetness
            ? 0.0024
            : isMaterialImport
                ? 0.0016
                : 0.00145;
    if (isPBRPremium) {
        scene.fogColor.set(0.62, 0.71, 0.8);
        scene.clearColor.set(0.68, 0.78, 0.9, 1);
        return;
    }
    if (terrain.materialWetness) {
        scene.fogColor.set(0.62, 0.7, 0.8);
        scene.clearColor.set(0.68, 0.77, 0.9, 1);
        return;
    }
    scene.fogColor.set(0.79, 0.84, 0.9);
    scene.clearColor.set(0.84, 0.9, 0.97, 1);
}
function applyTerrainPhase1MaterialProfile(materials) {
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__.EngineSettings.settings.terrain;
    const isPBRPremium = terrain.benchmarkPreset === "pbr-premium";
    const isMaterialImport = terrain.benchmarkPreset === "material-import";
    if (!terrain.visualV2 &&
        !terrain.materialTriplanar &&
        !terrain.materialWetness &&
        !isMaterialImport &&
        !isPBRPremium) {
        return;
    }
    for (const material of materials) {
        if (!(material instanceof _Matereials_PBR_DVEBRPBRMaterial__WEBPACK_IMPORTED_MODULE_0__.DVEBRPBRMaterial))
            continue;
        const pbr = material._material;
        const isLiquid = material.id.includes("liquid");
        const isFlora = material.id.includes("flora");
        const isTransparent = material.id.includes("transparent");
        const isGlow = material.id.includes("glow");
        const isRock = material.id.includes("rock") ||
            material.id.includes("stone") ||
            material.id.includes("gravel");
        const isWood = material.id.includes("wood");
        const isExotic = material.id.includes("dream") || material.id.includes("dread");
        if (isMaterialImport) {
            if (isLiquid) {
                pbr.disableLighting = true;
                pbr.alpha = 1;
                pbr.roughness = Math.min(pbr.roughness ?? 1, 0.18);
                pbr.metallic = 0;
                pbr.albedoColor.set(0.2, 0.4, 0.58);
                pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 0.6);
                pbr.directIntensity = Math.max(pbr.directIntensity, 0.4);
                pbr.reflectivityColor.set(0.34, 0.42, 0.5);
                pbr.reflectionColor.set(0.08, 0.14, 0.18);
                pbr.emissiveColor.set(0.22, 0.36, 0.44);
            }
            else {
                pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 0.96);
                pbr.directIntensity = Math.max(pbr.directIntensity, 1.14);
                pbr.roughness = Math.min(pbr.roughness ?? 1, isFlora ? 0.94 : 0.84);
            }
            if (isRock) {
                pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 1.02);
            }
            if (isGlow) {
                pbr.emissiveIntensity = Math.max(pbr.emissiveIntensity ?? 0, 1.1);
            }
        }
        if (terrain.visualV2) {
            pbr.environmentIntensity = isLiquid ? 1.1 : 0.72;
            pbr.directIntensity = isLiquid ? 0.95 : 1.08;
            if (!isLiquid) {
                pbr.roughness = isFlora ? 0.96 : 0.88;
            }
            if (isGlow) {
                pbr.emissiveIntensity = 1.2;
            }
        }
        if (terrain.materialTriplanar && !isLiquid && !isTransparent) {
            const currentRoughness = pbr.roughness ?? 0;
            pbr.roughness = Math.max(currentRoughness, isFlora ? 0.96 : 0.9);
            pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 0.82);
        }
        if (terrain.materialWetness) {
            if (isLiquid) {
                pbr.roughness = 0.02;
                pbr.alpha = 0.82;
                pbr.environmentIntensity = 1.25;
                pbr.reflectivityColor.set(0.95, 0.95, 0.95);
            }
            else if (!isTransparent && !isFlora) {
                const currentRoughness = pbr.roughness ?? 0;
                pbr.roughness = Math.min(currentRoughness, 0.72);
                pbr.metallic = 0.02;
                pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 0.92);
            }
        }
        if (isPBRPremium) {
            if (isLiquid) {
                pbr.roughness = 0.12;
                pbr.alpha = 0.86;
                pbr.environmentIntensity = 0.18;
                pbr.directIntensity = 0.9;
                pbr.metallic = 0;
                pbr.reflectivityColor.set(0.72, 0.82, 0.9);
            }
            else if (!isTransparent) {
                pbr.directIntensity = 1.12;
                pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 0.98);
                if (isRock) {
                    pbr.roughness = 0.88;
                    pbr.metallic = 0;
                    pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 1.02);
                }
                else if (isWood) {
                    pbr.roughness = 0.88;
                    pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 0.96);
                }
                else if (isFlora) {
                    pbr.roughness = 0.96;
                    pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 0.88);
                }
                else if (isExotic) {
                    pbr.roughness = 0.8;
                    pbr.environmentIntensity = Math.max(pbr.environmentIntensity, 1.04);
                    if (isGlow) {
                        pbr.emissiveIntensity = 1.42;
                    }
                }
                else {
                    pbr.roughness = Math.min(pbr.roughness ?? 1, 0.88);
                }
            }
        }
        pbr.metadata = {
            ...(pbr.metadata || {}),
            terrainPhase1: {
                visualV2: terrain.visualV2,
                materialTriplanar: terrain.materialTriplanar,
                materialWetness: terrain.materialWetness,
                pbrPremium: isPBRPremium,
            },
        };
        pbr.markAsDirty(_babylonjs_core_Materials_material__WEBPACK_IMPORTED_MODULE_8__.Material.AllDirtyFlag);
    }
}
const terrainPhase1StartupDirtyFlags = 127;
function getTrackedPBRMaterials(materials) {
    return materials
        .filter((material) => {
        return material instanceof _Matereials_PBR_DVEBRPBRMaterial__WEBPACK_IMPORTED_MODULE_0__.DVEBRPBRMaterial;
    })
        .map((material) => material._material);
}
function getScenePBRMaterials(scene) {
    return scene.materials.filter((material) => material.getClassName?.() === "PBRMaterial" ||
        material.constructor?.name === "PBRMaterial");
}
function collectTerrainPhase1PBRMaterials(scene, materials) {
    const uniqueMaterials = new Set();
    const collectedMaterials = [];
    for (const material of getTrackedPBRMaterials(materials)) {
        uniqueMaterials.add(material);
        collectedMaterials.push(material);
    }
    for (const material of getScenePBRMaterials(scene)) {
        if (uniqueMaterials.has(material)) {
            continue;
        }
        uniqueMaterials.add(material);
        collectedMaterials.push(material);
    }
    return collectedMaterials;
}
function scheduleTerrainPhase1MaterialProfileRefresh(scene, materials) {
    const minimumSceneMeshes = 160;
    const minimumPBRMaterials = 6;
    const maxPollFrames = 2400;
    const maxRefreshFrames = 720;
    const minimumRefreshFrames = 180;
    const refreshIntervalFrames = 12;
    const refreshDelayFrames = 30;
    const requiredReadyFrames = 24;
    const scheduleFrame = typeof requestAnimationFrame === "function"
        ? requestAnimationFrame
        : (callback) => setTimeout(callback, 16);
    let pollFrames = 0;
    let refreshFrames = 0;
    let delayFrames = 0;
    let readyFrames = 0;
    const tick = () => {
        const sceneDisposed = Boolean(scene.isDisposed);
        if (sceneDisposed) {
            return;
        }
        const scenePBRMaterials = collectTerrainPhase1PBRMaterials(scene, materials);
        if (scene.meshes.length < minimumSceneMeshes ||
            scenePBRMaterials.length < minimumPBRMaterials) {
            pollFrames++;
            if (pollFrames < maxPollFrames) {
                scheduleFrame(tick);
            }
            return;
        }
        if (delayFrames < refreshDelayFrames) {
            delayFrames++;
            scheduleFrame(tick);
            return;
        }
        const shouldRefreshNow = refreshFrames % refreshIntervalFrames === 0;
        if (shouldRefreshNow) {
            applyTerrainPhase1MaterialProfile(materials);
            for (const material of scenePBRMaterials) {
                material.markAsDirty(terrainPhase1StartupDirtyFlags);
            }
        }
        refreshFrames++;
        const hasPendingMaterials = scenePBRMaterials.some((material) => material.isReady?.() === false);
        readyFrames = hasPendingMaterials ? 0 : readyFrames + 1;
        const shouldContinueRefreshing = refreshFrames < minimumRefreshFrames ||
            hasPendingMaterials ||
            readyFrames < requiredReadyFrames;
        if (shouldContinueRefreshing && refreshFrames < maxRefreshFrames) {
            scheduleFrame(tick);
        }
    };
    scheduleFrame(tick);
}
function scheduleTerrainPhase1PostRenderWarmup(scene, materials) {
    const startRefreshFrame = 2;
    const endRefreshFrame = 8;
    let renderFrames = 0;
    const trackedPBRMaterials = getTrackedPBRMaterials(materials);
    const observer = scene.onBeforeRenderObservable.add(() => {
        if (scene.isDisposed) {
            if (observer) {
                scene.onBeforeRenderObservable.remove(observer);
            }
            return;
        }
        renderFrames++;
        if (renderFrames < startRefreshFrame) {
            return;
        }
        applyTerrainPhase1MaterialProfile(materials);
        for (const material of trackedPBRMaterials) {
            material.markAsDirty(terrainPhase1StartupDirtyFlags);
        }
        if (renderFrames >= endRefreshFrame && observer) {
            scene.onBeforeRenderObservable.remove(observer);
        }
    });
}
async function InitDVEPBR(initData) {
    if (initData.textureSize) {
        _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__.EngineSettings.settings.rendererSettings.textureSize = [
            ...initData.textureSize,
        ];
    }
    const progress = new _divinevoxel_vlox_Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_17__.WorkItemProgress();
    if (initData.getProgress)
        initData.getProgress(progress);
    progress.startTask("Init PBR Renderer");
    const scene = initData.scene;
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__.EngineSettings.settings.terrain;
    const isPBRPremium = terrain.benchmarkPreset === "pbr-premium";
    const activeCamera = scene.activeCamera ?? scene.cameras[0];
    if (!activeCamera) {
        throw new Error("InitDVEPBR requires an active camera on the scene before initialization.");
    }
    await (0,_Default_CreateDefaultRenderer__WEBPACK_IMPORTED_MODULE_1__.CreateTextures)(initData.scene, initData.textureData, progress);
    const hdrTexture = new _babylonjs_core_Materials_Textures_hdrCubeTexture__WEBPACK_IMPORTED_MODULE_10__.HDRCubeTexture("assets/skybox.hdr", scene, 512);
    initData.scene.environmentTexture = hdrTexture;
    initData.scene.environmentIntensity = isPBRPremium ? 0.42 : 0.58;
    const pipeline = new _babylonjs_core_PostProcesses_RenderPipeline_Pipelines_defaultRenderingPipeline__WEBPACK_IMPORTED_MODULE_9__.DefaultRenderingPipeline("atom", true, initData.scene, [
        activeCamera,
    ]);
    activeCamera.maxZ = 600;
    const postprocess = pipeline.imageProcessing;
    postprocess.toneMappingEnabled = !isPBRPremium;
    postprocess.toneMappingType = _babylonjs_core_Materials_imageProcessingConfiguration__WEBPACK_IMPORTED_MODULE_7__.ImageProcessingConfiguration.TONEMAPPING_ACES;
    pipeline.imageProcessing.contrast = 1.08;
    pipeline.imageProcessing.exposure = 1.02;
    pipeline.bloomEnabled = true;
    pipeline.bloomThreshold = 0.52;
    // pipeline.sharpenEnabled = true;
    pipeline.depthOfFieldEnabled = false;
    pipeline.fxaaEnabled = true;
    pipeline.fxaa.adaptScaleToCurrentViewport = true;
    /*   const glow = new GlowLayer("", scene);
    glow.intensity = 1;
   */
    _LevelParticles__WEBPACK_IMPORTED_MODULE_16__.LevelParticles.init(scene);
    applyTerrainPhase1Atmosphere(scene, isPBRPremium);
    const ssr = new _babylonjs_core_PostProcesses_RenderPipeline_Pipelines_ssrRenderingPipeline__WEBPACK_IMPORTED_MODULE_6__.SSRRenderingPipeline("ssr", initData.scene, [
        activeCamera,
    ]);
    // ssr.reflectionSpecularFalloffExponent = 2;
    ssr.environmentTexture = hdrTexture;
    ssr.environmentTextureIsProbe = false;
    ssr.samples = isPBRPremium ? 4 : 2;
    ssr.strength = isPBRPremium ? 0.72 : 0.8;
    ssr.roughnessFactor = isPBRPremium ? 0.24 : 0.22;
    ssr.reflectivityThreshold = 0.12;
    ssr.selfCollisionNumSkip = 2;
    ssr.step = 2;
    ssr.maxSteps = isPBRPremium ? 72 : 64;
    ssr.maxDistance = isPBRPremium ? 112 : 128;
    ssr.blurDownsample = 1;
    ssr.thickness = isPBRPremium ? 1.05 : 0.8;
    /*   ssrPipeline.thickness = 0.1;
    ssrPipeline.selfCollisionNumSkip = 2;
    ssrPipeline.blurDispersionStrength = 0;
    ssrPipeline.roughnessFactor = 0; */
    //ssrPipeline.environmentTexture = probe.cubeTexture as any;
    // ssrPipeline.environmentTextureIsProbe = true;
    const renderer = await (0,_Default_CreateDefaultRenderer__WEBPACK_IMPORTED_MODULE_1__.CreateDefaultRenderer)({
        progress,
        createMaterial: (renderer, scene, matData) => {
            const newMat = new _Matereials_PBR_DVEBRPBRMaterial__WEBPACK_IMPORTED_MODULE_0__.DVEBRPBRMaterial(renderer.sceneOptions, matData.id, {
                scene,
                data: {
                    effectId: matData.shaderId,
                    textureTypeId: matData.textureTypeId || "",
                },
                ...matData,
            });
            newMat.createMaterial(scene);
            return newMat;
        },
        scene: initData.scene,
        textureData: initData.textureData,
        textureTypes: initData.textureTypes,
        substances: initData.substances,
        afterCreate: async (_renderer, materials) => {
            scene.ambientColor.set(1, 1, 1);
            {
                const hemLight = new _babylonjs_core_Lights_hemisphericLight__WEBPACK_IMPORTED_MODULE_3__.HemisphericLight("", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(0, 0, 0), scene);
                hemLight.specular.set(0, 0, 0);
                hemLight.intensity = 0.4;
                hemLight.diffuse.set(0.6, 0.62, 0.66);
                hemLight.groundColor.set(0.82, 0.85, 0.9);
            }
            /*     */
            /*
            {
              const hemLight = new HemisphericLight("", new Vector3(0, -1, 0), scene);
              hemLight.specular.set(0, 0, 0);
              hemLight.intensity = 0.1;
            } */
            // probe.renderList = [];
            const sunLight = new _babylonjs_core_Lights_directionalLight__WEBPACK_IMPORTED_MODULE_2__.DirectionalLight("", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(-1, -1, -0.5), initData.scene);
            const isMaterialImport = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_18__.EngineSettings.settings.terrain.benchmarkPreset === "material-import";
            sunLight.intensity = 10;
            sunLight.shadowMinZ = 1;
            sunLight.shadowMaxZ = 500;
            sunLight.position.y = 200;
            sunLight.diffuse.set(1, 0.95, 0.88);
            sunLight.specular.set(0, 0, 0);
            if (isMaterialImport) {
                sunLight.shadowEnabled = false;
            }
            else {
                const shadows = new _babylonjs_core_Lights_Shadows_shadowGenerator__WEBPACK_IMPORTED_MODULE_4__.ShadowGenerator(2048, sunLight);
                // this.shadows.usePoissonSampling = true;
                shadows.usePercentageCloserFiltering = true;
                //  shadows.forceBackFacesOnly = true;
                shadows.useContactHardeningShadow = true;
                shadows.contactHardeningLightSizeUVRatio = isPBRPremium ? 0.08 : 0.05;
                shadows.setDarkness(0.1);
            }
            // this.shadows.blurScale = 0;
            // initData.scene.useRightHandedSystem = false;
            applyTerrainPhase1RendererProfile(pipeline, ssr, sunLight);
            applyTerrainPhase1MaterialProfile(materials);
            scheduleTerrainPhase1MaterialProfileRefresh(scene, materials);
            scheduleTerrainPhase1PostRenderWarmup(scene, materials);
            _LevelParticles__WEBPACK_IMPORTED_MODULE_16__.LevelParticles.startNatureAmbient(isPBRPremium ? "premium" : "lush");
            /*
            renderer.observers.meshCreated.subscribe(InitDVEPBR, (mesh) => {
              if (!probe.renderList) probe.renderList = [];
        if (mesh._mesh.id.includes("glow")) {
      
                glow.referenceMeshToUseItsOwnMaterial(mesh._mesh);
              }
              shadows.addShadowCaster(mesh._mesh);
      
              mesh._mesh.receiveShadows = true;
              probe.renderList.push(mesh._mesh);
            });
            renderer.observers.meshDisposed.subscribe(InitDVEPBR, ({ _mesh }) => {
              if (!probe.renderList) return;
              shadows.removeShadowCaster(_mesh);
              probe.renderList = probe.renderList.filter((_) => _ == _mesh);
            });
      
            renderer.materials.materials.forEach((material, key) => {
              (material as DVEBRPBRMaterial)._material.disableLighting = false;
            });
       */
            initData.scene.ambientColor.set(0.32, 0.33, 0.38);
            const proceduralSkybox = (0,_Skybox_InitSkybox__WEBPACK_IMPORTED_MODULE_19__.InitSkybox)({ renderer: _renderer });
            proceduralSkybox.renderingGroupId = 0;
            proceduralSkybox.infiniteDistance = true;
            proceduralSkybox.isPickable = false;
            /*    LevelParticles.start(
              new Color4(0, 1, 1, 1),
              new Color4(0, 1, 1, 0.7),
              new Color4(0, 1, 1, 0.5)
            ); */
        },
    });
    applyTerrainPhase1SkyProfile(renderer);
    return renderer;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Init/PBR/LevelParticles.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Init/PBR/LevelParticles.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LevelParticles: () => (/* binding */ LevelParticles)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Particles_particleSystem__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Particles/particleSystem */ "../../node_modules/@babylonjs/core/Particles/particleSystem.js");
/* harmony import */ var _babylonjs_core_Particles_gpuParticleSystem__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Particles/gpuParticleSystem */ "../../node_modules/@babylonjs/core/Particles/gpuParticleSystem.js");
/* harmony import */ var _babylonjs_core_Particles_webgl2ParticleSystem__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Particles/webgl2ParticleSystem */ "../../node_modules/@babylonjs/core/Particles/webgl2ParticleSystem.js");
/* harmony import */ var _babylonjs_core_Particles_EmitterTypes_customParticleEmitter__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Particles/EmitterTypes/customParticleEmitter */ "../../node_modules/@babylonjs/core/Particles/EmitterTypes/customParticleEmitter.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/texture */ "../../node_modules/@babylonjs/core/Materials/Textures/texture.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babylonjs/core/Maths/math.color */ "../../node_modules/@babylonjs/core/Maths/math.color.js");
/* harmony import */ var _babylonjs_core_Meshes_Builders_boxBuilder__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babylonjs/core/Meshes/Builders/boxBuilder */ "../../node_modules/@babylonjs/core/Meshes/Builders/boxBuilder.js");








class LevelParticles {
    static particle;
    static emitter;
    static activeParticles;
    static texture;
    static scene;
    static cameraObserver;
    static init(scene) {
        this.scene = scene;
        const box = (0,_babylonjs_core_Meshes_Builders_boxBuilder__WEBPACK_IMPORTED_MODULE_7__.CreateBox)("", { size: 1 }, scene);
        this.emitter = box;
        box.isVisible = false;
        box.alwaysSelectAsActiveMesh = false;
        const texture = new _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_4__.Texture("assets/particle.png", scene, false, false, _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_4__.Texture.NEAREST_SAMPLINGMODE, () => {
            texture.hasAlpha = true;
            texture.updateSamplingMode(_babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_4__.Texture.NEAREST_SAMPLINGMODE);
        });
        texture.hasAlpha = true;
        this.texture = texture;
    }
    static _getParticleSystem() {
        const scene = this.scene;
        let particleSystem;
        if (_babylonjs_core_Particles_gpuParticleSystem__WEBPACK_IMPORTED_MODULE_1__.GPUParticleSystem.IsSupported) {
            particleSystem = new _babylonjs_core_Particles_gpuParticleSystem__WEBPACK_IMPORTED_MODULE_1__.GPUParticleSystem("particles", { capacity: 2_500, randomTextureSize: 2048 }, scene);
        }
        else {
            particleSystem = new _babylonjs_core_Particles_particleSystem__WEBPACK_IMPORTED_MODULE_0__.ParticleSystem("paritcles", 1400, scene);
        }
        this.particle = particleSystem;
        particleSystem.particleTexture = this.texture;
        particleSystem.emitter = this.emitter;
        particleSystem.minEmitBox = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(-2, -1, -2);
        particleSystem.maxEmitBox = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(2, 1, 2);
        particleSystem.blendMode = _babylonjs_core_Particles_particleSystem__WEBPACK_IMPORTED_MODULE_0__.ParticleSystem.BLENDMODE_STANDARD;
        particleSystem.color1 = new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.89, 0.85, 0.68, 0.28);
        particleSystem.color2 = new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.61, 0.78, 0.56, 0.2);
        particleSystem.colorDead = new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.44, 0.52, 0.35, 0);
        particleSystem.minSize = 0.35;
        particleSystem.maxSize = 1.15;
        particleSystem.minLifeTime = 10;
        particleSystem.maxLifeTime = 18;
        particleSystem.emitRate = 120;
        particleSystem.gravity = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(0, -0.015, 0);
        particleSystem.direction1 = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(-0.3, -0.04, 0.24);
        particleSystem.direction2 = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(0.3, 0.1, 0.56);
        particleSystem.isAnimationSheetEnabled = true;
        particleSystem.spriteCellHeight = 32;
        particleSystem.spriteCellWidth = 32;
        particleSystem.spriteRandomStartCell = true;
        particleSystem.startSpriteCellID = 0;
        particleSystem.endSpriteCellID = 3;
        particleSystem.spriteCellChangeSpeed = 0;
        particleSystem.minAngularSpeed = -Math.PI * 0.04;
        particleSystem.maxAngularSpeed = Math.PI * 0.04;
        const customEmitter = new _babylonjs_core_Particles_EmitterTypes_customParticleEmitter__WEBPACK_IMPORTED_MODULE_3__.CustomParticleEmitter();
        customEmitter.particlePositionGenerator = (index, particle, out) => {
            out.x = (Math.random() - 0.5) * 56;
            out.y = 2 + Math.random() * 18;
            out.z = (Math.random() - 0.5) * 56;
        };
        customEmitter.particleDestinationGenerator = (index, particle, out) => {
            out.x = out.x + (Math.random() - 0.5) * 18;
            out.y = -8 + Math.random() * 6;
            out.z = out.z + 18 + Math.random() * 16;
        };
        particleSystem.particleEmitterType = customEmitter;
        particleSystem.minEmitPower = 0.2;
        particleSystem.maxEmitPower = 0.5;
        return particleSystem;
    }
    static _bindEmitterToCamera() {
        if (this.cameraObserver) {
            this.scene.onBeforeRenderObservable.remove(this.cameraObserver);
            this.cameraObserver = undefined;
        }
        this.cameraObserver = this.scene.onBeforeRenderObservable.add(() => {
            const camera = this.scene.activeCamera;
            if (!camera)
                return;
            this.emitter.position.copyFrom(camera.globalPosition);
            this.emitter.position.y += 6;
        });
    }
    static start(color1, color2 = color1, colorDead = color1) {
        if (this.activeParticles) {
            this.stop();
        }
        this.activeParticles = this._getParticleSystem();
        this._bindEmitterToCamera();
        this.activeParticles.color1.copyFrom(color1);
        this.activeParticles.color2.copyFrom(color2);
        this.activeParticles.colorDead.copyFrom(colorDead);
        this.activeParticles.start();
    }
    static startNatureAmbient(profile = "lush") {
        const colors = profile === "premium"
            ? {
                color1: new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.92, 0.88, 0.7, 0.24),
                color2: new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.68, 0.79, 0.58, 0.18),
                dead: new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.52, 0.57, 0.46, 0),
            }
            : {
                color1: new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.82, 0.92, 0.68, 0.2),
                color2: new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.58, 0.76, 0.5, 0.16),
                dead: new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_6__.Color4(0.46, 0.56, 0.38, 0),
            };
        this.start(colors.color1, colors.color2, colors.dead);
    }
    static stop() {
        if (!this.activeParticles)
            return;
        if (this.cameraObserver) {
            this.scene.onBeforeRenderObservable.remove(this.cameraObserver);
            this.cameraObserver = undefined;
        }
        this.activeParticles.stop();
        this.activeParticles.dispose(false);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Init/Skybox/InitSkybox.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Init/Skybox/InitSkybox.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitSkybox: () => (/* binding */ InitSkybox)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_shaderMaterial__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/shaderMaterial */ "../../node_modules/@babylonjs/core/Materials/shaderMaterial.js");
/* harmony import */ var _babylonjs_core_Meshes_Builders_sphereBuilder__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Meshes/Builders/sphereBuilder */ "../../node_modules/@babylonjs/core/Meshes/Builders/sphereBuilder.js");
/* harmony import */ var _Shaders_Code_SkyboxShader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Shaders/Code/SkyboxShader */ "../../packages/vlox-babylon/dist/Shaders/Code/SkyboxShader.js");
/* harmony import */ var _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Shaders/DVEBRShaderStore */ "../../packages/vlox-babylon/dist/Shaders/DVEBRShaderStore.js");




function InitSkybox({ renderer }) {
    const sceneOptions = renderer.sceneOptions;
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_3__.DVEBRShaderStore.storeShader("dve_skybox", "vertex", _Shaders_Code_SkyboxShader__WEBPACK_IMPORTED_MODULE_2__.SkyboxShader.GetVertex());
    _Shaders_DVEBRShaderStore__WEBPACK_IMPORTED_MODULE_3__.DVEBRShaderStore.storeShader("dve_skybox", "frag", _Shaders_Code_SkyboxShader__WEBPACK_IMPORTED_MODULE_2__.SkyboxShader.GetFragment());
    const uniforms = [
        "world",
        "viewProjection",
        "worldOrigin",
        "cameraPosition",
    ];
    if (!sceneOptions.ubo.suppourtsUBO) {
        uniforms.push(...sceneOptions.ubo.allUniformsNames);
    }
    const skyboxMat = new _babylonjs_core_Materials_shaderMaterial__WEBPACK_IMPORTED_MODULE_0__.ShaderMaterial("skybox", renderer.scene, "dve_skybox", {
        uniforms,
        attributes: ["position", "normal"],
        ...(sceneOptions.ubo.suppourtsUBO
            ? {
                uniformBuffers: ["SceneOptions"],
            }
            : {}),
        needAlphaBlending: false,
        needAlphaTesting: false,
    }, false);
    const renderDistance = 250;
    const skybox = (0,_babylonjs_core_Meshes_Builders_sphereBuilder__WEBPACK_IMPORTED_MODULE_1__.CreateSphere)("skyBox", {
        diameterX: renderDistance,
        diameterZ: renderDistance,
        diameterY: renderDistance,
    }, renderer.scene);
    skybox.renderingGroupId = 0;
    skybox.infiniteDistance = true;
    skyboxMat.sideOrientation = 0;
    skyboxMat.backFaceCulling = true;
    skybox.material = skyboxMat;
    skyboxMat.disableDepthWrite = true;
    if (sceneOptions.ubo.buffer) {
        skyboxMat.setUniformBuffer("SceneOptions", sceneOptions.ubo.buffer);
    }
    else {
        sceneOptions.ubo.syncToShaderMaterial(true, skyboxMat);
        sceneOptions.ubo.observers.beforeSync.add(() => {
            sceneOptions.ubo.syncToShaderMaterial(false, skyboxMat);
        });
    }
    return skybox;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Matereials/Classic/DVEBRClassicMaterial.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Matereials/Classic/DVEBRClassicMaterial.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRClassicMaterial: () => (/* binding */ DVEBRClassicMaterial)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_Textures_rawTexture__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/rawTexture */ "../../node_modules/@babylonjs/core/Materials/Textures/rawTexture.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/texture */ "../../node_modules/@babylonjs/core/Materials/Textures/texture.js");
/* harmony import */ var _babylonjs_core_Materials_shaderMaterial_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Materials/shaderMaterial.js */ "../../node_modules/@babylonjs/core/Materials/shaderMaterial.js");
/* harmony import */ var _divinevoxel_vlox_Textures_TextureManager_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Textures/TextureManager.js */ "../../packages/vlox/dist/Textures/TextureManager.js");
/* harmony import */ var _Shaders_DVEBRShaderStore_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Shaders/DVEBRShaderStore.js */ "../../packages/vlox-babylon/dist/Shaders/DVEBRShaderStore.js");
/* harmony import */ var _Textures_ImageArrayTexture_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Textures/ImageArrayTexture.js */ "../../packages/vlox-babylon/dist/Textures/ImageArrayTexture.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");







class DVEBRClassicMaterial {
    options;
    id;
    data;
    scene;
    _material;
    constructor(options, id, data) {
        this.options = options;
        this.id = id;
        this.data = data;
    }
    createMaterial(scene) {
        this.scene = scene;
        this._create(this.data);
        return this;
    }
    _create(data) {
        if (this.data.data.material && this.data.data.textures) {
            this._material = this.data.data.material;
            this.textures = this.data.data.textures;
            return this._material;
        }
        let texture;
        let animationTexture;
        if (data.data.textureTypeId) {
            texture = _divinevoxel_vlox_Textures_TextureManager_js__WEBPACK_IMPORTED_MODULE_3__.TextureManager.getTexture(data.data.textureTypeId ? data.data.textureTypeId : this.id);
            if (!texture && data.data.textureTypeId) {
                throw new Error(`Could find the texture type for material ${this.id}. Texture typeid:  ${data.data.textureTypeId}`);
            }
            animationTexture = texture.animatedTexture;
        }
        const shaderData = _Shaders_DVEBRShaderStore_js__WEBPACK_IMPORTED_MODULE_4__.DVEBRShaderStore.getShaderData(this.data.data.effectId);
        if (!shaderData) {
            throw new Error(`Could not find shader data for ${this.data.data.effectId}`);
        }
        const uniforms = [...shaderData.uniforms];
        if (!this.options.ubo.suppourtsUBO) {
            uniforms.push(...this.options.ubo.allUniformsNames);
        }
        const shaderMaterial = new _babylonjs_core_Materials_shaderMaterial_js__WEBPACK_IMPORTED_MODULE_2__.ShaderMaterial(this.id, data.scene, this.id, {
            attributes: shaderData.attributes,
            uniforms,
            needAlphaBlending: data.alphaBlending,
            needAlphaTesting: data.alphaTesting,
            ...(this.options.ubo.suppourtsUBO
                ? {
                    uniformBuffers: ["SceneOptions"],
                }
                : {}),
        }, false);
        if (this.options.ubo.buffer) {
            shaderMaterial.setUniformBuffer("SceneOptions", this.options.ubo.buffer);
        }
        if (data.forceDepthWrite !== undefined) {
            shaderMaterial.forceDepthWrite = data.forceDepthWrite;
        }
        if (data.backFaceCulling !== undefined) {
            shaderMaterial.backFaceCulling = data.backFaceCulling;
        }
        if (this.id.includes("dve_item")) {
            // shaderMaterial.forceDepthWrite = true;
            shaderMaterial.backFaceCulling = true;
        }
        if (this.id.includes("transparent")) {
            shaderMaterial.forceDepthWrite = true;
            shaderMaterial.backFaceCulling = true;
        }
        if (this.data.stencil) {
            shaderMaterial.forceDepthWrite = true;
            this.scene.setRenderingAutoClearDepthStencil(0, false, false, false);
        }
        this._material = shaderMaterial;
        if (texture) {
            this.setTexture(texture.id, texture.shaderTexture);
            this.setTexture(`${texture.id}_animation`, animationTexture.shaderTexture);
            this._material.setInt(`${texture.id}_animation_size`, animationTexture._size);
        }
        return this._material;
    }
    setTextureArray(samplerId, sampler) {
        this._material.setTextureArray(samplerId, sampler);
    }
    textures = new Map();
    //@ts-ignore
    setTexture(samplerId, sampler) {
        this._material.setTexture(samplerId, sampler);
        this.textures.set(samplerId, sampler);
    }
    clone(scene, sceneOptions) {
        const textures = new Map();
        for (const [textId, texture] of this.textures) {
            this._material.removeTexture(textId);
        }
        const newMat = _babylonjs_core_Materials_shaderMaterial_js__WEBPACK_IMPORTED_MODULE_2__.ShaderMaterial.Parse(this._material.serialize(), scene, "/");
        for (const [textId, texture] of this.textures) {
            if (texture instanceof _Textures_ImageArrayTexture_js__WEBPACK_IMPORTED_MODULE_5__.ImageArrayTexture) {
                const newTexture = texture.copy(scene);
                textures.set(textId, newTexture);
                newMat.setTexture(textId, newTexture);
                this._material.setTexture(textId, texture);
            }
            if (texture instanceof _babylonjs_core_Materials_Textures_rawTexture__WEBPACK_IMPORTED_MODULE_0__.RawTexture) {
                const newTexture = new _babylonjs_core_Materials_Textures_rawTexture__WEBPACK_IMPORTED_MODULE_0__.RawTexture(texture.metadata.buffer || new ArrayBuffer(4), texture.getSize().width, texture.getSize().height, texture.format, scene, false, false, _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_1__.Texture.NEAREST_NEAREST, texture.textureType);
                textures.set(textId, newTexture);
                newMat.setTexture(textId, newTexture);
                this._material.setTexture(textId, texture);
            }
        }
        const mat = new DVEBRClassicMaterial(sceneOptions, this.id, {
            ...this.data,
            data: {
                ...this.data.data,
                material: newMat,
                textures,
            },
        });
        if (sceneOptions.ubo.buffer) {
            newMat.setUniformBuffer("SceneOptions", sceneOptions.ubo.buffer);
        }
        mat._material = newMat;
        mat.textures = textures;
        return mat;
    }
    setNumber(uniform, value) {
        this._material.setFloat(uniform, value);
    }
    setNumberArray(uniform, value) {
        this._material.setFloats(uniform, value);
    }
    setVector2(uniform, x, y) {
        this._material.setVector2(uniform, new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_6__.Vector2(x, y));
    }
    setVector3(uniform, x, y, z) {
        this._material.setVector3(uniform, new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_6__.Vector3(x, y, z));
    }
    setVector4(uniform, x, y, z, w) {
        this._material.setVector4(uniform, new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_6__.Vector4(x, y, z, w));
    }
    setMatrix(uniform, matrix) {
        this._material.setMatrix(uniform, matrix);
    }
    syncUBO(force = false) {
        this.options.ubo.syncToShaderMaterial(force, this._material);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Matereials/DVEBRNodeMaterialsManager.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Matereials/DVEBRNodeMaterialsManager.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRMaterialRegister: () => (/* binding */ DVEBRMaterialRegister)
/* harmony export */ });
class DVEBRMaterialRegister {
    materials = new Map();
    get(id) {
        const material = this.materials.get(id);
        if (!material)
            throw new Error(`Material with id ${id} does not exists`);
        return material;
    }
    register(id, material) {
        this.materials.set(id, material);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Matereials/PBR/DVEBRPBRMaterial.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Matereials/PBR/DVEBRPBRMaterial.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRPBRMaterial: () => (/* binding */ DVEBRPBRMaterial)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_material__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/material */ "../../node_modules/@babylonjs/core/Materials/material.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_rawTexture__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/rawTexture */ "../../node_modules/@babylonjs/core/Materials/Textures/rawTexture.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/texture */ "../../node_modules/@babylonjs/core/Materials/Textures/texture.js");
/* harmony import */ var _babylonjs_core_Materials_PBR_pbrMaterial__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Materials/PBR/pbrMaterial */ "../../node_modules/@babylonjs/core/Materials/PBR/pbrMaterial.js");
/* harmony import */ var _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Maths/ */ "../../node_modules/@babylonjs/core/Maths/index.js");
/* harmony import */ var _DVEPBRMaterialPlugin__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./DVEPBRMaterialPlugin */ "../../packages/vlox-babylon/dist/Matereials/PBR/DVEPBRMaterialPlugin.js");
/* harmony import */ var _divinevoxel_vlox_Textures_TextureManager_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Textures/TextureManager.js */ "../../packages/vlox/dist/Textures/TextureManager.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");








const neutralDetailTextures = new WeakMap();
function getNeutralDetailTexture(scene) {
    const cached = neutralDetailTextures.get(scene);
    if (cached) {
        return cached;
    }
    const texture = _babylonjs_core_Materials_Textures_rawTexture__WEBPACK_IMPORTED_MODULE_1__.RawTexture.CreateRGBATexture(new Uint8Array([128, 128, 255, 128]), 1, 1, scene, false, false, _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_2__.Texture.NEAREST_NEAREST_MIPLINEAR);
    neutralDetailTextures.set(scene, texture);
    return texture;
}
class DVEBRPBRMaterial {
    options;
    id;
    data;
    static ready = false;
    _material;
    scene;
    plugin;
    animationSizes = new Map();
    afterCreate = [];
    constructor(options, id, data) {
        this.options = options;
        this.id = id;
        this.data = data;
    }
    createMaterial(scene) {
        this.scene = scene;
        this._create(this.data);
        return this;
    }
    _create(data) {
        this.scene = data.scene;
        if (this.data.data.material && this.data.data.textures) {
            this._material = this.data.data.material;
            this.textures = this.data.data.textures;
            this.plugin = this.data.data.plugin;
            return this._material;
        }
        let texture;
        let animationTexture;
        if (data.data.textureTypeId) {
            texture = _divinevoxel_vlox_Textures_TextureManager_js__WEBPACK_IMPORTED_MODULE_6__.TextureManager.getTexture(data.data.textureTypeId ? data.data.textureTypeId : this.id);
            if (!texture && data.data.textureTypeId) {
                throw new Error(`Could find the texture type for material ${this.id}. Texture typeid:  ${data.data.textureTypeId}`);
            }
            animationTexture = texture.animatedTexture;
        }
        const extraTextureTypes = ["dve_voxel_normal", "dve_voxel_material"];
        const material = new _babylonjs_core_Materials_PBR_pbrMaterial__WEBPACK_IMPORTED_MODULE_3__.PBRMaterial(this.id, data.scene);
        const pluginId = `${this.id.replace("#", "")}`;
        const pluginBase = _DVEPBRMaterialPlugin__WEBPACK_IMPORTED_MODULE_5__.DVEPBRMaterialPlugin;
        const newPlugin = new Function("extendedClass", 
        /* js */ `
      return class ${pluginId} extends extendedClass {
        getClassName() {
          return ${pluginId};
        }
      };
    `)(pluginBase);
        const plugin = new newPlugin(material, pluginId, this, () => { });
        this.plugin = plugin;
        this._material = material;
        if (this.data.alphaTesting) {
            material.alphaMode = _babylonjs_core_Materials_material__WEBPACK_IMPORTED_MODULE_0__.Material.MATERIAL_ALPHATEST;
        }
        /*   if (this.data.stencil) {
          material.stencil.enabled = true;
          material.stencil.func = Engine.NOTEQUAL;
          this.scene.setRenderingAutoClearDepthStencil(0, false, false, false);
        } */
        if (this.data.backFaceCulling !== undefined) {
            material.backFaceCulling = this.data.backFaceCulling;
        }
        if (this.id.includes("liquid")) {
            material.roughness = 0.1;
            material.reflectionColor.set(0.1, 0.1, 0.1);
            material.metallic = 1;
            material.reflectivityColor.set(0.8, 0.8, 0.8);
            //  material.wireframe = true;
            material.alphaMode = _babylonjs_core_Materials_material__WEBPACK_IMPORTED_MODULE_0__.Material.MATERIAL_ALPHABLEND;
            material.alpha = 0.7;
        }
        else {
            material.metallic = 0.0;
            material.roughness = 0.92;
            material.reflectionColor.set(0.45, 0.45, 0.45);
            material.reflectivityColor.set(0.04, 0.04, 0.04);
            material.environmentIntensity = 0.45;
            material.directIntensity = 1;
            material.backFaceCulling = false;
            material.twoSidedLighting = true;
            material.forceNormalForward = true;
        }
        material.useVertexColors = false;
        material.hasVertexAlpha = false;
        material.emissiveColor;
        // material.sheen.isEnabled = false;
        // material.sheen.intensity = 0;
        //  material.emissiveColor.set(0,0,0);
        // material.ambientColor.set(0,0,0);
        material.anisotropy.dispose();
        if (texture) {
            this.textures.set(texture.id, texture.shaderTexture);
            this.textures.set(`${texture.id}_animation`, animationTexture.shaderTexture);
            this.animationSizes.set(`${texture.id}_animation_size`, animationTexture._size);
        }
        for (const textureType of extraTextureTypes) {
            try {
                const extraTexture = _divinevoxel_vlox_Textures_TextureManager_js__WEBPACK_IMPORTED_MODULE_6__.TextureManager.getTexture(textureType);
                if (!extraTexture.shaderTexture)
                    continue;
                this.textures.set(extraTexture.id, extraTexture.shaderTexture);
            }
            catch {
                // Extra material maps are optional and only exist for specific benchmarks.
            }
        }
        if (_divinevoxel_vlox_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.benchmarkPreset === "material-import" &&
            !this.id.includes("liquid") &&
            !this.id.includes("transparent") &&
            !this.id.includes("glow")) {
            material.detailMap.texture = getNeutralDetailTexture(this.scene);
            material.detailMap.isEnabled = true;
            material.detailMap.diffuseBlendLevel = 0;
            material.detailMap.roughnessBlendLevel = 0;
            material.detailMap.bumpLevel = 1;
            material.forceIrradianceInFragment = true;
        }
        material.markAsDirty(_babylonjs_core_Materials_material__WEBPACK_IMPORTED_MODULE_0__.Material.AllDirtyFlag);
        //  material.wireframe = true;
        //  material.refraction.set(0.1,0.1,0.1);
        return this._material;
    }
    setTextureArray(samplerId, sampler) {
        throw new Error(`Function not implemented`);
    }
    textures = new Map();
    setTexture(samplerId, sampler) {
        if (this.plugin.uniformBuffer) {
            this.plugin.uniformBuffer.setTexture(samplerId, sampler);
        }
        this.textures.set(samplerId, sampler);
    }
    clone(scene) {
        for (const [textId] of this.textures) {
            if (this.plugin.uniformBuffer) {
                this.plugin.uniformBuffer.setTexture(textId, null);
            }
        }
        const pluginId = `${this.id.replace("#", "")}`;
        const pluginBase = _DVEPBRMaterialPlugin__WEBPACK_IMPORTED_MODULE_5__.DVEPBRMaterialPlugin;
        const newPlugin = new Function("extendedClass", 
        /* js */ `
      return class ${pluginId} extends extendedClass {
        getClassName() {
          return ${pluginId};
        }
      };
    `)(pluginBase);
        const newMat = _babylonjs_core_Materials_PBR_pbrMaterial__WEBPACK_IMPORTED_MODULE_3__.PBRMaterial.Parse(this._material.serialize(), scene, "/");
        const plugin = new newPlugin(newMat, pluginId, this, () => { });
        const textures = new Map();
        for (const [textId, texture] of this.textures) {
            const newTexture = texture.clone();
            textures.set(textId, newTexture);
            if (plugin.uniformBuffer) {
                plugin.uniformBuffer.setTexture(textId, newTexture);
            }
            if (this.plugin.uniformBuffer) {
                this.plugin.uniformBuffer.setTexture(textId, texture);
            }
        }
        const mat = new DVEBRPBRMaterial(this.options, this.id, {
            ...this.data,
            data: {
                ...this.data.data,
                material: newMat,
                plugin,
                textures,
            },
        });
        mat.plugin = plugin;
        mat._material = newMat;
        mat.textures = textures;
        mat.animationSizes = new Map(this.animationSizes);
        return mat;
    }
    setNumber(uniform, value) {
        if (!this.plugin.uniformBuffer)
            return;
        this.plugin.uniformBuffer.updateFloat(uniform, value);
    }
    setNumberArray(uniform, value) {
        if (!this.plugin.uniformBuffer)
            return console.warn(`Material is not ready ${uniform}`);
        this.plugin.uniformBuffer.updateArray(uniform, value);
    }
    setVector2(uniform, x, y) {
        throw new Error(`Function not implemented`);
    }
    setVector3(uniform, x, y, z) {
        if (!this.plugin.uniformBuffer)
            return;
        this.plugin.uniformBuffer.updateVector3(uniform, new _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_4__.Vector3(x, y, z));
    }
    setVector4(uniform, x, y, z, w) {
        if (!this.plugin.uniformBuffer)
            return;
        this.plugin.uniformBuffer.updateVector3(uniform, new _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_4__.Vector4(x, y, z, w));
    }
    setMatrix(uniform, matrix) {
        if (!this.plugin.uniformBuffer)
            return;
        this.plugin.uniformBuffer.updateMatrix(uniform, matrix);
    }
    syncUBO() {
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Matereials/PBR/DVEPBRMaterialPlugin.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Matereials/PBR/DVEPBRMaterialPlugin.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEPBRMaterialPlugin: () => (/* binding */ DVEPBRMaterialPlugin)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_materialPluginBase__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/materialPluginBase */ "../../node_modules/@babylonjs/core/Materials/materialPluginBase.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");


class DVEPBRMaterialPlugin extends _babylonjs_core_Materials_materialPluginBase__WEBPACK_IMPORTED_MODULE_0__.MaterialPluginBase {
    dveMaterial;
    onUBSet;
    uniformBuffer;
    id = crypto.randomUUID();
    constructor(material, name, dveMaterial, onUBSet) {
        //  shaders.set(material.id, dveMaterial.shader);
        //  textures.set(material.id, dveMaterial.texture);
        super(material, name, 20, {
            [`DVE_${name}`]: true,
        });
        this.dveMaterial = dveMaterial;
        this.onUBSet = onUBSet;
        this._enable(true);
    }
    hasTexture(texture) {
        for (const [, activeTexture] of this.dveMaterial.textures) {
            if (activeTexture === texture) {
                return true;
            }
        }
        return false;
    }
    getActiveTextures(activeTextures) {
        for (const [, texture] of this.dveMaterial.textures) {
            activeTextures.push(texture);
        }
        return activeTextures;
    }
    prepareDefines(defines) {
        defines[`DVE_${this.name}`] = true;
    }
    getClassName() {
        return "DVEPBRMaterialPlugin";
    }
    getSamplers(samplers) {
        const benchmarkPreset = String(_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__.EngineSettings.settings.terrain.benchmarkPreset);
        samplers.push("dve_voxel", "dve_voxel_animation");
        if (benchmarkPreset === "material-import") {
            samplers.push("dve_voxel_normal", "dve_voxel_material");
        }
    }
    getAttributes(attributes) {
        attributes.push("textureIndex");
    }
    /*   getUniforms() {
      const shader = this.dveMaterial?.shader || shaders.get(this._material.id)!;
      const ubo: {
        name: string;
        size?: number;
        arraySize?: number;
        type: string;
      }[] = [];
      const ignoreUniforms = ["viewProjection", "world", "lightGradient"];
      for (const [key, [name, type, length]] of shader.getUniformDataList()) {
        if (ignoreUniforms.includes(key)) continue;
        if (type == "ignore") continue;
        let isArray = false;
        if (length) isArray = true;
        if (type == "float") {
          if (!isArray) ubo.push({ name, size: 1, type });
          if (isArray) ubo.push({ name, arraySize: length, size: 1, type });
          continue;
        }
        if (type == "vec2") {
          if (!isArray) ubo.push({ name, size: 2, type });
          if (isArray) ubo.push({ name, arraySize: length, size: 2, type });
          continue;
        }
        if (type == "vec3") {
          if (!isArray) ubo.push({ name, size: 3, type });
          if (isArray) ubo.push({ name, arraySize: length, size: 3, type });
          continue;
        }
        if (type == "vec4") {
          if (!isArray) ubo.push({ name, size: 4, type });
          if (isArray) ubo.push({ name, arraySize: length, size: 4, type });
          continue;
        }
        if (type == "mat3") {
          ubo.push({ name, size: 3 * 3, type });
          continue;
        }
        if (type == "mat4") {
          ubo.push({ name, size: 4 * 4, type });
          continue;
        }
      }
    
      const uniforms = shader.compileUniforms(
        (id) => !ignoreUniforms.includes(id)
      );
      return {
        ubo,
        vertex: uniforms.vertex,
        fragment: uniforms.fragment,
      };
    }
   */
    _textureBound = false;
    bindForSubMesh(uniformBuffer, scene, engine) {
        this.bindResources(uniformBuffer);
    }
    hardBindForSubMesh(uniformBuffer, scene, engine) {
        this.bindResources(uniformBuffer);
    }
    isReadyForSubMesh() {
        for (const [, texture] of this.dveMaterial.textures) {
            if (!texture || !texture.isReady()) {
                return false;
            }
        }
        return true;
    }
    bindResources(uniformBuffer) {
        if (!this.uniformBuffer) {
            this.uniformBuffer = uniformBuffer;
            this.onUBSet(uniformBuffer);
        }
        const effect = this._material.getEffect();
        if (!effect)
            return;
        for (const [samplerId, texture] of this.dveMaterial.textures) {
            effect.setTexture(samplerId, texture);
        }
        for (const [uniformId, size] of this.dveMaterial.animationSizes) {
            effect.setInt(uniformId, size);
        }
    }
    //@ts-ignore
    getCustomCode(shaderType) {
        const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__.EngineSettings.settings.terrain;
        const benchmarkPreset = String(terrain.benchmarkPreset);
        const isLiquid = this.name.includes("liquid");
        const isTransparent = this.name.includes("transparent");
        const isGlow = this.name.includes("glow");
        const isRock = this.name.includes("rock") ||
            this.name.includes("stone") ||
            this.name.includes("gravel");
        const isWood = this.name.includes("wood");
        const isFlora = this.name.includes("flora");
        const isExotic = this.name.includes("dream") || this.name.includes("dread");
        const enableVisualV2 = terrain.visualV2 && !isLiquid;
        const enableMacroVariation = terrain.macroVariation && !isLiquid && !isTransparent && !isGlow;
        const enableTriplanar = terrain.materialTriplanar && !isLiquid && !isTransparent;
        const enableWetness = terrain.materialWetness && !isLiquid && !isTransparent && !isGlow;
        const enableSurfaceOverlays = terrain.surfaceOverlays && !isLiquid && !isTransparent && !isGlow;
        const enableMicroVariation = terrain.microVariation && !isLiquid && !isTransparent;
        const enableNearCameraHighDetail = terrain.nearCameraHighDetail && !isLiquid && !isTransparent;
        const enablePBRPremium = benchmarkPreset === "pbr-premium" && !isLiquid && !isTransparent;
        const enableImportedMaterialMaps = benchmarkPreset === "material-import" && !isLiquid && !isTransparent;
        const textures = /* glsl */ `
uniform sampler2DArray dve_voxel;
uniform highp usampler2D dve_voxel_animation;
uniform int dve_voxel_animation_size;
  ${enableImportedMaterialMaps ? "uniform sampler2DArray dve_voxel_normal;\nuniform sampler2DArray dve_voxel_material;" : ""}
`;
        const varying = /* glsl */ `
varying vec2 dveBaseUV;
varying float dveTextureLayer;
`;
        const attributes = /* glsl */ `
attribute vec3 textureIndex;
`;
        const coreFunctions = /* glsl */ `
float dveGetTextureIndex(int index) {
  uint tInt = texelFetch(
    dve_voxel_animation,
    ivec2(index % dve_voxel_animation_size, index / dve_voxel_animation_size),
    0
  ).r;
  if (tInt == 0u) return float(index);
  return float(tInt);
}
`;
        const functions = enableVisualV2 ||
            enableTriplanar ||
            enableWetness ||
            enableMacroVariation ||
            enableMicroVariation ||
            enablePBRPremium ||
            enableImportedMaterialMaps
            ? /* glsl */ `
${coreFunctions}

float dveHash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float dveNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);

  float n000 = dveHash13(i + vec3(0.0, 0.0, 0.0));
  float n100 = dveHash13(i + vec3(1.0, 0.0, 0.0));
  float n010 = dveHash13(i + vec3(0.0, 1.0, 0.0));
  float n110 = dveHash13(i + vec3(1.0, 1.0, 0.0));
  float n001 = dveHash13(i + vec3(0.0, 0.0, 1.0));
  float n101 = dveHash13(i + vec3(1.0, 0.0, 1.0));
  float n011 = dveHash13(i + vec3(0.0, 1.0, 1.0));
  float n111 = dveHash13(i + vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  float nxy0 = mix(nx00, nx10, f.y);
  float nxy1 = mix(nx01, nx11, f.y);
  return mix(nxy0, nxy1, f.z);
}

float dveFbm3(vec3 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int octave = 0; octave < 4; octave++) {
    value += dveNoise3(p) * amplitude;
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

vec3 dveBlendWeights(vec3 normalDir) {
  vec3 weights = pow(abs(normalDir), vec3(6.0));
  return weights / max(dot(weights, vec3(1.0)), 0.0001);
}

vec4 dveProjectedColor(vec2 uv) {
  return texture(dve_voxel, vec3(fract(uv), dveTextureLayer));
}

${enableImportedMaterialMaps
                ? /* glsl */ `
vec4 dveSampleMaterialMap(vec2 uv) {
  return texture(dve_voxel_material, vec3(uv, dveTextureLayer));
}

vec3 dveSampleDetailNormal(vec2 uv) {
  return texture(dve_voxel_normal, vec3(uv, dveTextureLayer)).xyz * 2.0 - 1.0;
}
`
                : ""}

float dveComputeWetness(vec3 normalDir, vec3 worldPos) {
  float upward = clamp(normalDir.y * 0.5 + 0.5, 0.0, 1.0);
  float drainage = 1.0 - clamp(abs(normalDir.y), 0.0, 1.0);
  float macro = dveFbm3(worldPos * 0.045 + vec3(13.1, 0.0, -7.3));
  return clamp(upward * 0.55 + macro * 0.35 - drainage * 0.15, 0.0, 1.0);
}

float dveEdgeMask(vec2 faceUV) {
  vec2 centered = abs(faceUV - 0.5) * 2.0;
  float edge = max(centered.x, centered.y);
  return smoothstep(0.62, 0.96, edge);
}
`
            : coreFunctions;
        if (shaderType === "vertex") {
            return {
                CUSTOM_VERTEX_DEFINITIONS: /*glsl*/ `
#ifdef  DVE_${this.name}
const float lightGradient[16] = float[16]( 0.06, 0.1, 0.11, 0.14, 0.17, 0.21, 0.26, 0.31, 0.38, 0.45, 0.54, 0.64, 0.74, 0.85, 0.97, 1.);
${attributes}
${varying}

#endif
`,
                CUSTOM_VERTEX_UPDATE_NORMAL: /*glsl*/ `
#ifdef  DVE_${this.name}
#endif

`,
                CUSTOM_VERTEX_MAIN_BEGIN: /*glsl*/ `
#ifdef  DVE_${this.name}
      dveBaseUV = uv;
  dveTextureLayer = float(uint(textureIndex.x) & uint(0xffff));


#endif
        `,
            };
        }
        if (shaderType === "fragment") {
            const albedoEnhancement = !isLiquid
                ? /* glsl */ `
vec3 dveNormalW = normalize(vNormalW);
float dveSlope = 1.0 - abs(dveNormalW.y);
`
                : "";
            const visualV2Code = enableVisualV2
                ? /* glsl */ `
voxelBaseColor.rgb = pow(max(voxelBaseColor.rgb, vec3(0.0)), vec3(0.94));
`
                : "";
            const macroVariationCode = enableMacroVariation
                ? /* glsl */ `
float dveMacro = clamp(dveFbm3(vPositionW * 0.035) * 1.1, 0.0, 1.0);
float dveMacroPatch = dveFbm3(vPositionW * 0.012 + vec3(-9.7, 5.2, 11.1));
vec3 dveMacroTint = mix(vec3(0.86, 0.82, 0.78), vec3(1.08, 1.04, 0.98), clamp(dveMacro * 0.65 + dveMacroPatch * 0.35, 0.0, 1.0));
voxelBaseColor.rgb *= dveMacroTint;
`
                : "";
            const triplanarCode = enableTriplanar
                ? /* glsl */ `
vec3 dveBlend = dveBlendWeights(dveNormalW);
vec3 dveWorldUV = vPositionW * 0.12;
vec4 dveXColor = dveProjectedColor(dveWorldUV.yz);
vec4 dveYColor = dveProjectedColor(dveWorldUV.xz);
vec4 dveZColor = dveProjectedColor(dveWorldUV.xy);
vec4 dveTriplanarColor = dveXColor * dveBlend.x + dveYColor * dveBlend.y + dveZColor * dveBlend.z;
float dveTriplanarMix = smoothstep(0.18, 0.82, dveSlope) * 0.65;
voxelBaseColor = mix(voxelBaseColor, dveTriplanarColor, dveTriplanarMix);
`
                : "";
            const wetnessAlbedoCode = enableWetness
                ? /* glsl */ `
float dveWetnessMask = dveComputeWetness(dveNormalW, vPositionW);
voxelBaseColor.rgb = mix(
  voxelBaseColor.rgb,
  voxelBaseColor.rgb * vec3(0.72, 0.76, 0.82),
  dveWetnessMask * 0.28
);
`
                : "";
            const microVariationCode = enableMicroVariation
                ? /* glsl */ `
float dveMicro = dveFbm3(vPositionW * 0.42 + dveNormalW * 1.8);
float dveMicroEdge = dveEdgeMask(fract(vPositionW.xz * 0.25 + vPositionW.y * 0.05));
voxelBaseColor.rgb = mix(
  voxelBaseColor.rgb,
  voxelBaseColor.rgb * mix(vec3(0.92, 0.9, 0.88), vec3(1.08, 1.05, 1.02), dveMicro),
  0.08
);
voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.84, 0.82, 0.8), dveMicroEdge * 0.05);
`
                : "";
            const surfaceOverlaysCode = enableSurfaceOverlays
                ? /* glsl */ `
float dveOverlayNoise = dveFbm3(vPositionW * 0.11 + vec3(4.3, -1.7, 8.1));
float dveSurfaceExposure = clamp(abs(dveNormalW.y) * 0.7 + dveOverlayNoise * 0.3, 0.0, 1.0);
float dveDepositionMask = clamp((1.0 - dveSlope) * 0.52 + dveOverlayNoise * 0.18 + dveSurfaceExposure * 0.08, 0.0, 1.0);
float dveMossMask = clamp(dveWetnessMask * 0.42 + (1.0 - dveSlope) * 0.18 - dveSurfaceExposure * 0.08, 0.0, 1.0);
float dveDustMask = clamp(dveSurfaceExposure * 0.26 + (1.0 - dveWetnessMask) * 0.2 + dveOverlayNoise * 0.1, 0.0, 1.0);

${isRock
                    ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.7, 0.9, 0.68), dveMossMask * 0.18); voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.08, 1.06, 0.98), dveDepositionMask * 0.16);"
                    : ""}
${isFlora
                    ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.78, 0.96, 0.74), dveMossMask * 0.16); voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.04, 1.08, 0.96), dveDepositionMask * 0.08);"
                    : ""}
${isWood
                    ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.76, 0.88, 0.74), dveMossMask * 0.12); voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.04, 1.0, 0.9), dveDustMask * 0.08);"
                    : ""}
${isExotic
                    ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.02, 0.94, 1.12), dveDepositionMask * 0.12);"
                    : ""}
`
                : "";
            const nearCameraHighDetailCode = enableNearCameraHighDetail
                ? /* glsl */ `
float dveCameraDistance = length(vPositionW - vEyePosition.xyz);
float dveNearFocus = 1.0 - smoothstep(8.0, 56.0, dveCameraDistance);
float dveNearCenter = 1.0 - dveEdgeMask(fract(vPositionW.xz * 0.22 + vPositionW.y * 0.04));
voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.04, 1.03, 1.01), dveNearCenter * dveNearFocus * 0.12);
voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.8, 0.78, 0.76), dveEdgeMask(fract(vPositionW.xy * 0.3 + vPositionW.z * 0.03)) * dveNearFocus * 0.07);
`
                : "";
            const premiumAlbedoCode = enablePBRPremium
                ? /* glsl */ `
float dvePremiumSlope = 1.0 - abs(dveNormalW.y);
float dvePremiumMacro = dveFbm3(vPositionW * 0.082 + vec3(4.1, -1.2, 2.7));
float dvePremiumBands = dveFbm3(vec3(vPositionW.x * 0.06, vPositionW.y * 0.18, vPositionW.z * 0.06));
float dvePremiumEdge = dveEdgeMask(fract(vPositionW.xz * 0.22 + vPositionW.y * 0.04));
voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.82, 0.8, 0.78), dvePremiumSlope * (0.08 + dvePremiumMacro * 0.06));
voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.08, 1.05, 1.02), dvePremiumBands * (0.04 + dvePremiumEdge * 0.05));
${isRock
                    ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.88, 0.92, 1.0), dvePremiumBands * 0.18); voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.08, 1.06, 1.02), dvePremiumEdge * 0.12);"
                    : isWood
                        ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.08, 0.96, 0.84), dvePremiumBands * 0.16); voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.78, 0.68, 0.58), dvePremiumSlope * 0.08);"
                        : isFlora
                            ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.94, 1.08, 0.92), dvePremiumMacro * 0.14);"
                            : isExotic
                                ? "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(0.96, 0.9, 1.12), dvePremiumMacro * 0.18); voxelBaseColor.rgb += vec3(0.03, 0.015, 0.05) * dvePremiumEdge * 0.18;"
                                : "voxelBaseColor.rgb = mix(voxelBaseColor.rgb, voxelBaseColor.rgb * vec3(1.04, 1.01, 0.96), dvePremiumMacro * 0.08);"}
`
                : "";
            const importedMaterialAlbedoCode = enableImportedMaterialMaps
                ? /* glsl */ `
vec4 dveMaterialSample = dveSampleMaterialMap(dveBaseUV);
float dveMaterialPresence = clamp(dveMaterialSample.b, 0.0, 1.0);
voxelBaseColor.rgb = mix(
  voxelBaseColor.rgb,
  voxelBaseColor.rgb * mix(vec3(0.98), vec3(1.03, 1.025, 1.02), dveMaterialPresence),
  0.08
);
`
                : "";
            const wetnessMicroSurfaceCode = enableWetness
                ? /* glsl */ `
#ifdef  DVE_${this.name}
vec3 dveNormalW = normalize(vNormalW);
float dveWetnessMask = dveComputeWetness(dveNormalW, vPositionW);
microSurface = mix(microSurface, 0.96, dveWetnessMask * 0.7);
surfaceReflectivityColor = mix(
  surfaceReflectivityColor,
  max(surfaceReflectivityColor, vec3(0.08, 0.08, 0.08)),
  dveWetnessMask * 0.25
);
#endif
`
                : "";
            const importedMaterialMicroSurfaceCode = enableImportedMaterialMaps
                ? /* glsl */ `
#ifdef  DVE_${this.name}
vec4 dveMaterialSample = dveSampleMaterialMap(dveBaseUV);
float dveSmoothness = clamp(dveMaterialSample.r, 0.02, 0.98);
float dveF0Specular = clamp(dveMaterialSample.g, 0.0, 1.0);
float dveAmbientOcclusion = clamp(dveMaterialSample.b, 0.0, 1.0);
float dveReflectance = mix(0.02, 0.16, dveF0Specular);
surfaceAlbedo.rgb *= mix(vec3(1.0), vec3(0.92), dveAmbientOcclusion * 0.12);
microSurface = mix(microSurface, dveSmoothness, 0.45);
surfaceReflectivityColor = mix(surfaceReflectivityColor, vec3(dveReflectance), 0.28);
surfaceReflectivityColor *= mix(vec3(1.0), vec3(0.96), dveAmbientOcclusion * 0.08);
#endif
`
                : "";
            const importedMaterialBeforeLightsCode = enableImportedMaterialMaps
                ? /* glsl */ `
#ifdef  DVE_${this.name}
// Stage 1 keeps imported arrays live without overriding the mesh normal basis.
#endif
`
                : "";
            const wetnessFinalCode = enableWetness
                ? /* glsl */ `
vec3 dveNormalW = normalize(vNormalW);
float dveWetnessMask = dveComputeWetness(dveNormalW, vPositionW);
finalDiffuse.rgb = mix(finalDiffuse.rgb, finalDiffuse.rgb * vec3(0.92, 0.94, 0.97), dveWetnessMask * 0.18);
`
                : "";
            return {
                CUSTOM_FRAGMENT_DEFINITIONS: /*glsl*/ `
#ifdef  DVE_${this.name}
precision highp sampler2DArray;
const float lightGradient[16] = float[16]( 0.06, 0.1, 0.11, 0.14, 0.17, 0.21, 0.26, 0.31, 0.38, 0.45, 0.54, 0.64, 0.74, 0.85, 0.97, 1.);
${textures}
${varying}
${functions}
#endif
`,
                CUSTOM_FRAGMENT_UPDATE_ALBEDO: /*glsl*/ `
#ifdef  DVE_${this.name}

#ifndef  DVE_dve_liquid
vec4 voxelBaseColor = texture(dve_voxel, vec3(dveBaseUV, dveTextureLayer));
${albedoEnhancement}
${visualV2Code}
${macroVariationCode}
${triplanarCode}
${wetnessAlbedoCode}
${microVariationCode}
${surfaceOverlaysCode}
${nearCameraHighDetailCode}
${premiumAlbedoCode}
${importedMaterialAlbedoCode}
surfaceAlbedo = toLinearSpace(vec3(voxelBaseColor.r, voxelBaseColor.g, voxelBaseColor.b));
alpha *= voxelBaseColor.a;
#endif

#ifdef  DVE_dve_liquid
vec4 dveLiquidSample = texture(dve_voxel, vec3(dveBaseUV, dveTextureLayer));
vec4 voxelBaseColor = ${benchmarkPreset === "material-import" ? "vec4(0.18, 0.44, 0.68, 1.0)" : "vec4(dveLiquidSample.rgb, 1.) * vec4(.2, .58, .79, 1.)"};
surfaceAlbedo = toLinearSpace(vec3(voxelBaseColor.r,voxelBaseColor.g,voxelBaseColor.b));
alpha = ${benchmarkPreset === "material-import" ? "1.0" : ".9"};

#endif


#endif
`,
                CUSTOM_FRAGMENT_UPDATE_MICROSURFACE: /*glsl*/ `
${wetnessMicroSurfaceCode}
${importedMaterialMicroSurfaceCode}
`,
                CUSTOM_FRAGMENT_BEFORE_LIGHTS: /*glsl*/ `
${importedMaterialBeforeLightsCode}
`,
                /* "!finalIrradiance\\*\\=surfaceAlbedo.rgb;":
        `finalIrradiance*=surfaceAlbedo.rgb;\nfinalIrradiance = vec3(VOXEL[2].rgb ) ;`, */
                CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION: /*glsl*/ `
#ifdef  DVE_${this.name}
finalDiffuse.rgb += .01;
${wetnessFinalCode}
#endif
`,
                CUSTOM_FRAGMENT_MAIN_END: /*glsl*/ `
#ifdef  DVE_${this.name}
if (glFragColor.a < 0.05) {
  discard;
}
#endif
`,
            };
        }
        return null;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Meshes/DVEBRVoxelMesh.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Meshes/DVEBRVoxelMesh.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRVoxelMesh: () => (/* binding */ DVEBRVoxelMesh)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Meshes_mesh_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh.js */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Meshes/buffer.js */ "../../node_modules/@babylonjs/core/Meshes/buffer.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");
/* harmony import */ var _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Renderer/DVEBabylonRenderer */ "../../packages/vlox-babylon/dist/Renderer/DVEBabylonRenderer.js");




class DVEBRVoxelMesh {
    static CreateSubMesh(data, scene, engine) {
        const [materialId, vertexBuffer, indexBuffer] = data;
        const mesh = new _babylonjs_core_Meshes_mesh_js__WEBPACK_IMPORTED_MODULE_0__.Mesh("", scene);
        const material = _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_3__.DVEBabylonRenderer.instance.materials.get(materialId);
        mesh.material = material._material;
        this.UpdateVertexDataBuffers(mesh, engine, vertexBuffer, indexBuffer);
        return mesh;
    }
    static UpdateVertexData(mesh, engine, data) {
        this.UpdateVertexDataBuffers(mesh, engine, data[1], data[2]);
    }
    static UpdateVertexDataBuffers(mesh, engine, vertices, indices) {
        const buffer = new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.Buffer(engine, vertices, false);
        const geo = mesh.geometry ? mesh.geometry : mesh;
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer.PositionKind, false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.PositionOffset, 3));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer.NormalKind, false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.NormalOffset, 3));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "textureIndex", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.TextureIndexOffset, 3));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "uv", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.UVOffset, 2));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "color", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.ColorOffset, 3));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "voxelData", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VoxelDataOFfset, 4));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "metadata", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.MetadataOffset, 4));
        geo.setIndices(indices);
        return buffer;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Renderer/DVEBRFOManger.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Renderer/DVEBRFOManger.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRFOManager: () => (/* binding */ DVEBRFOManager)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Meshes_transformNode_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Meshes/transformNode.js */ "../../node_modules/@babylonjs/core/Meshes/transformNode.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector.js */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");


class DVEBRFOManager {
    activeCamera = null;
    activeNode = null;
    onOriginSet = [];
    node;
    registerOnOriginSet(run) {
        this.onOriginSet.push(run);
    }
    getActiveNode() {
        if (!this.activeNode)
            return null;
        if (!this.node)
            this.node = this.activeNode;
        return this.node;
    }
    setOriginCenter(scene, object) {
        this.activeNode = new _babylonjs_core_Meshes_transformNode_js__WEBPACK_IMPORTED_MODULE_0__.TransformNode("", scene);
        this.onOriginSet.forEach((_) => _(this.activeCamera));
        const doublepos = new _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_1__.Vector3();
        scene.onBeforeActiveMeshesEvaluationObservable.add(() => {
            this.activeNode.position = doublepos.subtract(object.position);
        });
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Renderer/DVEBRMeshCuller.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Renderer/DVEBRMeshCuller.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRMeshCuller: () => (/* binding */ DVEBRMeshCuller)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Culling_boundingBox__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Culling/boundingBox */ "../../node_modules/@babylonjs/core/Culling/boundingBox.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _divinevoxel_vlox_Renderer_MeshRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Renderer/MeshRegister */ "../../packages/vlox/dist/Renderer/MeshRegister.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");





const min = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3();
const max = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3(16, 16, 16);
const boundingBox = new _babylonjs_core_Culling_boundingBox__WEBPACK_IMPORTED_MODULE_0__.BoundingBox(min, max);
const addMeshes = [];
const removedMeshes = [];
const sectorCenter = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3();
const sectorDirection = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3();
const forwardDirection = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3();
function getPremiumResidentSectorDistance() {
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.settings.terrain;
    const benchmarkPreset = String(terrain.benchmarkPreset || "");
    if (benchmarkPreset !== "pbr-premium" &&
        benchmarkPreset !== "pbr-surface-lod") {
        return 0;
    }
    const sectorSize = Math.max(_divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.x, _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y, _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.z);
    const transitionMax = Number.isFinite(terrain.transitionMeshMaxDistance)
        ? terrain.transitionMeshMaxDistance
        : 0;
    return Math.max(sectorSize * 2, transitionMax + sectorSize);
}
function isResidentSector(sector, cameraPosition) {
    const residentDistance = getPremiumResidentSectorDistance();
    if (residentDistance <= 0)
        return false;
    sectorCenter.set(sector.position[0] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.x * 0.5, sector.position[1] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y * 0.5, sector.position[2] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.z * 0.5);
    return (getDistanceSquared(sectorCenter, cameraPosition) <=
        residentDistance * residentDistance);
}
function isTransitionGeometryMesh(mesh) {
    return mesh.metadata?.transitionGeometry === true;
}
function getDistanceSquared(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return dx * dx + dy * dy + dz * dz;
}
function exceedsTransitionGeometryDistance(mesh, cameraPosition) {
    if (!isTransitionGeometryMesh(mesh))
        return false;
    const minDistance = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.settings.terrain.transitionMeshMinDistance;
    const maxDistance = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.settings.terrain.transitionMeshMaxDistance;
    if ((!Number.isFinite(maxDistance) || maxDistance <= 0) &&
        (!Number.isFinite(minDistance) || minDistance <= 0)) {
        return false;
    }
    const distanceSquared = getDistanceSquared(mesh.getBoundingInfo().boundingBox.centerWorld, cameraPosition);
    if (Number.isFinite(minDistance) &&
        minDistance > 0 &&
        distanceSquared < minDistance * minDistance) {
        return true;
    }
    if (Number.isFinite(maxDistance) &&
        maxDistance > 0 &&
        distanceSquared > maxDistance * maxDistance) {
        return true;
    }
    return false;
}
function disableSectorMeshes(sector) {
    for (const section of sector.sections) {
        if (!section)
            continue;
        for (const [, mesh] of section.meshes) {
            if (mesh.isEnabled()) {
                mesh.setEnabled(false);
                removedMeshes.push(mesh);
            }
        }
    }
}
function passesSectorCulling(sector, scene) {
    const camera = scene.activeCamera;
    if (!camera)
        return true;
    if (isResidentSector(sector, camera.globalPosition))
        return true;
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.settings.terrain;
    if (terrain.horizonCulling) {
        const sectorTop = sector.position[1] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y;
        if (sectorTop > camera.globalPosition.y + terrain.horizonExtraHeight) {
            return false;
        }
    }
    if (terrain.viewConeCulling) {
        sectorCenter.set(sector.position[0] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.x * 0.5, sector.position[1] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y * 0.5, sector.position[2] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.z * 0.5);
        sectorDirection.copyFrom(sectorCenter).subtractInPlace(camera.globalPosition);
        const sectorLengthSquared = sectorDirection.lengthSquared();
        if (sectorLengthSquared > 0.0001) {
            sectorDirection.scaleInPlace(1 / Math.sqrt(sectorLengthSquared));
            const cameraTarget = camera.getTarget?.();
            if (cameraTarget) {
                forwardDirection
                    .copyFrom(cameraTarget)
                    .subtractInPlace(camera.globalPosition);
            }
            else {
                forwardDirection.set(0, 0, 1);
            }
            const forwardLengthSquared = forwardDirection.lengthSquared();
            if (forwardLengthSquared <= 0.0001) {
                return true;
            }
            forwardDirection.scaleInPlace(1 / Math.sqrt(forwardLengthSquared));
            if (_babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3.Dot(forwardDirection, sectorDirection) < terrain.viewConeThreshold) {
                return false;
            }
        }
    }
    return true;
}
function CullSectors(scene) {
    const camera = scene.activeCamera;
    if (!camera)
        return;
    for (const [, dimension] of _divinevoxel_vlox_Renderer_MeshRegister__WEBPACK_IMPORTED_MODULE_3__.MeshRegister._dimensions) {
        for (const [, sector] of dimension) {
            const residentSector = isResidentSector(sector, camera.globalPosition);
            min.set(sector.position[0], sector.position[1], sector.position[2]);
            max.set(sector.position[0] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.x, sector.position[1] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y, sector.position[2] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.z);
            boundingBox.reConstruct(min, max);
            const sectorVisible = residentSector ||
                (camera.isInFrustum(boundingBox) && passesSectorCulling(sector, scene));
            if (!sectorVisible) {
                disableSectorMeshes(sector);
                continue;
            }
            for (const section of sector.sections) {
                if (!section)
                    continue;
                for (const [key, mesh] of section.meshes) {
                    if (exceedsTransitionGeometryDistance(mesh, camera.globalPosition)) {
                        if (mesh.isEnabled()) {
                            mesh.setEnabled(false);
                            removedMeshes.push(mesh);
                        }
                        continue;
                    }
                    if (residentSector || camera.isInFrustum(mesh.getBoundingInfo())) {
                        if (!mesh.isEnabled()) {
                            mesh.computeWorldMatrix(true);
                            mesh.setEnabled(true);
                            addMeshes.push(mesh);
                        }
                    }
                    else {
                        if (mesh.isEnabled()) {
                            mesh.setEnabled(false);
                            removedMeshes.push(mesh);
                        }
                    }
                }
            }
        }
    }
    for (let i = scene.meshes.length - 1; i > -1; i--) {
        if (removedMeshes.includes(scene.meshes[i])) {
            scene.meshes.splice(i, 1);
        }
    }
    for (const mesh of addMeshes) {
        if (!scene.meshes.includes(mesh)) {
            scene.meshes.push(mesh);
        }
    }
    addMeshes.length = 0;
    removedMeshes.length = 0;
}
class DVEBRMeshCuller {
    init(scene, bufferMode) {
        if (bufferMode === "single")
            return;
        scene.registerBeforeRender(() => {
            CullSectors(scene);
        });
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Renderer/DVEBabylonRenderer.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Renderer/DVEBabylonRenderer.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBabylonRenderer: () => (/* binding */ DVEBabylonRenderer)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_Renderer_DVERenderer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Renderer/DVERenderer */ "../../packages/vlox/dist/Renderer/DVERenderer.js");
/* harmony import */ var _DVEBRMeshCuller__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DVEBRMeshCuller */ "../../packages/vlox-babylon/dist/Renderer/DVEBRMeshCuller.js");
/* harmony import */ var _DVEBRFOManger__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./DVEBRFOManger */ "../../packages/vlox-babylon/dist/Renderer/DVEBRFOManger.js");
/* harmony import */ var _Scene_SingleBuffer_DVEBRSectionMeshesSingleBuffer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Scene/SingleBuffer/DVEBRSectionMeshesSingleBuffer */ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/DVEBRSectionMeshesSingleBuffer.js");
/* harmony import */ var _Matereials_DVEBRNodeMaterialsManager__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Matereials/DVEBRNodeMaterialsManager */ "../../packages/vlox-babylon/dist/Matereials/DVEBRNodeMaterialsManager.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Scene_SingleBuffer_SingleBufferVoxelScene__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Scene/SingleBuffer/SingleBufferVoxelScene */ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/SingleBufferVoxelScene.js");
/* harmony import */ var _Scene_SceneOptions__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Scene/SceneOptions */ "../../packages/vlox-babylon/dist/Scene/SceneOptions.js");
/* harmony import */ var _Scene_MultiBuffer_DVEBRSectionMeshesMultiBuffer__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Scene/MultiBuffer/DVEBRSectionMeshesMultiBuffer */ "../../packages/vlox-babylon/dist/Scene/MultiBuffer/DVEBRSectionMeshesMultiBuffer.js");









class DVEBabylonRenderer extends _divinevoxel_vlox_Renderer_DVERenderer__WEBPACK_IMPORTED_MODULE_0__.DVERenderer {
    static instance;
    sectorMeshes;
    engine;
    scene;
    foManager;
    meshCuller;
    materials = new _Matereials_DVEBRNodeMaterialsManager__WEBPACK_IMPORTED_MODULE_4__.DVEBRMaterialRegister();
    sceneOptions;
    constructor(data) {
        super();
        this.engine = data.scene.getEngine();
        this.scene = data.scene;
        this.foManager = new _DVEBRFOManger__WEBPACK_IMPORTED_MODULE_2__.DVEBRFOManager();
        this.meshCuller = new _DVEBRMeshCuller__WEBPACK_IMPORTED_MODULE_1__.DVEBRMeshCuller();
        this.sceneOptions = new _Scene_SceneOptions__WEBPACK_IMPORTED_MODULE_7__.SceneOptions(this.scene);
        if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.rendererSettings.bufferMode == "single") {
            this.sectorMeshes = new _Scene_SingleBuffer_DVEBRSectionMeshesSingleBuffer__WEBPACK_IMPORTED_MODULE_3__.DVEBRSectionMeshesSingleBuffer(data.scene, this.engine, this, new _Scene_SingleBuffer_SingleBufferVoxelScene__WEBPACK_IMPORTED_MODULE_6__.SingleBufferVoxelScene(this, this.sceneOptions));
        }
        else {
            this.sectorMeshes = new _Scene_MultiBuffer_DVEBRSectionMeshesMultiBuffer__WEBPACK_IMPORTED_MODULE_8__.DVEBRSectionMeshesMultiBuffer(data.scene, this.engine, this);
        }
        this.meshCuller.init(this.scene, _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.rendererSettings.bufferMode);
        if (!DVEBabylonRenderer.instance)
            DVEBabylonRenderer.instance = this;
        return DVEBabylonRenderer.instance;
    }
    async init(dver) {
        if (this.sectorMeshes instanceof _Scene_SingleBuffer_DVEBRSectionMeshesSingleBuffer__WEBPACK_IMPORTED_MODULE_3__.DVEBRSectionMeshesSingleBuffer) {
            const sectorMeshes = this.sectorMeshes;
            sectorMeshes.voxelScene.init(this.scene);
            this.scene.registerBeforeRender(() => {
                sectorMeshes.voxelScene.beforRender();
            });
        }
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/MultiBuffer/DVEBRSectionMeshesMultiBuffer.js"
/*!*******************************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/MultiBuffer/DVEBRSectionMeshesMultiBuffer.js ***!
  \*******************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRSectionMeshesMultiBuffer: () => (/* binding */ DVEBRSectionMeshesMultiBuffer)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Meshes_geometry__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Meshes/geometry */ "../../node_modules/@babylonjs/core/Meshes/geometry.js");
/* harmony import */ var _babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Meshes/buffer */ "../../node_modules/@babylonjs/core/Meshes/buffer.js");
/* harmony import */ var _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Maths/ */ "../../node_modules/@babylonjs/core/Maths/index.js");
/* harmony import */ var _babylonjs_core_Meshes_mesh_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh.js */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _babylonjs_core_Culling_boundingInfo_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Culling/boundingInfo.js */ "../../node_modules/@babylonjs/core/Culling/boundingInfo.js");
/* harmony import */ var _divinevoxel_vlox_Renderer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @divinevoxel/vlox/Renderer */ "../../packages/vlox/dist/Renderer/index.js");
/* harmony import */ var _Meshes_DVEBRVoxelMesh__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Meshes/DVEBRVoxelMesh */ "../../packages/vlox-babylon/dist/Meshes/DVEBRVoxelMesh.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Models/TransitionMaterialIds */ "../../packages/vlox/dist/Mesher/Voxels/Models/TransitionMaterialIds.js");










const min = _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_2__.Vector3.Zero();
const max = new _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_2__.Vector3(16, 16, 16);
const empty = new Float32Array(1);
const emptyIndice = new Uint16Array(1);
const meshData = new _divinevoxel_vlox_Mesher_Voxels_Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_8__.CompactedMeshData();
const location = [0, 0, 0, 0];
const found = new Set();
class DVEBRSectionMeshesMultiBuffer extends _divinevoxel_vlox_Renderer__WEBPACK_IMPORTED_MODULE_5__.DVESectionMeshes {
    scene;
    engine;
    renderer;
    pickable = false;
    checkCollisions = false;
    serialize = false;
    // clearCachedGeometry = false;
    defaultBb;
    constructor(scene, engine, renderer) {
        super();
        this.scene = scene;
        this.engine = engine;
        this.renderer = renderer;
        this.defaultBb = new _babylonjs_core_Culling_boundingInfo_js__WEBPACK_IMPORTED_MODULE_4__.BoundingInfo(_babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_2__.Vector3.Zero(), new _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_2__.Vector3(16, 16, 16));
    }
    returnMesh(mesh) {
        mesh.dispose();
    }
    updateVertexData(section, data) {
        data.getLocation(location);
        const totalMeshes = data.getTotalMeshes();
        for (let i = 0; i < totalMeshes; i++) {
            data.getMeshData(i, meshData);
            const subMeshMaterial = meshData.materialId;
            found.add(subMeshMaterial);
            let mesh;
            if (section.meshes.has(subMeshMaterial)) {
                mesh = section.meshes.get(subMeshMaterial);
            }
            else {
                const newMesh = new _babylonjs_core_Meshes_mesh_js__WEBPACK_IMPORTED_MODULE_3__.Mesh("", this.scene);
                newMesh.renderingGroupId = 1;
                newMesh.isPickable = false;
                newMesh.checkCollisions = false;
                newMesh.doNotSerialize = true;
                newMesh.metadata = {
                    section: true,
                    buffer: null,
                    transitionGeometry: (0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_9__.isTransitionMaterialId)(subMeshMaterial),
                    baseMaterialId: (0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_9__.getBaseMaterialId)(subMeshMaterial),
                };
                newMesh.alwaysSelectAsActiveMesh = true;
                const geometry = new _babylonjs_core_Meshes_geometry__WEBPACK_IMPORTED_MODULE_0__.Geometry(_babylonjs_core_Meshes_geometry__WEBPACK_IMPORTED_MODULE_0__.Geometry.RandomId(), this.scene, undefined, false, newMesh);
                geometry._boundingInfo = new _babylonjs_core_Culling_boundingInfo_js__WEBPACK_IMPORTED_MODULE_4__.BoundingInfo(new _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_2__.Vector3(0, 0, 0), new _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_2__.Vector3(0, 0, 0));
                geometry.useBoundingInfoFromGeometry = true;
                newMesh.doNotSyncBoundingInfo = true;
                newMesh.setEnabled(false);
                newMesh.freezeWorldMatrix();
                for (let i = this.scene.meshes.length - 1; i > -1; i--) {
                    if (this.scene.meshes[i] == newMesh) {
                        this.scene.meshes.splice(i, 1);
                        break;
                    }
                }
                mesh = newMesh;
            }
            mesh.unfreezeWorldMatrix();
            mesh.position.set(location[1], location[2], location[3]);
            mesh.computeWorldMatrix();
            if (mesh.metadata.buffer && mesh.metadata.buffer instanceof _babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_1__.Buffer) {
                const buffer = mesh.metadata.buffer;
                for (const bufferKind of mesh.getVerticesDataKinds()) {
                    mesh.geometry.removeVerticesData(bufferKind);
                }
                mesh.geometry.releaseForMesh(mesh);
                buffer.dispose();
            }
            mesh.metadata.buffer = _Meshes_DVEBRVoxelMesh__WEBPACK_IMPORTED_MODULE_6__.DVEBRVoxelMesh.UpdateVertexDataBuffers(mesh, this.engine, meshData.verticies, meshData.indices);
            const minBounds = meshData.minBounds;
            const maxBounds = meshData.maxBounds;
            min.x = minBounds[0];
            min.y = minBounds[1];
            min.z = minBounds[2];
            max.x = maxBounds[0];
            max.y = maxBounds[1];
            max.z = maxBounds[2];
            mesh.getBoundingInfo().reConstruct(min, max, mesh.getWorldMatrix());
            mesh.freezeWorldMatrix();
            mesh.material = this.renderer.materials.get((0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_9__.getBaseMaterialId)(subMeshMaterial))._material;
            section.meshes.set(subMeshMaterial, mesh);
            if (!_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.rendererSettings.cpuBound) {
                mesh.geometry.clearCachedData();
                if (mesh.subMeshes) {
                    for (const sm of mesh.subMeshes) {
                        sm.setBoundingInfo(this.defaultBb);
                    }
                }
            }
        }
        for (const [key, mesh] of section.meshes) {
            if (!found.has(key)) {
                this.returnMesh(mesh);
                section.meshes.delete(key);
            }
        }
        found.clear();
        return section;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/SceneOptions.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/SceneOptions.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FogModes: () => (/* binding */ FogModes),
/* harmony export */   SceneOptions: () => (/* binding */ SceneOptions)
/* harmony export */ });
/* harmony import */ var _SceneUBO__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SceneUBO */ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js");

class UBOColor3 {
    _color;
    ubo;
    propertyId;
    constructor(_color, ubo, propertyId) {
        this._color = _color;
        this.ubo = ubo;
        this.propertyId = propertyId;
    }
    _update() {
        this.ubo._isDirty = true;
        if (this._color.r > 1)
            this._color.r /= 255;
        if (this._color.g > 1)
            this._color.g /= 255;
        if (this._color.b > 1)
            this._color.b /= 255;
        if (this.ubo.buffer) {
            this.ubo.buffer.updateColor3(this.propertyId, this._color);
        }
        else {
            this.ubo.uniforms.get(this.propertyId).set(this._color.r, this._color.g, this._color.b);
            this.ubo.dirtyUniforms.set(this.propertyId, true);
        }
    }
    get r() {
        return this._color.r;
    }
    set r(value) {
        const old = this._color.r;
        this._color.r = value;
        if (value != old) {
            this._update();
        }
    }
    get g() {
        return this._color.g;
    }
    set g(value) {
        const old = this._color.g;
        this._color.g = value;
        if (value != old) {
            this._update();
        }
    }
    get b() {
        return this._color.b;
    }
    set b(value) {
        const old = this._color.b;
        this._color.b = value;
        if (value != old) {
            this._update();
        }
    }
    set(r, g, b) {
        this.r = r;
        this.g = g;
        this.b = b;
    }
    clone(newColor3, ubo) {
        return new UBOColor3(newColor3, ubo, this.propertyId);
    }
}
class ShadeOptions {
    _options;
    get doSun() {
        return this._options.ubo.shadeOptions.x == 1;
    }
    set doSun(value) {
        this._options.ubo.shadeOptions.x = value ? 1 : 0;
        this._options.ubo.setShadeOptions(this._options.ubo.shadeOptions);
    }
    get doRGB() {
        return this._options.ubo.shadeOptions.y == 1;
    }
    set doRGB(value) {
        this._options.ubo.shadeOptions.y = value ? 1 : 0;
        this._options.ubo.setShadeOptions(this._options.ubo.shadeOptions);
    }
    get doAO() {
        return this._options.ubo.shadeOptions.z == 1;
    }
    set doAO(value) {
        this._options.ubo.shadeOptions.z = value ? 1 : 0;
        this._options.ubo.setShadeOptions(this._options.ubo.shadeOptions);
    }
    get doColor() {
        return this._options.ubo.shadeOptions.w == 1;
    }
    set doColor(value) {
        this._options.ubo.shadeOptions.w = value ? 1 : 0;
        this._options.ubo.setShadeOptions(this._options.ubo.shadeOptions);
    }
    constructor(_options) {
        this._options = _options;
    }
}
class EffectOptions {
    _options;
    get enabled() {
        return this._options.ubo.effectOptions.x == 1;
    }
    set enabled(value) {
        this._options.ubo.effectOptions.x = value ? 1 : 0;
        this._options.ubo.setEffectOptions(this._options.ubo.effectOptions);
    }
    constructor(_options) {
        this._options = _options;
    }
}
class LevelOptions {
    _options;
    get baseLevel() {
        return this._options.ubo.levels.x;
    }
    set baseLevel(value) {
        this._options.ubo.levels.x = value;
        this._options.ubo.setLevels(this._options.ubo.levels);
    }
    get sunLevel() {
        return this._options.ubo.levels.y;
    }
    set sunLevel(value) {
        this._options.ubo.levels.y = value;
        this._options.ubo.setLevels(this._options.ubo.levels);
    }
    constructor(_options) {
        this._options = _options;
    }
}
class SkyOptions {
    _options;
    color;
    get horizon() {
        return this._options.ubo.skyOptions.x;
    }
    set horizon(value) {
        this._options.ubo.skyOptions.x = value;
        this._options.ubo.setSkyOptions(this._options.ubo.skyOptions);
    }
    get horizonStart() {
        return this._options.ubo.skyOptions.y;
    }
    set horizonStart(value) {
        this._options.ubo.skyOptions.y = value;
        this._options.ubo.setSkyOptions(this._options.ubo.skyOptions);
    }
    get horizonEnd() {
        return this._options.ubo.skyOptions.z;
    }
    set horizonEnd(value) {
        this._options.ubo.skyOptions.z = value;
        this._options.ubo.setSkyOptions(this._options.ubo.skyOptions);
    }
    get startBlend() {
        return this._options.ubo.skyShadeOptions.x;
    }
    set startBlend(value) {
        this._options.ubo.skyShadeOptions.x = value;
        this._options.ubo.setSkyShadeOptions(this._options.ubo.skyShadeOptions);
    }
    get endBlend() {
        return this._options.ubo.skyShadeOptions.y;
    }
    set endBlend(value) {
        this._options.ubo.skyShadeOptions.y = value;
        this._options.ubo.setSkyShadeOptions(this._options.ubo.skyShadeOptions);
    }
    constructor(_options) {
        this._options = _options;
        if (this._options.ubo) {
            this.color = new UBOColor3(this._options.ubo.skyColor, this._options.ubo, "scene_skyColor");
        }
    }
    getColor() {
        return this._options.ubo.skyColor;
    }
    setColor(r, g, b) {
        this._options.ubo.skyColor.set(r, g, b);
        this._options.ubo.setSkyColor(this._options.ubo.skyColor);
    }
}
var FogModes;
(function (FogModes) {
    FogModes[FogModes["None"] = 0] = "None";
    FogModes[FogModes["Exp"] = 1] = "Exp";
    FogModes[FogModes["Volumetric"] = 2] = "Volumetric";
    FogModes[FogModes["AnimatedVolumetric"] = 3] = "AnimatedVolumetric";
})(FogModes || (FogModes = {}));
class FogOptions {
    _options;
    Modes = FogModes;
    color;
    get mode() {
        return this._options.ubo.fogOptions.x;
    }
    set mode(mode) {
        this._options.ubo.fogOptions.x = mode;
        this._options.ubo.setFogOptions(this._options.ubo.fogOptions);
    }
    get density() {
        return this._options.ubo.fogOptions.y;
    }
    set density(value) {
        this._options.ubo.fogOptions.y = value;
        this._options.ubo.setFogOptions(this._options.ubo.fogOptions);
    }
    get heightFactor() {
        return this._options.ubo.fogOptions.z;
    }
    set heightFactor(value) {
        this._options.ubo.fogOptions.z = value;
        this._options.ubo.setFogOptions(this._options.ubo.fogOptions);
    }
    get distance() {
        return this._options.ubo.fogOptions.z;
    }
    set distance(value) {
        this._options.ubo.fogOptions.z = value;
        this._options.ubo.setFogShadeOptions(this._options.ubo.fogOptions);
    }
    get skyShade() {
        return this._options.ubo.fogShadeOptions.x == 1;
    }
    set skyShade(value) {
        this._options.ubo.fogShadeOptions.x = value ? 1 : 0;
        this._options.ubo.setFogShadeOptions(this._options.ubo.fogShadeOptions);
    }
    constructor(_options) {
        this._options = _options;
        if (this._options.ubo) {
            this.color = new UBOColor3(this._options.ubo.fogColor, this._options.ubo, "scene_fogColor");
        }
    }
    getColor() {
        return this._options.ubo.fogColor;
    }
    setColor(r, g, b) {
        this._options.ubo.fogColor.set(r, g, b);
        this._options.ubo.setFogColor(this._options.ubo.fogColor);
    }
}
class SceneOptions {
    scene;
    shade;
    levels;
    sky;
    fog;
    effects;
    ubo;
    constructor(scene, postponeUBOCreation = false) {
        this.scene = scene;
        if (!postponeUBOCreation) {
            this.ubo = new _SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO(_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.Create(scene));
        }
        this.shade = new ShadeOptions(this);
        this.levels = new LevelOptions(this);
        this.sky = new SkyOptions(this);
        this.fog = new FogOptions(this);
        this.effects = new EffectOptions(this);
    }
    clone(scene) {
        const newOptions = new SceneOptions(scene, true);
        newOptions.ubo = this.ubo.clone(scene);
        newOptions.sky.color = this.sky.color.clone(newOptions.ubo.skyColor, newOptions.ubo);
        newOptions.fog.color = this.fog.color.clone(newOptions.ubo.fogColor, newOptions.ubo);
        return newOptions;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js"
/*!**********************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/SceneUBO.js ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SceneUBO: () => (/* binding */ SceneUBO)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_uniformBuffer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/uniformBuffer */ "../../node_modules/@babylonjs/core/Materials/uniformBuffer.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Maths/math.color */ "../../node_modules/@babylonjs/core/Maths/math.color.js");
/* harmony import */ var _babylonjs_core_Misc_observable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Misc/observable */ "../../node_modules/@babylonjs/core/Misc/observable.js");




class SceneUBO {
    buffer;
    static UniformBufferSuppourted = true;
    static get BaseDefine() {
        let shader = "";
        for (const [key, value] of SceneUBO.DefaultUniforms) {
            let start = "";
            if (typeof value == "number") {
                start = "float";
            }
            if (value instanceof _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3) {
                start = "vec3";
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3) {
                start = "vec3";
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
                start = "vec4";
            }
            shader += `uniform ${start} ${key};\n`;
        }
        return shader;
    }
    static get Define() {
        let shader = "";
        for (const [key, value] of SceneUBO.DefaultUniforms) {
            let start = "";
            if (typeof value == "number") {
                start = "float";
            }
            if (value instanceof _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3) {
                start = "vec3";
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3) {
                start = "vec3";
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
                start = "vec4";
            }
            shader += `${start} ${key};\n`;
        }
        return /* glsl */ `
  layout(std140) uniform SceneOptions {
      ${shader}
  };
`;
    }
    static DefaultUniforms = new Map([
        ["scene_time", 0],
        ["scene_fogColor", new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3()],
        ["scene_skyColor", new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3()],
        ["scene_fogOptions", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4()],
        ["scene_fogShadeOptions", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4()],
        ["scene_skyOptions", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4()],
        ["scene_skyShadeOptions", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4()],
        ["scene_shadeOptions", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4()],
        ["scene_effectOptions", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4()],
        ["scene_levels", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4()],
    ]);
    static Create(scene) {
        if (!SceneUBO.UniformBufferSuppourted)
            return null;
        const buffer = new _babylonjs_core_Materials_uniformBuffer__WEBPACK_IMPORTED_MODULE_0__.UniformBuffer(scene.getEngine());
        for (const [id, value] of this.DefaultUniforms) {
            if (typeof value == "number") {
                buffer.addUniform(id, 1);
            }
            if (value instanceof _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3) {
                buffer.addUniform(id, 3);
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3) {
                buffer.addUniform(id, 4);
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
                buffer.addUniform(id, 4);
            }
        }
        return buffer;
    }
    observers = {
        beforeSync: new _babylonjs_core_Misc_observable__WEBPACK_IMPORTED_MODULE_3__.Observable(),
    };
    uniforms = new Map();
    dirtyUniforms = new Map();
    fogColor;
    skyColor;
    /**
          x -> mode
              0 -> disabled
              1 -> exp.
              2 -> volumetric
              3 -> animated volumetric
          y -> density
          z -> height factor
        */
    fogOptions;
    /**
          x -> shadeMode
              0 -> enabled
              1 -> disabled
          y -> fog start
          z -> fog end
        */
    fogShadeOptions;
    /**
          x -> sky horizon
          y -> sky horizon start
          z -> sky horizon end
        */
    skyOptions;
    /**
          x -> sky blend start
          y -> sky blend end
        */
    skyShadeOptions;
    /**
          x -> doSun
          y -> doRGB
          z -> doAO
          w -> doColors
        */
    shadeOptions;
    /**
          x -> enabled
        */
    effectOptions;
    /**
          x -> baseLightLevel
          y -> sunLevel
        */
    levels = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4();
    _isDirty = false;
    get suppourtsUBO() {
        return SceneUBO.UniformBufferSuppourted;
    }
    get allUniformsNames() {
        return [...SceneUBO.DefaultUniforms.keys()];
    }
    constructor(buffer = null) {
        this.buffer = buffer;
        for (const [key, value] of SceneUBO.DefaultUniforms) {
            this.dirtyUniforms.set(key, false);
            this.uniforms.set(key, typeof value == "number" ? value : value.clone());
        }
        this.fogColor = this.uniforms.get("scene_fogColor");
        this.skyColor = this.uniforms.get("scene_skyColor");
        this.fogOptions = this.uniforms.get("scene_fogOptions");
        this.fogShadeOptions = this.uniforms.get("scene_fogShadeOptions");
        this.skyOptions = this.uniforms.get("scene_skyOptions");
        this.skyShadeOptions = this.uniforms.get("scene_skyShadeOptions");
        this.shadeOptions = this.uniforms.get("scene_shadeOptions");
        this.effectOptions = this.uniforms.get("scene_effectOptions");
        this.levels = this.uniforms.get("scene_levels");
    }
    _clearDirtyUniforms() {
        for (const [key] of this.dirtyUniforms) {
            this.dirtyUniforms.set(key, false);
        }
    }
    setSkyColor(x, y, z) {
        if (x instanceof _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3) {
            this.skyColor.copyFrom(x);
        }
        else {
            this.skyColor.set(x, y, z);
        }
        this.dirtyUniforms.set("scene_skyColor", true);
        this._isDirty = true;
        if (this.skyColor.r > 1)
            this.skyColor.r /= 255;
        if (this.skyColor.g > 1)
            this.skyColor.g /= 255;
        if (this.skyColor.b > 1)
            this.skyColor.b /= 255;
        if (this.buffer)
            this.buffer.updateColor3("scene_skyColor", this.skyColor);
    }
    setSkyOptions(x, y, z, w) {
        if (x instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
            this.skyOptions.copyFrom(x);
        }
        else {
            this.skyOptions.set(x, y, z, w);
        }
        this.dirtyUniforms.set("scene_skyOptions", true);
        this._isDirty = true;
        if (this.buffer)
            this.buffer.updateVector4("scene_skyOptions", this.skyOptions);
    }
    setSkyShadeOptions(x, y, z, w) {
        if (x instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
            this.skyShadeOptions.copyFrom(x);
        }
        else {
            this.skyShadeOptions.set(x, y, z, w);
        }
        this.dirtyUniforms.set("scene_skyShadeOptions", true);
        this._isDirty = true;
        if (this.buffer)
            this.buffer.updateVector4("scene_skyShadeOptions", this.skyShadeOptions);
    }
    setFogColor(x, y, z) {
        if (x instanceof _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3) {
            this.fogColor.copyFrom(x);
        }
        else {
            this.fogColor.set(x, y, z);
        }
        this.dirtyUniforms.set("scene_fogColor", true);
        this._isDirty = true;
        if (this.fogColor.r > 1)
            this.fogColor.r /= 255;
        if (this.fogColor.g > 1)
            this.fogColor.g /= 255;
        if (this.fogColor.b > 1)
            this.fogColor.b /= 255;
        if (this.buffer)
            this.buffer.updateColor3("scene_fogColor", this.fogColor);
    }
    setFogOptions(x, y, z, w) {
        if (x instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
            this.fogOptions.copyFrom(x);
        }
        else {
            this.fogOptions.set(x, y, z, w);
        }
        this.dirtyUniforms.set("scene_fogOptions", true);
        this._isDirty = true;
        if (this.buffer)
            this.buffer.updateVector4("scene_fogOptions", this.fogOptions);
    }
    setFogShadeOptions(x, y, z, w) {
        if (x instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
            this.fogShadeOptions.copyFrom(x);
        }
        else {
            this.fogShadeOptions.set(x, y, z, w);
        }
        this.dirtyUniforms.set("scene_fogShadeOptions", true);
        this._isDirty = true;
        if (this.buffer)
            this.buffer.updateVector4("scene_fogShadeOptions", this.fogShadeOptions);
    }
    setShadeOptions(x, y, z, w) {
        if (x instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
            this.shadeOptions.copyFrom(x);
        }
        else {
            this.shadeOptions.set(x, y, z, w);
        }
        this.dirtyUniforms.set("scene_shadeOptions", true);
        this._isDirty = true;
        if (this.buffer)
            this.buffer.updateVector4("scene_shadeOptions", this.shadeOptions);
    }
    setEffectOptions(x, y, z, w) {
        if (x instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
            this.effectOptions.copyFrom(x);
        }
        else {
            this.effectOptions.set(x, y, z, w);
        }
        this.dirtyUniforms.set("scene_effectOptions", true);
        this._isDirty = true;
        if (this.buffer)
            this.buffer.updateVector4("scene_effectOptions", this.effectOptions);
    }
    setLevels(x, y, z, w) {
        if (x instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
            this.levels.copyFrom(x);
        }
        else {
            this.levels.set(x, y, z, w);
        }
        this.dirtyUniforms.set("scene_levels", true);
        this._isDirty = true;
        if (this.buffer)
            this.buffer.updateVector4("scene_levels", this.levels);
    }
    updateTime(time) {
        this._isDirty = true;
        this.uniforms.set("scene_time", time);
        this.dirtyUniforms.set("scene_time", true);
        if (this.buffer)
            this.buffer.updateFloat("scene_time", time);
    }
    clone(scene) {
        const buffer = SceneUBO.Create(scene);
        const ubo = new SceneUBO(buffer);
        ubo.setFogColor(this.fogColor);
        ubo.setSkyColor(this.skyColor);
        ubo.setFogOptions(this.fogOptions);
        ubo.setFogShadeOptions(this.fogShadeOptions);
        ubo.setSkyOptions(this.skyOptions);
        ubo.setSkyShadeOptions(this.skyShadeOptions);
        ubo.setLevels(this.levels);
        ubo.setEffectOptions(this.effectOptions);
        ubo.setShadeOptions(this.shadeOptions);
        ubo.updateTime(0);
        return ubo;
    }
    syncToShaderMaterial(force = false, material) {
        if (this.suppourtsUBO)
            return;
        for (const [key, value] of this.uniforms) {
            if (!force && !this.dirtyUniforms.get(key))
                continue;
            if (typeof value == "number") {
                material.setFloat(key, value);
            }
            if (value instanceof _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_2__.Color3) {
                material.setColor3(key, value);
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3) {
                material.setVector3(key, value);
            }
            if (value instanceof _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector4) {
                material.setVector4(key, value);
            }
        }
    }
    update() {
        if (!this.buffer || !this._isDirty)
            return;
        this.buffer.update();
        this._isDirty = false;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/DVEBRSectionMeshesSingleBuffer.js"
/*!*********************************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/SingleBuffer/DVEBRSectionMeshesSingleBuffer.js ***!
  \*********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRSectionMeshesSingleBuffer: () => (/* binding */ DVEBRSectionMeshesSingleBuffer)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Maths/ */ "../../node_modules/@babylonjs/core/Maths/index.js");
/* harmony import */ var _babylonjs_core_Culling_boundingInfo_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Culling/boundingInfo.js */ "../../node_modules/@babylonjs/core/Culling/boundingInfo.js");
/* harmony import */ var _divinevoxel_vlox_Renderer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Renderer */ "../../packages/vlox/dist/Renderer/index.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh.js");




const meshData = new _divinevoxel_vlox_Mesher_Voxels_Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_3__.CompactedMeshData();
const location = [0, 0, 0, 0];
const found = new Set();
class DVEBRSectionMeshesSingleBuffer extends _divinevoxel_vlox_Renderer__WEBPACK_IMPORTED_MODULE_2__.DVESectionMeshes {
    scene;
    engine;
    renderer;
    voxelScene;
    static meshCache = [];
    pickable = false;
    checkCollisions = false;
    serialize = false;
    defaultBb;
    constructor(scene, engine, renderer, voxelScene) {
        super();
        this.scene = scene;
        this.engine = engine;
        this.renderer = renderer;
        this.voxelScene = voxelScene;
        this.defaultBb = new _babylonjs_core_Culling_boundingInfo_js__WEBPACK_IMPORTED_MODULE_1__.BoundingInfo(_babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_0__.Vector3.Zero(), new _babylonjs_core_Maths___WEBPACK_IMPORTED_MODULE_0__.Vector3(16, 16, 16));
    }
    returnMesh(mesh) {
        this.voxelScene.removeMesh(mesh);
    }
    updateVertexData(section, data) {
        data.getLocation(location);
        const totalMeshes = data.getTotalMeshes();
        for (let i = 0; i < totalMeshes; i++) {
            data.getMeshData(i, meshData);
            const subMeshMaterial = meshData.materialId;
            found.add(subMeshMaterial);
            let mesh;
            let needNew = true;
            if (section.meshes.has(subMeshMaterial)) {
                needNew = false;
                mesh = this.voxelScene.updateMesh(section.meshes.get(subMeshMaterial), meshData);
                if (!mesh) {
                    needNew = true;
                }
            }
            if (needNew) {
                mesh = this.voxelScene.addMesh(meshData, location[1], location[2], location[3]);
            }
            section.meshes.set(subMeshMaterial, mesh);
        }
        for (const [key, mesh] of section.meshes) {
            if (!found.has(key)) {
                this.returnMesh(mesh);
                section.meshes.delete(key);
            }
        }
        found.clear();
        return section;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/BufferAllocator.js"
/*!*************************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/BufferAllocator.js ***!
  \*************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BufferAllocator: () => (/* binding */ BufferAllocator)
/* harmony export */ });
/**
 * Class to manage buffer allocation using the buddy algorithm,
 * using Sets for free lists to speed up add/remove.
 */
class BufferAllocator {
    /** Total size of the memory pool in bytes */
    size;
    /** Minimum allocatable block size (power of 2) */
    minBlockSize;
    /** Number of levels in the buddy system */
    levels;
    /**
     * Free lists, keyed by level.
     * - `level = 0` is the largest block (entire buffer).
     * - `level = levels - 1` is the smallest block (minBlockSize).
     *
     * Each free list is now a Set<number>, so membership checks & removals are O(1).
     */
    freeLists;
    /**
     * Tracks currently allocated blocks:
     *   key = offset, value = block size.
     */
    allocations;
    constructor(size, minBlockSize = 64) {
        // Validate inputs
        if ((size & (size - 1)) !== 0) {
            throw new Error("Size must be a power of 2.");
        }
        if (minBlockSize > size || (minBlockSize & (minBlockSize - 1)) !== 0) {
            throw new Error("minBlockSize must be a power of 2 and <= total size.");
        }
        this.size = size;
        this.minBlockSize = minBlockSize;
        // e.g., size=1024 & minBlockSize=64 => size/minBlockSize=16 => log2(16)=4 => +1 => 5 levels
        this.levels = Math.log2(size / minBlockSize) + 1;
        this.freeLists = new Map();
        this.allocations = new Map();
        // Initialize all free lists as empty Sets
        for (let i = 0; i < this.levels; i++) {
            this.freeLists.set(i, new Set());
        }
        // The entire buffer (offset=0) is free at the top level (level=0)
        this.freeLists.get(0).add(0);
    }
    /**
     * Allocate a block of at least `requestedSize` bytes.
     * Returns the offset in the buffer or `null` if no space.
     */
    allocate(requestedSize) {
        let blockSize = this.minBlockSize;
        let level = this.levels - 1; // Start from the smallest blocks
        // Find the smallest power-of-two >= requestedSize
        while (blockSize < requestedSize) {
            blockSize <<= 1; // multiply by 2
            level--;
            // If we exceed the largest block, fail
            if (level < 0) {
                return null;
            }
        }
        // Look from `level` up to 0 (largest) for a free block
        for (let i = level; i >= 0; i--) {
            const list = this.freeLists.get(i);
            if (list.size > 0) {
                // Take *any* free block (e.g. first in the Set)
                const offset = list.values().next().value;
                list.delete(offset);
                // Now split that block down to the target level
                return this.splitAndAllocate(offset, i, level);
            }
        }
        // No suitable block found
        return null;
    }
    /**
     * Free (deallocate) a previously allocated block at given `offset`.
     */
    free(offset) {
        if (!this.allocations.has(offset)) {
            throw new Error("Invalid free: Block not allocated or unknown offset");
        }
        // Get the block size
        const blockSize = this.allocations.get(offset);
        this.allocations.delete(offset);
        // Determine which level this block belongs to
        const level = this.getLevel(blockSize);
        // Mark it free
        this.freeLists.get(level).add(offset);
        // Attempt to coalesce with buddy
        this.tryCoalesce(offset, level);
    }
    /**
     * Splits a block from `startLevel` down to `targetLevel`.
     * Returns the final allocated offset.
     */
    splitAndAllocate(offset, startLevel, targetLevel) {
        // For each intermediate level, split the block in half:
        for (let level = startLevel; level < targetLevel; level++) {
            // Half of the current block size
            const halfSize = this.size >> (level + 1);
            // The buddy offset is the "second half"
            const buddyOffset = offset + halfSize;
            // The buddy becomes free at the next level
            this.freeLists.get(level + 1).add(buddyOffset);
            // We continue splitting the *first half*, so offset remains
            // at the same place for the next iteration
        }
        // Now offset has size = (this.size >> targetLevel)
        this.allocations.set(offset, this.size >> targetLevel);
        return offset;
    }
    /**
     * Attempt to merge (coalesce) a freed block with its buddy
     * to form a larger free block at the next higher level.
     */
    tryCoalesce(offset, level) {
        // If already the top-level block, can't go bigger
        if (level <= 0)
            return;
        // The size of blocks at this level
        const blockSize = this.size >> level;
        // Buddy has the same level-size, so they differ by exactly `blockSize`
        const buddyOffset = offset ^ blockSize;
        const freeList = this.freeLists.get(level);
        // Check if buddy is also free
        if (freeList.has(buddyOffset)) {
            // Remove buddy from this level’s free list
            freeList.delete(buddyOffset);
            // Also remove the current offset (we added it just before calling tryCoalesce)
            freeList.delete(offset);
            // The merged block starts at the smaller offset of the two
            const parentOffset = Math.min(offset, buddyOffset);
            // Insert the merged block into the higher-level free list
            this.freeLists.get(level - 1).add(parentOffset);
            // Recurse upward
            this.tryCoalesce(parentOffset, level - 1);
        }
    }
    /**
     * Given a block size, return its level.
     * e.g. if blockSize = 64 and total size=1024 => level=4 (0-based).
     */
    getLevel(blockSize) {
        return Math.log2(this.size / blockSize);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/BufferMesh.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/BufferMesh.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BufferAllocation: () => (/* binding */ BufferAllocation),
/* harmony export */   BufferMesh: () => (/* binding */ BufferMesh)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Culling_boundingInfo__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Culling/boundingInfo */ "../../node_modules/@babylonjs/core/Culling/boundingInfo.js");
/* harmony import */ var _babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Meshes/buffer */ "../../node_modules/@babylonjs/core/Meshes/buffer.js");
/* harmony import */ var _babylonjs_core_Meshes_geometry__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Meshes/geometry */ "../../node_modules/@babylonjs/core/Meshes/geometry.js");
/* harmony import */ var _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Buffers/buffer */ "../../node_modules/@babylonjs/core/Buffers/buffer.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");
/* harmony import */ var _BufferAllocator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BufferAllocator */ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/BufferAllocator.js");
/* harmony import */ var _divinevoxel_vlox_Util_Binary_BinaryFunctions__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @divinevoxel/vlox/Util/Binary/BinaryFunctions */ "../../packages/vlox/dist/Util/Binary/BinaryFunctions.js");






//https://playground.babylonjs.com/#SF6VE4



const min = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__.Vector3(-Infinity, -Infinity, -Infinity);
const max = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__.Vector3(Infinity, Infinity, Infinity);
class BufferAllocation {
    _bufferMesh;
    verticesStart = 0;
    verticesCount = 0;
    indicesStart = 0;
    indicesCount = 0;
    verticeAllocationId = 0;
    verticeByteStart = 0;
    indiceAllocationId = 0;
    indiceByteCount = 0;
    constructor(_bufferMesh) {
        this._bufferMesh = _bufferMesh;
    }
}
class BufferMesh extends _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_3__.Mesh {
    voxelScene;
    totalVertices;
    // _mesh: Mesh;
    engine;
    _vertices;
    _verticesAllocator;
    _indices;
    _indicesAllocator;
    constructor(voxelScene, totalVertices) {
        super("", voxelScene.renderer.scene);
        this.voxelScene = voxelScene;
        this.totalVertices = totalVertices;
        const scene = this.voxelScene.renderer.scene;
        this.renderingGroupId = 1;
        const engine = scene.getEngine();
        this.engine = engine;
        const mesh = this;
        const gl = engine._gl;
        const verteicesByteSize = (0,_divinevoxel_vlox_Util_Binary_BinaryFunctions__WEBPACK_IMPORTED_MODULE_8__.nextPowerOf2)(totalVertices * _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexByteSize);
        this._verticesAllocator = new _BufferAllocator__WEBPACK_IMPORTED_MODULE_7__.BufferAllocator(verteicesByteSize);
        const indicesByteSize = (0,_divinevoxel_vlox_Util_Binary_BinaryFunctions__WEBPACK_IMPORTED_MODULE_8__.nextPowerOf2)(totalVertices * Uint32Array.BYTES_PER_ELEMENT);
        this._indicesAllocator = new _BufferAllocator__WEBPACK_IMPORTED_MODULE_7__.BufferAllocator(indicesByteSize);
        mesh.doNotSyncBoundingInfo = true;
        mesh.material = this.voxelScene._material;
        //   this._mesh = mesh;
        mesh.isPickable = false;
        mesh.checkCollisions = false;
        mesh.doNotSerialize = true;
        mesh.metadata = { section: true, buffer: null };
        mesh.alwaysSelectAsActiveMesh = true;
        const geometry = new _babylonjs_core_Meshes_geometry__WEBPACK_IMPORTED_MODULE_2__.Geometry(_babylonjs_core_Meshes_geometry__WEBPACK_IMPORTED_MODULE_2__.Geometry.RandomId(), scene, undefined, true, this);
        geometry._boundingInfo = new _babylonjs_core_Culling_boundingInfo__WEBPACK_IMPORTED_MODULE_0__.BoundingInfo(min, max);
        geometry.useBoundingInfoFromGeometry = true;
        const verticies = new Float32Array(new ArrayBuffer(verteicesByteSize));
        const verticesBuffer = new _babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_1__.Buffer(engine, verticies, true, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize);
        this._vertices = verticesBuffer;
        this._indices = this.engine.createIndexBuffer(new Uint32Array(new ArrayBuffer(indicesByteSize)), true);
        //@ts-ignore
        geometry._indexBuffer = this._indices;
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer.PositionKind, true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.PositionOffset, 3, undefined, undefined, undefined, undefined, false), undefined, false);
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer.NormalKind, true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.NormalOffset, 3, undefined, undefined, undefined, undefined, false), undefined, false);
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, "textureIndex", true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.TextureIndexOffset, 4, undefined, undefined, undefined, undefined, false), undefined, false);
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, "uv", true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.UVOffset, 2, undefined, undefined, undefined, undefined, false), undefined, false);
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, "color", true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.ColorOffset, 4, undefined, undefined, undefined, undefined, false), undefined, false);
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, "voxelData", true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VoxelDataOFfset, 4, undefined, undefined, undefined, undefined, false), undefined, false);
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, "metadata", true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.MetadataOffset, 4, undefined, undefined, undefined, undefined, false), undefined, false);
        this.subMeshes = [];
    }
    _allocations = 0;
    allocate(verticesCount, indicesCount) {
        const vertexOffset = this._verticesAllocator.allocate((verticesCount + 4) * _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexByteSize);
        if (vertexOffset === null) {
            return null;
        }
        const verticeByteStart = Math.ceil(vertexOffset / _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexByteSize) *
            _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexByteSize;
        const indexOffset = this._indicesAllocator.allocate(indicesCount * Uint32Array.BYTES_PER_ELEMENT);
        if (indexOffset === null) {
            this._verticesAllocator.free(vertexOffset);
            return null;
        }
        const allocation = new BufferAllocation(this);
        allocation.verticeAllocationId = vertexOffset;
        allocation.verticeByteStart = verticeByteStart;
        allocation.verticesCount = verticesCount;
        allocation.verticesStart =
            verticeByteStart / _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexByteSize;
        allocation.indiceAllocationId = indexOffset;
        allocation.indicesCount = indicesCount;
        allocation.indicesStart = Math.floor(indexOffset / Uint32Array.BYTES_PER_ELEMENT);
        this._allocations++;
        return allocation;
    }
    deallocate(allocation) {
        this._verticesAllocator.free(allocation.verticeAllocationId);
        this._indicesAllocator.free(allocation.indiceAllocationId);
        this._allocations--;
    }
    writeBuffers(allocation, verticies, indices) {
        const gl = this.engine._gl;
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this._indices.underlyingResource);
        gl.bindBuffer(gl.ARRAY_BUFFER, this._vertices.getBuffer().underlyingResource);
        gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, allocation.indicesStart * 4, indices);
        gl.bufferSubData(gl.ARRAY_BUFFER, allocation.verticesStart *
            _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize *
            4, verticies);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null);
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
    }
    render(mesh, alpha, effectiveMesh) {
        const active = this.voxelScene.active.get(mesh);
        if (!active)
            return this;
        return super.render(mesh, alpha, active.transform);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/SubBufferMesh.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/SubBufferMesh.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SubBufferMesh: () => (/* binding */ SubBufferMesh)
/* harmony export */ });
class SubBufferMesh {
    verticesStart = 0;
    verticesCount = 0;
    indicesStart = 0;
    indicesCount = 0;
    transitionGeometry = false;
    baseMaterialId = "";
    allocation;
    transform;
    mesh;
    _enabled = false;
    setEnabled(enabled) {
        this._enabled = enabled;
        if (enabled) {
            this.allocation._bufferMesh.voxelScene.active.set(this.mesh, this);
        }
        else {
            this.allocation._bufferMesh.voxelScene.active.delete(this.mesh);
        }
    }
    isEnabled() {
        return this._enabled;
    }
    render() {
        this.allocation._bufferMesh.render(this.mesh, false, this.transform);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/SingleBufferVoxelScene.js"
/*!*************************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/SingleBuffer/SingleBufferVoxelScene.js ***!
  \*************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SingleBufferVoxelScene: () => (/* binding */ SingleBufferVoxelScene)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Culling_boundingBox__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Culling/boundingBox */ "../../node_modules/@babylonjs/core/Culling/boundingBox.js");
/* harmony import */ var _babylonjs_core_Culling_boundingInfo__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Culling/boundingInfo */ "../../node_modules/@babylonjs/core/Culling/boundingInfo.js");
/* harmony import */ var _babylonjs_core_Materials_multiMaterial__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Materials/multiMaterial */ "../../node_modules/@babylonjs/core/Materials/multiMaterial.js");
/* harmony import */ var _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _babylonjs_core_Meshes_subMesh__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Meshes/subMesh */ "../../node_modules/@babylonjs/core/Meshes/subMesh.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Meshes_BufferMesh__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Meshes/BufferMesh */ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/BufferMesh.js");
/* harmony import */ var _Meshes_SubBufferMesh__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Meshes/SubBufferMesh */ "../../packages/vlox-babylon/dist/Scene/SingleBuffer/Meshes/SubBufferMesh.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _divinevoxel_vlox_Renderer_MeshRegister__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @divinevoxel/vlox/Renderer/MeshRegister */ "../../packages/vlox/dist/Renderer/MeshRegister.js");
/* harmony import */ var _VoxelScene_interface__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../VoxelScene.interface */ "../../packages/vlox-babylon/dist/Scene/VoxelScene.interface.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Models/TransitionMaterialIds */ "../../packages/vlox/dist/Mesher/Voxels/Models/TransitionMaterialIds.js");















const min = _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3.Zero();
const max = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3(16, 16, 16);
const boundingBox = new _babylonjs_core_Culling_boundingBox__WEBPACK_IMPORTED_MODULE_0__.BoundingBox(min, max);
class SingleBufferVoxelScene extends _VoxelScene_interface__WEBPACK_IMPORTED_MODULE_13__.VoxelSceneInterface {
    _material;
    _meshBuffers = [];
    active = new Map();
    init(scene) {
        const multiMaterial = new _babylonjs_core_Materials_multiMaterial__WEBPACK_IMPORTED_MODULE_2__.MultiMaterial("Voxel Scene Material", scene);
        for (let i = 0; i < _divinevoxel_vlox_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.material._palette.length; i++) {
            const materialId = _divinevoxel_vlox_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.material._palette[i];
            multiMaterial.subMaterials.push(this.renderer.materials.get((0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_14__.getBaseMaterialId)(materialId))
                ._material);
        }
        scene.registerBeforeRender(() => {
            this.render();
        });
        this._material = multiMaterial;
        this._addBufferMesh();
    }
    _addBufferMesh() {
        const mesh = new _Meshes_BufferMesh__WEBPACK_IMPORTED_MODULE_7__.BufferMesh(this, 10_000_000);
        this._meshBuffers.push(mesh);
        return mesh;
    }
    removeMesh(mesh) {
        const bufferMesh = mesh.allocation._bufferMesh;
        mesh.setEnabled(false);
        mesh.mesh.dispose();
        mesh.mesh = null;
        bufferMesh.deallocate(mesh.allocation);
        return null;
    }
    updateMesh(subBufferMesh, data) {
        const bufferMesh = subBufferMesh.allocation._bufferMesh;
        if (data.vertexCount > subBufferMesh.verticesCount ||
            data.indexCount > subBufferMesh.indicesCount) {
            this.removeMesh(subBufferMesh);
            return null;
        }
        const minBounds = data.minBounds;
        const maxBounds = data.maxBounds;
        min.x = minBounds[0] + subBufferMesh.transform.position.x;
        min.y = minBounds[1] + subBufferMesh.transform.position.y;
        min.z = minBounds[2] + subBufferMesh.transform.position.z;
        max.x = maxBounds[0] + subBufferMesh.transform.position.x;
        max.y = maxBounds[1] + subBufferMesh.transform.position.y;
        max.z = maxBounds[2] + subBufferMesh.transform.position.z;
        subBufferMesh.mesh.indexCount = data.indexCount;
        subBufferMesh.mesh.verticesCount = data.vertexCount;
        subBufferMesh.mesh.getBoundingInfo().reConstruct(min, max);
        for (let i = 0; i < data.indices.length; i++) {
            data.indices[i] += subBufferMesh.verticesStart;
        }
        bufferMesh.writeBuffers(subBufferMesh.allocation, data.verticies, data.indices);
        return subBufferMesh;
    }
    addMesh(data, x, y, z) {
        let allocation = null;
        for (let i = 0; i < this._meshBuffers.length; i++) {
            allocation = this._meshBuffers[i].allocate(data.vertexCount, data.indexCount);
            if (allocation)
                break;
        }
        if (!allocation) {
            allocation = this._addBufferMesh().allocate(data.vertexCount, data.indexCount);
            if (!allocation) {
                throw new Error(`Error making new buffer mesh and allocating`);
            }
        }
        const subBufferMesh = new _Meshes_SubBufferMesh__WEBPACK_IMPORTED_MODULE_8__.SubBufferMesh();
        subBufferMesh.allocation = allocation;
        const bufferMesh = allocation._bufferMesh;
        const totalVertices = data.verticies.length / _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_9__.VoxelMeshVertexStructCursor.VertexFloatSize;
        const totalIndicies = data.indices.length;
        subBufferMesh.verticesCount = totalVertices;
        subBufferMesh.verticesStart = allocation.verticesStart;
        subBufferMesh.indicesCount = totalIndicies;
        subBufferMesh.indicesStart = allocation.indicesStart;
        subBufferMesh.mesh = new _babylonjs_core_Meshes_subMesh__WEBPACK_IMPORTED_MODULE_4__.SubMesh(data.material, subBufferMesh.verticesStart, subBufferMesh.verticesCount, subBufferMesh.indicesStart, subBufferMesh.indicesCount, bufferMesh, undefined, false
        // false
        );
        subBufferMesh.transitionGeometry = (0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_14__.isTransitionMaterialId)(data.materialId);
        subBufferMesh.baseMaterialId = (0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_14__.getBaseMaterialId)(data.materialId);
        const scene = bufferMesh.voxelScene.renderer.scene;
        subBufferMesh.transform = new _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_3__.Mesh("", scene);
        subBufferMesh.transform.position.set(x, y, z);
        subBufferMesh.transform.computeWorldMatrix();
        for (let i = 0; i < bufferMesh.voxelScene.renderer.scene.rootNodes.length; i++) {
            if (scene.rootNodes[i] == subBufferMesh.transform) {
                scene.rootNodes.splice(i, 1);
                break;
            }
        }
        for (let i = 0; i < data.indices.length; i++) {
            data.indices[i] += subBufferMesh.verticesStart;
        }
        const minBounds = data.minBounds;
        const maxBounds = data.maxBounds;
        min.x = minBounds[0] + x;
        min.y = minBounds[1] + y;
        min.z = minBounds[2] + z;
        max.x = maxBounds[0] + x;
        max.y = maxBounds[1] + y;
        max.z = maxBounds[2] + z;
        subBufferMesh.mesh.setBoundingInfo(new _babylonjs_core_Culling_boundingInfo__WEBPACK_IMPORTED_MODULE_1__.BoundingInfo(min, max));
        bufferMesh.writeBuffers(subBufferMesh.allocation, data.verticies, data.indices);
        return subBufferMesh;
    }
    beforRender() {
        const camera = this.renderer.scene.activeCamera;
        if (!camera)
            return;
        const minTransitionDistance = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__.EngineSettings.settings.terrain.transitionMeshMinDistance;
        const maxTransitionDistance = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__.EngineSettings.settings.terrain.transitionMeshMaxDistance;
        for (const [, dimension] of _divinevoxel_vlox_Renderer_MeshRegister__WEBPACK_IMPORTED_MODULE_12__.MeshRegister._dimensions) {
            for (const [, sector] of dimension) {
                min.set(sector.position[0], sector.position[1], sector.position[2]);
                max.set(sector.position[0] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_11__.WorldSpaces.sector.bounds.x, sector.position[1] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_11__.WorldSpaces.sector.bounds.y, sector.position[2] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_11__.WorldSpaces.sector.bounds.z);
                boundingBox.reConstruct(min, max);
                const sectorVisible = camera.isInFrustum(boundingBox);
                for (const section of sector.sections) {
                    if (!section)
                        continue;
                    for (const [key, mesh] of section.meshes) {
                        if (!mesh.mesh)
                            continue;
                        if (!sectorVisible) {
                            if (mesh.isEnabled())
                                mesh.setEnabled(false);
                            continue;
                        }
                        if (mesh.transitionGeometry &&
                            (() => {
                                const distance = _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_5__.Vector3.Distance(mesh.mesh.getBoundingInfo().boundingBox.centerWorld, camera.globalPosition);
                                if (Number.isFinite(minTransitionDistance) &&
                                    minTransitionDistance > 0 &&
                                    distance < minTransitionDistance) {
                                    return true;
                                }
                                if (Number.isFinite(maxTransitionDistance) &&
                                    maxTransitionDistance > 0 &&
                                    distance > maxTransitionDistance) {
                                    return true;
                                }
                                return false;
                            })()) {
                            if (mesh.isEnabled())
                                mesh.setEnabled(false);
                            continue;
                        }
                        if (camera.isInFrustum(mesh.mesh.getBoundingInfo())) {
                            if (!mesh.isEnabled())
                                mesh.setEnabled(true);
                        }
                        else {
                            if (mesh.isEnabled())
                                mesh.setEnabled(false);
                        }
                    }
                }
            }
        }
    }
    render() {
        let totalMeshes = 0;
        for (let i = 0; i < this._meshBuffers.length; i++) {
            const mesh = this._meshBuffers[i];
            for (const sub of mesh.subMeshes) {
                totalMeshes++;
            }
        }
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Scene/VoxelScene.interface.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Scene/VoxelScene.interface.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelSceneInterface: () => (/* binding */ VoxelSceneInterface)
/* harmony export */ });
class VoxelSceneInterface {
    renderer;
    options;
    constructor(renderer, options) {
        this.renderer = renderer;
        this.options = options;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/Code/ItemShader.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/Code/ItemShader.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ItemShader: () => (/* binding */ ItemShader)
/* harmony export */ });
/* harmony import */ var _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Scene/SceneUBO */ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js");
/* harmony import */ var _Shared_FogShader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Shared/FogShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/FogShader.js");
/* harmony import */ var _Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Shared/NoiseShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/NoiseShader.js");
/* harmony import */ var _Shared_SkyShader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Shared/SkyShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/SkyShader.js");




class ItemShader {
    static GetVertex() {
        return /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D; 
precision highp sampler2DArray;

${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.BaseDefine}     
     
//texture animations
uniform sampler2DArray dve_item;
uniform usampler2D dve_item_animation; 
uniform int dve_item_animation_size;

//uniforms
uniform mat4 world;
uniform mat4 viewProjection;
uniform vec3 worldOrigin;
uniform vec3 cameraPosition;

//attributes
in vec3 position;
in vec3 normal;
in float textureIndex;
in vec2 uv;


#ifdef INSTANCES
//matricies
in vec4 world0;
in vec4 world1;
in vec4 world2;
in vec4 world3;
#endif

//varying
out vec3 vNormal;
out vec3 worldPOS;
out float vDistance;
out float vBrightness;
out vec3 vUV;

float getTextureIndex(int index) {
  uint tInt = texelFetch(dve_item_animation, 
  ivec2( index % dve_item_animation_size,  index / dve_item_animation_size), 0).r;
  if(tInt == 0u) return float(index);
  return float(index);
}


void main(void) {

    vNormal = normal;

    vec4 worldPOSTemp = world * vec4(position, 1.0);
    worldPOS = vec3(worldPOSTemp.x, worldPOSTemp.y, worldPOSTemp.z);
    vDistance = distance(cameraPosition, worldPOS);

    vBrightness = 1.0;
    if(normal.y > 0.0) {
        vBrightness += .5;
    } else if(normal.y < 0.0) {
        vBrightness -= .5;
    }


    vUV.x = uv.x;
    vUV.y = uv.y;
    vUV.z = textureIndex;

    #ifdef INSTANCES
    mat4 finalWorld = mat4(world0, world1, world2, world3);

    vDistance = distance(cameraPosition, finalWorld[3].xyz);

    finalWorld[3].xyz += worldOrigin.xyz;
    gl_Position = viewProjection * finalWorld * vec4(position, 1.0);  
    #endif      
    #ifndef INSTANCES
    vec4 worldPosition = world * vec4(position, 1.0);
    gl_Position = viewProjection * world * vec4(position, 1.0); 

    #endif

 

}


`;
    }
    static GetFragment() {
        return /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D; 
precision highp sampler2DArray;

${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.BaseDefine}     

//uniforms
uniform vec3 cameraPosition;
uniform sampler2DArray dve_item;
uniform usampler2D dve_item_animation; 
uniform int dve_item_animation_size;   

//varying
in vec3 vNormal;
in vec3 worldPOS;
in float vDistance;
in float vBrightness;
in vec3 vUV;
//functions

${_Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_2__.NoiseShaders.FBMNoiseFunctions}
${_Shared_FogShader__WEBPACK_IMPORTED_MODULE_1__.FogShaders.Functions}
${_Shared_SkyShader__WEBPACK_IMPORTED_MODULE_3__.SkyShaders.Functions}

out vec4 FragColor;  
void main(void) {
  
    vec4 rgb = texture(dve_item,vec3(vUV.xy,vUV.z)) * vBrightness;
    if (rgb.a < 0.1) { 
      discard;
      return;
    }

    vec3 fog = getFogColor();
    vec3 sky = getSkyColor(fog);
    vec4 skyBlendColor = blendSkyColor(sky, rgb);
    vec4 fogColor = blendFog(fog, skyBlendColor);
    FragColor = fogColor;
   // FragColor = vec4(vec3(1.) * vBrightness,1.0);
}
        `;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/FogShader.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/Code/Shared/FogShader.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FogShaders: () => (/* binding */ FogShaders)
/* harmony export */ });
class FogShaders {
    static Functions = /* glsl */ `
float ExponentialFog() {
    float fogDensity = scene_fogOptions.y;
    float fogCoeff = exp(-scene_fogOptions.w * fogDensity);
    return clamp(fogCoeff, 0.0, 1.0);
}

float VolumetricFog( float fogDensity) {
 
    vec3 fogOrigin = cameraPosition;
    vec3 fogDirection = normalize(worldPOS - fogOrigin);
    float fogDepth = vDistance;
    fogDepth *= mix(1.0, 1.0, clamp((fogDepth - 5000.0) / 5000.0, 0., 1.));
    fogDepth *= fogDepth;
    float heightFactor = scene_fogOptions.z;
    float fogFactor = heightFactor * exp(-fogOrigin.y * fogDensity)
        * (1.0 - exp(-fogDepth * fogDirection.y * fogDensity)) 
        / fogDirection.y;
    fogFactor = clamp(fogFactor, 0., 1.);
    return fogFactor;
}

float AnimatedVolumetricFog( float fogDensity) {
   
    float fogTime = scene_time * 0.01;
    vec3 fogOrigin = cameraPosition;
    vec3 fogDirection = normalize(worldPOS - fogOrigin);
    float fogDepth = vDistance;

    // Simple noise approach (assuming fbm3 is defined elsewhere)
    vec3 noiseSampleCoord = worldPOS * 0.00025 + vec3(0.0, 0.0, fogTime * 0.025);
    float noiseSample = fbm3(noiseSampleCoord + fbm3(noiseSampleCoord)) * 0.5 + 0.5;

    // Modulate fog depth
    fogDepth *= mix(noiseSample, 1.0, clamp((fogDepth - 5000.0) / 5000.0, 0., 1.));
    fogDepth *= fogDepth;

    float heightFactor = scene_fogOptions.z;
    float fogFactor = heightFactor * exp(-fogOrigin.y * fogDensity)
        * (1.0 - exp(-fogDepth * fogDirection.y * fogDensity))
        / fogDirection.y;
    fogFactor = clamp(fogFactor, 0., 1.);
    return fogFactor;
}

vec3 getFogColor() {
    if(scene_fogShadeOptions.x == 1.) return scene_fogColor;

    float fogMulti = smoothstep(scene_skyOptions.y, scene_skyOptions.x, worldPOS.y);
    return scene_fogColor * fogMulti;
}

vec4 blendFog(vec3 sceneFogColor, vec4 base) {
    if(scene_fogOptions.x == 0.){ 
        return base;
    }
    float fogFactor = 0.;
    float finalFogDensity = scene_fogOptions.y;
    switch (int(scene_fogOptions.x)) {
        case 1:
            fogFactor = ExponentialFog();
            break;
        case 2:
            fogFactor = VolumetricFog(finalFogDensity);
            break;
        case 3:
            fogFactor = AnimatedVolumetricFog(finalFogDensity);
            break;
    }

    if(vDistance > scene_fogShadeOptions.z) {
        return vec4(sceneFogColor,1.);
    }
    float blendFactor = smoothstep(scene_fogShadeOptions.y - 50., scene_fogShadeOptions.y, vDistance);
    vec4 fogColor = vec4(mix(base.rgb, sceneFogColor, fogFactor),base.a);
    return mix(base,fogColor,blendFactor);
}

      `;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/NoiseShader.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/Code/Shared/NoiseShader.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NoiseShaders: () => (/* binding */ NoiseShaders)
/* harmony export */ });
class NoiseShaders {
    static FBMNoiseFunctions = /* glsl */ `
float hash(vec2 p) {
    return fract(sin(dot(p * 5.5, vec2(14.91, 67.31))) * 4791.9511);
}

float noise(vec2 x) {

    vec2 p = floor(x);
    vec2 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    vec2 a = vec2(1.0, 0.0);
    return mix(mix(hash(p + a.yy), hash(p + a.xy), f.x), mix(hash(p + a.yx), hash(p + a.xx), f.x), f.y);
}

float fbm(vec2 x) {

    float height = 0.0;
    float amplitude = 3.0;
    float frequency = 3.0;
    for(int i = 0; i < 1; i++) {
        height += noise(x * frequency) * amplitude;
        amplitude *= 3.0;
        frequency *= 2.0;
    }
    return height;
}

vec3 mod289(vec3 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
    return mod289(((x * 34.0) + 1.0) * x);
}

vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
// First corner
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
// Other corners
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
//   x0 = x0 - 0.0 + 0.0 * C.xxx;
//   x1 = x0 - i1  + 1.0 * C.xxx;
//   x2 = x0 - i2  + 2.0 * C.xxx;
//   x3 = x0 - 1.0 + 3.0 * C.xxx;
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy; // 2.0*C.x = 1/3 = C.y
    vec3 x3 = x0 - D.yyy;      // -1.0+3.0*C.x = -0.5 = -D.y
// Permutations
    i = mod289(i);
    vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
// Gradients: 7x7 points over a square, mapped onto an octahedron.
// The ring size 17*17 = 289 is close to a multiple of 49 (49*6 = 294)
    float n_ = 0.142857142857; // 1.0/7.0
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);    // mod(j,N)
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
//vec4 s0 = vec4(lessThan(b0,0.0))*2.0 - 1.0;
//vec4 s1 = vec4(lessThan(b1,0.0))*2.0 - 1.0;
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
//Normalise gradients
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
// Mix final noise value
    vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float fbm3(vec3 p) {

    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 0.0;
    for(int i = 0; i < 6; ++i) {
        value += amplitude * snoise(p);
        p *= 2.0;
        amplitude *= 0.5;
    }
    return value;
}

    `;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/SkyShader.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/Code/Shared/SkyShader.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SkyShaders: () => (/* binding */ SkyShaders)
/* harmony export */ });
class SkyShaders {
    static Functions = /* glsl */ `

vec3 getSkyColor(vec3 fogColor) {
    float heightBlend = smoothstep(scene_skyOptions.x, scene_skyOptions.z, worldPOS.y);
    return  mix(fogColor, scene_skyColor, heightBlend);
}

vec4 blendSkyColor(vec3 skyColor, vec4 baseColor) {
    if(vDistance > scene_skyShadeOptions.y) {
        return vec4( skyColor, 1.);
    }
    float blendFactor = smoothstep(scene_skyShadeOptions.x, scene_skyShadeOptions.y, vDistance);
    return vec4( mix(baseColor.rgb, skyColor, blendFactor), baseColor.a);
}


      `;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/Code/SkyboxShader.js"
/*!*********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/Code/SkyboxShader.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SkyboxShader: () => (/* binding */ SkyboxShader)
/* harmony export */ });
/* harmony import */ var _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Scene/SceneUBO */ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js");
/* harmony import */ var _Shared_FogShader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Shared/FogShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/FogShader.js");
/* harmony import */ var _Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Shared/NoiseShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/NoiseShader.js");
/* harmony import */ var _Shared_SkyShader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Shared/SkyShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/SkyShader.js");




class SkyboxShader {
    static GetVertex() {
        return /* glsl */ `#version 300 es
precision highp float;

${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.BaseDefine}     

//uniforms
uniform vec3 cameraPosition;
uniform mat4 world;
uniform mat4 viewProjection;

//attributes
in vec3 position;
in float indices;
in vec3 normal;


//varying
out vec3 worldPOS;
out float vDistance;

void main(void) {


    vec4 worldPOSTemp =  world * vec4(position, 1.0);
    worldPOS = vec3(worldPOSTemp.x,worldPOSTemp.y,worldPOSTemp.z);
    vDistance = distance(cameraPosition , worldPOS );

    vec4 worldPosition = world * vec4(position, 1.0);
     gl_Position = viewProjection * world * vec4(position, 1.0); 


} 
    `;
    }
    static GetCustomFragment(main, top) {
        return /* glsl */ `#version 300 es
precision highp float;
precision highp sampler2DArray;


${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.BaseDefine}     

//uniforms
uniform vec3 cameraPosition;

//varying
in vec3 worldPOS;
in float vDistance;


//functions

${_Shared_SkyShader__WEBPACK_IMPORTED_MODULE_3__.SkyShaders.Functions}
${_Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_2__.NoiseShaders.FBMNoiseFunctions}
${_Shared_FogShader__WEBPACK_IMPORTED_MODULE_1__.FogShaders.Functions}

${top || ""}
out vec4 FragColor;  
void main(void) {

${main || ""}
} 
`;
    }
    static GetFragment() {
        return /* glsl */ `#version 300 es
precision highp float;
precision highp sampler2DArray;


${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.BaseDefine}     

//uniforms
uniform vec3 cameraPosition;

//varying
in vec3 worldPOS;
in float vDistance;


//functions

${_Shared_SkyShader__WEBPACK_IMPORTED_MODULE_3__.SkyShaders.Functions}
${_Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_2__.NoiseShaders.FBMNoiseFunctions}
${_Shared_FogShader__WEBPACK_IMPORTED_MODULE_1__.FogShaders.Functions}

out vec4 FragColor;  
void main(void) {
  vec3 fogColor = getFogColor();
  vec4 skyColor = vec4(getSkyColor(fogColor),1.);
  FragColor = blendFog(fogColor,skyColor);

} 
    `;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/Code/VoxelBaseShader.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/Code/VoxelBaseShader.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelBaseShader: () => (/* binding */ VoxelBaseShader)
/* harmony export */ });
/* harmony import */ var _Shared_FogShader__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Shared/FogShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/FogShader.js");
/* harmony import */ var _Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Shared/NoiseShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/NoiseShader.js");
/* harmony import */ var _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Scene/SceneUBO */ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js");
/* harmony import */ var _Shared_SkyShader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Shared/SkyShader */ "../../packages/vlox-babylon/dist/Shaders/Code/Shared/SkyShader.js");




class VoxelBaseShader {
    static GetVertex(props) {
        return /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D; 
precision highp sampler2DArray;
${props.top || ""}

const uint lightMask = uint(0xf);
const uint aoMask = uint(${0b11});
const uint animMask = uint(${0b11});
const uint vertexMask = uint(${0b11});
const uint sVLIndex = 0u;
const uint rVLIndex = 4u;
const uint gVLIndex = 8u;
const uint bVLIndex = 12u;
const uint ao1Index = 16u;
const uint ao2Index = 18u;
const uint ao3Index = 20u;
const uint ao4Index = 22u;
const uint animIndex = 16u;
const uint vertexIndex = 16u;
const uint textureIndexMask = uint(0xffff);
const uint mainTexutreIndex = uint(0);
const uint secondaryTextureIndex = uint(0xf + 0x1);

const float lightGradient[16] = float[16](
0.0, 0.08, 0.16, 0.21, 0.27, 0.34, 0.42, 0.5, 0.59, 0.68, 0.77, 0.85, 0.91, 0.96, 0.99, 1.
);
const float aoArray[5] = float[5](1., pow( 1. - .2 , 2.2), pow( 1. - .2 * 2., 2.2), pow( 1. - .2 * 3. , 2.2), pow( 1. - .2 * 4. , 2.2)); 
const vec2 quadUVArray[4] = vec2[4](vec2(1.,1.),vec2(0.,1.),vec2(0.,0.),vec2(1.,0.));     


//texture animations
uniform sampler2DArray dve_voxel;
uniform usampler2D dve_voxel_animation; 
uniform int dve_voxel_animation_size;

//uniforms
${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_2__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_2__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_2__.SceneUBO.BaseDefine}     

uniform mat4 world;
uniform mat4 viewProjection;
uniform vec3 worldOrigin;
uniform vec3 cameraPosition;

${props.uniforms || ""}

//attributes
in vec3 position;
in vec3 normal;
in vec3 textureIndex;
in vec2 uv;
in vec3 colors;
in vec4 voxelData;
in vec4 metadata;
${props.attributes || ""}

#ifdef INSTANCES
//custom attributes
${props.instanceAttributes || ""}
//matricies
in vec4 world0;
in vec4 world1;
in vec4 world2;
in vec4 world3;
#endif




//varying
out vec3 worldPOS;
out float vDistance;
out vec3 vNormal;
out vec4 vColors;
out float vFlow;
out vec3 vUV;
out vec2 iUV;
out vec4 vOverlayTextureIndex;
out vec3 vLight1;
out vec3 vLight2;
out vec3 vLight3;
out vec3 vLight4;
out vec4 vAO;
out vec4 vMetadata;

${props.varying || ""}

float getTextureIndex(int index) {
  uint tInt = texelFetch(dve_voxel_animation, 
  ivec2( index % dve_voxel_animation_size,  index / dve_voxel_animation_size), 0).r;
  if(tInt == 0u) return float(index);
  return float(tInt);
}


vec3 getLightValue(uint value) {
 return  vec3(
    max(
((
    //rgb light
    vec3(lightGradient[(value >> rVLIndex) & lightMask], lightGradient[(value >> gVLIndex) & lightMask], lightGradient[(value >> bVLIndex) & lightMask]) * scene_shadeOptions.y ) 
    //sun light
    + (lightGradient[(value >> sVLIndex) & lightMask] * scene_shadeOptions.x  * scene_levels.y)), 
    //base light min
    scene_levels.x
)
);
}

${_Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_1__.NoiseShaders.FBMNoiseFunctions}

${props.functions || ""}

  void main(void) {

${props.inMainBefore || ""}

vLight1 = getLightValue(uint(voxelData.x));
vLight2 = getLightValue(uint(voxelData.y));
vLight3 = getLightValue(uint(voxelData.z));
vLight4 = getLightValue(uint(voxelData.w));

uint AO = uint(voxelData.x);
vAO.x = aoArray[int((AO >> ao1Index) & aoMask)];
vAO.y = aoArray[int((AO >> ao2Index) & aoMask)];
vAO.z = aoArray[int((AO >> ao3Index) & aoMask)];
vAO.w = aoArray[int((AO >> ao4Index) & aoMask)];

float animVL = float(( uint(voxelData.y) >> animIndex) & animMask);
vFlow = 0.;
if(animVL == 1.) {
    vFlow = -1.;
}
if(animVL == 2.) {
    vFlow = 1.;
}

iUV = quadUVArray[( uint(voxelData.z) >> vertexIndex) & vertexMask];

vNormal = normal;
vMetadata = metadata;

if(scene_shadeOptions.w == 1.0) {
    vColors = vec4(1.0, 1.0, 1.0, 1.0);
} else {
    vColors = vec4(1.0, 1.0, 1.0, 1.0);
}

vUV.x = uv.x;
vUV.y = uv.y;
vUV.z = getTextureIndex(int(uint(textureIndex.x) & textureIndexMask));
vOverlayTextureIndex.x = getTextureIndex(int((uint(textureIndex.x) >> secondaryTextureIndex) & textureIndexMask));
vOverlayTextureIndex.y = getTextureIndex(int(uint(textureIndex.y) & textureIndexMask));
vOverlayTextureIndex.z = getTextureIndex(int((uint(textureIndex.y) >> secondaryTextureIndex) & textureIndexMask));
vOverlayTextureIndex.w = getTextureIndex(int(uint(textureIndex.z) & textureIndexMask));

#ifdef INSTANCES
mat4 finalWorld = mat4(world0, world1, world2, world3);
finalWorld[3].xyz += worldOrigin.xyz;
vec4 worldPosition = finalWorld * vec4(position, 1.0);
worldPOS = vec3(worldPosition.xyz);
vDistance = distance(cameraPosition, worldPOS);

gl_Position = viewProjection * worldPosition;
#endif      
#ifndef INSTANCES
vec4 worldPosition = world * vec4(position, 1.0);
worldPOS = vec3(worldPosition.xyz);
vDistance = distance(cameraPosition, worldPOS);

gl_Position = viewProjection * worldPosition;

#endif

${props.inMainAfter || ""}


}
`;
    }
    static DefaultLiquidFragmentMain = (doAO) => /* glsl */ `
  
  vec4 rgb = texture(dve_voxel,vec3(vec2(vUV.x,vUV.y + scene_time * .01 * -1. * vFlow),vUV.z));

  if(vOverlayTextureIndex.x > 0.){
    vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.x));
    if(oRGB.a > 0.5) {
      rgb = oRGB;
    }
  }
  if(vOverlayTextureIndex.y > 0.){
    vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.y));
    if(oRGB.a > 0.5) {
      rgb = oRGB;
    }
  }
  if(vOverlayTextureIndex.z > 0.){

    vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.z));
    if(oRGB.a > 0.5) {
      rgb = oRGB;
    }
  }
  if(vOverlayTextureIndex.w > 0.){
    vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.w));
    if(oRGB.a > 0.5) {
      rgb = oRGB;
    }
  }

  if (rgb.a < 0.1) { 
    discard;
    return;
  }



  //mix color
  rgb *= vColors;

  rgb.rgb *=  getLight();
  vec3 fog = getFogColor();
  vec3 sky = getSkyColor(fog);
  vec4 skyBlendColor = blendSkyColor(sky,rgb);
  vec4 fogColor = blendFog(fog,skyBlendColor);
  FragColor = fogColor;


  `;
    static DefaultFragmentMain = (doAO) => /* glsl */ `
    if(vDistance > scene_skyShadeOptions.y) {
        discard;
      return;
    }

      vec4 rgb = texture(dve_voxel,vec3(vUV.xy,vUV.z));
          
      if(vOverlayTextureIndex.x > 0.){
        vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.x));
        if(oRGB.a > 0.5) {
          rgb = oRGB;
        }
      }
      if(vOverlayTextureIndex.y > 0.){
        vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.y));
        if(oRGB.a > 0.5) {
          rgb = oRGB;
        }
      }
      if(vOverlayTextureIndex.z > 0.){
        vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.z));
        if(oRGB.a > 0.5) {
          rgb = oRGB;
        }
      }
      if(vOverlayTextureIndex.w > 0.){
        vec4 oRGB =  texture(dve_voxel, vec3(vUV.xy, vOverlayTextureIndex.w));
        if(oRGB.a > 0.5) {
          rgb = oRGB;
        }
      }

${doAO
        ? /*glsl */ `
    if(scene_shadeOptions.z == 1.) {
      float top    = mix( vAO.y,    vAO.x,    iUV.x);
      float bottom = mix( vAO.z,  vAO.w, iUV.x);
      float ao = mix(bottom, top, iUV.y);
      rgb.rgb *= ao;
    }
`
        : ``}

  if (rgb.a < 0.1) { 
    discard;
    return;
  }

  //mix color
  rgb *= vColors;
  //mix light
  rgb.rgb *=  getLight();
  vec3 fog = getFogColor();
  vec3 sky = getSkyColor(fog);
  vec4 skyBlendColor = blendSkyColor(sky, rgb);
  vec4 fogColor = blendFog(fog, skyBlendColor);
  FragColor = fogColor;


  `;
    static GetFragment(props) {
        const shader = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D; 
precision highp sampler2DArray;
${props.top || ""}

//uniforms
${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_2__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_2__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_2__.SceneUBO.BaseDefine}     
uniform vec3 cameraPosition;
uniform sampler2DArray dve_voxel;
uniform usampler2D dve_voxel_animation; 
uniform int dve_voxel_animation_size;   
${props.uniforms || ""}
//varying
in vec3 worldPOS;
in float vDistance;
in vec3 vNormal;
in vec4 vAO;
in vec4 vColors;
in float vFlow;
in vec3 vUV;
in vec2 iUV;
in vec4 vOverlayTextureIndex;
in vec3 vLight1;
in vec3 vLight2;
in vec3 vLight3;
in vec3 vLight4;
in vec4 vMetadata;

${props.varying || ""}
//functions

${_Shared_NoiseShader__WEBPACK_IMPORTED_MODULE_1__.NoiseShaders.FBMNoiseFunctions}
${_Shared_FogShader__WEBPACK_IMPORTED_MODULE_0__.FogShaders.Functions}
${_Shared_SkyShader__WEBPACK_IMPORTED_MODULE_3__.SkyShaders.Functions}

${props.functions || ""}

vec3 getLight() {
  vec3 top    = mix( vLight2,    vLight1,    iUV.x);
  vec3 bottom = mix( vLight3,  vLight4, iUV.x);
  return mix(bottom, top, iUV.y);
}



out vec4 FragColor;  
void main(void) {
${props.inMainBefore || ""}
  ${props.main}
  ${props.inMainAfter || ""}
}


`;
        return shader;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/Code/VoxelParticleShader.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/Code/VoxelParticleShader.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelParticleShader: () => (/* binding */ VoxelParticleShader)
/* harmony export */ });
/* harmony import */ var _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Scene/SceneUBO */ "../../packages/vlox-babylon/dist/Scene/SceneUBO.js");

class VoxelParticleShader {
    static GetVertex() {
        return /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D; 
precision highp sampler2DArray;


//texture animations
uniform sampler2DArray dve_voxel;
uniform usampler2D dve_voxel_animation; 
uniform int dve_voxel_animation_size;

//uniforms
uniform mat4 world;
uniform mat4 viewProjection;

${_Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.UniformBufferSuppourted ? _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.Define : _Scene_SceneUBO__WEBPACK_IMPORTED_MODULE_0__.SceneUBO.BaseDefine}     
const float lightGradient[16] = float[16](
0.08, 0.12, 0.16, 0.21, 0.27, 0.34, 0.42, 0.5, 0.59, 0.68, 0.77, 0.85, 0.91, 0.96, 0.99, 1.
);
const uint lightMask = uint(0xf);
const uint sVLIndex = 0u;
const uint rVLIndex = 4u;
const uint gVLIndex = 8u;
const uint bVLIndex = 12u;
//attributes
in vec3 position;
in vec3 normal;
in vec2 uv;
in vec4 color; 

//varying
out vec3 vUV;
out vec3 vLight;
out float alpha;

float getTextureIndex(int index) {
  uint tInt = texelFetch(dve_voxel_animation, 
  ivec2( index % dve_voxel_animation_size,  index / dve_voxel_animation_size), 0).r;
  if(tInt == 0u) return float(index);
  return float(tInt);
}

vec3 getLightValue(uint value) {
 return  vec3(
    max(
((
    //rgb light
    vec3(lightGradient[(value >> rVLIndex) & lightMask], lightGradient[(value >> gVLIndex) & lightMask], lightGradient[(value >> bVLIndex) & lightMask]) * scene_shadeOptions.y ) 
    //sun light
    + (lightGradient[(value >> sVLIndex) & lightMask] * scene_shadeOptions.x  * scene_levels.y)), 
    //base light min
    scene_levels.x
)
);
}


void main(void) {
  vUV.z = getTextureIndex(int(color.r));

float sizeX = (float(uint(color.g) & uint(0xf)) * .1) * .2;
float sizeY = (float((uint(color.g) >> 4u)  & uint(0xf)) * .1) * .2;
vUV.x = (uv.x * sizeX) + .5;
vUV.y = (uv.y * sizeY) + .5;

vLight = getLightValue(uint(color.b));

alpha = color.a;
vec4 worldPosition = world * vec4(position, 1.0);
gl_Position = viewProjection * world * vec4(position, 1.0); 

}
`;
    }
    static GetFragment() {
        const shader = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D; 
precision highp sampler2DArray;


//uniforms
uniform float time;
uniform sampler2DArray dve_voxel;
uniform usampler2D dve_voxel_animation; 
uniform int dve_voxel_animation_size;   

//varying
in vec3 vUV;
in vec3 vLight;
in float alpha;



out vec4 FragColor;  
void main(void) {

vec4 rgb = texture(dve_voxel,vec3(vUV.xy,vUV.z));
FragColor = vec4(rgb.rgb * vLight, rgb.a * alpha );
 if (FragColor.a < 0.1) { 
   discard;
 }  
  
}


`;
        return shader;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Shaders/DVEBRShaderStore.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Shaders/DVEBRShaderStore.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEBRShaderStore: () => (/* binding */ DVEBRShaderStore)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_effect_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/effect.js */ "../../node_modules/@babylonjs/core/Materials/effect.js");

class DVEBRShaderStore {
    getShader(id, type) {
        const code = _babylonjs_core_Materials_effect_js__WEBPACK_IMPORTED_MODULE_0__.Effect.ShadersStore[`${id}${type == "vertex" ? "VertexShader" : "FragmentShader"}`];
        if (!code)
            return null;
        return code;
    }
    storeShader(id, type, shader) {
        _babylonjs_core_Materials_effect_js__WEBPACK_IMPORTED_MODULE_0__.Effect.ShadersStore[`${id}${type == "vertex" ? "VertexShader" : "FragmentShader"}`] = shader;
    }
    static getShader(id, type) {
        const code = _babylonjs_core_Materials_effect_js__WEBPACK_IMPORTED_MODULE_0__.Effect.ShadersStore[`${id}${type == "vertex" ? "VertexShader" : "FragmentShader"}`];
        if (!code)
            return null;
        return code;
    }
    static storeShader(id, type, shader) {
        _babylonjs_core_Materials_effect_js__WEBPACK_IMPORTED_MODULE_0__.Effect.ShadersStore[`${id}${type == "vertex" ? "VertexShader" : "FragmentShader"}`] = shader;
    }
    static _shaderData = new Map();
    static setShaderData(id, uniforms, attributes) {
        this._shaderData.set(id, { uniforms, attributes });
    }
    static getShaderData(id) {
        return this._shaderData.get(id);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Textures/ImageArrayTexture.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Textures/ImageArrayTexture.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImageArrayTexture: () => (/* binding */ ImageArrayTexture)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Engines/engine */ "../../node_modules/@babylonjs/core/Engines/engine.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_internalTexture__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/internalTexture */ "../../node_modules/@babylonjs/core/Materials/Textures/internalTexture.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/texture */ "../../node_modules/@babylonjs/core/Materials/Textures/texture.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");




class ImageArrayTexture extends _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_2__.Texture {
    imgs;
    scene;
    useCustomMipmaps;
    width;
    height;
    constructor(imgs, scene, useCustomMipmaps = true) {
        super(null, scene);
        this.imgs = imgs;
        this.scene = scene;
        this.useCustomMipmaps = useCustomMipmaps;
        void this.init();
    }
    createMipChainForImage(img) {
        const baseWidth = img.width;
        const baseHeight = img.height;
        const maxDim = Math.max(baseWidth, baseHeight);
        const mipCount = Math.floor(Math.log2(maxDim)) + 1;
        const levels = [];
        const widths = [];
        const heights = [];
        const canvas = document.createElement("canvas");
        canvas.width = baseWidth;
        canvas.height = baseHeight;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, baseWidth, baseHeight);
        ctx.drawImage(img, 0, 0);
        let currentWidth = baseWidth;
        let currentHeight = baseHeight;
        let currentData = ctx.getImageData(0, 0, baseWidth, baseHeight).data;
        levels.push(new Uint8Array(currentData));
        widths.push(currentWidth);
        heights.push(currentHeight);
        for (let level = 1; level < mipCount; level++) {
            const nextWidth = Math.max(1, currentWidth >> 1);
            const nextHeight = Math.max(1, currentHeight >> 1);
            const nextData = new Uint8Array(nextWidth * nextHeight * 4);
            for (let y = 0; y < nextHeight; y++) {
                for (let x = 0; x < nextWidth; x++) {
                    let maxA = 0;
                    let sumR = 0;
                    let sumG = 0;
                    let sumB = 0;
                    let count = 0;
                    for (let dy = 0; dy < 2; dy++) {
                        const sy = y * 2 + dy;
                        if (sy >= currentHeight)
                            continue;
                        for (let dx = 0; dx < 2; dx++) {
                            const sx = x * 2 + dx;
                            if (sx >= currentWidth)
                                continue;
                            const si = (sy * currentWidth + sx) * 4;
                            const r = currentData[si];
                            const g = currentData[si + 1];
                            const b = currentData[si + 2];
                            const a = currentData[si + 3];
                            if (a > 0) {
                                if (a > maxA)
                                    maxA = a;
                                sumR += r;
                                sumG += g;
                                sumB += b;
                                count++;
                            }
                        }
                    }
                    const di = (y * nextWidth + x) * 4;
                    if (maxA > 0 && count > 0) {
                        nextData[di] = Math.round(sumR / count);
                        nextData[di + 1] = Math.round(sumG / count);
                        nextData[di + 2] = Math.round(sumB / count);
                        nextData[di + 3] = maxA;
                    }
                    else {
                        nextData[di] = 0;
                        nextData[di + 1] = 0;
                        nextData[di + 2] = 0;
                        nextData[di + 3] = 0;
                    }
                }
            }
            levels.push(nextData);
            widths.push(nextWidth);
            heights.push(nextHeight);
            currentWidth = nextWidth;
            currentHeight = nextHeight;
            currentData = nextData;
        }
        return { levels, widths, heights };
    }
    async init() {
        const imgs = this.imgs;
        const scene = this.scene;
        if (!imgs || imgs.length === 0)
            return;
        const gl = scene.getEngine()._gl;
        if (!gl.TEXTURE_2D_ARRAY) {
            throw new Error("TEXTURE_2D_ARRAY is not supported on this device.");
        }
        const width = imgs[0].width;
        const height = imgs[0].height;
        const sharpTextureSampling = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.settings.rendererSettings.sharpTextureSampling === true;
        const smoothSampling = !sharpTextureSampling &&
            _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.settings.rendererSettings.textureSize[0] > 16;
        this.width = width;
        this.height = height;
        const layers = imgs.length;
        const maxDim = Math.max(width, height);
        const mipCount = Math.floor(Math.log2(maxDim)) + 1;
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        gl.texStorage3D(gl.TEXTURE_2D_ARRAY, mipCount, gl.RGBA8, width, height, layers);
        if (this.useCustomMipmaps) {
            for (let layer = 0; layer < layers; layer++) {
                const img = imgs[layer];
                const { levels, widths, heights } = this.createMipChainForImage(img);
                for (let level = 0; level < mipCount; level++) {
                    const w = widths[level];
                    const h = heights[level];
                    const data = levels[level];
                    gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, level, 0, 0, layer, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
                }
            }
        }
        else {
            for (let layer = 0; layer < layers; layer++) {
                const img = imgs[layer];
                gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, width, height, 1, gl.RGBA, gl.UNSIGNED_BYTE, img);
            }
            gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
        }
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, smoothSampling ? gl.LINEAR : gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, smoothSampling ? gl.LINEAR_MIPMAP_LINEAR : gl.NEAREST_MIPMAP_LINEAR);
        const anisotropicEnabled = gl.getExtension("EXT_texture_filter_anisotropic") ||
            gl.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
            gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        if (anisotropicEnabled) {
            const maxAniso = gl.getParameter(anisotropicEnabled.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
            const textureSize = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.settings.rendererSettings.textureSize[0];
            const useReducedAnisotropy = textureSize > 16 && _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.settings.terrain.transitionMeshes;
            const desired = Math.min(sharpTextureSampling
                ? 1
                : textureSize > 32 && _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.settings.terrain.transitionMeshes
                    ? 1
                    : useReducedAnisotropy
                        ? 2
                        : 8, maxAniso);
            gl.texParameterf(gl.TEXTURE_2D_ARRAY, anisotropicEnabled.TEXTURE_MAX_ANISOTROPY_EXT, desired);
        }
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, null);
        const itex = new _babylonjs_core_Materials_Textures_internalTexture__WEBPACK_IMPORTED_MODULE_1__.InternalTexture(scene.getEngine(), _babylonjs_core_Materials_Textures_internalTexture__WEBPACK_IMPORTED_MODULE_1__.InternalTextureSource.Unknown);
        itex.width = width;
        itex.height = height;
        itex.isReady = true;
        itex.generateMipMaps = true;
        itex.type = _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_0__.Engine.TEXTURETYPE_UNSIGNED_BYTE;
        itex.is2DArray = true;
        itex._premulAlpha = false;
        this.hasAlpha = true;
        itex._hardwareTexture = {
            setUsage() {
                gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
            },
            reset() {
                gl.bindTexture(gl.TEXTURE_2D_ARRAY, null);
            },
            release() {
                gl.deleteTexture(texture);
            },
            set(_hardware) {
                gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
            },
            underlyingResource: texture,
        };
        this._texture = itex;
        this.updateSamplingMode(smoothSampling
            ? _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_2__.Texture.TRILINEAR_SAMPLINGMODE
            : _babylonjs_core_Materials_Textures_texture__WEBPACK_IMPORTED_MODULE_2__.Texture.NEAREST_NEAREST_MIPNEAREST);
    }
    copy(scene) {
        return new ImageArrayTexture(this.imgs, scene, this.useCustomMipmaps);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Voxels/VoxelImager.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Voxels/VoxelImager.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelImager: () => (/* binding */ VoxelImager)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Cameras_arcRotateCamera__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Cameras/arcRotateCamera */ "../../node_modules/@babylonjs/core/Cameras/arcRotateCamera.js");
/* harmony import */ var _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Engines/engine */ "../../node_modules/@babylonjs/core/Engines/engine.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_Materials_Textures_renderTargetTexture__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Materials/Textures/renderTargetTexture */ "../../node_modules/@babylonjs/core/Materials/Textures/renderTargetTexture.js");
/* harmony import */ var _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Maths/math.color */ "../../node_modules/@babylonjs/core/Maths/math.color.js");
/* harmony import */ var _VoxelMesher__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./VoxelMesher */ "../../packages/vlox-babylon/dist/Voxels/VoxelMesher.js");






class VoxelImager {
    scene;
    _2dCanvas = document.createElement("canvas");
    _2dContext;
    _rtt;
    _mesher;
    _camera;
    _imageSize = 64;
    constructor(scene) {
        this.scene = scene;
        this._mesher = new _VoxelMesher__WEBPACK_IMPORTED_MODULE_5__.VoxelMesher(scene);
        this._2dCanvas.width = this._imageSize;
        this._2dCanvas.height = this._imageSize;
        this._2dContext = this._2dCanvas.getContext("2d");
        const rtt = new _babylonjs_core_Materials_Textures_renderTargetTexture__WEBPACK_IMPORTED_MODULE_3__.RenderTargetTexture("Voxel Imager RTT", {
            width: this._imageSize,
            height: this._imageSize,
        }, scene, false, true, _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__.Engine.TEXTURETYPE_UNSIGNED_BYTE);
        this._rtt = rtt;
        this.scene.customRenderTargets.push(this._rtt);
        rtt.clearColor = new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_4__.Color4(0, 0, 0, 0);
        rtt.renderList = [];
        const camera = new _babylonjs_core_Cameras_arcRotateCamera__WEBPACK_IMPORTED_MODULE_0__.ArcRotateCamera("Voxel Imager Camera", -Math.PI / 4, Math.PI / 2.5, 2, new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_2__.Vector3(0, 0, 0), scene, false);
        this._camera = camera;
        rtt.activeCamera = camera;
        camera.minZ = 0.0001;
        camera.mode = _babylonjs_core_Cameras_arcRotateCamera__WEBPACK_IMPORTED_MODULE_0__.ArcRotateCamera.ORTHOGRAPHIC_CAMERA;
        const zoom = 0.8;
        const ratio = 1;
        camera.orthoLeft = -zoom;
        camera.orthoRight = zoom;
        camera.orthoBottom = -zoom / ratio;
        camera.orthoTop = zoom / ratio;
    }
    _isReady() {
        if (!this._rtt.isReadyForRendering())
            return false;
        return true;
    }
    _waitTillReady() {
        return new Promise((resolve) => {
            const run = () => {
                if (this._isReady()) {
                    return resolve(true);
                }
                setTimeout(run, 10);
            };
            run();
        });
    }
    async createImage(voxel) {
        const mesh = this._mesher.meshVoxel(voxel);
        if (!mesh)
            return null;
        mesh.setEnabled(true);
        const image = await this.createImageFromMesh(mesh);
        mesh.dispose();
        return image;
    }
    async createImageFromMesh(mesh) {
        const rtt = this._rtt;
        rtt.renderList = [mesh];
        if (!this._isReady())
            await this._waitTillReady();
        const ctx = this._2dContext;
        rtt.render();
        const rawPixels = await rtt.readPixels();
        const imageData = new ImageData(new Uint8ClampedArray(rawPixels.buffer), this._imageSize, this._imageSize);
        const bitmap = await createImageBitmap(imageData);
        ctx.save();
        ctx.clearRect(0, 0, this._imageSize, this._imageSize);
        ctx.scale(1, -1);
        ctx.drawImage(bitmap, 0, -this._imageSize);
        ctx.restore();
        return this._2dCanvas.toDataURL("image/png");
    }
    dispose() {
        this._camera.dispose();
        this._rtt.dispose();
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Voxels/VoxelMesher.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Voxels/VoxelMesher.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelMesher: () => (/* binding */ VoxelMesher)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_MeshVoxel__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/MeshVoxel */ "../../packages/vlox/dist/Mesher/Voxels/MeshVoxel.js");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _Meshes_DVEBRVoxelMesh__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Meshes/DVEBRVoxelMesh */ "../../packages/vlox-babylon/dist/Meshes/DVEBRVoxelMesh.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Cursor/VoxelCursor */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js");
/* harmony import */ var _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Renderer/DVEBabylonRenderer */ "../../packages/vlox-babylon/dist/Renderer/DVEBabylonRenderer.js");






const dataTool = new _divinevoxel_vlox_Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_4__.VoxelCursor();
class VoxelMesher {
    scene;
    constructor(scene) {
        this.scene = scene;
    }
    meshVoxel(voxel) {
        const raw = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__.PaintVoxelData.ToRaw(voxel);
        const meshedVoxel = (0,_divinevoxel_vlox_Mesher_Voxels_MeshVoxel__WEBPACK_IMPORTED_MODULE_1__.MeshVoxel)(raw);
        if (!meshedVoxel || !meshedVoxel[0][0])
            return null;
        const mesh = new _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_0__.Mesh("", this.scene);
        mesh.setEnabled(false);
        _Meshes_DVEBRVoxelMesh__WEBPACK_IMPORTED_MODULE_3__.DVEBRVoxelMesh.UpdateVertexData(mesh, this.scene.getEngine(), meshedVoxel[0][0]);
        dataTool.setRaw(raw).process();
        const renderedMaterial = dataTool.getRenderedMaterial();
        const material = _Renderer_DVEBabylonRenderer__WEBPACK_IMPORTED_MODULE_5__.DVEBabylonRenderer.instance.materials.get(renderedMaterial);
        if (!material)
            throw new Error(`Could not load material ${renderedMaterial}`);
        mesh.material = material._material;
        return mesh;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Cache/CacheManager.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Cache/CacheManager.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CacheManager: () => (/* binding */ CacheManager)
/* harmony export */ });
class CacheManager {
    static cacheStoreEnabled = false;
    static cacheLoadEnabled = false;
    static cachedData = null;
    static cachedTextureData = null;
    static cachedDisplayData = null;
    static getCachedData() {
        if (!this.cacheStoreEnabled)
            throw new Error(`cacheStoreEnabled must be set to true`);
        return {
            textures: this.cachedTextureData,
            displayIndex: this.cachedDisplayData,
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Base/Main/InitDataGenerator.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Base/Main/InitDataGenerator.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InitDataGenerator)
/* harmony export */ });
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Voxels_InitVoxelData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Voxels/InitVoxelData */ "../../packages/vlox/dist/Voxels/InitVoxelData.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");
/* harmony import */ var _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../Voxels/State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");





function InitDataGenerator(data) {
    const tags = (0,_Voxels_InitVoxelData__WEBPACK_IMPORTED_MODULE_1__.InitVoxelData)(data);
    return {
        settings: _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_0__.EngineSettings.settings,
        threads: data.threads,
        tags,
        luts: {
            voxel: _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.export(),
            geometry: _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_3__.GeometryLUT.export(),
        },
        schemas: _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_4__.VoxelSchemas.export(),
    };
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Render/DVERenderThreads.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Render/DVERenderThreads.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVERenderThreads: () => (/* binding */ DVERenderThreads)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Base_ThreadManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Base/ThreadManager */ "../../packages/vlox/dist/Contexts/Base/ThreadManager.js");


class DVERenderThreads extends _Base_ThreadManager__WEBPACK_IMPORTED_MODULE_1__.ThreadManager {
    nexus = _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.createThread("nexus");
    meshers = _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.createThreadPool("meshers");
    generators = _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.createThreadPool("generators");
    parent = _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.parent;
    world = _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.createThread("world");
    constructor() {
        super();
        this.addThread(this.meshers);
        this.addThread(this.generators);
        this.addThread(this.parent);
        this.addThread(this.world);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Render/DivineVoxelEngineRender.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Render/DivineVoxelEngineRender.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DivineVoxelEngineRender: () => (/* binding */ DivineVoxelEngineRender)
/* harmony export */ });
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Renderer_MeshManager_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Renderer/MeshManager.js */ "../../packages/vlox/dist/Renderer/MeshManager.js");
/* harmony import */ var _Renderer_MeshRegister_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Renderer/MeshRegister.js */ "../../packages/vlox/dist/Renderer/MeshRegister.js");
/* harmony import */ var _DVERenderThreads_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./DVERenderThreads.js */ "../../packages/vlox/dist/Contexts/Render/DVERenderThreads.js");
//objects





class DivineVoxelEngineRender {
    static instance;
    static initialized = false;
    TC = _amodx_threads___WEBPACK_IMPORTED_MODULE_1__.Threads;
    settings = _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__.EngineSettings;
    meshManager = _Renderer_MeshManager_js__WEBPACK_IMPORTED_MODULE_2__.MeshManager;
    meshRegister = _Renderer_MeshRegister_js__WEBPACK_IMPORTED_MODULE_3__.MeshRegister;
    renderer;
    threads = new _DVERenderThreads_js__WEBPACK_IMPORTED_MODULE_4__.DVERenderThreads();
    constructor() {
        if (DivineVoxelEngineRender.instance)
            return DivineVoxelEngineRender.instance;
        DivineVoxelEngineRender.instance = this;
    }
    /**# clearAll
     *---
     * Clear all world data and meshes.
     */
    async clearAll() {
        this.meshRegister.clearAll();
        await Promise.all([
            this.threads.world.runTaskAsync("clear-all", ""),
            ...this.threads.meshers
                .getThreads()
                .map((_) => _.runTaskAsync("clear-all", "")),
            ...this.threads.generators
                .getThreads()
                .map((_) => _.runTaskAsync("clear-all", "")),
        ]);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Render/index.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Render/index.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DivineVoxelEngineRender: () => (/* reexport safe */ _DivineVoxelEngineRender_js__WEBPACK_IMPORTED_MODULE_0__.DivineVoxelEngineRender)
/* harmony export */ });
/* harmony import */ var _DivineVoxelEngineRender_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DivineVoxelEngineRender.js */ "../../packages/vlox/dist/Contexts/Render/DivineVoxelEngineRender.js");



/***/ },

/***/ "../../packages/vlox/dist/Init/StartRenderer.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Init/StartRenderer.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StartRenderer: () => (/* binding */ StartRenderer)
/* harmony export */ });
/* harmony import */ var _Contexts_Render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Contexts/Render */ "../../packages/vlox/dist/Contexts/Render/index.js");
/* harmony import */ var _Contexts_Base_Main_InitDataGenerator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Contexts/Base/Main/InitDataGenerator */ "../../packages/vlox/dist/Contexts/Base/Main/InitDataGenerator.js");
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Contexts_Base_Remote_InitWorldDataSync__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Contexts/Base/Remote/InitWorldDataSync */ "../../packages/vlox/dist/Contexts/Base/Remote/InitWorldDataSync.js");
/* harmony import */ var _Renderer_InitTasks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Renderer/InitTasks */ "../../packages/vlox/dist/Renderer/InitTasks.js");
/* harmony import */ var _Mesher_InitMesher__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Mesher/InitMesher */ "../../packages/vlox/dist/Mesher/InitMesher.js");
/* harmony import */ var _Renderer_MeshManager__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Renderer/MeshManager */ "../../packages/vlox/dist/Renderer/MeshManager.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../Util/WorkItemProgress */ "../../packages/vlox/dist/Util/WorkItemProgress.js");









async function StartRenderer(initData) {
    const DVER = new _Contexts_Render__WEBPACK_IMPORTED_MODULE_0__.DivineVoxelEngineRender();
    const progress = new _Util_WorkItemProgress__WEBPACK_IMPORTED_MODULE_8__.WorkItemProgress();
    if (initData.getProgress)
        initData.getProgress(progress);
    progress.startTask("load");
    await _amodx_threads__WEBPACK_IMPORTED_MODULE_2__.Threads.init("render", window, "window");
    _World_WorldRegister__WEBPACK_IMPORTED_MODULE_7__.WorldRegister.proxy = true;
    _Contexts_Render__WEBPACK_IMPORTED_MODULE_0__.DivineVoxelEngineRender.initialized = true;
    DVER.renderer = initData.renderer;
    _Renderer_MeshManager__WEBPACK_IMPORTED_MODULE_6__.MeshManager.sectorMeshes = initData.renderer.sectorMeshes;
    if (initData.nexusWorker) {
        DVER.threads.nexus.setPort(initData.nexusWorker);
        DVER.threads.addThread(DVER.threads.nexus);
    }
    DVER.settings.syncSettings(initData);
    if (!(initData.worldWorker instanceof Worker)) {
        throw Error("Supplied data for World Worker is not correct. Must be path to worker or a worker.");
    }
    DVER.threads.setThreadPort(DVER.threads.world.name, initData.worldWorker);
    if (Array.isArray(initData.mesherWorkers) &&
        initData.mesherWorkers[0] instanceof Worker) {
        DVER.threads.setThreadPort(DVER.threads.meshers.name, initData.mesherWorkers);
    }
    else {
        throw Error("Supplied data for the Mesher Workers is not correct. Must be path to worker or an array workers.");
    }
    if (Array.isArray(initData.generatorWorkers) &&
        initData.generatorWorkers[0] instanceof Worker) {
        DVER.threads.setThreadPort(DVER.threads.generators.name, initData.generatorWorkers);
    }
    else {
        throw Error("Supplied data for the Generator Workers is not correct. Must be path to worker or an array workers.");
    }
    const proms = [];
    for (const thread of DVER.threads._threads) {
        if (thread.name == "window" || thread.name == "world")
            continue;
        if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_2__.ThreadPool) {
            for (const t of thread.getThreads()) {
                proms.push(t.waitTillTaskExist("sync-data"));
                DVER.threads.world.connectToThread(t);
            }
        }
        if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_2__.Thread) {
            proms.push(thread.waitTillTaskExist("sync-data"));
            DVER.threads.world.connectToThread(thread);
        }
    }
    proms.push(DVER.threads.world.waitTillTaskExist("sync-data"));
    progress.setStatus("Generate Data");
    await progress.wait(100);
    const syncData = (0,_Contexts_Base_Main_InitDataGenerator__WEBPACK_IMPORTED_MODULE_1__["default"])({
        threads: {
            nexus: initData.nexusWorker ? true : false,
        },
        voxels: initData.voxels,
        substances: initData.substances || [],
        materials: initData.materials || [],
    });
    progress.setWorkLoad(5);
    progress.setStatus("Init Threads");
    await progress.wait(100);
    (0,_Renderer_InitTasks__WEBPACK_IMPORTED_MODULE_4__["default"])();
    (0,_Contexts_Base_Remote_InitWorldDataSync__WEBPACK_IMPORTED_MODULE_3__["default"])(DVER.threads.world);
    (0,_Mesher_InitMesher__WEBPACK_IMPORTED_MODULE_5__["default"])();
    //  InitMesher(syncData.voxels.materials.palette, syncData.voxels.models);
    progress.completeWorkItems(1);
    progress.setStatus("Waiting For Threads");
    await Promise.all(proms);
    progress.completeWorkItems(1);
    progress.setStatus("Sending Data");
    await progress.wait(100);
    proms.length = 0;
    for (const thread of DVER.threads._threads) {
        if (thread.name == "window" || thread.name == "world")
            continue;
        if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_2__.ThreadPool) {
            for (const t of thread.getThreads()) {
                proms.push(t.runTaskAsync("sync-data", syncData));
            }
        }
        if (thread instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_2__.Thread) {
            proms.push(thread.runTaskAsync("sync-data", syncData));
        }
    }
    proms.push(DVER.threads.world.runTaskAsync("sync-data", syncData));
    await Promise.all(proms);
    progress.completeWorkItems(1);
    progress.setStatus("Init Renderer");
    await progress.wait(100);
    await DVER.renderer.init(DVER);
    progress.completeWorkItems(1);
    progress.setStatus("Done");
    await progress.wait(100);
    progress.endTask();
    return DVER;
}


/***/ },

/***/ "../../packages/vlox/dist/Math/UtilFunctions.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Math/UtilFunctions.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   closestUnitNormal: () => (/* binding */ closestUnitNormal),
/* harmony export */   closestVoxelFace: () => (/* binding */ closestVoxelFace)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

const unitNormals = [
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
    [1, 0, 0],
    [-1, 0, 0],
];
const tempPosition = [0, 0, 0];
const tempNormal = [0, 0, 0];
function closestUnitNormal(v) {
    const [x, y, z] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Deconstruct(v);
    tempPosition[0] = x;
    tempPosition[1] = y;
    tempPosition[2] = z;
    let closestIndex = -1;
    let closestDistance = Infinity;
    for (let i = 0; i < unitNormals.length; i++) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.SubtractToRef(tempPosition, unitNormals[i], tempNormal);
        const distance = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Length(tempNormal);
        if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = i;
        }
    }
    if (closestIndex == -1)
        return [0, 0, 0];
    return [
        unitNormals[closestIndex][0],
        unitNormals[closestIndex][1],
        unitNormals[closestIndex][2],
    ];
}
function closestVoxelFace(v) {
    const unitNormal = closestUnitNormal(v);
    let closestFace = 0 /* VoxelFaces.Up */;
    if (unitNormal[0] == 1)
        closestFace = 4 /* VoxelFaces.East */;
    if (unitNormal[0] == -1)
        closestFace = 5 /* VoxelFaces.West */;
    if (unitNormal[1] == 1)
        closestFace = 0 /* VoxelFaces.Up */;
    if (unitNormal[1] == -1)
        closestFace = 1 /* VoxelFaces.Down */;
    if (unitNormal[2] == 1)
        closestFace = 2 /* VoxelFaces.North */;
    if (unitNormal[2] == -1)
        closestFace = 3 /* VoxelFaces.South */;
    return closestFace;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Geometry.types.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Geometry.types.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   QuadVerticiesArray: () => (/* binding */ QuadVerticiesArray),
/* harmony export */   TriangleVerticiesArray: () => (/* binding */ TriangleVerticiesArray)
/* harmony export */ });
const QuadVerticiesArray = [
    0 /* QuadVerticies.TopRight */,
    1 /* QuadVerticies.TopLeft */,
    2 /* QuadVerticies.BottomLeft */,
    3 /* QuadVerticies.BottomRight */,
];
const TriangleVerticiesArray = [
    0 /* TriangleVerticies.One */,
    1 /* TriangleVerticies.Two */,
    2 /* TriangleVerticies.Three */,
];


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Transform/TransformBox.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Transform/TransformBox.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TransformBox: () => (/* binding */ TransformBox)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "../../packages/vlox/dist/Math/index.js");


function TransformBox(box, transform) {
    // Collect all unique vertices from the quads
    const vertexMap = new Map();
    for (const face of _Math__WEBPACK_IMPORTED_MODULE_1__.VoxelFacesArray) {
        const quad = box.quads[face];
        const vertices = [
            quad.positions.vertices[0 /* QuadVerticies.TopRight */],
            quad.positions.vertices[1 /* QuadVerticies.TopLeft */],
            quad.positions.vertices[2 /* QuadVerticies.BottomLeft */],
            quad.positions.vertices[3 /* QuadVerticies.BottomRight */],
        ];
        for (const vertex of vertices) {
            const key = `${vertex.x},${vertex.y},${vertex.z}`;
            if (!vertexMap.has(key)) {
                vertexMap.set(key, { ...vertex });
            }
        }
    }
    const uniqueVertices = Array.from(vertexMap.values());
    // Compute the centroid of the box
    const centroid = { x: 0, y: 0, z: 0 };
    for (const vertex of uniqueVertices) {
        centroid.x += vertex.x;
        centroid.y += vertex.y;
        centroid.z += vertex.z;
    }
    centroid.x /= uniqueVertices.length;
    centroid.y /= uniqueVertices.length;
    centroid.z /= uniqueVertices.length;
    let scaled = false;
    // Initialize effective scales
    let effectiveScaleX = 1;
    let effectiveScaleY = 1;
    let effectiveScaleZ = 1;
    // Apply scale if specified
    if (transform.scale) {
        const [scaleX, scaleY, scaleZ] = transform.scale;
        effectiveScaleX = scaleX;
        effectiveScaleY = scaleY;
        effectiveScaleZ = scaleZ;
        scaled = true;
    }
    // Apply flips by negating effective scales
    if (transform.flip) {
        const [flipX, flipY, flipZ] = transform.flip;
        if (flipX)
            effectiveScaleX *= -1;
        if (flipY)
            effectiveScaleY *= -1;
        if (flipZ)
            effectiveScaleZ *= -1;
        scaled = true;
    }
    // Compute determinant
    const determinant = effectiveScaleX * effectiveScaleY * effectiveScaleZ;
    if (scaled) {
        // Apply scaling and flips to each unique vertex
        for (const vertex of uniqueVertices) {
            vertex.x = centroid.x + (vertex.x - centroid.x) * effectiveScaleX;
            vertex.y = centroid.y + (vertex.y - centroid.y) * effectiveScaleY;
            vertex.z = centroid.z + (vertex.z - centroid.z) * effectiveScaleZ;
        }
    }
    // Rotate around a pivot point if specified
    if (transform.rotation) {
        const [rotXDeg, rotYDeg, rotZDeg] = transform.rotation;
        const rotX = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.AMath.DegreesToRadians(rotXDeg);
        const rotY = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.AMath.DegreesToRadians(rotYDeg);
        const rotZ = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.AMath.DegreesToRadians(rotZDeg);
        const pivot = transform.rotationPivot
            ? {
                x: transform.rotationPivot[0],
                y: transform.rotationPivot[1],
                z: transform.rotationPivot[2],
            }
            : centroid;
        for (const vertex of uniqueVertices) {
            // Translate vertex to pivot point
            let x = vertex.x - pivot.x;
            let y = vertex.y - pivot.y;
            let z = vertex.z - pivot.z;
            // Rotation around X-axis
            if (rotX) {
                const cosX = Math.cos(rotX);
                const sinX = Math.sin(rotX);
                const y1 = y * cosX - z * sinX;
                const z1 = y * sinX + z * cosX;
                y = y1;
                z = z1;
            }
            // Rotation around Y-axis
            if (rotY) {
                const cosY = Math.cos(rotY);
                const sinY = Math.sin(rotY);
                const x1 = x * cosY + z * sinY;
                const z1 = -x * sinY + z * cosY;
                x = x1;
                z = z1;
            }
            // Rotation around Z-axis
            if (rotZ) {
                const cosZ = Math.cos(rotZ);
                const sinZ = Math.sin(rotZ);
                const x1 = x * cosZ - y * sinZ;
                const y1 = x * sinZ + y * cosZ;
                x = x1;
                y = y1;
            }
            // Translate vertex back from pivot point
            vertex.x = x + pivot.x;
            vertex.y = y + pivot.y;
            vertex.z = z + pivot.z;
        }
    }
    // Translate vertices if position is specified
    if (transform.position) {
        const [dx, dy, dz] = transform.position;
        for (const vertex of uniqueVertices) {
            vertex.x += dx;
            vertex.y += dy;
            vertex.z += dz;
        }
    }
    // Update the quads with transformed vertices
    for (const face of _Math__WEBPACK_IMPORTED_MODULE_1__.VoxelFacesArray) {
        const quad = box.quads[face];
        const originalVertices = [
            quad.positions.vertices[0 /* QuadVerticies.TopRight */],
            quad.positions.vertices[1 /* QuadVerticies.TopLeft */],
            quad.positions.vertices[2 /* QuadVerticies.BottomLeft */],
            quad.positions.vertices[3 /* QuadVerticies.BottomRight */],
        ];
        const transformedVertices = originalVertices.map((vertex) => {
            const key = `${vertex.x},${vertex.y},${vertex.z}`;
            return vertexMap.get(key);
        });
        // If determinant is negative, reverse the vertex order
        if (determinant < 0) {
            transformedVertices.reverse();
        }
        quad.setPositions(transformedVertices.map((v) => _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(v)));
    }
    return box;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Transform/TransformQuad.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Transform/TransformQuad.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TransformQuad: () => (/* binding */ TransformQuad)
/* harmony export */ });
/* harmony import */ var _Primitives__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Primitives */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/index.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");


function TransformQuad(quad, transform) {
    const p1 = { ...quad.positions.vertices[0 /* QuadVerticies.TopRight */] };
    const p2 = { ...quad.positions.vertices[1 /* QuadVerticies.TopLeft */] };
    const p3 = { ...quad.positions.vertices[2 /* QuadVerticies.BottomLeft */] };
    const p4 = { ...quad.positions.vertices[3 /* QuadVerticies.BottomRight */] };
    // Create an array of vertices
    const vertices = [p1, p2, p3, p4];
    // Compute the centroid of the quad
    const centroid = {
        x: (p1.x + p2.x + p3.x + p4.x) / 4,
        y: (p1.y + p2.y + p3.y + p4.y) / 4,
        z: (p1.z + p2.z + p3.z + p4.z) / 4,
    };
    // Initialize effective scales
    let effectiveScaleX = 1;
    let effectiveScaleY = 1;
    let effectiveScaleZ = 1;
    // Apply scale if specified
    if (transform.scale) {
        const [scaleX, scaleY, scaleZ] = transform.scale;
        effectiveScaleX = scaleX;
        effectiveScaleY = scaleY;
        effectiveScaleZ = scaleZ;
    }
    // Apply flips by negating effective scales
    if (transform.flip) {
        const [flipX, flipY, flipZ] = transform.flip;
        if (flipX)
            effectiveScaleX *= -1;
        if (flipY)
            effectiveScaleY *= -1;
        if (flipZ)
            effectiveScaleZ *= -1;
    }
    // Compute determinant
    const determinant = effectiveScaleX * effectiveScaleY * effectiveScaleZ;
    // Apply scaling and flips
    for (const vertex of vertices) {
        vertex.x = centroid.x + (vertex.x - centroid.x) * effectiveScaleX;
        vertex.y = centroid.y + (vertex.y - centroid.y) * effectiveScaleY;
        vertex.z = centroid.z + (vertex.z - centroid.z) * effectiveScaleZ;
    }
    // Rotate vertices around the pivot point if rotation is specified
    if (transform.rotation) {
        const [rotXDeg, rotYDeg, rotZDeg] = transform.rotation;
        const rotX = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.AMath.DegreesToRadians(rotXDeg);
        const rotY = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.AMath.DegreesToRadians(rotYDeg);
        const rotZ = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.AMath.DegreesToRadians(rotZDeg);
        const pivot = transform.rotationPivot
            ? {
                x: transform.rotationPivot[0],
                y: transform.rotationPivot[1],
                z: transform.rotationPivot[2],
            }
            : centroid;
        for (const vertex of vertices) {
            // Translate vertex to pivot point
            let x = vertex.x - pivot.x;
            let y = vertex.y - pivot.y;
            let z = vertex.z - pivot.z;
            // Rotation around X-axis
            if (rotX) {
                const cosX = Math.cos(rotX);
                const sinX = Math.sin(rotX);
                const y1 = y * cosX - z * sinX;
                const z1 = y * sinX + z * cosX;
                y = y1;
                z = z1;
            }
            // Rotation around Y-axis
            if (rotY) {
                const cosY = Math.cos(rotY);
                const sinY = Math.sin(rotY);
                const x1 = x * cosY + z * sinY;
                const z1 = -x * sinY + z * cosY;
                x = x1;
                z = z1;
            }
            // Rotation around Z-axis
            if (rotZ) {
                const cosZ = Math.cos(rotZ);
                const sinZ = Math.sin(rotZ);
                const x1 = x * cosZ - y * sinZ;
                const y1 = x * sinZ + y * cosZ;
                x = x1;
                y = y1;
            }
            // Translate vertex back from pivot point
            vertex.x = x + pivot.x;
            vertex.y = y + pivot.y;
            vertex.z = z + pivot.z;
        }
    }
    // Translate vertices if position is specified
    if (transform.position) {
        const [dx, dy, dz] = transform.position;
        for (const vertex of vertices) {
            vertex.x += dx;
            vertex.y += dy;
            vertex.z += dz;
        }
    }
    // If determinant is negative, reverse vertex order
    if (determinant < 0) {
        vertices.reverse();
    }
    // Create a new quad with the transformed vertices
    const transformedQuad = _Primitives__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(vertices.map((vertex) => _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.ToArray(vertex)));
    return transformedQuad;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Transform/TransformTriangle.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Transform/TransformTriangle.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TransformTriangle: () => (/* binding */ TransformTriangle)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Primitives_Triangle__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Primitives/Triangle */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js");


function TransformTriangle(quad, transform) {
    const p1 = { ...quad.positions.vertices[0 /* TriangleVerticies.One */] };
    const p2 = { ...quad.positions.vertices[1 /* TriangleVerticies.Two */] };
    const p3 = { ...quad.positions.vertices[2 /* TriangleVerticies.Three */] };
    // Create an array of vertices
    const vertices = [p1, p2, p3];
    // Compute the centroid of the quad
    const centroid = {
        x: (p1.x + p2.x + p3.x) / 4,
        y: (p1.y + p2.y + p3.y) / 4,
        z: (p1.z + p2.z + p3.z) / 4,
    };
    // Initialize effective scales
    let effectiveScaleX = 1;
    let effectiveScaleY = 1;
    let effectiveScaleZ = 1;
    // Apply scale if specified
    if (transform.scale) {
        const [scaleX, scaleY, scaleZ] = transform.scale;
        effectiveScaleX = scaleX;
        effectiveScaleY = scaleY;
        effectiveScaleZ = scaleZ;
    }
    // Apply flips by negating effective scales
    if (transform.flip) {
        const [flipX, flipY, flipZ] = transform.flip;
        if (flipX)
            effectiveScaleX *= -1;
        if (flipY)
            effectiveScaleY *= -1;
        if (flipZ)
            effectiveScaleZ *= -1;
    }
    // Compute determinant
    const determinant = effectiveScaleX * effectiveScaleY * effectiveScaleZ;
    // Apply scaling and flips
    for (const vertex of vertices) {
        vertex.x = centroid.x + (vertex.x - centroid.x) * effectiveScaleX;
        vertex.y = centroid.y + (vertex.y - centroid.y) * effectiveScaleY;
        vertex.z = centroid.z + (vertex.z - centroid.z) * effectiveScaleZ;
    }
    // Rotate vertices around the pivot point if rotation is specified
    if (transform.rotation) {
        const [rotXDeg, rotYDeg, rotZDeg] = transform.rotation;
        const rotX = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.AMath.DegreesToRadians(rotXDeg);
        const rotY = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.AMath.DegreesToRadians(rotYDeg);
        const rotZ = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.AMath.DegreesToRadians(rotZDeg);
        const pivot = transform.rotationPivot
            ? {
                x: transform.rotationPivot[0],
                y: transform.rotationPivot[1],
                z: transform.rotationPivot[2],
            }
            : centroid;
        for (const vertex of vertices) {
            // Translate vertex to pivot point
            let x = vertex.x - pivot.x;
            let y = vertex.y - pivot.y;
            let z = vertex.z - pivot.z;
            // Rotation around X-axis
            if (rotX) {
                const cosX = Math.cos(rotX);
                const sinX = Math.sin(rotX);
                const y1 = y * cosX - z * sinX;
                const z1 = y * sinX + z * cosX;
                y = y1;
                z = z1;
            }
            // Rotation around Y-axis
            if (rotY) {
                const cosY = Math.cos(rotY);
                const sinY = Math.sin(rotY);
                const x1 = x * cosY + z * sinY;
                const z1 = -x * sinY + z * cosY;
                x = x1;
                z = z1;
            }
            // Rotation around Z-axis
            if (rotZ) {
                const cosZ = Math.cos(rotZ);
                const sinZ = Math.sin(rotZ);
                const x1 = x * cosZ - y * sinZ;
                const y1 = x * sinZ + y * cosZ;
                x = x1;
                y = y1;
            }
            // Translate vertex back from pivot point
            vertex.x = x + pivot.x;
            vertex.y = y + pivot.y;
            vertex.z = z + pivot.z;
        }
    }
    // Translate vertices if position is specified
    if (transform.position) {
        const [dx, dy, dz] = transform.position;
        for (const vertex of vertices) {
            vertex.x += dx;
            vertex.y += dy;
            vertex.z += dz;
        }
    }
    // If determinant is negative, reverse vertex order
    if (determinant < 0) {
        vertices.reverse();
    }
    // Create a new quad with the transformed vertices
    const transformedQuad = _Primitives_Triangle__WEBPACK_IMPORTED_MODULE_1__.Triangle.Create(vertices.map((vertex) => _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(vertex)));
    return transformedQuad;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Base/CompactTemplateMesh.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Base/CompactTemplateMesh.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompactTemplateMesh: () => (/* binding */ CompactTemplateMesh)
/* harmony export */ });
/* harmony import */ var _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Geometry/VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");

const structCursor = new _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_0__.VoxelMeshVertexStructCursor();
/*
function MakeWebGPUMesh(tool: VoxelMesherDataTool): CompactMeshData {
  const mesh = tool.mesh!;

  const positions = mesh.attributes.get(MeshDefaultAttributes.Position)![0];
  const normals = mesh.attributes.get(MeshDefaultAttributes.Normal)![0];
  const voxelData = mesh.attributes.get("voxelData")![0];
  const textureIndex = mesh.attributes.get("textureIndex")![0];
  const uv = mesh.attributes.get("uv")![0];
  const colors = mesh.attributes.get("colors")![0];
  const indices = mesh.attributes.get(MeshDefaultAttributes.Indices)![0];

  const numVertices = positions.length / 3;

  // Create the vertex buffer
  const finalBuffer = new ArrayBuffer(
    numVertices * VoxelMeshTypes.vertexStrideBytes
  );
  const vertexData = new Float32Array(finalBuffer);
  structCursor.data = vertexData;
  for (let i = 0; i < numVertices; i++) {
    structCursor.index = i;

    structCursor.positionX = positions[i * 3];
    structCursor.positionY = positions[i * 3 + 1];
    structCursor.positionZ = positions[i * 3 + 2];

    structCursor.normalX = normals[i * 3];
    structCursor.normalY = normals[i * 3 + 1];
    structCursor.normalZ = normals[i * 3 + 2];

    structCursor.voxelData = voxelData[i];

    structCursor.textureIndexX = textureIndex[i * 3];
    structCursor.textureIndexY = textureIndex[i * 3 + 1];
    structCursor.textureIndexZ = textureIndex[i * 3 + 2];

    structCursor.uvX = uv[i * 2];
    structCursor.uvY = uv[i * 2 + 1];

    structCursor.colorR = colors[i * 3];
    structCursor.colorG = colors[i * 3 + 1];
    structCursor.colorB = colors[i * 3 + 2];
  }

  const indexData = new Uint32Array(indices);
  for (let i = 0; i < tool.bvhTool.tree.length; i++) {
    if (tool.bvhTool.tree[i] == -Infinity) tool.bvhTool.tree[i] = -1;
  }

  return [
    1,
    finalBuffer,
    indexData,
    tool.bvhTool.tree.slice(0),
    tool.bvhTool.indices.slice(0),
    Vector3Like.ToArray(mesh.minBounds),
    Vector3Like.ToArray(mesh.maxBounds),
  ];
} */
function CompactTemplateMesh(tools, transfers = []) {
    const data = [];
    for (let i = 0; i < tools.length; i++) {
        const tool = tools[i];
        if (!tool.mesh.vertexCount)
            continue;
        const { vertexArray, indiciesArray } = tool.mesh.create();
        const minBounds = tool.mesh.minBounds;
        const maxBounds = tool.mesh.maxBounds;
        data.push([
            tool.id,
            vertexArray,
            indiciesArray,
            [minBounds.x, minBounds.y, minBounds.z],
            [maxBounds.x, maxBounds.y, maxBounds.z],
        ]);
        transfers.push(vertexArray.buffer, indiciesArray.buffer);
    }
    return data;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/MeshVoxel.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/MeshVoxel.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeshVoxel: () => (/* binding */ MeshVoxel)
/* harmony export */ });
/* harmony import */ var _Models_VoxelGeometryBuilderCacheSpace_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Models/VoxelGeometryBuilderCacheSpace.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryBuilderCacheSpace.js");
/* harmony import */ var _Templates_Cursor_TemplateCursor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Templates/Cursor/TemplateCursor.js */ "../../packages/vlox/dist/Templates/Cursor/TemplateCursor.js");
/* harmony import */ var _Templates_Full_FullVoxelTemplate_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Templates/Full/FullVoxelTemplate.js */ "../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js");
/* harmony import */ var _Base_CompactTemplateMesh_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Base/CompactTemplateMesh.js */ "../../packages/vlox/dist/Mesher/Voxels/Base/CompactTemplateMesh.js");
/* harmony import */ var _Models_RenderedMaterials_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Models/RenderedMaterials.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/RenderedMaterials.js");
/* harmony import */ var _Voxels_Data_VoxelLUT_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT.js */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Base_BuildVoxel_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Base/BuildVoxel.js */ "../../packages/vlox/dist/Mesher/Voxels/Base/BuildVoxel.js");







const template = new _Templates_Full_FullVoxelTemplate_js__WEBPACK_IMPORTED_MODULE_2__.FullVoxelTemplate(_Templates_Full_FullVoxelTemplate_js__WEBPACK_IMPORTED_MODULE_2__.FullVoxelTemplate.CreateNew([3, 3, 3], 0xf));
const templateCursor = new _Templates_Cursor_TemplateCursor_js__WEBPACK_IMPORTED_MODULE_1__.TemplateCursor();
templateCursor.setTemplate(template);
const space = new _Models_VoxelGeometryBuilderCacheSpace_js__WEBPACK_IMPORTED_MODULE_0__.VoxelGeometryBuilderCacheSpace({ x: 3, y: 3, z: 3 });
function MeshVoxel(rawVoxelData) {
    const index = template.getIndex(1, 1, 1);
    template.ids[index] = rawVoxelData[0];
    template.level[index] = rawVoxelData[2];
    template.secondary[index] = rawVoxelData[3];
    const voxel = templateCursor.getVoxel(1, 1, 1);
    if (!voxel.isRenderable())
        return false;
    const builder = _Models_RenderedMaterials_js__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers[_Voxels_Data_VoxelLUT_js__WEBPACK_IMPORTED_MODULE_5__.VoxelLUT.materialMap[voxel.getVoxelId()]];
    const transitionBuilder = builder.transitionBuilder;
    builder.space = space;
    builder.bvhTool = null;
    builder.clear();
    transitionBuilder?.clear();
    space.start(0, 0, 0);
    builder.effects = {};
    if (transitionBuilder) {
        transitionBuilder.space = space;
        transitionBuilder.bvhTool = null;
        transitionBuilder.effects = builder.effects;
    }
    builder.origin.x = -0.5;
    builder.origin.y = -0.5;
    builder.origin.z = -0.5;
    builder.position.x = 1;
    builder.position.y = 1;
    builder.position.z = 1;
    builder.voxel = voxel;
    builder.nVoxel = templateCursor;
    if (transitionBuilder) {
        transitionBuilder.origin.x = builder.origin.x;
        transitionBuilder.origin.y = builder.origin.y;
        transitionBuilder.origin.z = builder.origin.z;
        transitionBuilder.position.x = builder.position.x;
        transitionBuilder.position.y = builder.position.y;
        transitionBuilder.position.z = builder.position.z;
        transitionBuilder.voxel = voxel;
        transitionBuilder.nVoxel = templateCursor;
        transitionBuilder.startConstruction();
    }
    builder.startConstruction();
    (0,_Base_BuildVoxel_js__WEBPACK_IMPORTED_MODULE_6__.BuildVoxel)(builder);
    builder.endConstruction();
    transitionBuilder?.endConstruction();
    const transfers = [];
    const compacted = (0,_Base_CompactTemplateMesh_js__WEBPACK_IMPORTED_MODULE_3__.CompactTemplateMesh)(transitionBuilder ? [builder, transitionBuilder] : [builder], transfers);
    builder.clear();
    transitionBuilder?.clear();
    return [compacted, transfers];
}


/***/ },

/***/ "../../packages/vlox/dist/Renderer/Classes/DVESectionMeshes.js"
/*!*********************************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/Classes/DVESectionMeshes.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVESectionMeshes: () => (/* binding */ DVESectionMeshes)
/* harmony export */ });
class DVESectionMeshes {
}


/***/ },

/***/ "../../packages/vlox/dist/Renderer/Classes/SectionMesh.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/Classes/SectionMesh.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionMesh: () => (/* binding */ SectionMesh)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _MeshManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../MeshManager */ "../../packages/vlox/dist/Renderer/MeshManager.js");


class SectionMesh {
    meshes = new Map();
    effects = new Map();
    sector;
    index = 0;
    getPosition() {
        return [
            this.sector.position[0],
            this.sector.position[1] + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y * this.index,
            this.sector.position[2],
        ];
    }
    dispose() {
        _MeshManager__WEBPACK_IMPORTED_MODULE_1__.MeshManager._sectionPool.push(this);
        for (const [, mesh] of this.meshes) {
            _MeshManager__WEBPACK_IMPORTED_MODULE_1__.MeshManager.sectorMeshes.returnMesh(mesh);
        }
        this.meshes.clear();
        for (const [, effect] of this.effects) {
            effect.dispose();
        }
        this.effects.clear();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Renderer/Classes/SectorMesh.js"
/*!***************************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/Classes/SectorMesh.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectorMesh: () => (/* binding */ SectorMesh)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _SectionMesh__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./SectionMesh */ "../../packages/vlox/dist/Renderer/Classes/SectionMesh.js");
/* harmony import */ var _MeshManager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../MeshManager */ "../../packages/vlox/dist/Renderer/MeshManager.js");



class SectorMesh {
    sections = new Array(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.sectionVolumne).fill(null);
    position = [0, 0, 0];
    dipose() {
        _MeshManager__WEBPACK_IMPORTED_MODULE_2__.MeshManager._sectorPool.push(this);
        for (const section of this.sections) {
            if (!section)
                continue;
            section.dispose();
        }
        this.sections.fill(null);
    }
    getSection(x, y, z) {
        return this.sections[_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.getIndex(x, y, z)];
    }
    addSection(x, y, z) {
        const index = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.getIndex(x, y, z);
        if (this.sections[index])
            return this.sections[index];
        const section = _MeshManager__WEBPACK_IMPORTED_MODULE_2__.MeshManager._sectionPool.length
            ? _MeshManager__WEBPACK_IMPORTED_MODULE_2__.MeshManager._sectionPool.shift()
            : new _SectionMesh__WEBPACK_IMPORTED_MODULE_1__.SectionMesh();
        section.sector = this;
        section.index = index;
        this.sections[index] = section;
        return section;
    }
    removeSection(x, y, z) {
        const index = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.getIndex(x, y, z);
        if (!this.sections[index])
            return false;
        const section = this.sections[index];
        this.sections[index] = null;
        return section;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Renderer/DVERenderer.js"
/*!********************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/DVERenderer.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVERenderer: () => (/* binding */ DVERenderer)
/* harmony export */ });
class DVERenderer {
}


/***/ },

/***/ "../../packages/vlox/dist/Renderer/InitTasks.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/InitTasks.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ RendererTasks)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _MeshManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./MeshManager */ "../../packages/vlox/dist/Renderer/MeshManager.js");
/* harmony import */ var _MeshRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./MeshRegister */ "../../packages/vlox/dist/Renderer/MeshRegister.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Util_LocationData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Util/LocationData */ "../../packages/vlox/dist/Util/LocationData.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");






function RendererTasks() {
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("set-section", (data, origin) => {
        _MeshManager__WEBPACK_IMPORTED_MODULE_1__.MeshManager.updateSection(data);
        if (!_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.settings.rendererSettings.cpuBound) {
            origin.sendMessage([], [data]);
        }
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerBinaryTask("remove-sector", (data) => {
        _MeshManager__WEBPACK_IMPORTED_MODULE_1__.MeshManager.removeSector(...(0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_4__.getLocationData)(data));
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("clear-all", (data) => {
        _MeshRegister__WEBPACK_IMPORTED_MODULE_2__.MeshRegister.clearAll();
        _World_WorldRegister__WEBPACK_IMPORTED_MODULE_5__.WorldRegister.clearAll();
    });
}


/***/ },

/***/ "../../packages/vlox/dist/Renderer/MeshManager.js"
/*!********************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/MeshManager.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeshManager: () => (/* binding */ MeshManager)
/* harmony export */ });
/* harmony import */ var _MeshRegister_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./MeshRegister.js */ "../../packages/vlox/dist/Renderer/MeshRegister.js");
/* harmony import */ var _Mesher_Voxels_Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Mesher/Voxels/Geometry/CompactedSectionVoxelMesh */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh.js");


const added = new Set();
const compacted = new _Mesher_Voxels_Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_1__.CompactedSectionVoxelMesh();
const location = [0, 0, 0, 0];
class MeshManager {
    static _sectorPool = [];
    static _sectionPool = [];
    static sectorMeshes;
    static runningUpdate = false;
    static updateSection(data) {
        compacted.setData(data);
        compacted.getLocation(location);
        let sector = _MeshRegister_js__WEBPACK_IMPORTED_MODULE_0__.MeshRegister.sectors.getAt(location);
        if (!sector) {
            sector = _MeshRegister_js__WEBPACK_IMPORTED_MODULE_0__.MeshRegister.sectors.addAt(location);
        }
        let section = sector.getSection(location[1], location[2], location[3]);
        if (!section) {
            section = sector.addSection(location[1], location[2], location[3]);
        }
        /*
        added.clear();
        for (const [id, points] of effects) {
          added.add(id);
          if (!section.effects.has(id)) {
            const EffectClass = VoxelEffectRegister.get(id);
            const newEffect = new EffectClass(section);
            newEffect.init();
            newEffect.setPoints(points);
            section.effects.set(id, newEffect);
          } else {
            const effect = section.effects.get(id)!;
            effect.setPoints(points);
          }
        }
        for (const [key, effect] of section.effects) {
          if (!added.has(key)) {
            effect.dispose();
            section.effects.delete(key);
          }
        }
    
     */
        this.sectorMeshes.updateVertexData(section, compacted);
    }
    static removeSector(dimensionId, x, y, z) {
        const sector = _MeshRegister_js__WEBPACK_IMPORTED_MODULE_0__.MeshRegister.sectors.remove(dimensionId, x, y, z);
        if (!sector)
            return false;
        sector.dipose();
    }
    static removeSectorAt(data) {
        return this.removeSector(...data);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Renderer/MeshRegister.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/MeshRegister.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeshRegister: () => (/* binding */ MeshRegister)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../World/WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Classes_SectorMesh_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Classes/SectorMesh.js */ "../../packages/vlox/dist/Renderer/Classes/SectorMesh.js");
/* harmony import */ var _MeshManager_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./MeshManager.js */ "../../packages/vlox/dist/Renderer/MeshManager.js");




const tempVec3 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
const tempVec3Array = [0, 0, 0];
class Sectors {
    static add(dimensionId, x, y, z) {
        let dimension = MeshRegister.dimensions.get(dimensionId);
        if (!dimension)
            dimension = MeshRegister.dimensions.add(dimensionId);
        const sector = _MeshManager_js__WEBPACK_IMPORTED_MODULE_3__.MeshManager._sectorPool.length
            ? _MeshManager_js__WEBPACK_IMPORTED_MODULE_3__.MeshManager._sectorPool.shift()
            : new _Classes_SectorMesh_js__WEBPACK_IMPORTED_MODULE_2__.SectorMesh();
        const posoiton = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPositionVec3Array(x, y, z, tempVec3Array);
        sector.position[0] = posoiton[0];
        sector.position[1] = posoiton[1];
        sector.position[2] = posoiton[2];
        dimension.set(_World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashVec3Array(sector.position), sector);
        return sector;
    }
    static addAt(location) {
        return this.add(...location);
    }
    static remove(dimensionId, x, y, z) {
        let dimension = MeshRegister.dimensions.get(dimensionId);
        if (!dimension)
            return false;
        const key = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashVec3(_World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(x, y, z, tempVec3));
        const sector = dimension.get(key);
        if (!sector)
            return false;
        dimension.delete(key);
        if (dimension.size == 0) {
            MeshRegister.dimensions.remove(dimensionId);
        }
        return sector;
    }
    static removeAt(location) {
        return this.remove(...location);
    }
    static get(dimensionId, x, y, z) {
        let dimension = MeshRegister.dimensions.get(dimensionId);
        if (!dimension)
            return false;
        return dimension.get(_World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashVec3(_World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(x, y, z, tempVec3)));
    }
    static getAt(location) {
        return this.get(...location);
    }
}
class Dimensions {
    static add(id) {
        const dimension = new Map();
        MeshRegister._dimensions.set(id, dimension);
        return dimension;
    }
    static get(id) {
        return MeshRegister._dimensions.get(id);
    }
    static remove(id) {
        const dimension = MeshRegister._dimensions.get(id);
        if (!dimension)
            return false;
        for (const [, sector] of dimension) {
            sector.dipose();
        }
        MeshRegister._dimensions.delete(id);
        return true;
    }
}
class MeshRegister {
    static _dimensions = new Map([[0, new Map()]]);
    static dimensions = Dimensions;
    static sectors = Sectors;
    static clearAll() {
        for (const [dkey, dim] of this._dimensions) {
            this.dimensions.remove(dkey);
        }
        this._dimensions.clear();
        this._dimensions.set(0, new Map());
    }
}
window.MeshRegister = MeshRegister;


/***/ },

/***/ "../../packages/vlox/dist/Renderer/index.js"
/*!**************************************************!*\
  !*** ../../packages/vlox/dist/Renderer/index.js ***!
  \**************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVESectionMeshes: () => (/* reexport safe */ _Classes_DVESectionMeshes__WEBPACK_IMPORTED_MODULE_0__.DVESectionMeshes),
/* harmony export */   SectionMesh: () => (/* reexport safe */ _Classes_SectionMesh__WEBPACK_IMPORTED_MODULE_1__.SectionMesh),
/* harmony export */   SectorMesh: () => (/* reexport safe */ _Classes_SectorMesh__WEBPACK_IMPORTED_MODULE_2__.SectorMesh)
/* harmony export */ });
/* harmony import */ var _Classes_DVESectionMeshes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Classes/DVESectionMeshes */ "../../packages/vlox/dist/Renderer/Classes/DVESectionMeshes.js");
/* harmony import */ var _Classes_SectionMesh__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/SectionMesh */ "../../packages/vlox/dist/Renderer/Classes/SectionMesh.js");
/* harmony import */ var _Classes_SectorMesh__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Classes/SectorMesh */ "../../packages/vlox/dist/Renderer/Classes/SectorMesh.js");





/***/ },

/***/ "../../packages/vlox/dist/Stats/EngineStats.js"
/*!*****************************************************!*\
  !*** ../../packages/vlox/dist/Stats/EngineStats.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EngineStats: () => (/* binding */ EngineStats)
/* harmony export */ });
class GeometryStats {
    /**The total geometry faces */
    faces = 0;
}
class PaletteStats {
    /**The final voxel palette id size. */
    paletteSize = 0;
    /**The final reltional voxel palette id size. */
    reltionalPaletteSize = 0;
}
/**
 * Stores data from the results of the engine building data and other things.
 */
class EngineStats {
    /** Stats to do with the vlox model system. */
    static geometry = new GeometryStats();
    /** Stats to do with the vloxel palette system. */
    static palette = new PaletteStats();
    static log() {
        let output = "DVE Stats\n";
        //geometry
        output += "Geometry\n";
        output += `Faces: ${this.geometry.faces}\n`;
        //palettes
        output += "Palette\n";
        output += `Paltte Size: ${this.palette.paletteSize}\n`;
        return output;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Cursor/TemplateCursor.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Cursor/TemplateCursor.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TemplateCursor: () => (/* binding */ TemplateCursor)
/* harmony export */ });
/* harmony import */ var _TemplateVoxelCursor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TemplateVoxelCursor */ "../../packages/vlox/dist/Templates/Cursor/TemplateVoxelCursor.js");
/* harmony import */ var _TemplateProxy__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TemplateProxy */ "../../packages/vlox/dist/Templates/Cursor/TemplateProxy.js");
/* harmony import */ var _Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Voxels/Cursor/VoxelCursor */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");




const raw = [0, 0, 0, 0];
class TemplateCursor {
    _voxelIndex = 0;
    _proxy = null;
    _airCursor = new _Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelCursor();
    baseLightValue = 0xf;
    voxel = new _TemplateVoxelCursor__WEBPACK_IMPORTED_MODULE_0__.TemplateVoxelCursor(this);
    volumeBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__.BoundingBox();
    constructor() { }
    inBounds(x, y, z) {
        if (!this._proxy)
            return false;
        return this._proxy.inBounds(x, y, z);
    }
    setTemplate(template) {
        this._proxy = new _TemplateProxy__WEBPACK_IMPORTED_MODULE_1__.TemplateProxy(template);
        this.volumeBounds.setMinMax(template.bounds.min, template.bounds.max);
    }
    getVoxel(x, y, z) {
        if (!this._proxy || !this._proxy.inBounds(x, y, z)) {
            raw[1] = this.baseLightValue;
            this._airCursor.setRaw(raw);
            return this._airCursor;
        }
        this._voxelIndex = this._proxy.template.index.getIndexXYZ(x, y, z);
        this.voxel.loadIn();
        return this.voxel;
    }
    clone() {
        return new TemplateCursor();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Cursor/TemplateProxy.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Cursor/TemplateProxy.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TemplateProxy: () => (/* binding */ TemplateProxy)
/* harmony export */ });
class TemplateProxy {
    template;
    ids;
    levels;
    secondary;
    light;
    constructor(template) {
        this.template = template;
        this.ids = new Proxy([], {
            get: (_, index) => this.template.getId(Number(index)),
        });
        this.light = new Proxy([], {
            get: (_, index) => this.template.getLight(Number(index)),
        });
        this.levels = new Proxy([], {
            get: (_, index) => this.template.getLevel(Number(index)),
        });
        this.secondary = new Proxy([], {
            get: (_, index) => this.template.getSecondary(Number(index)),
        });
    }
    inBounds(x, y, z) {
        const inBounds = this.template.inBounds(x, y, z);
        if (!inBounds)
            return false;
        const index = this.template.getIndex(x, y, z);
        if (!this.template.isIncluded(index))
            return false;
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Cursor/TemplateVoxelCursor.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Cursor/TemplateVoxelCursor.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TemplateVoxelCursor: () => (/* binding */ TemplateVoxelCursor)
/* harmony export */ });
/* harmony import */ var _Voxels_Cursor_VoxelCursor_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Voxels/Cursor/VoxelCursor.interface */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.interface.js");

class TemplateVoxelCursor extends _Voxels_Cursor_VoxelCursor_interface__WEBPACK_IMPORTED_MODULE_0__.VoxelCursorInterface {
    dataCursor;
    _proxy;
    get ids() {
        return this._proxy.ids;
    }
    get level() {
        return this._proxy.levels;
    }
    get light() {
        return this._proxy.light;
    }
    get secondary() {
        return this._proxy.secondary;
    }
    constructor(dataCursor) {
        super();
        this.dataCursor = dataCursor;
    }
    loadIn() {
        if (!this.dataCursor._proxy)
            return;
        this._proxy = this.dataCursor._proxy;
        this._index = this.dataCursor._voxelIndex;
        this.process();
    }
    getLight() {
        const light = super.getLight();
        if (light <= 0)
            return this.dataCursor.baseLightValue;
        return light;
    }
    updateVoxel(mode) { }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Classes/CompactedTextureReader.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Classes/CompactedTextureReader.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompactedTextureReader: () => (/* binding */ CompactedTextureReader)
/* harmony export */ });
/* harmony import */ var _TextureAtlasIndex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TextureAtlasIndex */ "../../packages/vlox/dist/Textures/Classes/TextureAtlasIndex.js");

class CompactedTextureReader {
    canvas;
    context;
    atlasCanvas;
    atlasContext;
    textureCanvas;
    textureContext;
    index = new _TextureAtlasIndex__WEBPACK_IMPORTED_MODULE_0__.TextureAtlasIndex();
    atlasIndex = new _TextureAtlasIndex__WEBPACK_IMPORTED_MODULE_0__.TextureAtlasIndex();
    size;
    textureSize;
    constructor() {
        this.canvas = document.createElement("canvas");
        this.context = this.canvas.getContext("2d", {
            willReadFrequently: true,
        });
        this.context.imageSmoothingEnabled = false;
        this.atlasCanvas = document.createElement("canvas");
        this.atlasContext = this.atlasCanvas.getContext("2d", {
            willReadFrequently: true,
        });
        this.atlasContext.imageSmoothingEnabled = false;
        this.textureCanvas = document.createElement("canvas");
        this.textureContext = this.textureCanvas.getContext("2d", {
            willReadFrequently: true,
        });
        this.textureContext.imageSmoothingEnabled = false;
        if (!this.context)
            throw new Error(`Error could not create CanvasRenderingContext2D`);
    }
    setSize(size, textureSize) {
        this.index.setBounds([size[0] / textureSize[0], size[1] / textureSize[1]]);
        this.size = size;
        this.canvas.width = size[0];
        this.canvas.height = size[1];
        this.textureCanvas.width = textureSize[0];
        this.textureCanvas.height = textureSize[1];
        this.textureSize = textureSize;
    }
    loadImage(path) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            image.onerror = reject;
            image.src = path;
            image.onload = () => {
                this.context.drawImage(image, 0, 0, this.canvas.width, this.canvas.height);
                resolve(true);
            };
        });
    }
    getFinalImage() {
        const image = new Image();
        image.src = this.canvas.toDataURL("image/png");
        return image;
    }
    writeImage(index, image) {
        const [x, y] = this.index.getPosition(index);
        this.context.drawImage(image, x * this.textureSize[0], y * this.textureSize[1], this.textureSize[0], this.textureSize[1]);
    }
    async readImage(data) {
        if (!Array.isArray(data.index)) {
            return this.readImageAtIndex(data.index);
        }
        const atlas = data.atlas;
        this.atlasCanvas.width = atlas[0] * this.textureSize[0];
        this.atlasCanvas.height = atlas[1] * this.textureSize[1];
        this.atlasContext.clearRect(0, 0, this.atlasCanvas.width, this.atlasCanvas.height);
        this.atlasIndex.setBounds(atlas);
        const startIndex = data.index[0];
        for (const index of data.index) {
            const [x, y] = this.atlasIndex.getPosition(index - startIndex);
            const image = await this.readImageAtIndex(index);
            this.atlasContext.drawImage(image, x * this.textureSize[0], y * this.textureSize[1], this.textureSize[0], this.textureSize[1]);
        }
        const image = new Image();
        image.src = this.atlasCanvas.toDataURL("image/png");
        return image;
    }
    async readImageAtIndex(index) {
        const tileWidth = this.textureSize[0];
        const tileHeight = this.textureSize[1];
        const [x, y] = this.index.getPosition(index);
        this.textureContext.clearRect(0, 0, tileWidth, tileHeight);
        this.textureContext.drawImage(this.canvas, x * tileWidth, y * tileHeight, tileWidth, tileHeight, 0, 0, tileWidth, tileHeight);
        const image = new Image();
        image.src = this.textureCanvas.toDataURL("image/png");
        return image;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Classes/CompiledTexture.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Classes/CompiledTexture.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompiledTexture: () => (/* binding */ CompiledTexture)
/* harmony export */ });
/* harmony import */ var _TextureAnimationTexture__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TextureAnimationTexture */ "../../packages/vlox/dist/Textures/Classes/TextureAnimationTexture.js");

class CompiledTexture {
    id;
    static GetAtlasIndex = (x, y, boundsX) => x + y * boundsX;
    static GetAtlasPosition = (index, boundsX, position = [0, 0]) => {
        position[1] = Math.floor(index / boundsX);
        position[0] = Math.floor(index % boundsX);
        return position;
    };
    images = [];
    /**Maps texture ids to their atlas sizes  */
    atlasSizeMap = {};
    /**Maps texture ids to their index */
    textureMap = {};
    animations = [];
    /**To be used by the renderer to store a refernce to the actual texture used for rendering */
    shaderTexture;
    animatedTexture;
    constructor(id) {
        this.id = id;
        this.animatedTexture = new _TextureAnimationTexture__WEBPACK_IMPORTED_MODULE_0__.TextureAnimationTexture(this);
    }
    getTextureIndex(id) {
        if (typeof id == "number") {
            return id;
        }
        let finalId = "";
        let frameIndex = 0;
        if (!Array.isArray(id)) {
            finalId = id;
        }
        if (Array.isArray(id)) {
            finalId = id[0];
            if (typeof id[1] == "number")
                frameIndex = id[1];
            if (Array.isArray(id[1]))
                frameIndex = CompiledTexture.GetAtlasIndex(id[1][0], id[1][1], this.atlasSizeMap[finalId][0]);
            if (typeof id[1] == "string") {
                finalId = `${id[0]}:${id[1]}`;
                if (typeof id[2] == "number")
                    frameIndex = id[2];
                if (Array.isArray(id[2]))
                    frameIndex = CompiledTexture.GetAtlasIndex(id[2][0], id[2][1], this.atlasSizeMap[finalId][0]);
            }
        }
        const index = this.textureMap[finalId];
        if (index === undefined) {
            console.warn(`Texture with id [passed in: ${id.toString()}] [final: ${finalId}] does not exist on compiled texture [${this.id}]`, this.textureMap);
            return 0;
        }
        return index + frameIndex;
    }
    getTexturePath(id) {
        return this.images[this.getTextureIndex(id)].src;
    }
    async getTextureData(id) {
        const path = this.images[this.getTextureIndex(id)].src;
        const res = await fetch(path);
        if (!res.ok)
            throw new Error(`Failed to fetch texture: ${path}`);
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const ctx = canvas.getContext("2d");
        if (!ctx)
            throw new Error("OffscreenCanvas context unavailable");
        ctx.translate(0, canvas.height);
        ctx.scale(1, -1);
        ctx.drawImage(bitmap, 0, 0);
        return ctx.getImageData(0, 0, bitmap.width, bitmap.height).data;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Classes/CompiledTextureAnimation.js"
/*!*****************************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Classes/CompiledTextureAnimation.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompiledTextureAnimation: () => (/* binding */ CompiledTextureAnimation)
/* harmony export */ });
class CompiledTextureAnimation {
    textureIndex;
    _frames = [];
    _times = [];
    _currentTime = 0;
    _frameIndex = 0;
    _current = -1;
    _animatedTextureIndex = -1;
    constructor(textureIndex) {
        this.textureIndex = textureIndex;
    }
    tick(delta) {
        if (!this._frames.length || !this._times.length)
            return;
        if (Number.isNaN(this._current)) {
            console.error("ERROR NAN", this._current, this._frameIndex, delta);
            return;
        }
        if (this._current == -1)
            this._current = this._times[0];
        this._current -= delta;
        if (this._current <= 0) {
            this._frameIndex++;
            this._frameIndex %= this._frames.length;
            this._current = this._times[this._frameIndex];
            return true;
        }
        return false;
    }
    getIndex() {
        return this._frames[this._frameIndex] + this.textureIndex;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Classes/TextureAnimationTexture.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Classes/TextureAnimationTexture.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextureAnimationTexture: () => (/* binding */ TextureAnimationTexture)
/* harmony export */ });
/* harmony import */ var _CompiledTexture__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CompiledTexture */ "../../packages/vlox/dist/Textures/Classes/CompiledTexture.js");

class TextureAnimationTexture {
    _texture;
    _buffer;
    _size = 0;
    shaderTexture;
    constructor(_texture) {
        this._texture = _texture;
    }
    build() {
        const totalTexture = this._texture.images.length;
        const size = Math.pow(2, Math.ceil(Math.log2(Math.ceil(Math.sqrt(totalTexture)))));
        this._size = size;
        this._buffer = new Uint16Array(size * size);
        for (let i = 0; i < this._texture.animations.length; i++) {
            const anim = this._texture.animations[i];
            anim._animatedTextureIndex = _CompiledTexture__WEBPACK_IMPORTED_MODULE_0__.CompiledTexture.GetAtlasIndex(..._CompiledTexture__WEBPACK_IMPORTED_MODULE_0__.CompiledTexture.GetAtlasPosition(anim.textureIndex, this._size), this._size);
        }
        return this._buffer;
    }
    tick(delta) {
        let update = false;
        for (let i = 0; i < this._texture.animations.length; i++) {
            const anim = this._texture.animations[i];
            if (anim.tick(delta)) {
                update = true;
                this._buffer[anim._animatedTextureIndex] = anim.getIndex();
            }
        }
        return update;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Classes/TextureAtlasIndex.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Classes/TextureAtlasIndex.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextureAtlasIndex: () => (/* binding */ TextureAtlasIndex)
/* harmony export */ });
class TextureAtlasIndex {
    bounds = [0, 0];
    setBounds(bounds) {
        this.bounds = bounds;
    }
    getIndex(x, y) {
        return x + y * this.bounds[0];
    }
    getPosition(index, position = [0, 0]) {
        position[0] = Math.floor(index % this.bounds[0]);
        position[1] = Math.floor(index / this.bounds[0]);
        return position;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Classes/TextureLoader.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Classes/TextureLoader.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextureLoader: () => (/* binding */ TextureLoader)
/* harmony export */ });
/* harmony import */ var _TextureAtlasIndex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TextureAtlasIndex */ "../../packages/vlox/dist/Textures/Classes/TextureAtlasIndex.js");

class TextureLoader {
    baseURL = "assets/textures";
    canvas;
    context;
    atlasCanvas;
    atlasContext;
    size;
    atlasIndex = new _TextureAtlasIndex__WEBPACK_IMPORTED_MODULE_0__.TextureAtlasIndex();
    constructor() {
        this.canvas = document.createElement("canvas");
        this.context = this.canvas.getContext("2d", {
            willReadFrequently: true,
        });
        this.context.imageSmoothingEnabled = false;
        this.atlasCanvas = document.createElement("canvas");
        this.atlasContext = this.atlasCanvas.getContext("2d", {
            willReadFrequently: true,
        });
        if (!this.context)
            throw new Error(`Error could not create CanvasRenderingContext2D`);
    }
    setSize(size) {
        this.size = size;
        this.canvas.width = size[0];
        this.canvas.height = size[1];
    }
    async getImageBase64(url) {
        const response = await fetch(url);
        const blob = await response.blob();
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(blob);
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
        });
    }
    loadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = src;
            img.onload = () => resolve(img);
            img.onerror = reject;
        });
    }
    async sliceImageIntoTiles(src, tilesX, tilesY) {
        const image = await this.loadImage(src);
        this.atlasIndex.setBounds([tilesX, tilesY]);
        const tileWidth = image.width / tilesX;
        const tileHeight = image.height / tilesY;
        this.atlasCanvas.width = tileWidth;
        this.atlasCanvas.height = tileHeight;
        const tiles = [];
        for (let x = 0; x < tilesX; x++) {
            for (let y = 0; y < tilesY; y++) {
                this.atlasContext.clearRect(0, 0, tileWidth, tileHeight);
                this.atlasContext.drawImage(image, x * tileWidth, y * tileHeight, tileWidth, tileHeight, 0, 0, tileWidth, tileHeight);
                tiles[this.atlasIndex.getIndex(x, y)] = await this.loadImage(this.atlasCanvas.toDataURL("image/png"));
            }
        }
        return tiles;
    }
    getImagePath(data, parentId = null) {
        if (data.base64)
            return data.base64;
        if (data.path)
            return data.path;
        if (!parentId)
            return `${this.baseURL}/${data.id}.png`;
        return `${this.baseURL}/${parentId}/${data.id}.png`;
    }
    getTextureId(data, parentId = null) {
        return `${parentId ? parentId : data.id}${!parentId ? "" : ":" + data.id}`;
    }
    async loadImageForShader(imgSrcData) {
        return new Promise((resolve, reject) => {
            const image = typeof imgSrcData === "string" ? new Image() : imgSrcData;
            image.onerror = reject;
            if (typeof imgSrcData === "string")
                image.src = imgSrcData;
            image.onload = () => {
                this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
                this.context.save();
                this.context.translate(0, this.canvas.height);
                this.context.scale(1, -1);
                this.context.drawImage(image, 0, 0, this.canvas.width, this.canvas.height);
                this.context.restore();
                const dataUrl = this.canvas.toDataURL("image/png");
                const returnImage = new Image(this.canvas.width, this.canvas.height);
                returnImage.src = dataUrl;
                returnImage.onload = () => resolve(returnImage);
            };
        });
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Functions/BuildTextureData.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Functions/BuildTextureData.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildTextureData: () => (/* binding */ BuildTextureData)
/* harmony export */ });
/* harmony import */ var _Classes_CompiledTexture__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Classes/CompiledTexture */ "../../packages/vlox/dist/Textures/Classes/CompiledTexture.js");
/* harmony import */ var _Textures_Classes_CompiledTextureAnimation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Textures/Classes/CompiledTextureAnimation */ "../../packages/vlox/dist/Textures/Classes/CompiledTextureAnimation.js");
/* harmony import */ var _Classes_TextureLoader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Classes/TextureLoader */ "../../packages/vlox/dist/Textures/Classes/TextureLoader.js");



let loader;
function createAnimationData(atlas, data, startIndex) {
    const compiled = new _Textures_Classes_CompiledTextureAnimation__WEBPACK_IMPORTED_MODULE_1__.CompiledTextureAnimation(startIndex);
    if (!data?.frames) {
        const maxFrames = atlas.tiles[0] * atlas.tiles[1];
        for (let i = 0; i < maxFrames; i++) {
            compiled._frames[i] = i;
            compiled._times[i] = data.frameTime;
        }
    }
    else {
        for (let i = 0; i < data.frames.length; i++) {
            const frameData = data.frames[i];
            if (typeof frameData == "number") {
                compiled._frames[i] = frameData;
                compiled._times[i] = data.frameTime;
                continue;
            }
            compiled._frames[i] = frameData.index;
            compiled._times[i] = frameData.time;
        }
    }
    if (data?.pingPong) {
        compiled._frames = [
            ...compiled._frames,
            ...compiled._frames.toReversed().slice(1, compiled._frames.length - 1),
        ];
        compiled._times = [
            ...compiled._times,
            ...compiled._times.toReversed().slice(1, compiled._times.length - 1),
        ];
    }
    return compiled;
}
async function process(compiled, data, textureIndex, parent, cache = false) {
    const textureId = loader.getTextureId(data, parent);
    compiled.textureMap[textureId] = textureIndex;
    const imagePath = loader.getImagePath(data, parent);
    if (cache) {
        data.base64 = await loader.getImageBase64(imagePath);
    }
    if (!data.atlas) {
        compiled.images[textureIndex] = await loader.loadImageForShader(imagePath);
        return textureIndex + 1;
    }
    const tiles = await loader.sliceImageIntoTiles(imagePath, ...data.atlas.tiles);
    for (let i = 0; i < tiles.length; i++) {
        compiled.images[textureIndex + i] = await loader.loadImageForShader(tiles[i].src);
    }
    compiled.atlasSizeMap[textureId] = data.atlas.tiles;
    if (data.animated) {
        compiled.animations.push(createAnimationData(data.atlas, data.animated, textureIndex));
    }
    if (data.atlas.namedTiles) {
        for (const named of data.atlas.namedTiles) {
            let tIndex = Array.isArray(named.index)
                ? _Classes_CompiledTexture__WEBPACK_IMPORTED_MODULE_0__.CompiledTexture.GetAtlasIndex(...named.index, data.atlas.tiles[0])
                : named.index;
            compiled.textureMap[`${textureId}:${named.id}`] = textureIndex + tIndex;
        }
    }
    return textureIndex + tiles.length;
}
async function BuildTextureData({ type, baseURL, textures, finalSize, createCache }, progress) {
    const defaultBaseURL = baseURL || "assets/textures";
    if (!loader) {
        loader = new _Classes_TextureLoader__WEBPACK_IMPORTED_MODULE_2__.TextureLoader();
    }
    loader.setSize(finalSize || [16, 16]);
    const compiled = new _Classes_CompiledTexture__WEBPACK_IMPORTED_MODULE_0__.CompiledTexture(type);
    let count = 0;
    for (const texture of textures) {
        progress.completeWorkItems(1);
        progress.setStatus(`Building Texture ${type} | ${texture.id}`);
        if (texture.basePath) {
            loader.baseURL = texture.basePath;
        }
        else {
            loader.baseURL = defaultBaseURL;
        }
        if (!texture.variations?.length) {
            try {
                count = await process(compiled, texture, count, null, createCache);
                continue;
            }
            catch (error) {
                console.warn(`Could not load texture ${texture.id}`);
                console.error(error);
                continue;
            }
        }
        if (texture.variations) {
            for (let i = 0; i < texture.variations.length; i++) {
                const vara = texture.variations[i];
                if (texture.basePath) {
                    loader.baseURL = texture.basePath;
                }
                else {
                    loader.baseURL = defaultBaseURL;
                }
                if (typeof vara == "string") {
                    const newData = { type: texture.type, id: vara };
                    try {
                        count = await process(compiled, newData, count, texture.id, createCache);
                        if (createCache)
                            texture.variations[i] = newData;
                        continue;
                    }
                    catch (error) {
                        console.warn(`Could not load texture ${texture.id}`);
                        console.error(error);
                        continue;
                    }
                }
                try {
                    if (vara.basePath) {
                        loader.baseURL = vara.basePath;
                    }
                    else {
                        loader.baseURL = defaultBaseURL;
                    }
                    count = await process(compiled, vara, count, texture.id, createCache);
                }
                catch (error) {
                    console.warn(`Could not load texture ${texture.id}`);
                    console.error(error);
                    continue;
                }
            }
        }
    }
    return compiled;
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Functions/CreateCompactedTexture.js"
/*!*****************************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Functions/CreateCompactedTexture.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateCompactedTexture: () => (/* binding */ CreateCompactedTexture)
/* harmony export */ });
/* harmony import */ var _Classes_TextureLoader__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Classes/TextureLoader */ "../../packages/vlox/dist/Textures/Classes/TextureLoader.js");
/* harmony import */ var _Classes_CompactedTextureReader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Classes/CompactedTextureReader */ "../../packages/vlox/dist/Textures/Classes/CompactedTextureReader.js");


async function process(loader, reader, node, data, textureIndex, parent) {
    const imagePath = loader.getImagePath(data, parent);
    if (!data.atlas) {
        const loadedImage = await loader.loadImage(imagePath);
        reader.writeImage(textureIndex, loadedImage);
        node.index = textureIndex;
        return textureIndex + 1;
    }
    node.atlas = data.atlas.tiles;
    const tiles = await loader.sliceImageIntoTiles(imagePath, ...data.atlas.tiles);
    node.index = [];
    for (let i = 0; i < tiles.length; i++) {
        node.index.push(textureIndex + i);
        reader.writeImage(textureIndex + i, tiles[i]);
    }
    return textureIndex + tiles.length;
}
async function CreateCompactedTexture(type, baseURL, size, textures) {
    const defaultBaseURL = baseURL || "assets/textures";
    const compatexTextureData = {
        type,
        size: [0, 0],
        textureSize: size,
        nodes: [],
    };
    let totalImageCount = 0;
    for (const textureData of textures) {
        if (!textureData.variations?.length) {
            if (textureData.atlas) {
                totalImageCount +=
                    textureData.atlas.tiles[0] * textureData.atlas.tiles[1];
            }
            else {
                totalImageCount++;
            }
            continue;
        }
        if (textureData.variations) {
            for (const varation of textureData.variations) {
                if (typeof varation == "string") {
                    totalImageCount++;
                    continue;
                }
                if (varation.atlas) {
                    totalImageCount += varation.atlas.tiles[0] * varation.atlas.tiles[1];
                }
                else {
                    totalImageCount++;
                }
            }
        }
    }
    const width = Math.ceil(Math.sqrt(totalImageCount)) * size[0];
    const height = Math.ceil(Math.sqrt(totalImageCount)) * size[1];
    compatexTextureData.size = [width, height];
    const loader = new _Classes_TextureLoader__WEBPACK_IMPORTED_MODULE_0__.TextureLoader();
    loader.setSize(size);
    const compactedTextureReader = new _Classes_CompactedTextureReader__WEBPACK_IMPORTED_MODULE_1__.CompactedTextureReader();
    compactedTextureReader.setSize([width, height], size);
    let textureIndex = 0;
    for (const textureData of textures) {
        if (textureData.basePath) {
            loader.baseURL = textureData.basePath;
        }
        else {
            loader.baseURL = defaultBaseURL;
        }
        const baseNode = {
            id: textureData.id,
            index: 0,
        };
        compatexTextureData.nodes.push(baseNode);
        if (!textureData?.variations?.length) {
            textureIndex = await process(loader, compactedTextureReader, baseNode, textureData, textureIndex, null);
        }
        if (textureData.variations) {
            baseNode.variations = [];
            for (let varation of textureData.variations) {
                if (typeof varation == "string") {
                    varation = { id: varation };
                    if (textureData.basePath)
                        varation.basePath = textureData.basePath;
                }
                if (varation.basePath) {
                    loader.baseURL = varation.basePath;
                }
                else {
                    loader.baseURL = defaultBaseURL;
                }
                const varationNode = {
                    id: varation.id,
                    index: 0,
                };
                baseNode.variations.push(varationNode);
                textureIndex = await process(loader, compactedTextureReader, varationNode, varation, textureIndex, textureData.id);
            }
        }
    }
    return {
        data: compatexTextureData,
        image: compactedTextureReader.getFinalImage(),
    };
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/Functions/ReadCompactedTexture.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Textures/Functions/ReadCompactedTexture.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReadCompactedTexture: () => (/* binding */ ReadCompactedTexture)
/* harmony export */ });
/* harmony import */ var _Classes_CompactedTextureReader__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Classes/CompactedTextureReader */ "../../packages/vlox/dist/Textures/Classes/CompactedTextureReader.js");

function findVarationTextureData(id, textureData) {
    if (!textureData.variations)
        return null;
    for (let i = 0; i < textureData.variations.length; i++) {
        if (typeof textureData.variations[i] == "string" &&
            textureData.variations[i] == id) {
            const data = {
                id,
            };
            textureData.variations[i] = data;
            return data;
        }
        else if (textureData.variations[i].id == id) {
            return textureData.variations[i];
        }
    }
    return null;
}
async function ReadCompactedTexture(data, textures, path) {
    const textureMap = new Map();
    const compactedTextureMap = new Map();
    for (const textureData of textures) {
        textureMap.set(textureData.id, textureData);
    }
    for (const textureData of data.nodes) {
        compactedTextureMap.set(textureData.id, textureData);
    }
    const compactedTextureReader = new _Classes_CompactedTextureReader__WEBPACK_IMPORTED_MODULE_0__.CompactedTextureReader();
    compactedTextureReader.setSize(data.size, data.textureSize);
    await compactedTextureReader.loadImage(path);
    for (const node of data.nodes) {
        const textureData = textureMap.get(node.id);
        textureData.base64 = (await compactedTextureReader.readImage(node)).src;
        if (node.variations) {
            for (const varation of node.variations) {
                const data = findVarationTextureData(varation.id, textureData);
                data.base64 = (await compactedTextureReader.readImage(varation)).src;
            }
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Textures/TextureManager.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/Textures/TextureManager.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextureManager: () => (/* binding */ TextureManager)
/* harmony export */ });
/* harmony import */ var _Util_WorkItemProgress_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Util/WorkItemProgress.js */ "../../packages/vlox/dist/Util/WorkItemProgress.js");
/* harmony import */ var _Functions_BuildTextureData_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Functions/BuildTextureData.js */ "../../packages/vlox/dist/Textures/Functions/BuildTextureData.js");
/* harmony import */ var _Functions_CreateCompactedTexture_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Functions/CreateCompactedTexture.js */ "../../packages/vlox/dist/Textures/Functions/CreateCompactedTexture.js");
/* harmony import */ var _Functions_ReadCompactedTexture_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Functions/ReadCompactedTexture.js */ "../../packages/vlox/dist/Textures/Functions/ReadCompactedTexture.js");




const missingTexture = {
    id: "dve_missing",
    base64: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAIAAACQkWg2AAAEsGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgogPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KICA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIgogICAgeG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iCiAgICB4bWxuczp0aWZmPSJodHRwOi8vbnMuYWRvYmUuY29tL3RpZmYvMS4wLyIKICAgIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIKICAgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIKICAgIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIgogICAgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIKICAgZXhpZjpQaXhlbFhEaW1lbnNpb249IjE2IgogICBleGlmOlBpeGVsWURpbWVuc2lvbj0iMTYiCiAgIGV4aWY6Q29sb3JTcGFjZT0iMSIKICAgdGlmZjpJbWFnZVdpZHRoPSIxNiIKICAgdGlmZjpJbWFnZUxlbmd0aD0iMTYiCiAgIHRpZmY6UmVzb2x1dGlvblVuaXQ9IjIiCiAgIHRpZmY6WFJlc29sdXRpb249IjcyLzEiCiAgIHRpZmY6WVJlc29sdXRpb249IjcyLzEiCiAgIHBob3Rvc2hvcDpDb2xvck1vZGU9IjMiCiAgIHBob3Rvc2hvcDpJQ0NQcm9maWxlPSJzUkdCIElFQzYxOTY2LTIuMSIKICAgeG1wOk1vZGlmeURhdGU9IjIwMjUtMDItMDRUMTM6MjY6MzYtMDU6MDAiCiAgIHhtcDpNZXRhZGF0YURhdGU9IjIwMjUtMDItMDRUMTM6MjY6MzYtMDU6MDAiPgogICA8eG1wTU06SGlzdG9yeT4KICAgIDxyZGY6U2VxPgogICAgIDxyZGY6bGkKICAgICAgc3RFdnQ6YWN0aW9uPSJwcm9kdWNlZCIKICAgICAgc3RFdnQ6c29mdHdhcmVBZ2VudD0iQWZmaW5pdHkgUGhvdG8gMS4xMC42IgogICAgICBzdEV2dDp3aGVuPSIyMDI1LTAyLTA0VDEzOjI2OjM2LTA1OjAwIi8+CiAgICA8L3JkZjpTZXE+CiAgIDwveG1wTU06SGlzdG9yeT4KICA8L3JkZjpEZXNjcmlwdGlvbj4KIDwvcmRmOlJERj4KPC94OnhtcG1ldGE+Cjw/eHBhY2tldCBlbmQ9InIiPz6QxtZwAAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kb9LQlEUxz9qYfQDAyMaGiSsKcMMpJYGoyyoBjPIatHnr0Dt8Z4R0Rq0CgVRS7+G+gtqDZqDoCiCaK61qKXkdZ4KSuS5nHs+93vvOdx7LljDGSWrN3ghm8troWDAtRBZdNnfsGLDSSe9UUVXZ+YmwtS1rwcsZrzzmLXqn/vXWuIJXQFLk/Coomp54Unh6fW8avKucIeSjsaFz4X7Nbmg8L2px8r8anKqzD8ma+HQGFjbhV2pGo7VsJLWssLyctzZzJpSuY/5ktZEbn5OYo94NzohggRwMcU4Y/gZZERmPx58DMiKOvneUv4sq5KryKyygcYKKdLk6Rd1TaonJCZFT8jIsGH2/29f9eSQr1y9NQCNL4bx0Qv2HSgWDOP72DCKJ2B7hqtcNX/1CIY/RS9UNfchOLbg4rqqxfbgchu6ntSoFi1JNnFrMgnvZ9AWAectNC+Ve1bZ5/QRwpvyVTewfwB9ct6x/AtRCWfcDyqUNQAAAAlwSFlzAAALEwAACxMBAJqcGAAAACRJREFUKJFjPMWAHZjhEGfCIY4TjGogBjDiksAVP4PQD8NBAwBeSgHpmKHwOgAAAABJRU5ErkJggg==",
};
class TextureManager {
    static _textureTypes = new Map();
    static _compiledTextures = new Map();
    static addTextureType(typeId) {
        let type = this._textureTypes.get(typeId);
        if (!type) {
            type = [missingTexture];
            this._textureTypes.set(typeId, type);
        }
        return type;
    }
    static registerTexture(textureData) {
        for (const texture of textureData) {
            const typeId = texture.type || "dve_voxel";
            let type = this.addTextureType(typeId);
            type.push(texture);
        }
    }
    static getTexture(id) {
        const type = this._compiledTextures.get(id);
        if (!type)
            throw new Error(`Compiled texture with id ${id} does not exist`);
        return type;
    }
    static async compiledTextures(props = {}, progress = new _Util_WorkItemProgress_js__WEBPACK_IMPORTED_MODULE_0__.WorkItemProgress()) {
        for (const [type, data] of this._textureTypes) {
            progress.setStatus(`Building Texture Type ${type}`);
            progress.setWorkLoad(data.length);
            const compiled = await (0,_Functions_BuildTextureData_js__WEBPACK_IMPORTED_MODULE_1__.BuildTextureData)({
                type,
                textures: data,
                ...props,
            }, progress);
            this._compiledTextures.set(type, compiled);
        }
    }
    static async createCompactedTextures(baseURL, textureSize) {
        const returnData = [];
        for (const [type, data] of this._textureTypes) {
            returnData.push(await (0,_Functions_CreateCompactedTexture_js__WEBPACK_IMPORTED_MODULE_2__.CreateCompactedTexture)(type, baseURL, textureSize, data));
        }
        return returnData;
    }
    static async readCompactedTexture(data, path) {
        const textures = this._textureTypes.get(data.type);
        await (0,_Functions_ReadCompactedTexture_js__WEBPACK_IMPORTED_MODULE_3__.ReadCompactedTexture)(data, textures, path);
    }
}
TextureManager.addTextureType("dve_item");
TextureManager.addTextureType("dve_voxel");


/***/ },

/***/ "../../packages/vlox/dist/Util/TickInterval.js"
/*!*****************************************************!*\
  !*** ../../packages/vlox/dist/Util/TickInterval.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TickInterval: () => (/* binding */ TickInterval)
/* harmony export */ });
/** # Tick Interval
 * Creates a predictable tick interval.
 */
class TickInterval {
    stopOnError;
    _active = false;
    interval = 1;
    currentTimeout;
    __timeoutFunc;
    constructor(run, interval, stopOnError = true) {
        this.stopOnError = stopOnError;
        if (run)
            this.setOnRun(run);
        if (interval !== undefined)
            this.setInterval(interval);
    }
    setOnRun(run) {
        this.__timeoutFunc = () => {
            if (!this._active)
                return;
            run();
            this.runInterval();
        };
        return this;
    }
    setInterval(interval) {
        this.interval = interval;
        return this;
    }
    runInterval() {
        if (!this._active)
            return;
        this.currentTimeout = setTimeout(this.__timeoutFunc, this.interval);
    }
    start() {
        if (!this._active) {
            this._active = true;
            this.runInterval();
        }
        return this;
    }
    stop() {
        this._active = false;
        if (this.currentTimeout !== undefined)
            clearTimeout(this.currentTimeout);
        this.currentTimeout = undefined;
        return this;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Util/WorkItemProgress.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Util/WorkItemProgress.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorkItemProgress: () => (/* binding */ WorkItemProgress)
/* harmony export */ });
class WorkItemProgress {
    _currentStatus = "";
    _compltedWorkItems = 0;
    _workItems = 0;
    _onUpdate = [];
    _startTask = [];
    _endTask = [];
    _currentTask = "";
    _dispatchUpdate() {
        for (const update of this._onUpdate) {
            update(this._compltedWorkItems / this._workItems, this._currentStatus);
        }
    }
    get compltedWorkItems() {
        return this._compltedWorkItems;
    }
    onStartTask(run) {
        this._startTask.push(run);
    }
    onEndTask(run) {
        this._endTask.push(run);
    }
    startTask(id) {
        this._currentTask = id;
        for (const run of this._startTask) {
            run(id);
        }
    }
    endTask() {
        for (const run of this._endTask) {
            run(this._currentTask);
        }
    }
    setWorkLoad(amount) {
        this._workItems = amount;
        this._compltedWorkItems = 0;
    }
    onUpdate(run) {
        this._onUpdate.push(run);
    }
    completeWorkItems(amount) {
        this._compltedWorkItems += amount;
        this._dispatchUpdate();
    }
    setStatus(status) {
        this._currentStatus = status;
        this._dispatchUpdate();
    }
    wait(time) {
        return new Promise((resolve) => setTimeout(() => resolve(true), time));
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Data/VoxelPropertiesRegister.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Data/VoxelPropertiesRegister.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelPropertiesRegister: () => (/* binding */ VoxelPropertiesRegister)
/* harmony export */ });
class VoxelPropertiesRegister {
    static VoxelProperties = [];
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Effects/VoxelEffect.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Effects/VoxelEffect.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelEffect: () => (/* binding */ VoxelEffect)
/* harmony export */ });
class VoxelEffect {
    mesh;
    constructor(mesh) {
        this.mesh = mesh;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Effects/VoxelEffectRegister.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Effects/VoxelEffectRegister.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelEffectRegister: () => (/* binding */ VoxelEffectRegister)
/* harmony export */ });
class VoxelEffectRegister {
    static _effects = new Map();
    static register(...effects) {
        for (const e of effects) {
            this._effects.set(e.id, e);
        }
    }
    static get(id) {
        const effect = this._effects.get(id);
        if (!effect) {
            throw new Error(`Effect with id ${id} does not exist`);
        }
        return effect;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/BuildLUTs.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/BuildLUTs.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildLUTs: () => (/* binding */ BuildLUTs)
/* harmony export */ });
/* harmony import */ var _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../State/Schema/BinarySchema */ "../../packages/vlox/dist/Voxels/State/Schema/BinarySchema.js");
/* harmony import */ var _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");
/* harmony import */ var _Stats_EngineStats__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Stats/EngineStats */ "../../packages/vlox/dist/Stats/EngineStats.js");
/* harmony import */ var _Geometry_BuildGeometryLUT__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Geometry/BuildGeometryLUT */ "../../packages/vlox/dist/Voxels/Functions/Geometry/BuildGeometryLUT.js");
/* harmony import */ var _State_Reltional_ReltionalStateBuilder__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../State/Reltional/ReltionalStateBuilder */ "../../packages/vlox/dist/Voxels/State/Reltional/ReltionalStateBuilder.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");







function recurse(index, current, result, valuePairs) {
    if (index === valuePairs.length) {
        result.push(current.join(","));
        return;
    }
    const [key, values] = valuePairs[index];
    for (const value of values) {
        current.push(`${key}=${value}`);
        recurse(index + 1, current, result, valuePairs);
        current.pop();
    }
}
function getAllCombinations(valuePairs) {
    const result = [];
    recurse(0, [], result, valuePairs);
    return result;
}
function buildScehmas(voxels, models) {
    const totalModelStates = new Map();
    const totalModelRelationalStates = new Map();
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.register("dve_air");
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[0] = 0;
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelStateMaps[0] = new Map([[0, 0]]);
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelRelationalStateMaps[0] = new Map([[0, 0]]);
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelModMaps[0] = new Map([[0, 0]]);
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelRelationalModMaps[0] = new Map([[0, 0]]);
    //build state schemas
    for (const model of models) {
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.register(model.id);
        const schemaNodes = [];
        for (const schemaNode of model.stateSchema) {
            const node = {
                name: schemaNode.name,
                bitIndex: schemaNode.bitIndex,
                bitSize: schemaNode.bitSize,
            };
            if (schemaNode.values) {
                node.values = schemaNode.values;
            }
            schemaNodes.push(node);
        }
        const stateSchema = new _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__.BinarySchema(schemaNodes);
        _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.state.set(model.id, stateSchema);
        totalModelStates.set(model.id, stateSchema.totalStates());
        //build reltional state schema
        const reltionalSchemaNodes = [];
        let bitIndex = 0;
        for (const schemaNode of model.relationsSchema) {
            const node = {
                name: schemaNode.name,
                bitIndex: bitIndex,
                bitSize: 1,
                values: ["false", "true"],
            };
            bitIndex++;
            reltionalSchemaNodes.push(node);
        }
        const reltionalStateSchema = new _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__.BinarySchema(reltionalSchemaNodes);
        _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.relationalState.set(model.id, reltionalStateSchema);
        totalModelRelationalStates.set(model.id, stateSchema.totalStates());
        const reltionalStateBuilder = new _State_Reltional_ReltionalStateBuilder__WEBPACK_IMPORTED_MODULE_5__.ReltionalStateBuilder(reltionalStateSchema, model.relationsSchema);
        _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.reltionalStateBuilder.set(model.id, reltionalStateBuilder);
    }
    //build mod schemas
    for (const voxel of voxels) {
        const modelData = voxel.properties["dve_model_data"];
        const trueVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.register(voxel.id);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToNameMap.set(voxel.id, voxel.name || voxel.id);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelNametoIdMap.set(voxel.name || voxel.id, voxel.id);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.materialMap[trueVoxelId] = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.getNumberId(voxel.properties["dve_rendered_material"] || "dve_solid");
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.substanceMap[trueVoxelId] = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.substance.getNumberId(voxel.properties["dve_substance"] || "dve_solid");
        if (!modelData)
            continue;
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[trueVoxelId] = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getNumberId(modelData.id);
        //build state schema
        const schemaNodes = [];
        if (modelData.modSchema) {
            for (const schemaNode of modelData.modSchema) {
                const node = {
                    name: schemaNode.name,
                    bitIndex: schemaNode.bitIndex,
                    bitSize: schemaNode.bitSize,
                };
                if (schemaNode.values) {
                    node.values = schemaNode.values;
                }
                schemaNodes.push(node);
            }
        }
        const stateSchema = new _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__.BinarySchema(schemaNodes);
        _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.mod.set(voxel.id, stateSchema);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds +=
            (totalModelStates.get(modelData.id) || 1) *
                (stateSchema.totalStates() || 1);
        //build reltional mod schema
        const reltionalSchemaNodes = [];
        if (modelData.modRelationSchema) {
            let bitIndex = 0;
            for (const schemaNode of modelData.modRelationSchema) {
                const node = {
                    name: schemaNode.name,
                    bitIndex: bitIndex,
                    bitSize: 1,
                    values: ["false", "true"],
                };
                bitIndex++;
                reltionalSchemaNodes.push(node);
            }
        }
        const reltionalStateSchema = new _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__.BinarySchema(reltionalSchemaNodes);
        _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.relationalMod.set(voxel.id, reltionalStateSchema);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalRelationalVoxelIds +=
            (totalModelRelationalStates.get(modelData.id) || 1) *
                (reltionalStateSchema.totalStates() || 1);
        const reltionalModBuilder = new _State_Reltional_ReltionalStateBuilder__WEBPACK_IMPORTED_MODULE_5__.ReltionalStateBuilder(reltionalStateSchema, modelData.modRelationSchema || []);
        _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.reltionalModBuilder.set(voxel.id, reltionalModBuilder);
    }
    _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.buildMaps();
}
function getUint16Buffer(size) {
    if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_6__.EngineSettings.settings.memoryAndCPU.useSharedMemory)
        return new SharedArrayBuffer(size * 2);
    return new ArrayBuffer(size * 2);
}
function buildStatePalette(voxels, models) {
    const modelStateArray = new Map();
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalMods = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.size));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalStates = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.size));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToTrueId = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToState = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToMod = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelRecordStartIndex = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.size));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelRecord = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    for (const model of models) {
        const schema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.state.get(model.id);
        const valuePairs = [];
        for (const node of schema.nodes) {
            valuePairs.push([
                node.name,
                node.valuePalette
                    ? node.valuePalette._palette
                    : new Array(node.bitMask + 1).fill(0).map((_, i) => `${i}`),
            ]);
        }
        const stateStrings = getAllCombinations(valuePairs);
        const statePalette = [];
        for (const state of stateStrings) {
            const value = schema.readString(!state ? "*" : state);
            statePalette.push(value);
        }
        modelStateArray.set(model.id, statePalette);
        const stateMap = new Map();
        for (let i = 0; i < statePalette.length; i++) {
            stateMap.set(statePalette[i], i);
        }
        const modelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getNumberId(model.id);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelStateMaps[modelId] = stateMap;
    }
    let voxelIdCount = 1;
    let voxelRecordStateIndex = 0;
    for (const voxel of voxels) {
        const modelData = voxel.properties["dve_model_data"];
        if (!modelData)
            continue;
        const schema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.mod.get(voxel.id);
        const valuePairs = [];
        if (schema) {
            for (const node of schema.nodes) {
                valuePairs.push([
                    node.name,
                    node.valuePalette
                        ? node.valuePalette._palette
                        : new Array(node.bitMask + 1).fill(0).map((_, i) => `${i}`),
                ]);
            }
        }
        const stateStrings = getAllCombinations(valuePairs);
        const modPalette = [];
        if (valuePairs.length && schema) {
            for (const state of stateStrings) {
                const value = schema.readString(!state ? "*" : state);
                modPalette.push(value);
            }
        }
        else {
            modPalette.push(0);
        }
        const voxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(voxel.id);
        const modMap = new Map();
        for (let i = 0; i < modPalette.length; i++) {
            modMap.set(modPalette[i], i);
        }
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelModMaps[voxelId] = modMap;
        const statePalette = modelStateArray.get(modelData.id);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalStates[voxelId] = statePalette.length;
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalMods[voxelId] = modPalette.length;
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelRecordStartIndex[voxelId] = voxelRecordStateIndex;
        for (let modIndex = 0; modIndex < modPalette.length; modIndex++) {
            for (let stateIndex = 0; stateIndex < statePalette.length; stateIndex++) {
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToTrueId[voxelIdCount] = voxelId;
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToState[voxelIdCount] = statePalette[stateIndex];
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToMod[voxelIdCount] = modPalette[modIndex];
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelRecord[voxelRecordStateIndex +
                    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getStateIndex(stateIndex, modIndex, statePalette.length)] = voxelIdCount;
                voxelIdCount++;
            }
        }
        voxelRecordStateIndex +=
            (modPalette.length || 1) * (statePalette.length || 1);
    }
    _Stats_EngineStats__WEBPACK_IMPORTED_MODULE_3__.EngineStats.palette.paletteSize = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds;
}
function buildReltionalStatePalette(voxels, models) {
    const modelStateArray = new Map();
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalReltionalMods = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.size));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalReltionalStates = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.size));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelIdToTrueId = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelIdToState = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelIdToMod = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelRecordStartIndex = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.size));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelRecord = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds));
    for (const model of models) {
        const schema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.relationalState.get(model.id);
        const valuePairs = [];
        for (const node of schema.nodes) {
            valuePairs.push([node.name, ["false", "true"]]);
        }
        const stateStrings = getAllCombinations(valuePairs);
        const statePalette = [];
        for (const state of stateStrings) {
            const value = schema.readString(!state ? "*" : state);
            statePalette.push(value);
        }
        modelStateArray.set(model.id, statePalette);
        const stateMap = new Map();
        for (let i = 0; i < statePalette.length; i++) {
            stateMap.set(statePalette[i], i);
        }
        const modelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getNumberId(model.id);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelRelationalStateMaps[modelId] = stateMap;
    }
    let voxelIdCount = 1;
    let voxelRecordStateIndex = 0;
    for (const voxel of voxels) {
        const modelData = voxel.properties["dve_model_data"];
        if (!modelData)
            continue;
        const schema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.relationalMod.get(voxel.id);
        const valuePairs = [];
        if (schema) {
            for (const node of schema.nodes) {
                valuePairs.push([node.name, ["false", "true"]]);
            }
        }
        const stateStrings = getAllCombinations(valuePairs);
        const modPalette = [];
        if (valuePairs.length && schema) {
            for (const state of stateStrings) {
                const value = schema.readString(!state ? "*" : state);
                modPalette.push(value);
            }
        }
        else {
            modPalette.push(0);
        }
        const voxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(voxel.id);
        const modMap = new Map();
        for (let i = 0; i < modPalette.length; i++) {
            modMap.set(modPalette[i], i);
        }
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelRelationalModMaps[voxelId] = modMap;
        const statePalette = modelStateArray.get(modelData.id);
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalReltionalStates[voxelId] = statePalette.length;
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalReltionalMods[voxelId] = modPalette.length;
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelRecordStartIndex[voxelId] = voxelRecordStateIndex;
        for (let modIndex = 0; modIndex < modPalette.length; modIndex++) {
            for (let stateIndex = 0; stateIndex < statePalette.length; stateIndex++) {
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelIdToTrueId[voxelIdCount] = voxelId;
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelIdToState[voxelIdCount] =
                    statePalette[stateIndex];
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelIdToMod[voxelIdCount] = modPalette[modIndex];
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.relationalVoxelRecord[voxelRecordStateIndex +
                    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getStateIndex(stateIndex, modIndex, statePalette.length)] = voxelIdCount;
                voxelIdCount++;
            }
        }
        voxelRecordStateIndex +=
            (modPalette.length || 1) * (statePalette.length || 1);
    }
    _Stats_EngineStats__WEBPACK_IMPORTED_MODULE_3__.EngineStats.palette.reltionalPaletteSize = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalRelationalVoxelIds;
}
function BuildLUTs(materials, substances, voxels, geometry, models) {
    for (const material of materials) {
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.register(material.id);
    }
    for (const substance of substances) {
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.substance.register(substance.id);
    }
    buildScehmas(voxels, models);
    buildStatePalette(voxels, models);
    buildReltionalStatePalette(voxels, models);
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalCombinedIds =
        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds * _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalRelationalVoxelIds;
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.geometryIndex = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalCombinedIds));
    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.geometryInputsIndex = new Uint16Array(getUint16Buffer(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalCombinedIds));
    const { finalModelStateMap, finalModelConditionalMap, finalVoxelStateInputMap, finalVoxelConditionalInputMap, } = (0,_Geometry_BuildGeometryLUT__WEBPACK_IMPORTED_MODULE_4__.BuildGeomeetryLUT)(voxels, geometry, models);
    for (const voxel of voxels) {
        const voxelModelData = voxel.properties["dve_model_data"];
        if (!voxelModelData)
            continue;
        const trueVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(voxel.id);
        const modelStateMap = finalModelStateMap.get(voxelModelData.id);
        const modelConditonalMap = finalModelConditionalMap.get(voxelModelData.id);
        const stateSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.state.get(voxelModelData.id);
        const reltionalStateSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.relationalState.get(voxelModelData.id);
        const modSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.mod.get(voxel.id);
        const reltionalModSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.relationalMod.get(voxel.id);
        const inputs = finalVoxelStateInputMap.get(voxel.id);
        const conditonalInputs = finalVoxelConditionalInputMap.get(voxel.id);
        for (const modKey in voxelModelData.inputs) {
            const [modString, modReltionalString] = modKey.split("|");
            const modValue = modSchema ? modSchema.readString(modString) : 0;
            const reltionalModValue = modReltionalString && reltionalModSchema
                ? reltionalModSchema.readString(modReltionalString)
                : 0;
            for (const stateKey in modelStateMap) {
                const [stateString, reltionalString] = stateKey.split("|");
                const stateValue = stateSchema
                    ? stateSchema.readString(stateString)
                    : 0;
                const reltionalStateValue = reltionalString && reltionalStateSchema
                    ? reltionalStateSchema.readString(reltionalString)
                    : 0;
                const voxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getVoxelId(trueVoxelId, stateValue, modValue);
                const reltionalVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getReltionalVoxelId(trueVoxelId, reltionalStateValue, reltionalModValue);
                const totalReltionalStates = reltionalStateSchema
                    ? Math.pow(2, reltionalStateSchema.nodes.length)
                    : 0;
                if (!totalReltionalStates) {
                    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.geometryIndex[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getStateIndex(voxelId, reltionalVoxelId, _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds)] = modelStateMap[stateKey];
                    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.geometryInputsIndex[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getStateIndex(voxelId, reltionalVoxelId, _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds)] = inputs[modKey][stateKey];
                }
                else {
                    const baseReltionalVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getReltionalVoxelId(trueVoxelId, 0, 0);
                    for (let i = baseReltionalVoxelId; i < baseReltionalVoxelId + totalReltionalStates; i++) {
                        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.geometryIndex[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getStateIndex(voxelId, i, _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds)] = modelStateMap[stateKey];
                        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.geometryInputsIndex[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getStateIndex(voxelId, i, _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.totalVoxelIds)] = inputs[modKey][stateKey];
                    }
                }
            }
            for (const stateKey in modelConditonalMap) {
                const [stateString, reltionalString] = stateKey.split("|");
                const stateValue = stateSchema
                    ? stateSchema.readString(stateString)
                    : 0;
                const reltionalStateValue = reltionalString && reltionalStateSchema
                    ? reltionalStateSchema.readString(reltionalString)
                    : 0;
                const geoId = modelConditonalMap[stateKey];
                const voxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getVoxelId(trueVoxelId, stateValue, modValue);
                const reltionalVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getReltionalVoxelId(trueVoxelId, reltionalStateValue, reltionalModValue);
                const totalReltionalStates = reltionalStateSchema
                    ? Math.pow(2, reltionalStateSchema.nodes.length)
                    : 0;
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.conditionalGeometryInputIndex[geoId] ??= [];
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.conditionalGeometryInputIndex[geoId][voxelId] ??= [];
                if (!totalReltionalStates) {
                    _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.conditionalGeometryInputIndex[geoId][voxelId][reltionalVoxelId] = conditonalInputs[modKey][stateKey];
                }
                else {
                    const baseReltionalVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getReltionalVoxelId(trueVoxelId, 0, 0);
                    for (let i = baseReltionalVoxelId; i < baseReltionalVoxelId + totalReltionalStates; i++) {
                        _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.conditionalGeometryInputIndex[geoId][voxelId][i] =
                            conditonalInputs[modKey][stateKey];
                    }
                }
            }
        }
        for (const stateKey in modelConditonalMap) {
            const [stateString, reltionalString] = stateKey.split("|");
            const stateValue = stateSchema ? stateSchema.readString(stateString) : 0;
            const totalReltionalStates = reltionalStateSchema
                ? Math.pow(2, reltionalStateSchema.nodes.length) *
                    (reltionalModSchema
                        ? Math.pow(2, reltionalModSchema.nodes.length)
                        : 1)
                : 0;
            const enabledArray = new Array(totalReltionalStates || 1).fill(true);
            if (reltionalStateSchema) {
                const reltionalNodes = ((reltionalString ? reltionalString.split(",") : []).map((v) => v.split("=")));
                for (let i = 0; i < totalReltionalStates; i++) {
                    reltionalStateSchema.startEncoding(i);
                    for (const [key, value] of reltionalNodes) {
                        if (reltionalStateSchema.getValue(key) !== value) {
                            enabledArray[i] = false;
                        }
                    }
                }
            }
            const modelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getNumberId(voxelModelData.id);
            _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.conditionalGeometryIndex[modelId] ??= [];
            _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.conditionalGeometryIndex[modelId].push([
                modelConditonalMap[stateKey],
                stateValue,
                enabledArray,
            ]);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/BuildTagData.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/BuildTagData.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildTagAndPaletteData: () => (/* binding */ BuildTagAndPaletteData)
/* harmony export */ });
/* harmony import */ var _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Data_VoxelPropertiesRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Data/VoxelPropertiesRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelPropertiesRegister.js");
/* harmony import */ var _Voxels_Interaction_Placing_VoxelPlacingStrategyRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Voxels/Interaction/Placing/VoxelPlacingStrategyRegister */ "../../packages/vlox/dist/Voxels/Interaction/Placing/VoxelPlacingStrategyRegister.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");




function BuildTagAndPaletteData(props) {
    const logic = {};
    const models = new Map(props.models.map((_) => [_.id, _]));
    for (const voxel of props.voxels) {
        const tags = {};
        const voxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIds.getNumberId(voxel.id);
        _Data_VoxelPropertiesRegister__WEBPACK_IMPORTED_MODULE_1__.VoxelPropertiesRegister.VoxelProperties[voxelId] = voxel.properties;
        if (voxel.properties["dve_model_data"]) {
            tags["dve_model_id"] = voxel.properties["dve_model_data"].id;
            const model = models.get(tags["dve_model_id"]);
            if (model) {
                if (model?.properties) {
                    for (const tagId in model.properties) {
                        voxel.properties[tagId] = model.properties[tagId];
                    }
                }
            }
        }
        if (voxel.properties["dve_placing_strategy"]) {
            _Voxels_Interaction_Placing_VoxelPlacingStrategyRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelPlacingStrategyRegister.register(voxel.id, voxel.properties["dve_placing_strategy"]);
        }
        if (voxel.properties["dve_logic_data"]) {
            logic[voxel.id] = voxel.properties["dve_logic_data"];
        }
        for (const tag of _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.IncludedVoxelTags) {
            if (voxel.properties[tag] === undefined) {
                tags[tag] = _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.VoxelTagDefaults[tag] ?? false;
                continue;
            }
            if (props?.voxelsOverrides?.[tag]) {
                tags[tag] = props.voxelsOverrides[tag](voxel.properties[tag]);
                continue;
            }
            tags[tag] = voxel.properties[tag];
        }
        _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.VoxelTags[voxelId] = tags;
    }
    for (const substance of props.substances) {
        const tags = {};
        const substanceId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.substance.getNumberId(substance.id);
        for (const tag of _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.IncludedSubstnacesTags) {
            if (substance.properties[tag] === undefined) {
                tags[tag] =
                    _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.SubstanceTagDefaults[tag] || false;
                continue;
            }
            if (props?.substancesOverrides?.[tag]) {
                tags[tag] = props.substancesOverrides[tag](substance.properties[tag]);
                continue;
            }
            tags[tag] = substance.properties[tag];
        }
        _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.SubstanceTags[substanceId] = tags;
    }
    return {
        logic,
        tags: _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.VoxelTags,
        substanceTags: _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.SubstanceTags,
    };
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/BuildGeometryLUT.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/BuildGeometryLUT.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildGeomeetryLUT: () => (/* binding */ BuildGeomeetryLUT)
/* harmony export */ });
/* harmony import */ var _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Util/StringPalette */ "../../packages/vlox/dist/Util/StringPalette.js");
/* harmony import */ var _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");
/* harmony import */ var _Inputs_BuldInputs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Inputs/BuldInputs */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuldInputs.js");
/* harmony import */ var _Compile_BuildCompiled__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Compile/BuildCompiled */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiled.js");
/* harmony import */ var _Rules_BuildRules__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Rules/BuildRules */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/BuildRules.js");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../Math */ "../../packages/vlox/dist/Math/index.js");






const getGeometryLinkId = (node) => {
    return `${node.geometryId}${node.cullingProcedure ? JSON.stringify(node.cullingProcedure) : " "}${node.position ? `-p${node.position.toString()}` : ""}${node.rotation ? `-r${node.rotation.toString()}` : ""}${node.scale ? `-s${node.scale.toString()}` : ""}${node.flip ? `-f${node.flip.toString()}` : ""}`.trim();
};
const getVoxelModelInputId = (data) => {
    let baseId = `${data.geoNodeId}-${data.modelId}`;
    const modelInputKeys = Object.keys(data.modelInputs).sort();
    for (const key of modelInputKeys) {
        baseId += `${key}-${JSON.stringify(data.modelInputs[key])}`;
    }
    const voxelInputKeys = Object.keys(data.voxelInputs).sort();
    for (const key of voxelInputKeys) {
        baseId += `${key}-${JSON.stringify(data.voxelInputs[key])}`;
    }
    return baseId;
};
function BuildGeomeetryLUT(voxels, geomtries, models) {
    const geometryMap = new Map();
    for (const geometry of geomtries) {
        geometryMap.set(geometry.id, geometry);
        const divisor = geometry.divisor;
        for (const node of geometry.nodes) {
            if (node.type == "box") {
                let d = node.divisor ? node.divisor : divisor;
                if (!d)
                    continue;
                node.points[0][0] /= d[0];
                node.points[0][1] /= d[1];
                node.points[0][2] /= d[2];
                node.points[1][0] /= d[0];
                node.points[1][1] /= d[1];
                node.points[1][2] /= d[2];
                for (const faceName of _Math__WEBPACK_IMPORTED_MODULE_5__.VoxelFaceNameArray) {
                    const data = node.faces[faceName];
                    if (Array.isArray(data.uv)) {
                        data.uv[0] /= d[0];
                        data.uv[1] /= d[1];
                        data.uv[2] /= d[0];
                        data.uv[3] /= d[1];
                    }
                }
                if (node.divisor)
                    node.divisor = undefined;
            }
            if (node.type == "quad") {
                let d = node.divisor ? node.divisor : divisor;
                if (!d)
                    continue;
                for (let i = 0; i < 4; i++) {
                    const point = node.points[i];
                    point[0] /= d[0];
                    point[1] /= d[1];
                    point[2] /= d[2];
                }
                if (Array.isArray(node.uv)) {
                    if (Array.isArray(node.uv[0])) {
                        let uvs = node.uv;
                        for (let i = 0; i < node.uv.length; i++) {
                            uvs[i][0] /= d[0];
                            uvs[i][1] /= d[1];
                        }
                    }
                    else {
                        let uvs = node.uv;
                        uvs[0] /= d[0];
                        uvs[1] /= d[1];
                        uvs[2] /= d[0];
                        uvs[3] /= d[1];
                    }
                }
                if (node.divisor)
                    node.divisor = undefined;
            }
            if (node.type == "triangle") {
                let d = node.divisor ? node.divisor : divisor;
                if (!d)
                    continue;
                for (let i = 0; i < 4; i++) {
                    const point = node.points[i];
                    point[0] /= d[0];
                    point[1] /= d[1];
                    point[2] /= d[2];
                }
                if (Array.isArray(node.uv)) {
                    if (Array.isArray(node.uv[0])) {
                        let uvs = node.uv;
                        for (let i = 0; i < node.uv.length; i++) {
                            uvs[i][0] /= d[0];
                            uvs[i][1] /= d[1];
                        }
                    }
                }
                if (node.divisor)
                    node.divisor = undefined;
            }
            if (geometry.divisor)
                geometry.divisor = undefined;
        }
    }
    const modelMap = new Map();
    for (const model of models) {
        modelMap.set(model.id, model);
        for (const stateKey in model.stateNodes) {
            const nodes = model.stateNodes[stateKey];
            for (const node of nodes) {
                let d = node.divisor ? node.divisor : model.divisor;
                if (!d)
                    continue;
                if (node.position) {
                    node.position[0] /= d[0];
                    node.position[1] /= d[1];
                    node.position[2] /= d[2];
                }
            }
        }
        for (const stateKey in model.conditonalNodes) {
            const nodes = model.conditonalNodes[stateKey];
            for (const node of nodes) {
                let d = node.divisor ? node.divisor : model.divisor;
                if (!d)
                    continue;
                if (node.position) {
                    node.position[0] /= d[0];
                    node.position[1] /= d[1];
                    node.position[2] /= d[2];
                }
            }
        }
    }
    const modelsProcessed = new Set();
    const modelStateMap = new Map();
    const modelConditionalMap = new Map();
    const geometryLinkRecord = [];
    const geometryLinkPalette = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    const rulelessIndex = [];
    const inputMap = new Map();
    const conditionalInputMap = new Map();
    const cullingProcedures = [
        {
            type: "default",
        },
        {
            type: "none",
        },
        {
            type: "transparent",
        },
    ];
    const cullProcedurePalette = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    for (const procedure of cullingProcedures) {
        cullProcedurePalette.register(procedure.type);
    }
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryCullingProcedures = cullingProcedures;
    for (const voxel of voxels) {
        const voxelModelData = voxel.properties["dve_model_data"];
        if (!voxelModelData)
            continue;
        const model = modelMap.get(voxelModelData.id);
        if (!modelsProcessed.has(voxelModelData.id)) {
            modelsProcessed.add(voxelModelData.id);
            const stateNodes = {};
            for (const state in model.stateNodes) {
                const nodes = model.stateNodes[state];
                const nodeIds = [];
                for (const node of nodes) {
                    const getLinkId = getGeometryLinkId(node);
                    const getLinkPaletteId = geometryLinkPalette.register(getLinkId);
                    geometryLinkRecord[getLinkPaletteId] = node;
                    nodeIds.push(getLinkPaletteId);
                    const cullingProcedure = node.cullingProcedure
                        ? node.cullingProcedure
                        : geometryMap.get(node.geometryId)?.cullingProcedure ||
                            cullingProcedures[0];
                    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryCullingProceduresIndex[getLinkPaletteId] =
                        cullProcedurePalette.getNumberId(cullingProcedure.type);
                    if (geometryMap.get(node.geometryId)?.doNotBuildRules) {
                        rulelessIndex[getLinkPaletteId] = true;
                    }
                    else {
                        rulelessIndex[getLinkPaletteId] = false;
                    }
                }
                nodeIds.sort();
                stateNodes[state] = nodeIds;
            }
            modelStateMap.set(model.id, stateNodes);
            const conditionalStateNodes = {};
            for (const state in model.conditonalNodes) {
                const nodes = model.conditonalNodes[state];
                const nodeIds = [];
                for (const node of nodes) {
                    const getLinkId = getGeometryLinkId(node);
                    const getLinkPaletteId = geometryLinkPalette.register(getLinkId);
                    geometryLinkRecord[getLinkPaletteId] = node;
                    nodeIds.push(getLinkPaletteId);
                    const cullingProcedure = node.cullingProcedure
                        ? node.cullingProcedure
                        : geometryMap.get(node.geometryId)?.cullingProcedure ||
                            cullingProcedures[0];
                    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryCullingProceduresIndex[getLinkPaletteId] =
                        cullProcedurePalette.getNumberId(cullingProcedure.type);
                    if (geometryMap.get(node.geometryId)?.doNotBuildRules) {
                        rulelessIndex[getLinkPaletteId] = true;
                    }
                    else {
                        rulelessIndex[getLinkPaletteId] = false;
                    }
                }
                nodeIds.sort();
                conditionalStateNodes[state] = nodeIds;
            }
            modelConditionalMap.set(model.id, conditionalStateNodes);
        }
        const voxelInputStates = {};
        const conditonalVoxelInputStates = {};
        for (const mod in voxelModelData.inputs) {
            const voxelInputs = voxelModelData.inputs[mod];
            const voxelStateInputs = {};
            for (const state in model.stateNodes) {
                const nodes = model.stateNodes[state];
                const inputs = [];
                for (const node of nodes) {
                    const getLinkId = getGeometryLinkId(node);
                    const getLinkPaletteId = geometryLinkPalette.getNumberId(getLinkId);
                    inputs.push({
                        geoNodeId: getLinkPaletteId,
                        modelId: model.id,
                        geometryId: node.geometryId,
                        voxelInputs: voxelInputs,
                        modelInputs: node.inputs,
                    });
                }
                voxelStateInputs[state] = inputs;
            }
            voxelInputStates[mod] = voxelStateInputs;
            const conditonalVoxelStateInputs = {};
            for (const state in model.conditonalNodes) {
                const nodes = model.conditonalNodes[state];
                const inputs = [];
                for (const node of nodes) {
                    const getLinkId = getGeometryLinkId(node);
                    const getLinkPaletteId = geometryLinkPalette.getNumberId(getLinkId);
                    inputs.push({
                        geoNodeId: getLinkPaletteId,
                        modelId: model.id,
                        geometryId: node.geometryId,
                        voxelInputs: voxelInputs,
                        modelInputs: node.inputs,
                    });
                }
                conditonalVoxelStateInputs[state] = inputs;
            }
            conditonalVoxelInputStates[mod] = conditonalVoxelStateInputs;
        }
        inputMap.set(voxel.id, voxelInputStates);
        conditionalInputMap.set(voxel.id, conditonalVoxelInputStates);
    }
    //build final
    const finalModelStateMap = new Map();
    const finalModelConditionalMap = new Map();
    const geometryIndex = [];
    const finalGeometryPalette = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    for (const [model, values] of modelStateMap) {
        const finalStateMap = {};
        for (const state in values) {
            const geoIds = values[state];
            const geoIdsString = geoIds.toString();
            const geoFinalId = finalGeometryPalette.register(geoIdsString);
            geometryIndex[geoFinalId] = geoIds;
            finalStateMap[state] = geoFinalId;
        }
        finalModelStateMap.set(model, finalStateMap);
    }
    for (const [model, values] of modelConditionalMap) {
        const finalStateMap = {};
        for (const state in values) {
            const geoIds = values[state];
            const geoIdsString = geoIds.toString();
            const geoFinalId = finalGeometryPalette.register(geoIdsString);
            geometryIndex[geoFinalId] = geoIds;
            finalStateMap[state] = geoFinalId;
        }
        finalModelConditionalMap.set(model, finalStateMap);
    }
    //prepare to build final inputs
    const preFinalVoxelStateInputMap = new Map();
    const preFinalVoxelConditionalInputMap = new Map();
    const inputRecord = [];
    const finalGeometryInputPalette = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    for (const [voxel, inputs] of inputMap) {
        const finalInputs = {};
        for (const mod in inputs) {
            finalInputs[mod] = {};
            const states = inputs[mod];
            for (const state in states) {
                const inputs = [];
                const voxelInputs = states[state];
                for (const input of voxelInputs) {
                    const inputId = getVoxelModelInputId(input);
                    const finalInputId = finalGeometryInputPalette.register(inputId);
                    inputs.push(finalInputId);
                    inputRecord[finalInputId] = input;
                }
                inputs.sort();
                finalInputs[mod][state] = inputs;
            }
        }
        preFinalVoxelStateInputMap.set(voxel, finalInputs);
    }
    for (const [voxel, inputs] of conditionalInputMap) {
        const finalInputs = {};
        for (const mod in inputs) {
            finalInputs[mod] = {};
            const states = inputs[mod];
            for (const state in states) {
                const inputs = [];
                const voxelInputs = states[state];
                for (const input of voxelInputs) {
                    const inputId = getVoxelModelInputId(input);
                    const finalInputId = finalGeometryInputPalette.register(inputId);
                    inputs.push(finalInputId);
                    inputRecord[finalInputId] = input;
                }
                inputs.sort();
                finalInputs[mod][state] = inputs;
            }
        }
        preFinalVoxelConditionalInputMap.set(voxel, finalInputs);
    }
    //build final inputs
    const finalVoxelStateInputMap = new Map();
    const finalVoxelConditionalInputMap = new Map();
    const inputIndex = [];
    const finalInputPalette = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    for (const [voxel, inputs] of preFinalVoxelStateInputMap) {
        const finalInputs = {};
        for (const mod in inputs) {
            finalInputs[mod] = {};
            const states = inputs[mod];
            for (const state in states) {
                const inputIds = inputs[mod][state];
                const inputsStringId = inputIds.toString();
                const inputsFinalId = finalInputPalette.register(inputsStringId);
                finalInputs[mod][state] = inputsFinalId;
                inputIndex[inputsFinalId] = inputIds;
            }
        }
        finalVoxelStateInputMap.set(voxel, finalInputs);
    }
    for (const [voxel, inputs] of preFinalVoxelConditionalInputMap) {
        const finalInputs = {};
        for (const mod in inputs) {
            finalInputs[mod] = {};
            const states = inputs[mod];
            for (const state in states) {
                const inputIds = inputs[mod][state];
                const inputsStringId = inputIds.toString();
                const inputsFinalId = finalInputPalette.register(inputsStringId);
                finalInputs[mod][state] = inputsFinalId;
                inputIndex[inputsFinalId] = inputIds;
            }
        }
        finalVoxelConditionalInputMap.set(voxel, finalInputs);
    }
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryIndex = geometryIndex;
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryInputsIndex = inputIndex;
    //Build compiled geometry
    const finalCompiledData = [];
    for (let i = 0; i < geometryLinkRecord.length; i++) {
        const geoLinkData = geometryLinkRecord[i];
        finalCompiledData[i] = (0,_Compile_BuildCompiled__WEBPACK_IMPORTED_MODULE_3__.BuildCompiled)(geoLinkData, geometryMap.get(geoLinkData.geometryId));
    }
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.compiledGeometry = finalCompiledData;
    //Build geometry inputs
    const finalInputData = [];
    for (let i = 0; i < inputRecord.length; i++) {
        const inputs = inputRecord[i];
        const geoLinkData = geometryLinkRecord[inputs.geoNodeId];
        finalInputData[i] = (0,_Inputs_BuldInputs__WEBPACK_IMPORTED_MODULE_2__.BuildInputs)(geoLinkData, inputs, modelMap.get(inputs.modelId), geometryMap.get(inputs.geometryId));
    }
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryInputs = finalInputData;
    //Build Rules
    (0,_Rules_BuildRules__WEBPACK_IMPORTED_MODULE_4__.BuildRules)();
    return {
        finalModelStateMap,
        finalModelConditionalMap,
        finalVoxelStateInputMap,
        finalVoxelConditionalInputMap,
    };
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/CalcFunctions.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/CalcFunctions.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getQuadWeights: () => (/* binding */ getQuadWeights),
/* harmony export */   getVertexWeights: () => (/* binding */ getVertexWeights),
/* harmony export */   mapQuadUvs: () => (/* binding */ mapQuadUvs)
/* harmony export */ });
/* harmony import */ var _Mesher_Geometry_Geometry_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Mesher/Geometry/Geometry.types */ "../../packages/vlox/dist/Mesher/Geometry/Geometry.types.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");


function getInterpolationWeights(x, y, flip = false) {
    x = Math.max(0, Math.min(1, x));
    y = Math.max(0, Math.min(1, y));
    let w1 = (1 - x) * (1 - y); // Weight for v1 = (0, 0)
    let w2 = x * (1 - y); // Weight for v2 = (1, 0)
    let w3 = x * y; // Weight for v3 = (1, 1)
    let w4 = (1 - x) * y; // Weight for v4 = (0, 1)
    return flip ? [w4, w3, w2, w1] : [w3, w4, w1, w2];
}
function getVertexWeights(face, x, y, z) {
    let flip = false;
    let u, v;
    switch (face) {
        case 0 /* VoxelFaces.Up */:
            u = x;
            v = z;
            break;
        case 1 /* VoxelFaces.Down */:
            u = x;
            v = z;
            flip = true;
            break;
        case 2 /* VoxelFaces.North */:
            u = x;
            v = y;
            flip = true;
            break;
        case 3 /* VoxelFaces.South */:
            u = x;
            v = y;
            break;
        case 4 /* VoxelFaces.East */:
            u = z;
            v = y;
            break;
        case 5 /* VoxelFaces.West */:
            u = z;
            v = y;
            flip = true;
            break;
    }
    return getInterpolationWeights(u, v, flip);
}
const getQuadWeights = (quad, direction) => {
    const returnArray = [];
    for (const vertex of _Mesher_Geometry_Geometry_types__WEBPACK_IMPORTED_MODULE_0__.QuadVerticiesArray) {
        const { x, y, z } = quad.positions.vertices[vertex];
        returnArray[vertex] = getVertexWeights(direction, x, y, z);
    }
    return returnArray;
};
const rotationMatrix = new Map();
const mapQuadUvs = (uvs, rotation = 0, transform) => {
    if (transform.lockUVs == true) {
        let rotM = rotationMatrix.get(rotation);
        if (!rotM) {
            rotM = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Matrix2x2Like.Rotation(_amodx_math__WEBPACK_IMPORTED_MODULE_1__.AMath.DegreesToRadians(rotation));
            rotationMatrix.set(rotation, rotM);
        }
        return [
            _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vec2ArrayLike.ApplyMatrix(rotM, [uvs[2], uvs[3]]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vec2ArrayLike.ApplyMatrix(rotM, [uvs[0], uvs[3]]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vec2ArrayLike.ApplyMatrix(rotM, [uvs[0], uvs[1]]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vec2ArrayLike.ApplyMatrix(rotM, [uvs[2], uvs[1]]),
        ];
    }
    let u0 = uvs[0];
    let v0 = uvs[1];
    let u1 = uvs[2];
    let v1 = uvs[3];
    if (transform.flip) {
        if (transform.flip[0] === 1) {
            [u0, u1] = [u1, u0];
        }
        if (transform.flip[1] === 1) {
            [v0, v1] = [v1, v0];
        }
    }
    let quadUVs = [
        [u1, v1],
        [u0, v1],
        [u0, v0],
        [u1, v0],
    ];
    if (rotation !== 0) {
        let rotM = rotationMatrix.get(rotation);
        if (!rotM) {
            rotM = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Matrix2x2Like.Rotation(_amodx_math__WEBPACK_IMPORTED_MODULE_1__.AMath.DegreesToRadians(rotation));
            rotationMatrix.set(rotation, rotM);
        }
        const centerU = (u0 + u1) / 2;
        const centerV = (v0 + v1) / 2;
        quadUVs = quadUVs.map(([u, v]) => {
            let x = u - centerU;
            let y = v - centerV;
            [x, y] = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vec2ArrayLike.ApplyMatrix(rotM, [x, y]);
            x += centerU;
            y += centerV;
            return [x, y];
        });
    }
    return quadUVs;
};


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiled.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiled.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildCompiled: () => (/* binding */ BuildCompiled)
/* harmony export */ });
/* harmony import */ var _BuildCompiledBox__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BuildCompiledBox */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledBox.js");
/* harmony import */ var _BuildCompiledQuad__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BuildCompiledQuad */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledQuad.js");
/* harmony import */ var _BuildCompiledTri__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BuildCompiledTri */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledTri.js");



function BuildCompiled(geoLink, geometry) {
    const buildRules = geometry.doNotBuildRules !== true;
    const compiled = [];
    for (const node of geometry.nodes) {
        if (node.type == "box") {
            compiled.push(...(0,_BuildCompiledBox__WEBPACK_IMPORTED_MODULE_0__.BuildCompiledBox)(buildRules, node, geoLink));
        }
        if (node.type == "quad") {
            compiled.push((0,_BuildCompiledQuad__WEBPACK_IMPORTED_MODULE_1__.BuildCompiledQuad)(buildRules, node.points, geoLink));
        }
        if (node.type == "triangle") {
            compiled.push((0,_BuildCompiledTri__WEBPACK_IMPORTED_MODULE_2__.BuildCompiledTri)(buildRules, node.points, geoLink));
        }
        if (node.type == "custom") {
            compiled.push({
                type: "custom",
                id: node.id,
            });
        }
    }
    return compiled;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledBox.js"
/*!**************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledBox.js ***!
  \**************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildCompiledBox: () => (/* binding */ BuildCompiledBox)
/* harmony export */ });
/* harmony import */ var _Mesher_Geometry_Transform_TransformBox__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Transform/TransformBox */ "../../packages/vlox/dist/Mesher/Geometry/Transform/TransformBox.js");
/* harmony import */ var _BuildCompiledQuad__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BuildCompiledQuad */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledQuad.js");
/* harmony import */ var _Mesher_Geometry_Shapes_Box__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Shapes/Box */ "../../packages/vlox/dist/Mesher/Geometry/Shapes/Box.js");



function BuildCompiledBox(buildRules, data, transform) {
    const box = _Mesher_Geometry_Shapes_Box__WEBPACK_IMPORTED_MODULE_2__.Box.Create(data.points);
    (0,_Mesher_Geometry_Transform_TransformBox__WEBPACK_IMPORTED_MODULE_0__.TransformBox)(box, transform);
    const blankTransform = {};
    const compiled = [];
    for (let i = 0; i < 6; i++) {
        compiled.push((0,_BuildCompiledQuad__WEBPACK_IMPORTED_MODULE_1__.BuildCompiledQuad)(buildRules, box.quads[i].positions.toVec3Array(), blankTransform));
    }
    return compiled;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledQuad.js"
/*!***************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledQuad.js ***!
  \***************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildCompiledQuad: () => (/* binding */ BuildCompiledQuad)
/* harmony export */ });
/* harmony import */ var _Mesher_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Primitives/Quad */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js");
/* harmony import */ var _CalcFunctions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../CalcFunctions */ "../../packages/vlox/dist/Voxels/Functions/Geometry/CalcFunctions.js");
/* harmony import */ var _Mesher_Geometry_Transform_TransformQuad__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Transform/TransformQuad */ "../../packages/vlox/dist/Mesher/Geometry/Transform/TransformQuad.js");
/* harmony import */ var _Rules_OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Rules/OcclusionFaceRegister */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFaceRegister.js");
/* harmony import */ var _Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../Math/UtilFunctions */ "../../packages/vlox/dist/Math/UtilFunctions.js");





function BuildCompiledQuad(buildRules, points, transform = {}) {
    const quad = transform
        ? (0,_Mesher_Geometry_Transform_TransformQuad__WEBPACK_IMPORTED_MODULE_2__.TransformQuad)(_Mesher_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(points), transform)
        : _Mesher_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(points);
    const normals = quad.normals.toArray();
    const averageNormal = [0, 0, 0];
    for (let i = 0; i < normals.length; i++) {
        averageNormal[0] += normals[i].x;
        averageNormal[1] += normals[i].y;
        averageNormal[2] += normals[i].z;
    }
    averageNormal[0] /= normals.length;
    averageNormal[1] /= normals.length;
    averageNormal[2] /= normals.length;
    // Normalize the average normal
    const magnitude = Math.sqrt(averageNormal[0] * averageNormal[0] +
        averageNormal[1] * averageNormal[1] +
        averageNormal[2] * averageNormal[2]);
    if (magnitude !== 0) {
        averageNormal[0] /= magnitude;
        averageNormal[1] /= magnitude;
        averageNormal[2] /= magnitude;
    }
    const closestFace = (0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_4__.closestVoxelFace)(averageNormal);
    const weights = (0,_CalcFunctions__WEBPACK_IMPORTED_MODULE_1__.getQuadWeights)(quad, closestFace);
    const positions = quad.positions.toVec3Array();
    return {
        type: "quad",
        positions,
        weights,
        closestFace,
        trueFaceIndex: buildRules
            ? _Rules_OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_3__.OcclusionFaceRegister.getQuadId(quad)
            : undefined,
    };
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledTri.js"
/*!**************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Compile/BuildCompiledTri.js ***!
  \**************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildCompiledTri: () => (/* binding */ BuildCompiledTri)
/* harmony export */ });
/* harmony import */ var _Mesher_Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Primitives/Triangle */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js");
/* harmony import */ var _CalcFunctions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../CalcFunctions */ "../../packages/vlox/dist/Voxels/Functions/Geometry/CalcFunctions.js");
/* harmony import */ var _Mesher_Geometry_Transform_TransformTriangle__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Transform/TransformTriangle */ "../../packages/vlox/dist/Mesher/Geometry/Transform/TransformTriangle.js");
/* harmony import */ var _Rules_OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Rules/OcclusionFaceRegister */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFaceRegister.js");
/* harmony import */ var _Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../Math/UtilFunctions */ "../../packages/vlox/dist/Math/UtilFunctions.js");





function BuildCompiledTri(buildRules, points, transform) {
    const triangle = transform
        ? (0,_Mesher_Geometry_Transform_TransformTriangle__WEBPACK_IMPORTED_MODULE_2__.TransformTriangle)(_Mesher_Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_0__.Triangle.Create(points), transform)
        : _Mesher_Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_0__.Triangle.Create(points);
    const normals = triangle.normals.toArray();
    const averageNormal = [0, 0, 0];
    for (let i = 0; i < normals.length; i++) {
        averageNormal[0] += normals[i].x;
        averageNormal[1] += normals[i].y;
        averageNormal[2] += normals[i].z;
    }
    averageNormal[0] /= normals.length;
    averageNormal[1] /= normals.length;
    averageNormal[2] /= normals.length;
    // Normalize the average normal
    const magnitude = Math.sqrt(averageNormal[0] * averageNormal[0] +
        averageNormal[1] * averageNormal[1] +
        averageNormal[2] * averageNormal[2]);
    if (magnitude !== 0) {
        averageNormal[0] /= magnitude;
        averageNormal[1] /= magnitude;
        averageNormal[2] /= magnitude;
    }
    const closestFace = (0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_4__.closestVoxelFace)(averageNormal);
    const weights = [];
    const positions = triangle.positions.toVec3Array();
    for (let i = 0; i < positions.length; i++) {
        weights[i] = (0,_CalcFunctions__WEBPACK_IMPORTED_MODULE_1__.getVertexWeights)(closestFace, ...positions[i]);
    }
    return {
        type: "triangle",
        positions,
        weights,
        closestFace,
        trueFaceIndex: buildRules
            ? _Rules_OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_3__.OcclusionFaceRegister.getTriangleId(triangle)
            : undefined,
    };
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BaseFunctions.js"
/*!**********************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BaseFunctions.js ***!
  \**********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cleanArgString: () => (/* binding */ cleanArgString),
/* harmony export */   isArgString: () => (/* binding */ isArgString),
/* harmony export */   processTexture: () => (/* binding */ processTexture)
/* harmony export */ });
/* harmony import */ var _Textures_TextureManager__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Textures/TextureManager */ "../../packages/vlox/dist/Textures/TextureManager.js");

function isArgString(data) {
    if (typeof data !== "string")
        return false;
    return data[0] == "@";
}
function cleanArgString(data) {
    return data.replace("@", "");
}
function processTexture(data) {
    if (typeof data == "string")
        return _Textures_TextureManager__WEBPACK_IMPORTED_MODULE_0__.TextureManager.getTexture("dve_voxel").getTextureIndex(data);
    if (!data)
        throw new Error(`Bad data passed into processTexture`);
    if (typeof data.texture == "string") {
        data.texture = _Textures_TextureManager__WEBPACK_IMPORTED_MODULE_0__.TextureManager.getTexture("dve_voxel").getTextureIndex(data.texture);
    }
    if (data.textureRecrod) {
        for (const key in data.textureRecrod) {
            const value = data.textureRecrod[key];
            if (typeof value == "string") {
                data.textureRecrod[key] =
                    _Textures_TextureManager__WEBPACK_IMPORTED_MODULE_0__.TextureManager.getTexture("dve_voxel").getTextureIndex(value);
            }
        }
    }
    return data;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildBoxInputs.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildBoxInputs.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildBoxInputs: () => (/* binding */ BuildBoxInputs)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Math */ "../../packages/vlox/dist/Math/index.js");
/* harmony import */ var _BuildQuadInputs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BuildQuadInputs */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildQuadInputs.js");


function BuildBoxInputs(args, transform, data, box, model, geometry) {
    for (const quadFace of _Math__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceNameArray) {
        const quad = box.faces[quadFace];
        (0,_BuildQuadInputs__WEBPACK_IMPORTED_MODULE_1__.BuildQuadInputs)(args, transform, data, quad, model, geometry);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildCustomInputs.js"
/*!**************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildCustomInputs.js ***!
  \**************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildCustomInputs: () => (/* binding */ BuildCustomInputs)
/* harmony export */ });
/* harmony import */ var _BaseFunctions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BaseFunctions */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BaseFunctions.js");

function BuildCustomInputs(args, transform, data, custom, model, geometry) {
    const customArgs = {};
    for (const inputKey in custom.inputs) {
        const inputValue = custom.inputs[inputKey];
        if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_0__.isArgString)(inputValue) && typeof inputValue == "string") {
            const geometryArgumentId = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_0__.cleanArgString)(inputValue);
            if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_0__.isArgString)(data.modelInputs[geometryArgumentId]) &&
                typeof inputValue == "string") {
                const modelArgumentId = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_0__.cleanArgString)(inputValue);
                const modelArgument = model.arguments[modelArgumentId];
                const voxelInputValue = data.voxelInputs[modelArgumentId];
                if (modelArgument.type == "texture") {
                    if (typeof voxelInputValue == "string") {
                        customArgs[geometryArgumentId] = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_0__.processTexture)(voxelInputValue);
                        continue;
                    }
                    if (typeof voxelInputValue == "object") {
                        const textureProcedure = voxelInputValue;
                        if (typeof textureProcedure.texture == "string") {
                            textureProcedure.texture = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_0__.processTexture)(textureProcedure.texture);
                        }
                        if (textureProcedure.textureRecrod) {
                            for (const key in textureProcedure.textureRecrod) {
                                textureProcedure.textureRecrod[key] = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_0__.processTexture)(textureProcedure.textureRecrod[key]);
                            }
                        }
                        customArgs[geometryArgumentId] = textureProcedure;
                    }
                }
                else {
                    customArgs[geometryArgumentId] = voxelInputValue;
                }
            }
        }
        else {
            customArgs[inputKey] = inputValue;
        }
    }
    args.push(customArgs);
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildQuadInputs.js"
/*!************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildQuadInputs.js ***!
  \************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildQuadInputs: () => (/* binding */ BuildQuadInputs)
/* harmony export */ });
/* harmony import */ var _Mesher_Voxels_Models_Nodes_Types_QuadVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Mesher/Voxels/Models/Nodes/Types/QuadVoxelGometryNodeTypes */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/QuadVoxelGometryNodeTypes.js");
/* harmony import */ var _BaseFunctions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BaseFunctions */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BaseFunctions.js");
/* harmony import */ var _CalcFunctions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../CalcFunctions */ "../../packages/vlox/dist/Voxels/Functions/Geometry/CalcFunctions.js");



function BuildQuadInputs(args, transform, data, quad, model, geometry) {
    const ArgIndexes = _Mesher_Voxels_Models_Nodes_Types_QuadVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_0__.QuadVoxelGometryInputs.ArgIndexes;
    const inputs = _Mesher_Voxels_Models_Nodes_Types_QuadVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_0__.QuadVoxelGometryInputs.CreateArgs();
    let enabled = quad.enabled || true;
    inputs[ArgIndexes.Enabled] = enabled;
    let texture = 0;
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(quad.texture)) {
        const geometryInputId = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(quad.texture);
        let modelInput = data.modelInputs[geometryInputId];
        if (!modelInput) {
            for (const argKey in data.modelInputs) {
                const arg = geometry.arguments[argKey];
                if (!arg)
                    continue;
                if (arg.type == "arg-list" && arg.arguments.includes(geometryInputId)) {
                    modelInput = data.modelInputs[argKey];
                }
            }
        }
        if (!modelInput)
            throw new Error(`Could not find input for ${quad.texture} on geometry ${geometry.id} model ${model.id}`);
        if (typeof modelInput == "string") {
            const modelInputId = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(modelInput);
            texture = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.processTexture)(data.voxelInputs[modelInputId]);
        }
        if (typeof modelInput == "object") {
            const procedureData = structuredClone(modelInput);
            if (typeof procedureData.texture == "string" &&
                (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(procedureData.texture)) {
                procedureData.texture =
                    data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(procedureData.texture)];
            }
            if (procedureData.textureRecrod) {
                for (const key in procedureData.textureRecrod) {
                    const value = procedureData.textureRecrod[key];
                    if (typeof value == "string" && (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(value)) {
                        procedureData.textureRecrod[key] =
                            data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(value)];
                    }
                }
            }
            texture = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.processTexture)(procedureData);
        }
    }
    inputs[ArgIndexes.Texture] = texture;
    let rotation = 0;
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(quad.rotation) && typeof quad.rotation == "string") {
        const geoInput = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(quad.rotation);
        const modelInput = data.modelInputs[geoInput];
        if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(modelInput) && typeof modelInput == "string") {
            rotation = data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(modelInput)];
        }
        else {
            rotation = modelInput;
        }
    }
    else {
        rotation = quad.rotation;
    }
    inputs[ArgIndexes.Rotation] = rotation ? rotation : 0;
    let doubleSided = false;
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(quad.doubleSided) && typeof quad.doubleSided == "string") {
        const geoInput = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(quad.doubleSided);
        const modelInput = data.modelInputs[geoInput];
        if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(modelInput) && typeof modelInput == "string") {
            doubleSided = data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(modelInput)];
        }
        else {
            doubleSided = modelInput;
        }
    }
    else {
        doubleSided = quad.doubleSided;
    }
    inputs[ArgIndexes.DoubleSided] = doubleSided ? doubleSided : false;
    let quadUVs = [0, 0, 1, 1];
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(quad.uv) && typeof quad.uv == "string") {
        const geoInput = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(quad.uv);
        const modelInput = data.modelInputs[geoInput];
        if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(modelInput) && typeof modelInput == "string") {
            quadUVs = data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(modelInput)];
        }
        else {
            if (!modelInput) {
                const input = geometry.arguments[geoInput];
                if (input.type == "uv") {
                    quadUVs = input.default;
                }
            }
            else {
                quadUVs = modelInput;
            }
        }
    }
    else if (Array.isArray(quad.uv)) {
        quadUVs = quad.uv;
    }
    inputs[ArgIndexes.UVs] = (0,_CalcFunctions__WEBPACK_IMPORTED_MODULE_2__.mapQuadUvs)(quadUVs, inputs[ArgIndexes.Rotation] || 0, transform);
    args.push(inputs);
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildTriangleInputs.js"
/*!****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildTriangleInputs.js ***!
  \****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildTriangleInputs: () => (/* binding */ BuildTriangleInputs)
/* harmony export */ });
/* harmony import */ var _Mesher_Voxels_Models_Nodes_Types_TriangleVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Mesher/Voxels/Models/Nodes/Types/TriangleVoxelGometryNodeTypes */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/TriangleVoxelGometryNodeTypes.js");
/* harmony import */ var _BaseFunctions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BaseFunctions */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BaseFunctions.js");


function BuildTriangleInputs(args, transform, data, tri, model, geometry) {
    const ArgIndexes = _Mesher_Voxels_Models_Nodes_Types_TriangleVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_0__.TriangleVoxelGometryInputs.ArgIndexes;
    const inputs = _Mesher_Voxels_Models_Nodes_Types_TriangleVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_0__.TriangleVoxelGometryInputs.CreateArgs();
    inputs[ArgIndexes.Enabled] = true;
    let texture = 0;
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(tri.texture)) {
        const geometryInputId = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(tri.texture);
        let modelInput = data.modelInputs[geometryInputId];
        if (!modelInput) {
            for (const argKey in data.modelInputs) {
                const arg = geometry.arguments[argKey];
                if (!arg)
                    continue;
                if (arg.type == "arg-list" && arg.arguments.includes(geometryInputId)) {
                    modelInput = data.modelInputs[argKey];
                }
            }
        }
        if (!modelInput)
            throw new Error(`Could not find input for ${tri.texture} on geometry ${geometry.id} model ${model.id}`);
        if (typeof modelInput == "string") {
            const modelInputId = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(tri.texture);
            texture = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.processTexture)(data.voxelInputs[modelInputId]);
        }
        if (typeof modelInput == "object") {
            const procedureData = structuredClone(modelInput);
            if (typeof procedureData.texture == "string" &&
                (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(procedureData.texture)) {
                procedureData.texture =
                    data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(procedureData.texture)];
            }
            if (procedureData.textureRecrod) {
                for (const key in procedureData.textureRecrod) {
                    const value = procedureData.textureRecrod[key];
                    if (typeof value == "string" && (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(value)) {
                        procedureData.textureRecrod[key] =
                            data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(value)];
                    }
                }
            }
            texture = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.processTexture)(procedureData);
        }
    }
    inputs[ArgIndexes.Texture] = texture;
    let rotation = 0;
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(tri.rotation) && typeof tri.rotation == "string") {
        const geoInput = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(tri.rotation);
        const modelInput = data.modelInputs[geoInput];
        if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(modelInput) && typeof modelInput == "string") {
            rotation = data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(modelInput)];
        }
        else {
            rotation = modelInput;
        }
    }
    else {
        rotation = tri.rotation;
    }
    inputs[ArgIndexes.Rotation] = rotation;
    let doubleSided = false;
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(tri.doubleSided) && typeof tri.doubleSided == "string") {
        const geoInput = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(tri.doubleSided);
        const modelInput = data.modelInputs[geoInput];
        if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(modelInput) && typeof modelInput == "string") {
            doubleSided = data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(modelInput)];
        }
        else {
            doubleSided = modelInput;
        }
    }
    else {
        doubleSided = tri.doubleSided;
    }
    inputs[ArgIndexes.DoubleSided] = doubleSided;
    let uvs = inputs[ArgIndexes.UVs];
    if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(tri.uv) && typeof tri.uv == "string") {
        const geoInput = (0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(tri.uv);
        const modelInput = data.modelInputs[geoInput];
        if ((0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.isArgString)(modelInput) && typeof modelInput == "string") {
            uvs = data.voxelInputs[(0,_BaseFunctions__WEBPACK_IMPORTED_MODULE_1__.cleanArgString)(modelInput)];
        }
        else {
            if (!modelInput) {
                const input = geometry.arguments[geoInput];
                if (input.type == "uv") {
                    uvs = input.default;
                }
            }
            else {
                uvs = modelInput;
            }
        }
    }
    else if (Array.isArray(tri.uv)) {
        uvs = tri.uv;
    }
    inputs[ArgIndexes.UVs] = uvs;
    /**@TODO updae the tri uvs if it is rotated or transformed */
    if (inputs[ArgIndexes.Rotation]) {
    }
    args.push(inputs);
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuldInputs.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuldInputs.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildInputs: () => (/* binding */ BuildInputs)
/* harmony export */ });
/* harmony import */ var _BuildQuadInputs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BuildQuadInputs */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildQuadInputs.js");
/* harmony import */ var _BuildBoxInputs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BuildBoxInputs */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildBoxInputs.js");
/* harmony import */ var _BuildTriangleInputs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BuildTriangleInputs */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildTriangleInputs.js");
/* harmony import */ var _BuildCustomInputs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BuildCustomInputs */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Inputs/BuildCustomInputs.js");




function BuildInputs(link, data, model, geometry) {
    const args = [];
    for (const node of geometry.nodes) {
        if (node.type == "box") {
            (0,_BuildBoxInputs__WEBPACK_IMPORTED_MODULE_1__.BuildBoxInputs)(args, link, data, node, model, geometry);
        }
        if (node.type == "quad") {
            (0,_BuildQuadInputs__WEBPACK_IMPORTED_MODULE_0__.BuildQuadInputs)(args, link, data, node, model, geometry);
        }
        if (node.type == "triangle") {
            (0,_BuildTriangleInputs__WEBPACK_IMPORTED_MODULE_2__.BuildTriangleInputs)(args, link, data, node, model, geometry);
        }
        if (node.type == "custom") {
            (0,_BuildCustomInputs__WEBPACK_IMPORTED_MODULE_3__.BuildCustomInputs)(args, link, data, node, model, geometry);
        }
    }
    return args;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/BuildRules.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/BuildRules.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildRules: () => (/* binding */ BuildRules)
/* harmony export */ });
/* harmony import */ var _Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Geometry/VoxelRelativeCubeIndex */ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./OcclusionFaceRegister */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFaceRegister.js");
/* harmony import */ var _Geometry_AOOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Geometry/AOOcclusionFaceIndex */ "../../packages/vlox/dist/Voxels/Geometry/AOOcclusionFaceIndex.js");
/* harmony import */ var _Geometry_CulledOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../Geometry/CulledOcclusionFaceIndex */ "../../packages/vlox/dist/Voxels/Geometry/CulledOcclusionFaceIndex.js");
/* harmony import */ var _OcclusionQuadFace__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./OcclusionQuadFace */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionQuadFace.js");
/* harmony import */ var _OcclusionTriangleFace__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./OcclusionTriangleFace */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionTriangleFace.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Stats_EngineStats__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../Stats/EngineStats */ "../../packages/vlox/dist/Stats/EngineStats.js");
/* harmony import */ var _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");










class OcculsionBox {
    p1;
    p2;
    p3;
    p4;
    constructor(p1 = [0, 0, 0], p2 = [0, 0, 0], p3 = [0, 0, 0], p4 = [0, 0, 0]) {
        this.p1 = p1;
        this.p2 = p2;
        this.p3 = p3;
        this.p4 = p4;
    }
}
const mainBox = new OcculsionBox();
const size = 0.01;
// Calculate half the size of the box
const halfSize = size / 2;
// Create a small offset to move the box forward
const offset = 0.01;
const boxNormals = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
];
const boxPoints = [mainBox.p1, mainBox.p2, mainBox.p3, mainBox.p4];
const offsetPoint = [0, 0, 0];
const tangent = [0, 0, 0];
const bitangent = [0, 0, 0];
function updateOcculsionBox(point, normal) {
    offsetPoint[0] = point[0] + normal[0] * offset;
    offsetPoint[1] = point[1] + normal[1] * offset;
    offsetPoint[2] = point[2] + normal[2] * offset;
    if (Math.abs(normal[0]) > Math.abs(normal[2])) {
        tangent[0] = -normal[1];
        tangent[1] = normal[0];
        tangent[2] = 0;
    }
    else {
        tangent[0] = 0;
        tangent[1] = -normal[2];
        tangent[2] = normal[1];
    }
    const tangentLength = Math.sqrt(tangent[0] ** 2 + tangent[1] ** 2 + tangent[2] ** 2);
    tangent[0] = tangent[0] / tangentLength;
    tangent[1] = tangent[1] / tangentLength;
    tangent[2] = tangent[2] / tangentLength;
    bitangent[0] = normal[1] * tangent[2] - normal[2] * tangent[1];
    bitangent[1] = normal[2] * tangent[0] - normal[0] * tangent[2];
    bitangent[2] = normal[0] * tangent[1] - normal[1] * tangent[0];
    mainBox.p1[0] =
        offsetPoint[0] - tangent[0] * halfSize - bitangent[0] * halfSize;
    mainBox.p1[1] =
        offsetPoint[1] - tangent[1] * halfSize - bitangent[1] * halfSize;
    mainBox.p1[2] =
        offsetPoint[2] - tangent[2] * halfSize - bitangent[2] * halfSize;
    mainBox.p2[0] =
        offsetPoint[0] + tangent[0] * halfSize - bitangent[0] * halfSize;
    mainBox.p2[1] =
        offsetPoint[1] + tangent[1] * halfSize - bitangent[1] * halfSize;
    mainBox.p2[2] =
        offsetPoint[2] + tangent[2] * halfSize - bitangent[2] * halfSize;
    mainBox.p3[0] =
        offsetPoint[0] + tangent[0] * halfSize + bitangent[0] * halfSize;
    mainBox.p3[1] =
        offsetPoint[1] + tangent[1] * halfSize + bitangent[1] * halfSize;
    mainBox.p3[2] =
        offsetPoint[2] + tangent[2] * halfSize + bitangent[2] * halfSize;
    mainBox.p4[0] =
        offsetPoint[0] - tangent[0] * halfSize + bitangent[0] * halfSize;
    mainBox.p4[1] =
        offsetPoint[1] - tangent[1] * halfSize + bitangent[1] * halfSize;
    mainBox.p4[2] =
        offsetPoint[2] - tangent[2] * halfSize + bitangent[2] * halfSize;
    return mainBox;
}
function projectPointOntoAxis(point, axis) {
    return point[0] * axis[0] + point[1] * axis[1] + point[2] * axis[2];
}
function projectionsOverlap(axis, shape1Points, shape2Points) {
    let min1 = Infinity;
    let max1 = -Infinity;
    let min2 = Infinity;
    let max2 = -Infinity;
    for (const point of shape1Points) {
        const projection = projectPointOntoAxis(point, axis);
        min1 = Math.min(min1, projection);
        max1 = Math.max(max1, projection);
    }
    for (const point of shape2Points) {
        const projection = projectPointOntoAxis(point, axis);
        min2 = Math.min(min2, projection);
        max2 = Math.max(max2, projection);
    }
    return !(max1 < min2 || max2 < min1);
}
function doesBoxIntersectFace(quad) {
    const quadPoints = quad.points;
    const quadNormal = quad.normal;
    if (!projectionsOverlap(quadNormal, quadPoints, boxPoints)) {
        return false;
    }
    for (const boxNormal of boxNormals) {
        if (!projectionsOverlap(boxNormal, quadPoints, boxPoints)) {
            return false;
        }
    }
    return true;
}
function BuildRules() {
    const faceCullMap = [];
    const vertexHitMap = [];
    const cubeIndexSize = _Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_0__.VoxelRelativeCubeIndex.flatIndex.size;
    const totalFaces = _OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_2__.OcclusionFaceRegister.faces.size;
    const geometryPaletteSize = _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__.GeometryLUT.compiledGeometry.length;
    const totalAOReusltsSize = totalFaces * 4 * cubeIndexSize * geometryPaletteSize;
    const aoIndexBufferSize = Math.ceil(totalAOReusltsSize / 8);
    const aoIndex = new _Geometry_AOOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_3__.AOOcclusionFaceIndex({
        buffer: _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.memoryAndCPU.useSharedMemory
            ? new SharedArrayBuffer(aoIndexBufferSize)
            : new ArrayBuffer(aoIndexBufferSize),
        totalFaces,
    });
    const cullIndexResultsSize = totalFaces * cubeIndexSize * geometryPaletteSize;
    const cullIndexBufferSize = Math.ceil(cullIndexResultsSize / 8);
    const cullIndex = new _Geometry_CulledOcclusionFaceIndex__WEBPACK_IMPORTED_MODULE_4__.CulledOcclusionFaceIndex({
        buffer: _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.memoryAndCPU.useSharedMemory
            ? new SharedArrayBuffer(cullIndexBufferSize)
            : new ArrayBuffer(cullIndexBufferSize),
        totalFaces,
    });
    const faces = _OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_2__.OcclusionFaceRegister.faces._palette;
    const currentQuadFace = new _OcclusionQuadFace__WEBPACK_IMPORTED_MODULE_5__.OcclusionQuadFace();
    const currentTriangleFace = new _OcclusionTriangleFace__WEBPACK_IMPORTED_MODULE_6__.OcclusionTriangleFace();
    const otherQuadFace = new _OcclusionQuadFace__WEBPACK_IMPORTED_MODULE_5__.OcclusionQuadFace();
    const otherTriangleFace = new _OcclusionTriangleFace__WEBPACK_IMPORTED_MODULE_6__.OcclusionTriangleFace();
    _Stats_EngineStats__WEBPACK_IMPORTED_MODULE_8__.EngineStats.geometry.faces = faces.length;
    const compiledGeometry = _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__.GeometryLUT.compiledGeometry;
    for (let faceIndex = 0; faceIndex < faces.length; faceIndex++) {
        const faceData = _OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_2__.OcclusionFaceRegister.faceIndex[faceIndex];
        let currentFace;
        if (faceData[0] == 0) {
            currentQuadFace.setPoints(faceData[1]);
            currentFace = currentQuadFace;
        }
        else {
            otherTriangleFace.setPoints(faceData[1]);
            currentFace = otherTriangleFace;
        }
        faceCullMap[faceIndex] = [];
        vertexHitMap[faceIndex] = [];
        const facePoints = currentFace.points;
        const faceNormal = currentFace.normal;
        for (let geometryId = 0; geometryId < compiledGeometry.length; geometryId++) {
            const compiled = compiledGeometry[geometryId];
            if (_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__.GeometryLUT.rulelessIndex[geometryId])
                continue;
            for (const otherGeo of compiled) {
                if (otherGeo.type == "custom" || otherGeo.trueFaceIndex === undefined)
                    continue;
                const otherFaceData = _OcclusionFaceRegister__WEBPACK_IMPORTED_MODULE_2__.OcclusionFaceRegister.faceIndex[otherGeo.trueFaceIndex];
                let otherFace;
                if (otherFaceData[0] == 0) {
                    otherQuadFace.setPoints(otherFaceData[1]);
                    otherFace = otherQuadFace;
                }
                else {
                    currentTriangleFace.setPoints(otherFaceData[1]);
                    otherFace = currentTriangleFace;
                }
                for (let y = -1; y < 2; y++) {
                    for (let x = -1; x < 2; x++) {
                        for (let z = -1; z < 2; z++) {
                            if (faceIndex == otherGeo.trueFaceIndex &&
                                x == 0 &&
                                y == 0 &&
                                z == 0)
                                continue;
                            const directionIndex = _Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_0__.VoxelRelativeCubeIndex.getIndex(x, y, z);
                            otherQuadFace.setOffset(x, y, z);
                            if (otherFace.doesCoverFace(currentFace)) {
                                cullIndex.setValue(geometryId, directionIndex, faceIndex, 1);
                                if (!faceCullMap[faceIndex].includes(directionIndex)) {
                                    faceCullMap[faceIndex].push(directionIndex);
                                }
                            }
                            if (_amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vec3ArrayLike.Equals(otherFace.normal, faceNormal))
                                continue;
                            for (let v = 0; v < facePoints.length; v++) {
                                updateOcculsionBox(facePoints[v], faceNormal);
                                vertexHitMap[faceIndex][v] ??= [];
                                if (doesBoxIntersectFace(otherFace)) {
                                    aoIndex.setValue(geometryId, directionIndex, faceIndex, v, 1);
                                    if (!vertexHitMap[faceIndex][v].includes(directionIndex)) {
                                        vertexHitMap[faceIndex][v].push(directionIndex);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__.GeometryLUT.aoIndex = aoIndex;
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__.GeometryLUT.faceCullIndex = cullIndex;
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__.GeometryLUT.faceCullMap = faceCullMap;
    _Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_9__.GeometryLUT.aoVertexHitMap = vertexHitMap;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFace.js"
/*!*********************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFace.js ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IOcclusionFace: () => (/* binding */ IOcclusionFace)
/* harmony export */ });
class IOcclusionFace {
    points;
    normal;
    offset = [0, 0, 0];
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFaceRegister.js"
/*!*****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFaceRegister.js ***!
  \*****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OcclusionFaceRegister: () => (/* binding */ OcclusionFaceRegister)
/* harmony export */ });
/* harmony import */ var _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Util/StringPalette */ "../../packages/vlox/dist/Util/StringPalette.js");

class OcclusionFaceRegister {
    static faces = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_0__.StringPalette();
    static faceIndex = [];
    static getQuadId(quad) {
        const [p1, p2, p3, p4] = quad.positions.toVec3Array();
        const [n1, n2, n3, n4] = quad.normals.toVec3Array();
        const quadId = `p1=${p1.join(",")},n1=${n1.join(",")},p2=${p2.join(",")},n2=${n2.join(",")},p3=${p3.join(",")},n4=${n3.join(",")},p4=${p4.join(",")},n4=${n4.join(",")}`;
        let id;
        if (!this.faces.isRegistered(quadId)) {
            id = this.faces.register(quadId);
            this.faceIndex.push([0, [p1, p2, p3, p4], [n1, n2, n3, n4]]);
        }
        else {
            id = this.faces.getNumberId(quadId);
        }
        return id;
    }
    static getTriangleId(triangle) {
        const [p1, p2, p3] = triangle.positions.toVec3Array();
        const [n1, n2, n3] = triangle.normals.toVec3Array();
        const quadId = `p1=${p1.join(",")},n1=${n1.join(",")},p2=${p2.join(",")},n2=${n2.join(",")},p3=${p3.join(",")},n4=${n3.join(",")}`;
        let id;
        if (!this.faces.isRegistered(quadId)) {
            id = this.faces.register(quadId);
            this.faceIndex.push([1, [p1, p2, p3], [n1, n2, n3]]);
        }
        else {
            id = this.faces.getNumberId(quadId);
        }
        return id;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionQuadFace.js"
/*!*************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionQuadFace.js ***!
  \*************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OcclusionQuadFace: () => (/* binding */ OcclusionQuadFace)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Mesher_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Primitives/Quad */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js");
/* harmony import */ var _OcclusionFace__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./OcclusionFace */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFace.js");



class OcclusionQuadFace extends _OcclusionFace__WEBPACK_IMPORTED_MODULE_2__.IOcclusionFace {
    normals;
    points = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ];
    _points;
    setPoints(points) {
        this._points = points;
        this.normals = _Mesher_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.GetNormalLeftHanded(points[0], points[1], points[2], points[3]);
        const averageNormal = [0, 0, 0];
        for (let i = 0; i < this.normals.length; i++) {
            averageNormal[0] += this.normals[i][0];
            averageNormal[1] += this.normals[i][1];
            averageNormal[2] += this.normals[i][2];
        }
        averageNormal[0] /= this.normals.length;
        averageNormal[1] /= this.normals.length;
        averageNormal[2] /= this.normals.length;
        // Normalize the average normal
        const magnitude = Math.sqrt(averageNormal[0] * averageNormal[0] +
            averageNormal[1] * averageNormal[1] +
            averageNormal[2] * averageNormal[2]);
        if (magnitude !== 0) {
            averageNormal[0] /= magnitude;
            averageNormal[1] /= magnitude;
            averageNormal[2] /= magnitude;
        }
        this.normal = averageNormal;
        this.updatePoints();
    }
    setOffset(x, y, z) {
        this.offset[0] = x;
        this.offset[1] = y;
        this.offset[2] = z;
        this.updatePoints();
    }
    updatePoints() {
        for (let i = 0; i < 4; i++) {
            this.points[i][0] = this._points[i][0] + this.offset[0];
            this.points[i][1] = this._points[i][1] + this.offset[1];
            this.points[i][2] = this._points[i][2] + this.offset[2];
        }
    }
    isPointInTriangle(p, a, b, c) {
        // Compute vectors
        const v0 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const v1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const v2 = [p[0] - a[0], p[1] - a[1], p[2] - a[2]];
        // Compute dot products
        const dot00 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v0, v0);
        const dot01 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v0, v1);
        const dot02 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v0, v2);
        const dot11 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v1, v1);
        const dot12 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v1, v2);
        // Compute barycentric coordinates
        const denom = dot00 * dot11 - dot01 * dot01;
        if (denom === 0) {
            return false; // Degenerate triangle
        }
        const u = (dot11 * dot02 - dot01 * dot12) / denom;
        const v = (dot00 * dot12 - dot01 * dot02) / denom;
        // Check if point is in triangle
        return u >= 0 && v >= 0 && u + v <= 1;
    }
    isPointInBounds(point) {
        return (this.isPointInTriangle(point, this.points[0], this.points[1], this.points[2]) ||
            this.isPointInTriangle(point, this.points[0], this.points[2], this.points[3]));
    }
    isPointOnFace(x, y, z) {
        // First, check if point is on the plane
        const p0 = this.points[0];
        const v = [x - p0[0], y - p0[1], z - p0[2]];
        const d = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(this.normal, v);
        const epsilon = 1e-6;
        if (Math.abs(d) > epsilon) {
            return false;
        }
        // Point is on plane, now check if it's inside the face
        const p = [x, y, z];
        return this.isPointInBounds(p);
    }
    doesCoverFace(face) {
        // Normalize normals
        const n1Norm = this.normal;
        const n2Norm = face.normal;
        // Compute dot product of normals
        const dotNormals = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(n1Norm, n2Norm);
        if (Math.abs(Math.abs(dotNormals) - 1) > Number.EPSILON) {
            // Normals are not parallel
            return false;
        }
        // Check if a point from face lies on the plane of this face
        const p0 = this.points[0];
        const v = [
            face.points[0][0] - p0[0],
            face.points[0][1] - p0[1],
            face.points[0][2] - p0[2],
        ];
        const d = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(this.normal, v);
        if (Math.abs(d) > Number.EPSILON) {
            // Faces are not coplanar
            return false;
        }
        // Check if all points of face are within this face
        for (const point of face.points) {
            if (!this.isPointInBounds(point)) {
                return false;
            }
        }
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionTriangleFace.js"
/*!*****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionTriangleFace.js ***!
  \*****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OcclusionTriangleFace: () => (/* binding */ OcclusionTriangleFace)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Mesher_Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Mesher/Geometry/Primitives/Triangle */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js");
/* harmony import */ var _OcclusionFace__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./OcclusionFace */ "../../packages/vlox/dist/Voxels/Functions/Geometry/Rules/OcclusionFace.js");



class OcclusionTriangleFace extends _OcclusionFace__WEBPACK_IMPORTED_MODULE_2__.IOcclusionFace {
    normals;
    points = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ];
    _points;
    setPoints(points) {
        this._points = points;
        this.normals = _Mesher_Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_1__.Triangle.GetNormalLeftHanded(points[0], points[1], points[2]);
        const averageNormal = [0, 0, 0];
        for (let i = 0; i < this.normals.length; i++) {
            averageNormal[0] += this.normals[i][0];
            averageNormal[1] += this.normals[i][1];
            averageNormal[2] += this.normals[i][2];
        }
        averageNormal[0] /= this.normals.length;
        averageNormal[1] /= this.normals.length;
        averageNormal[2] /= this.normals.length;
        // Normalize the average normal
        const magnitude = Math.sqrt(averageNormal[0] * averageNormal[0] +
            averageNormal[1] * averageNormal[1] +
            averageNormal[2] * averageNormal[2]);
        if (magnitude !== 0) {
            averageNormal[0] /= magnitude;
            averageNormal[1] /= magnitude;
            averageNormal[2] /= magnitude;
        }
        this.normal = averageNormal;
        this.updatePoints();
    }
    setOffset(x, y, z) {
        this.offset[0] = x;
        this.offset[1] = y;
        this.offset[2] = z;
        this.updatePoints();
    }
    updatePoints() {
        for (let i = 0; i < 4; i++) {
            this.points[i][0] = this._points[i][0] + this.offset[0];
            this.points[i][1] = this._points[i][1] + this.offset[1];
            this.points[i][2] = this._points[i][2] + this.offset[2];
        }
    }
    isPointInTriangle(p, a, b, c) {
        // Compute vectors
        const v0 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
        const v1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        const v2 = [p[0] - a[0], p[1] - a[1], p[2] - a[2]];
        // Compute dot products
        const dot00 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v0, v0);
        const dot01 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v0, v1);
        const dot02 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v0, v2);
        const dot11 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v1, v1);
        const dot12 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(v1, v2);
        // Compute barycentric coordinates
        const denom = dot00 * dot11 - dot01 * dot01;
        if (denom === 0) {
            return false; // Degenerate triangle
        }
        const u = (dot11 * dot02 - dot01 * dot12) / denom;
        const v = (dot00 * dot12 - dot01 * dot02) / denom;
        // Check if point is in triangle
        return u >= 0 && v >= 0 && u + v <= 1;
    }
    isPointInBounds(point) {
        return this.isPointInTriangle(point, this.points[0], this.points[1], this.points[2]);
    }
    isPointOnFace(x, y, z) {
        // First, check if point is on the plane
        const p0 = this.points[0];
        const v = [x - p0[0], y - p0[1], z - p0[2]];
        const d = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(this.normal, v);
        const epsilon = 1e-6;
        if (Math.abs(d) > epsilon) {
            return false;
        }
        // Point is on plane, now check if it's inside the face
        const p = [x, y, z];
        return this.isPointInBounds(p);
    }
    doesCoverFace(face) {
        const n1Norm = this.normal;
        const n2Norm = face.normal;
        const dotNormals = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(n1Norm, n2Norm);
        if (Math.abs(Math.abs(dotNormals) - 1) > Number.EPSILON) {
            // Normals are not parallel
            return false;
        }
        // Check if a point from face lies on the plane of this face
        const p0 = this.points[0];
        const v = [
            face.points[0][0] - p0[0],
            face.points[0][1] - p0[1],
            face.points[0][2] - p0[2],
        ];
        const d = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Dot(this.normal, v);
        if (Math.abs(d) > Number.EPSILON) {
            // Faces are not coplanar
            return false;
        }
        // Check if all points of face are within this face
        for (const point of face.points) {
            if (!this.isPointInBounds(point)) {
                return false;
            }
        }
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Indexes/VoxelIndex.js"
/*!*************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Indexes/VoxelIndex.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelIndex: () => (/* binding */ VoxelIndex),
/* harmony export */   VoxelNamedState: () => (/* binding */ VoxelNamedState),
/* harmony export */   VoxelNamedStateContainer: () => (/* binding */ VoxelNamedStateContainer)
/* harmony export */ });
/* harmony import */ var _Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Types/PaintVoxelData */ "../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js");
/* harmony import */ var _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");



class VoxelNamedState {
    voxelId;
    data;
    tags = new Map();
    compiled = {
        mod: 0,
        modAny: false,
        state: 0,
        stateAny: false,
    };
    constructor(voxelId, data) {
        this.voxelId = voxelId;
        this.data = data;
        for (const key in data.properties) {
            this.tags.set(key, data.properties[key]);
        }
        const stateSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__.VoxelSchemas.getStateSchema(this.voxelId);
        if (this.data.state == "*") {
            this.compiled.stateAny = true;
        }
        else if (this.data.state && stateSchema) {
            this.compiled.state = stateSchema.readString(this.data.state);
        }
        const modSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__.VoxelSchemas.mod.get(voxelId);
        if (this.data.mod == "*") {
            this.compiled.modAny = true;
        }
        else if (this.data.mod && modSchema) {
            this.compiled.mod = modSchema.readString(this.data.mod);
        }
    }
    getPaintData() {
        return _Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_0__.PaintVoxelData.Create({
            id: this.voxelId,
            level: 0,
            levelState: 0,
            state: this.compiled.state,
            mod: this.compiled.mod,
        });
    }
}
class VoxelNamedStateContainer {
    voxelId;
    states = new Map();
    stateArray = [];
    constructor(voxelId, data) {
        this.voxelId = voxelId;
        for (const state of data) {
            this.states.set(state.data.id, state);
            this.stateArray.push(state);
        }
    }
}
class TagIndex {
    tagId;
    states = new Map();
    //maps named state to the value of the tag
    valueMap = new Map();
    values = new Set();
    constructor(tagId) {
        this.tagId = tagId;
    }
}
class VoxelIndex {
    static instance;
    dataMap = new Map();
    states = new Map();
    stateArray = [];
    tagIndexes = new Map();
    constructor(data) {
        if (VoxelIndex.instance)
            return VoxelIndex.instance;
        if (!VoxelIndex.instance)
            VoxelIndex.instance = this;
        for (const voxelData of data) {
            this.dataMap.set(voxelData.id, voxelData);
            const namedStates = voxelData.properties["dve_named_states"];
            if (!namedStates)
                continue;
            const states = new VoxelNamedStateContainer(voxelData.id, namedStates.map((_) => new VoxelNamedState(voxelData.id, _)));
            this.stateArray.push(states);
            this.states.set(voxelData.id, states);
            for (const [id, state] of states.states) {
                for (const tagId in state.data.properties) {
                    const tagData = state.data.properties[tagId];
                    let tag = this.tagIndexes.get(tagId);
                    if (!tag) {
                        tag = new TagIndex(tagId);
                        this.tagIndexes.set(tagId, tag);
                    }
                    tag.states.set(state.data.id, state);
                    tag.states.set(state.data.id, tagData);
                    tag.values.add(tagData);
                }
            }
        }
    }
    findState(conatiner, mod, state) {
        for (const modelState of conatiner?.stateArray) {
            if ((mod == modelState.compiled.mod || modelState.compiled.modAny) &&
                (state == modelState.compiled.state || modelState.compiled.stateAny))
                return modelState;
        }
        return false;
    }
    getStateFromPaintData(data) {
        const conatiner = this.states.get(data.id);
        if (!conatiner)
            return false;
        const { mod, state } = data;
        return this.findState(conatiner, mod, state);
    }
    getStateFromRawData(data) {
        const [id, light, secondary] = data;
        const trueId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.voxelIdToTrueId[id];
        const state = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.voxelIdToState[id];
        const mod = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.voxelIdToMod[id];
        const conatiner = this.states.get(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.voxelIds.getStringId(trueId));
        if (!conatiner)
            return false;
        return this.findState(conatiner, mod, state);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Indexes/VoxelModelIndex.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Indexes/VoxelModelIndex.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelModelIndex: () => (/* binding */ VoxelModelIndex)
/* harmony export */ });
class VoxelModelIndex {
    static voxelModels = new Map();
    static voxelMaterials = new Map();
    static registerModel(voxelId, namedStateId, model, materialId, material) {
        let voxelMap = this.voxelModels.get(voxelId);
        if (!voxelMap) {
            voxelMap = new Map();
            this.voxelModels.set(voxelId, voxelMap);
        }
        if (material) {
            this.registerMaterial(voxelId, namedStateId, material);
        }
        voxelMap.set(namedStateId, { model, material: materialId });
    }
    static registerMaterial(voxelId, namedStateId, material) {
        let voxelMap = this.voxelMaterials.get(voxelId);
        if (!voxelMap) {
            voxelMap = new Map();
            this.voxelMaterials.set(voxelId, voxelMap);
        }
        voxelMap.set(namedStateId, material);
    }
    static getModel(voxelId, namedStateId) {
        const voxelMap = this.voxelModels.get(voxelId);
        if (!voxelMap)
            return false;
        const source = voxelMap.get(namedStateId);
        if (!source)
            return false;
        return source;
    }
    static getMaterial(voxelId, namedStateId) {
        const voxelMap = this.voxelMaterials.get(voxelId);
        if (!voxelMap)
            return false;
        const source = voxelMap.get(namedStateId);
        if (!source)
            return false;
        return source;
    }
    static loadData(data) {
        for (const vid in data) {
            const voxels = data[vid];
            for (const sid in voxels) {
                this.registerModel(vid, sid, voxels[sid].model, voxels[sid].material);
            }
        }
    }
    static cacheData() {
        const meshes = {};
        for (const [voxelId, vmap] of this.voxelModels) {
            for (const [stateId, model] of vmap) {
                meshes[voxelId] ??= {};
                meshes[voxelId][stateId] = model;
            }
        }
        return meshes;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Indexes/VoxelTextureIndex.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Indexes/VoxelTextureIndex.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTextureIndex: () => (/* binding */ VoxelTextureIndex)
/* harmony export */ });
class VoxelTextureIndex {
    static voxelImages = new Map();
    static registerImage(voxelId, namedStateId, source) {
        let voxelMap = this.voxelImages.get(voxelId);
        if (!voxelMap) {
            voxelMap = new Map();
            this.voxelImages.set(voxelId, voxelMap);
        }
        const img = document.createElement("img");
        img.src = source;
        voxelMap.set(namedStateId, img);
    }
    static getImage(voxelId, namedStateId) {
        const voxelMap = this.voxelImages.get(voxelId);
        if (!voxelMap)
            return false;
        const source = voxelMap.get(namedStateId);
        if (!source)
            return false;
        return source;
    }
    static loadData(data) {
        for (const vid in data) {
            const voxels = data[vid];
            for (const sid in voxels) {
                this.registerImage(vid, sid, voxels[sid]);
            }
        }
    }
    static cacheData() {
        const meshes = {};
        for (const [voxelId, vmap] of this.voxelImages) {
            for (const [stateId, image] of vmap) {
                meshes[voxelId] ??= {};
                meshes[voxelId][stateId] = image.src;
            }
        }
        return meshes;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/InitVoxelData.js"
/*!********************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/InitVoxelData.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitVoxelData: () => (/* binding */ InitVoxelData)
/* harmony export */ });
/* harmony import */ var _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Models/Defaults/Examples */ "../../packages/vlox/dist/Voxels/Models/Defaults/Examples.js");
/* harmony import */ var _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Models/Defaults/CubeVoxelGeometry */ "../../packages/vlox/dist/Voxels/Models/Defaults/CubeVoxelGeometry.js");
/* harmony import */ var _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Models/Defaults/CubeVoxelModels */ "../../packages/vlox/dist/Voxels/Models/Defaults/CubeVoxelModels.js");
/* harmony import */ var _Models_Defaults_PanelVoxelGeometry__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Models/Defaults/PanelVoxelGeometry */ "../../packages/vlox/dist/Voxels/Models/Defaults/PanelVoxelGeometry.js");
/* harmony import */ var _Models_Defaults_StairVoxelModel__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Models/Defaults/StairVoxelModel */ "../../packages/vlox/dist/Voxels/Models/Defaults/StairVoxelModel.js");
/* harmony import */ var _Models_Defaults_LiquidVoxelModel__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Models/Defaults/LiquidVoxelModel */ "../../packages/vlox/dist/Voxels/Models/Defaults/LiquidVoxelModel.js");
/* harmony import */ var _Models_Defaults_PanelVoxelModels__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Models/Defaults/PanelVoxelModels */ "../../packages/vlox/dist/Voxels/Models/Defaults/PanelVoxelModels.js");
/* harmony import */ var _Voxels_Indexes_VoxelIndex__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Voxels/Indexes/VoxelIndex */ "../../packages/vlox/dist/Voxels/Indexes/VoxelIndex.js");
/* harmony import */ var _Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Cursor/VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Data/VoxelTag.types */ "../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js");
/* harmony import */ var _Functions_BuildTagData__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Functions/BuildTagData */ "../../packages/vlox/dist/Voxels/Functions/BuildTagData.js");
/* harmony import */ var _Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./Logic/VoxelLogicRegister */ "../../packages/vlox/dist/Voxels/Logic/VoxelLogicRegister.js");
/* harmony import */ var _Models_Defaults_FarmVoxelModels__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./Models/Defaults/FarmVoxelModels */ "../../packages/vlox/dist/Voxels/Models/Defaults/FarmVoxelModels.js");
/* harmony import */ var _Functions_BuildLUTs__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./Functions/BuildLUTs */ "../../packages/vlox/dist/Voxels/Functions/BuildLUTs.js");














const geometry = [
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.cube,
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.halfDownCube,
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.halfSouthCube,
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.halfWestCube,
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.quaterCubeSouthNorth,
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.quaterCubeUpDown,
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.quaterCubeWestEast,
    _Models_Defaults_CubeVoxelGeometry__WEBPACK_IMPORTED_MODULE_1__.eighthCube,
    _Models_Defaults_PanelVoxelGeometry__WEBPACK_IMPORTED_MODULE_3__.thinPanel,
    _Models_Defaults_PanelVoxelGeometry__WEBPACK_IMPORTED_MODULE_3__.diagonalFlatPanelEastWest,
    _Models_Defaults_PanelVoxelGeometry__WEBPACK_IMPORTED_MODULE_3__.diagonalFlatPanelWestEast,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.fencePost,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.fenceEastWest,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.fenceNorthsouth,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.chainGeometry,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.carpetGeometry,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.candlesGeometry1,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.candlesGeometry2,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.candlesGeometry3,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.candlesGeometry4,
    _Models_Defaults_LiquidVoxelModel__WEBPACK_IMPORTED_MODULE_5__.liquidGeometry,
    ..._Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.leverGeometry,
    ..._Models_Defaults_FarmVoxelModels__WEBPACK_IMPORTED_MODULE_12__.farmGeometry,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.diamondGeometry,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.beachShadeGeometry
];
const models = [
    _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__.simpleCube,
    _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__.fullTextureCube,
    _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__.simpleTransparentCube,
    _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__.simpleNoCulledCube,
    _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__.orientedCube,
    _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__.simpleHalfCube,
    _Models_Defaults_CubeVoxelModels__WEBPACK_IMPORTED_MODULE_2__.pillarCube,
    _Models_Defaults_PanelVoxelModels__WEBPACK_IMPORTED_MODULE_6__.simpleThinPannel,
    _Models_Defaults_PanelVoxelModels__WEBPACK_IMPORTED_MODULE_6__.simpleTransparentThinPannel,
    _Models_Defaults_StairVoxelModel__WEBPACK_IMPORTED_MODULE_4__.stair,
    _Models_Defaults_PanelVoxelModels__WEBPACK_IMPORTED_MODULE_6__.simpleCrossedPannel,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.chainModel,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.carpetModel,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.candlesModel,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.leverModel,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.fence,
    _Models_Defaults_LiquidVoxelModel__WEBPACK_IMPORTED_MODULE_5__.liquidModel,
    ..._Models_Defaults_FarmVoxelModels__WEBPACK_IMPORTED_MODULE_12__.farmModels,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.diamondModel,
    _Models_Defaults_Examples__WEBPACK_IMPORTED_MODULE_0__.beachShadeModel
];
function InitVoxelData(data) {
    const lightData = new _Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_8__.VoxelLightData();
    const materials = [
        { id: "dve_solid", properties: {} },
        { id: "dve_flora", properties: {} },
        { id: "dve_flora_transparent", properties: {} },
        {
            id: "dve_transparent",
            properties: {
                dve_is_transparent: true,
            },
        },
        { id: "dve_glow", properties: {} },
        {
            id: "dve_liquid",
            properties: {
                dve_is_transparent: true,
            },
        },
        ...(data.materials || []),
    ];
    const substances = [
        {
            id: "dve_air",
            properties: {
                dve_parent_substance: "dve_air",
                dve_is_solid: false,
                dve_is_liquid: false,
                dve_is_transparent: true,
                dve_flow_rate: 0,
            },
        },
        {
            id: "dve_solid",
            properties: {
                dve_parent_substance: "dve_solid",
                dve_is_solid: true,
                dve_is_liquid: false,
                dve_is_transparent: false,
                dve_flow_rate: 0,
            },
        },
        {
            id: "dve_translucent",
            properties: {
                dve_parent_substance: "dve_solid",
                dve_is_solid: true,
                dve_is_liquid: false,
                dve_is_transparent: true,
                dve_flow_rate: 0,
            },
        },
        {
            id: "dve_transparent",
            properties: {
                dve_parent_substance: "dve_solid",
                dve_is_solid: true,
                dve_is_liquid: false,
                dve_is_transparent: true,
                dve_flow_rate: 0,
            },
        },
        {
            id: "dve_flora",
            properties: {
                dve_parent_substance: "dve_solid",
                dve_is_solid: true,
                dve_is_liquid: false,
                dve_is_transparent: true,
                dve_flow_rate: 0,
                dve_is_wind_affected: true,
            },
        },
        {
            id: "dve_liquid",
            properties: {
                dve_parent_substance: "dve_liquid",
                dve_is_solid: false,
                dve_is_liquid: true,
                dve_is_transparent: true,
                dve_flow_rate: 1,
            },
        },
        {
            id: "dve_magma",
            properties: {
                dve_parent_substance: "dve_liquid",
                dve_is_solid: false,
                dve_is_liquid: true,
                dve_is_transparent: false,
                dve_flow_rate: 3,
            },
        },
        ...(data.substances || []),
    ];
    const voxels = [
        {
            id: "dve_air",
            properties: {
                dve_substance: "dve_air",
            },
        },
        ...data.voxels,
    ];
    (0,_Functions_BuildLUTs__WEBPACK_IMPORTED_MODULE_13__.BuildLUTs)(materials, substances, voxels, geometry, models);
    const voxelData = (0,_Functions_BuildTagData__WEBPACK_IMPORTED_MODULE_10__.BuildTagAndPaletteData)({
        voxels,
        models,
        voxelsOverrides: {
            [_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_9__.VoxelTagIds.lightValue]: (value) => {
                const v = value;
                let sl = 0;
                sl = lightData.setR(v[0], sl);
                sl = lightData.setG(v[1], sl);
                sl = lightData.setB(v[2], sl);
                return sl;
            },
        },
        substances,
        materials,
    });
    for (const id in voxelData.logic) {
        _Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_11__.VoxelLogicRegister.register(id, voxelData.logic[id]);
    }
    new _Voxels_Indexes_VoxelIndex__WEBPACK_IMPORTED_MODULE_7__.VoxelIndex(data.voxels);
    return voxelData;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Interaction/Placing/VoxelPlacingStrategy.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Interaction/Placing/VoxelPlacingStrategy.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelModelPlacingStrategy: () => (/* binding */ VoxelModelPlacingStrategy)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Math */ "../../packages/vlox/dist/Math/index.js");

class VoxelModelPlacingStrategy {
    _faceMap = new Map();
    _defaultState;
    constructor(data) {
        if (typeof data == "string") {
            this._defaultState = data;
        }
        else {
            for (const stragety of data) {
                let faceArray = this._faceMap.get(stragety.face);
                if (!faceArray) {
                    faceArray = [];
                    this._faceMap.set(stragety.face, faceArray);
                }
                faceArray.push(stragety);
            }
        }
    }
    getState(picked, alt = null) {
        if (this._defaultState)
            return this._defaultState;
        const face = picked.unitNormalFace;
        const delta = picked.delta;
        const direction = picked.unitRayDirection;
        const stragetegies = this._faceMap.get(typeof face == "number" ? _Math__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceNameArray[face] : face);
        if (!stragetegies)
            return null;
        let match = true;
        for (const strat of stragetegies) {
            if (alt !== null) {
                if (strat.alt == undefined) {
                    match = false;
                }
                if (strat.alt !== alt) {
                    match = false;
                }
            }
            if (strat.delta) {
                if (!delta) {
                    match = false;
                }
                else if (!(delta >= strat.delta[0] && delta <= strat.delta[1])) {
                    match = false;
                }
            }
            if (strat.direction[0] !== direction.x)
                match = false;
            if (strat.direction[1] !== direction.y)
                match = false;
            if (strat.direction[2] !== direction.z)
                match = false;
            if (match)
                return strat.state;
        }
        return null;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Interaction/Placing/VoxelPlacingStrategyRegister.js"
/*!*******************************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Interaction/Placing/VoxelPlacingStrategyRegister.js ***!
  \*******************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelPlacingStrategyRegister: () => (/* binding */ VoxelPlacingStrategyRegister)
/* harmony export */ });
/* harmony import */ var _VoxelPlacingStrategy__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VoxelPlacingStrategy */ "../../packages/vlox/dist/Voxels/Interaction/Placing/VoxelPlacingStrategy.js");

class VoxelPlacingStrategyRegister {
    static _stragies = new Map();
    static register(id, data) {
        this._stragies.set(id, new _VoxelPlacingStrategy__WEBPACK_IMPORTED_MODULE_0__.VoxelModelPlacingStrategy(data));
    }
    static get(id) {
        const stragety = this._stragies.get(id);
        if (!stragety)
            return null;
        return stragety;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/CubeVoxelGeometry.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/CubeVoxelGeometry.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cube: () => (/* binding */ cube),
/* harmony export */   eighthCube: () => (/* binding */ eighthCube),
/* harmony export */   halfDownCube: () => (/* binding */ halfDownCube),
/* harmony export */   halfSouthCube: () => (/* binding */ halfSouthCube),
/* harmony export */   halfWestCube: () => (/* binding */ halfWestCube),
/* harmony export */   quaterCubeSouthNorth: () => (/* binding */ quaterCubeSouthNorth),
/* harmony export */   quaterCubeUpDown: () => (/* binding */ quaterCubeUpDown),
/* harmony export */   quaterCubeWestEast: () => (/* binding */ quaterCubeWestEast)
/* harmony export */ });
const cube = {
    id: "dve_cube",
    arguments: {
        allTexs: {
            type: "arg-list",
            arguments: [
                "upTex",
                "downTex",
                "northTex",
                "southTex",
                "eastTex",
                "westTex",
            ],
        },
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [1, 1, 1],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};
const halfDownCube = {
    id: "dve_half_cube_down_half",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 0.5],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 0.5],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 1, 0.5],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 1, 0.5],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [1, 0.5, 1],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};
const halfSouthCube = {
    id: "dve_half_cube_south_half",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 0.5],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 0.5],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 0.5, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 0.5, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [1, 1, 0.5],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};
const halfWestCube = {
    id: "dve_half_cube_west_half",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 0.5, 1],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 0.5, 1],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 0.5, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 0.5, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [0.5, 1, 1],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};
const quaterCubeWestEast = {
    id: "dve_quater_cube_west_east",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [1, 0.5, 0.5],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};
const quaterCubeSouthNorth = {
    id: "dve_quater_cube_south_north",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [0.5, 0.5, 1],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};
const quaterCubeUpDown = {
    id: "dve_quater_cube_up_down",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [0.5, 1, 0.5],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};
const eighthCube = {
    id: "dve_eighth_cube",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [0.5, 0.5, 0.5],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/CubeVoxelModels.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/CubeVoxelModels.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   fullTextureCube: () => (/* binding */ fullTextureCube),
/* harmony export */   orientedCube: () => (/* binding */ orientedCube),
/* harmony export */   pillarCube: () => (/* binding */ pillarCube),
/* harmony export */   simpleCube: () => (/* binding */ simpleCube),
/* harmony export */   simpleHalfCube: () => (/* binding */ simpleHalfCube),
/* harmony export */   simpleNoCulledCube: () => (/* binding */ simpleNoCulledCube),
/* harmony export */   simpleTransparentCube: () => (/* binding */ simpleTransparentCube)
/* harmony export */ });
const simpleCube = {
    id: "dve_simple_cube",
    relationsSchema: [],
    stateSchema: [],
    arguments: {
        texture: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
        dve_full_block: true,
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
    },
};
const fullTextureCube = {
    id: "dve_full_texture_cube",
    relationsSchema: [],
    stateSchema: [],
    arguments: {
        upTex: {
            type: "texture",
        },
        downTex: {
            type: "texture",
        },
        northTex: {
            type: "texture",
        },
        southTex: {
            type: "texture",
        },
        eastTex: {
            type: "texture",
        },
        westTex: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
        dve_full_block: true,
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@upTex",
                    downTex: "@downTex",
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
    },
};
const simpleTransparentCube = {
    id: "dve_transparent_simple_cube",
    relationsSchema: [],
    stateSchema: [],
    arguments: {
        texture: {
            type: "texture",
        },
        transparent: {
            type: "boolean",
            default: false,
        },
    },
    conditonalNodes: {},
    properties: {
        dve_full_block: true,
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_cube",
                cullingProcedure: {
                    type: "transparent",
                },
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
    },
};
const simpleNoCulledCube = {
    id: "dve_no_cull_simple_cube",
    relationsSchema: [],
    stateSchema: [],
    arguments: {
        texture: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_full_block: true,
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_cube",
                cullingProcedure: {
                    type: "none",
                },
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
    },
};
const orientedCube = {
    id: "dve_oriented_cube",
    relationsSchema: [],
    stateSchema: [
        {
            name: "placement",
            bitIndex: 0,
            bitSize: 3,
            values: ["down", "up", "north", "south", "east", "west"],
        },
        {
            name: "rotation",
            bitIndex: 3,
            bitSize: 2,
            values: ["0", "90", "180", "270"],
        },
    ],
    arguments: {
        upTex: {
            type: "texture",
        },
        downTex: {
            type: "texture",
        },
        northTex: {
            type: "texture",
        },
        southTex: {
            type: "texture",
        },
        eastTex: {
            type: "texture",
        },
        westTex: {
            type: "texture",
        },
    },
    properties: {
        dve_placing_strategy: [
            //down normal
            {
                face: "up",
                direction: [0, -1, 0],
                state: "placement=down,rotation=0",
            },
            {
                face: "up",
                direction: [0, 0, -1],
                state: "placement=down,rotation=0",
            },
            {
                face: "up",
                direction: [0, 0, 1],
                state: "placement=down,rotation=90",
            },
            {
                face: "up",
                direction: [-1, 0, 0],
                state: "placement=down,direction=esat",
            },
            {
                face: "up",
                direction: [1, 0, 0],
                state: "placement=down,rotation=270",
            },
            //down alt
            {
                face: "up",
                direction: [0, 0, -1],
                state: "placement=north,rotation=0",
                alt: 0,
            },
            {
                face: "up",
                direction: [0, 0, 1],
                state: "placement=south,rotation=90",
                alt: 0,
            },
            {
                face: "up",
                direction: [-1, 0, 0],
                state: "placement=east,direction=esat",
            },
            {
                face: "up",
                direction: [1, 0, 0],
                state: "placement=west,rotation=270",
            },
            //north normal
            {
                face: "north",
                direction: [0, 0, -1],
                state: "placement=north,rotation=0",
            },
            //south normal
            {
                face: "south",
                direction: [0, 0, 1],
                state: "placement=south,rotation=0",
            },
            //east normal
            {
                face: "east",
                direction: [-1, 0, 0],
                state: "placement=east,rotation=0",
            },
            //west normal
            {
                face: "west",
                direction: [1, 0, 0],
                state: "placement=west,rotation=0",
            },
        ],
    },
    conditonalNodes: {},
    stateNodes: {
        "placement=down,rotation=0": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@upTex",
                    upTexRotation: 0,
                    downTex: "@downTex",
                    downTexRotation: 0,
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
        "placement=down,rotation=90": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@upTex",
                    upTexRotation: 180,
                    downTex: "@downTex",
                    downTexRotation: 180,
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
        "placement=down,rotation=180": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@upTex",
                    upTexRotation: 90,
                    downTex: "@downTex",
                    downTexRotation: 90,
                    northTex: "@eastTex",
                    southTex: "@westTex",
                    eastTex: "@southTex",
                    westTex: "@northTex",
                },
            },
        ],
        "placement=down,rotation=270": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@upTex",
                    upTexRotation: 270,
                    downTex: "@downTex",
                    downTexRotation: 270,
                    northTex: "@westTex",
                    southTex: "@eastTex",
                    eastTex: "@northTex",
                    westTex: "@southTex",
                },
            },
        ],
        "placement=up,rotation=0": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@downTex",
                    upTexRotation: 0,
                    downTex: "@upTex",
                    downTexRotation: 0,
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                    northTexRotation: 180,
                    southTexRotation: 180,
                    eastTexRotation: 180,
                    westTexRotation: 180,
                },
            },
        ],
        "placement=up,rotation=90": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@downTex",
                    upTexRotation: 180,
                    downTex: "@upTex",
                    downTexRotation: 180,
                    northTex: "@southTex",
                    southTex: "@northTex",
                    eastTex: "@westTex",
                    westTex: "@eastTex",
                    northTexRotation: 180,
                    southTexRotation: 180,
                    eastTexRotation: 180,
                    westTexRotation: 180,
                },
            },
        ],
        "placement=up,rotation=180": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@downTex",
                    upTexRotation: 90,
                    downTex: "@upTex",
                    downTexRotation: 90,
                    northTex: "@eastTex",
                    southTex: "@westTex",
                    eastTex: "@southTex",
                    westTex: "@northTex",
                    northTexRotation: 180,
                    southTexRotation: 180,
                    eastTexRotation: 180,
                    westTexRotation: 180,
                },
            },
        ],
        "placement=up,rotation=270": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@downTex",
                    upTexRotation: 270,
                    downTex: "@upTex",
                    downTexRotation: 270,
                    northTex: "@westTex",
                    southTex: "@eastTex",
                    eastTex: "@northTex",
                    westTex: "@southTex",
                    northTexRotation: 180,
                    southTexRotation: 180,
                    eastTexRotation: 180,
                    westTexRotation: 180,
                },
            },
        ],
        "placement=south,rotation=0": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@northTex",
                    northTex: "@upTex",
                    northTexRotation: 0,
                    southTex: "@downTex",
                    southTexRotation: 0,
                    downTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                    upTexRotation: 0,
                    downTexRotation: 0,
                    eastTexRotation: 90,
                    westTexRotation: 90,
                },
            },
        ],
        "placement=south,rotation=90": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@southTex",
                    northTex: "@upTex",
                    northTexRotation: 180,
                    southTex: "@downTex",
                    southTexRotation: 180,
                    downTex: "@northTex",
                    eastTex: "@westTex",
                    westTex: "@eastTex",
                    upTexRotation: 0,
                    downTexRotation: 0,
                    eastTexRotation: 90,
                    westTexRotation: 90,
                },
            },
        ],
        "placement=south,rotation=180": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@westTex",
                    northTex: "@upTex",
                    northTexRotation: 90,
                    southTex: "@downTex",
                    southTexRotation: 90,
                    downTex: "@eastTex",
                    eastTex: "@southTex",
                    westTex: "@northTex",
                    upTexRotation: 0,
                    downTexRotation: 0,
                    eastTexRotation: 90,
                    westTexRotation: 90,
                },
            },
        ],
        "placement=south,rotation=270": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@eastTex",
                    northTex: "@upTex",
                    northTexRotation: 270,
                    southTex: "@downTex",
                    southTexRotation: 270,
                    downTex: "@westTex",
                    eastTex: "@northTex",
                    westTex: "@southTex",
                    upTexRotation: 0,
                    downTexRotation: 0,
                    eastTexRotation: 90,
                    westTexRotation: 90,
                },
            },
        ],
        "placement=north,rotation=90": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@southTex",
                    northTex: "@downTex",
                    northTexRotation: 180,
                    southTex: "@upTex",
                    southTexRotation: 180,
                    downTex: "@northTex",
                    eastTex: "@westTex",
                    westTex: "@eastTex",
                    upTexRotation: 180,
                    downTexRotation: 180,
                    eastTexRotation: 270,
                    westTexRotation: 270,
                },
            },
        ],
        "placement=north,rotation=0": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@northTex",
                    northTex: "@downTex",
                    northTexRotation: 0,
                    southTex: "@upTex",
                    southTexRotation: 0,
                    downTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                    upTexRotation: 180,
                    downTexRotation: 180,
                    eastTexRotation: 270,
                    westTexRotation: 270,
                },
            },
        ],
        "placement=north,rotation=180": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@westTex",
                    northTex: "@downTex",
                    northTexRotation: 90,
                    southTex: "@upTex",
                    southTexRotation: 90,
                    downTex: "@eastTex",
                    eastTex: "@southTex",
                    westTex: "@northTex",
                    upTexRotation: 180,
                    downTexRotation: 180,
                    eastTexRotation: 270,
                    westTexRotation: 270,
                },
            },
        ],
        "placement=north,rotation=270": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@eastTex",
                    northTex: "@downTex",
                    northTexRotation: 270,
                    southTex: "@upTex",
                    southTexRotation: 270,
                    downTex: "@westTex",
                    eastTex: "@northTex",
                    westTex: "@southTex",
                    upTexRotation: 180,
                    downTexRotation: 180,
                    eastTexRotation: 270,
                    westTexRotation: 270,
                },
            },
        ],
        "placement=west,rotation=0": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@northTex",
                    upTexRotation: 90,
                    downTex: "@southTex",
                    downTexRotation: 90,
                    northTex: "@eastTex",
                    southTex: "@westTex",
                    eastTex: "@upTex",
                    westTex: "@downTex",
                    eastTexRotation: 0,
                    westTexRotation: 0,
                    northTexRotation: 90,
                    southTexRotation: 90,
                },
            },
        ],
        "placement=west,rotation=90": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@southTex",
                    upTexRotation: 90,
                    downTex: "@northTex",
                    downTexRotation: 90,
                    northTex: "@westTex",
                    southTex: "@eastTex",
                    eastTex: "@upTex",
                    westTex: "@downTex",
                    eastTexRotation: 180,
                    westTexRotation: 180,
                    northTexRotation: 90,
                    southTexRotation: 90,
                },
            },
        ],
        "placement=west,rotation=180": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@eastTex",
                    upTexRotation: 90,
                    downTex: "@westTex",
                    downTexRotation: 90,
                    northTex: "@southTex",
                    southTex: "@northTex",
                    eastTex: "@upTex",
                    westTex: "@downTex",
                    eastTexRotation: 270,
                    westTexRotation: 270,
                    northTexRotation: 90,
                    southTexRotation: 90,
                },
            },
        ],
        "placement=west,rotation=270": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@westTex",
                    upTexRotation: 90,
                    downTex: "@eastTex",
                    downTexRotation: 90,
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@upTex",
                    westTex: "@downTex",
                    eastTexRotation: 90,
                    westTexRotation: 90,
                    northTexRotation: 90,
                    southTexRotation: 90,
                },
            },
        ],
        "placement=east,rotation=0": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@northTex",
                    upTexRotation: 270,
                    downTex: "@southTex",
                    downTexRotation: 270,
                    northTex: "@eastTex",
                    southTex: "@westTex",
                    eastTex: "@downTex",
                    westTex: "@upTex",
                    eastTexRotation: 0,
                    westTexRotation: 0,
                    northTexRotation: 270,
                    southTexRotation: 270,
                },
            },
        ],
        "placement=east,rotation=90": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@southTex",
                    upTexRotation: 270,
                    downTex: "@northTex",
                    downTexRotation: 270,
                    northTex: "@westTex",
                    southTex: "@eastTex",
                    eastTex: "@downTex",
                    westTex: "@upTex",
                    eastTexRotation: 180,
                    westTexRotation: 180,
                    northTexRotation: 270,
                    southTexRotation: 270,
                },
            },
        ],
        "placement=east,rotation=180": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@eastTex",
                    upTexRotation: 270,
                    downTex: "@westTex",
                    downTexRotation: 270,
                    northTex: "@southTex",
                    southTex: "@northTex",
                    eastTex: "@downTex",
                    westTex: "@upTex",
                    eastTexRotation: 270,
                    westTexRotation: 270,
                    northTexRotation: 270,
                    southTexRotation: 270,
                },
            },
        ],
        "placement=east,rotation=270": [
            {
                geometryId: "dve_cube",
                inputs: {
                    upTex: "@westTex",
                    upTexRotation: 270,
                    downTex: "@eastTex",
                    downTexRotation: 270,
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@downTex",
                    westTex: "@upTex",
                    eastTexRotation: 90,
                    westTexRotation: 90,
                    northTexRotation: 270,
                    southTexRotation: 270,
                },
            },
        ],
    },
};
const simpleHalfCube = {
    id: "dve_simple_half_cube",
    relationsSchema: [],
    stateSchema: [
        {
            name: "placement",
            bitIndex: 0,
            bitSize: 3,
            values: ["down", "up", "north", "south", "east", "west"],
        },
    ],
    arguments: {
        upDownTextures: {
            type: "texture",
        },
        sideTextures: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "placement=down": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=up": [
            {
                position: [0, 0.5, 0],
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=south": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@sideTextures",
                    downTex: "@sideTextures",
                    northTex: "@upDownTextures",
                    southTex: "@upDownTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=north": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@sideTextures",
                    downTex: "@sideTextures",
                    northTex: "@upDownTextures",
                    southTex: "@upDownTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=west": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@sideTextures",
                    downTex: "@sideTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@upDownTextures",
                    westTex: "@upDownTextures",
                },
            },
        ],
        "placement=east": [
            {
                position: [0.5, 0, 0],
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@sideTextures",
                    downTex: "@sideTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@upDownTextures",
                    westTex: "@upDownTextures",
                },
            },
        ],
    },
};
const pillarCube = {
    id: "dve_pillar_cube",
    relationsSchema: [],
    stateSchema: [
        {
            name: "direction",
            bitIndex: 0,
            bitSize: 2,
            values: ["up-down", "north-south", "east-west"],
        },
    ],
    arguments: {
        sideConnectedTex: {
            type: "texture",
        },
        sideDisconnectedTex: {
            type: "texture",
        },
        sideUpTex: {
            type: "texture",
        },
        sideDownTex: {
            type: "texture",
        },
        upTex: {
            type: "texture",
        },
        downTex: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "direction=up-down": [
            {
                geometryId: "dve_cube",
                inputs: {
                    allTexs: {
                        type: "pillar",
                        texture: "@sideDisconnectedTex",
                        textureRecrod: {
                            sideConnectedTex: "@sideConnectedTex",
                            sideDisconnectedTex: "@sideDisconnectedTex",
                            sideUpTex: "@sideUpTex",
                            sideDownTex: "@sideDownTex",
                            upTex: "@upTex",
                            downTex: "@downTex",
                        },
                        direction: "up-down",
                    },
                },
            },
        ],
        "direction=east-west": [
            {
                geometryId: "dve_cube",
                inputs: {
                    allTexs: {
                        type: "pillar",
                        texture: "@sideDisconnectedTex",
                        textureRecrod: {
                            sideConnectedTex: "@sideConnectedTex",
                            sideDisconnectedTex: "@sideDisconnectedTex",
                            sideUpTex: "@sideUpTex",
                            sideDownTex: "@sideDownTex",
                            upTex: "@upTex",
                            downTex: "@downTex",
                        },
                        direction: "east-west",
                    },
                },
            },
        ],
        "direction=north-south": [
            {
                geometryId: "dve_cube",
                inputs: {
                    allTexs: {
                        type: "pillar",
                        texture: "@sideDisconnectedTex",
                        textureRecrod: {
                            sideConnectedTex: "@sideConnectedTex",
                            sideDisconnectedTex: "@sideDisconnectedTex",
                            sideUpTex: "@sideUpTex",
                            sideDownTex: "@sideDownTex",
                            upTex: "@upTex",
                            downTex: "@downTex",
                        },
                        direction: "north-south",
                    },
                },
            },
        ],
    },
};


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/Examples.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/Examples.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   beachShadeGeometry: () => (/* binding */ beachShadeGeometry),
/* harmony export */   beachShadeModel: () => (/* binding */ beachShadeModel),
/* harmony export */   candlesGeometry1: () => (/* binding */ candlesGeometry1),
/* harmony export */   candlesGeometry2: () => (/* binding */ candlesGeometry2),
/* harmony export */   candlesGeometry3: () => (/* binding */ candlesGeometry3),
/* harmony export */   candlesGeometry4: () => (/* binding */ candlesGeometry4),
/* harmony export */   candlesModel: () => (/* binding */ candlesModel),
/* harmony export */   carpetGeometry: () => (/* binding */ carpetGeometry),
/* harmony export */   carpetModel: () => (/* binding */ carpetModel),
/* harmony export */   chainGeometry: () => (/* binding */ chainGeometry),
/* harmony export */   chainModel: () => (/* binding */ chainModel),
/* harmony export */   diamondGeometry: () => (/* binding */ diamondGeometry),
/* harmony export */   diamondModel: () => (/* binding */ diamondModel),
/* harmony export */   fence: () => (/* binding */ fence),
/* harmony export */   fenceEastWest: () => (/* binding */ fenceEastWest),
/* harmony export */   fenceNorthsouth: () => (/* binding */ fenceNorthsouth),
/* harmony export */   fencePost: () => (/* binding */ fencePost),
/* harmony export */   leverGeometry: () => (/* binding */ leverGeometry),
/* harmony export */   leverGeometryBase: () => (/* binding */ leverGeometryBase),
/* harmony export */   leverGeometryDown: () => (/* binding */ leverGeometryDown),
/* harmony export */   leverModel: () => (/* binding */ leverModel)
/* harmony export */ });
const chainGeometry = {
    id: "dve_chain",
    divisor: [16, 16, 16],
    doNotBuildRules: true,
    arguments: {
        texture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "quad",
            points: [
                [5, 16, 11],
                [11, 16, 5],
                [11, 0, 5],
                [5, 0, 11],
            ],
            uv: [0, 0, 6, 16],
            texture: "@texture",
            doubleSided: true,
        },
        {
            type: "quad",
            points: [
                [11, 16, 11],
                [5, 16, 5],
                [5, 0, 5],
                [11, 0, 11],
            ],
            uv: [0, 0, 6, 16],
            texture: "@texture",
            doubleSided: true,
        },
    ],
};
const chainModel = {
    id: "dve_chain",
    arguments: {
        texture: {
            type: "texture",
        },
    },
    relationsSchema: [],
    properties: {
        dve_placing_strategy: "axis=y",
    },
    stateSchema: [
        {
            name: "axis",
            bitIndex: 0,
            bitSize: 2,
            values: ["y", "x", "z"],
        },
    ],
    conditonalNodes: {},
    stateNodes: {
        "axis=y": [
            {
                geometryId: "dve_chain",
                inputs: {
                    texture: "@texture",
                },
            },
        ],
        "axis=x": [
            {
                geometryId: "dve_chain",
                rotation: [90, 0, 0],
                inputs: {
                    texture: "@texture",
                },
            },
        ],
        "axis=z": [
            {
                geometryId: "dve_chain",
                rotation: [0, 0, 90],
                inputs: {
                    texture: "@texture",
                },
            },
        ],
    },
};
const carpetGeometry = {
    id: "dve_carpet",
    divisor: [16, 16, 16],
    arguments: {
        topBottomTex: {
            type: "texture",
        },
        sideTex: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [16, 1, 16],
            ],
            faces: {
                up: {
                    texture: "@topBottomTex",
                    uv: [0, 0, 16, 16],
                },
                down: {
                    texture: "@topBottomTex",
                    uv: [0, 0, 16, 16],
                },
                north: {
                    texture: "@sideTex",
                    uv: [0, 0, 16, 1],
                },
                south: {
                    texture: "@sideTex",
                    uv: [0, 0, 16, 1],
                },
                east: {
                    texture: "@sideTex",
                    uv: [0, 0, 16, 1],
                },
                west: {
                    texture: "@sideTex",
                    uv: [0, 0, 16, 1],
                },
            },
        },
    ],
};
const carpetModel = {
    id: "dve_carpet",
    arguments: {
        topBottomTex: {
            type: "texture",
        },
        sideTex: {
            type: "texture",
        },
    },
    properties: {
        dve_placing_strategy: "*",
    },
    relationsSchema: [],
    stateSchema: [],
    conditonalNodes: {},
    stateNodes: {
        "*": [
            {
                geometryId: "dve_carpet",
                inputs: {
                    topBottomTex: "@topBottomTex",
                    sideTex: "@sideTex",
                },
            },
        ],
    },
};
const fencePost = {
    id: "dve_fence_post",
    divisor: [16, 16, 16],
    arguments: {
        upTex: {
            type: "texture",
        },
        downTex: {
            type: "texture",
        },
        northTex: {
            type: "texture",
        },
        southTex: {
            type: "texture",
        },
        eastTex: {
            type: "texture",
        },
        westTex: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [6, 0, 6],
                [10, 16, 10],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: [6, 6, 10, 10],
                },
                down: {
                    texture: "@downTex",
                    uv: [6, 6, 10, 10],
                },
                north: {
                    texture: "@northTex",
                    uv: [6, 0, 10, 16],
                },
                south: {
                    texture: "@southTex",
                    uv: [6, 0, 10, 16],
                },
                east: {
                    texture: "@eastTex",
                    uv: [6, 0, 10, 16],
                },
                west: {
                    texture: "@westTex",
                    uv: [6, 0, 10, 16],
                },
            },
        },
    ],
};
const fenceEastWest = {
    id: "dve_fence_east_west",
    divisor: [16, 16, 16],
    arguments: {
        upTex: {
            type: "texture",
        },
        downTex: {
            type: "texture",
        },
        northTex: {
            type: "texture",
        },
        southTex: {
            type: "texture",
        },
        eastTex: {
            type: "texture",
        },
        westTex: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 12, 7],
                [6, 15, 9],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: [0, 7, 7, 9],
                },
                down: {
                    texture: "@downTex",
                    uv: [0, 7, 7, 9],
                },
                north: {
                    texture: "@northTex",
                    uv: [0, 7, 6, 10],
                },
                south: {
                    texture: "@southTex",
                    uv: [0, 7, 6, 10],
                },
                east: {
                    texture: "@eastTex",
                    uv: [0, 7, 6, 10],
                },
                west: {
                    texture: "@westTex",
                    uv: [0, 7, 6, 10],
                },
            },
        },
        {
            type: "box",
            points: [
                [0, 6, 7],
                [6, 9, 9],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: [0, 7, 7, 9],
                },
                down: {
                    texture: "@downTex",
                    uv: [0, 7, 7, 9],
                },
                north: {
                    texture: "@northTex",
                    uv: [0, 7, 6, 10],
                },
                south: {
                    texture: "@southTex",
                    uv: [0, 7, 6, 10],
                },
                east: {
                    texture: "@eastTex",
                    uv: [0, 7, 6, 10],
                },
                west: {
                    texture: "@westTex",
                    uv: [0, 7, 6, 10],
                },
            },
        },
    ],
};
const fenceNorthsouth = {
    id: "dve_fence_north_south",
    divisor: [16, 16, 16],
    arguments: {
        upTex: {
            type: "texture",
        },
        downTex: {
            type: "texture",
        },
        northTex: {
            type: "texture",
        },
        southTex: {
            type: "texture",
        },
        eastTex: {
            type: "texture",
        },
        westTex: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [7, 12, 0],
                [9, 15, 6],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: [7, 0, 9, 7],
                },
                down: {
                    texture: "@downTex",
                    uv: [7, 0, 9, 7],
                },
                north: {
                    texture: "@northTex",
                    uv: [0, 7, 6, 10],
                },
                south: {
                    texture: "@southTex",
                    uv: [0, 7, 6, 10],
                },
                east: {
                    texture: "@eastTex",
                    uv: [0, 7, 6, 10],
                },
                west: {
                    texture: "@westTex",
                    uv: [0, 7, 6, 10],
                },
            },
        },
        {
            type: "box",
            points: [
                [7, 6, 0],
                [9, 9, 6],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: [7, 0, 9, 7],
                },
                down: {
                    texture: "@downTex",
                    uv: [7, 0, 9, 7],
                },
                north: {
                    texture: "@northTex",
                    uv: [0, 7, 6, 10],
                },
                south: {
                    texture: "@southTex",
                    uv: [0, 7, 6, 10],
                },
                east: {
                    texture: "@eastTex",
                    uv: [0, 7, 6, 10],
                },
                west: {
                    texture: "@westTex",
                    uv: [0, 7, 6, 10],
                },
            },
        },
    ],
};
const fence = {
    id: "dve_fence",
    divisor: [16, 16, 16],
    arguments: {
        southTex: {
            type: "texture",
        },
        northTex: {
            type: "texture",
        },
        eastTex: {
            type: "texture",
        },
        westTex: {
            type: "texture",
        },
        upTex: {
            type: "texture",
        },
        downTex: {
            type: "texture",
        },
    },
    relationsSchema: [
        {
            name: "same-east",
            conditions: [
                {
                    type: "same-voxel",
                    direction: [1, 0, 0],
                },
            ],
        },
        {
            name: "same-west",
            conditions: [
                {
                    type: "same-voxel",
                    direction: [-1, 0, 0],
                },
            ],
        },
        {
            name: "same-north",
            conditions: [
                {
                    type: "same-voxel",
                    direction: [0, 0, 1],
                },
            ],
        },
        {
            name: "same-south",
            conditions: [
                {
                    type: "same-voxel",
                    direction: [0, 0, -1],
                },
            ],
        },
    ],
    stateSchema: [],
    conditonalNodes: {
        "*|same-south=true": [
            {
                geometryId: "dve_fence_north_south",
                inputs: {
                    upTex: "@upTex",
                    downTex: "@downTex",
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
        "*|same-north=true": [
            {
                geometryId: "dve_fence_north_south",
                position: [0, 0, 10],
                inputs: {
                    upTex: "@upTex",
                    downTex: "@downTex",
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
        "*|same-east=true": [
            {
                position: [10, 0, 0],
                geometryId: "dve_fence_east_west",
                inputs: {
                    upTex: "@upTex",
                    downTex: "@downTex",
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
        "*|same-west=true": [
            {
                geometryId: "dve_fence_east_west",
                inputs: {
                    upTex: "@upTex",
                    downTex: "@downTex",
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
    },
    properties: {
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_fence_post",
                inputs: {
                    upTex: "@upTex",
                    downTex: "@downTex",
                    northTex: "@northTex",
                    southTex: "@southTex",
                    eastTex: "@eastTex",
                    westTex: "@westTex",
                },
            },
        ],
    },
};
const candlesGeometry1 = {
    id: "dve_candle_state_1",
    divisor: [16, 16, 16],
    doNotBuildRules: true,
    arguments: {
        candleTexture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [7, 0, 7],
                [9, 6, 9],
            ],
            faces: {
                up: {
                    texture: "@candleTexture",
                    uv: [10, 13, 11, 15],
                },
                down: {
                    texture: "@candleTexture",
                    uv: [9, 12, 12, 16],
                },
                north: {
                    texture: "@candleTexture",
                    uv: [0, 10, 2, 16],
                },
                south: {
                    texture: "@candleTexture",
                    uv: [3, 10, 5, 16],
                },
                east: {
                    texture: "@candleTexture",
                    uv: [6, 10, 8, 16],
                },
                west: {
                    texture: "@candleTexture",
                    uv: [0, 10, 2, 16],
                },
            },
        },
        {
            type: "quad",
            points: [
                [7, 8, 9],
                [9, 8, 7],
                [9, 6, 7],
                [7, 6, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
        {
            type: "quad",
            points: [
                [9, 8, 9],
                [7, 8, 7],
                [7, 6, 7],
                [9, 6, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
    ],
};
const candlesGeometry2 = {
    id: "dve_candle_state_2",
    doNotBuildRules: true,
    divisor: [16, 16, 16],
    arguments: {
        candleTexture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [7, 0, 7],
                [9, 5, 9],
            ],
            faces: {
                up: {
                    texture: "@candleTexture",
                    uv: [10, 13, 11, 15],
                },
                down: {
                    texture: "@candleTexture",
                    uv: [9, 12, 12, 16],
                },
                north: {
                    texture: "@candleTexture",
                    uv: [0, 11, 2, 16],
                },
                south: {
                    texture: "@candleTexture",
                    uv: [3, 11, 5, 16],
                },
                east: {
                    texture: "@candleTexture",
                    uv: [6, 11, 8, 16],
                },
                west: {
                    texture: "@candleTexture",
                    uv: [0, 11, 2, 16],
                },
            },
        },
        {
            type: "quad",
            points: [
                [7, 7, 9],
                [9, 7, 7],
                [9, 5, 7],
                [7, 5, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
        {
            type: "quad",
            points: [
                [9, 7, 9],
                [7, 7, 7],
                [7, 5, 7],
                [9, 5, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
    ],
};
const candlesGeometry3 = {
    id: "dve_candle_state_3",
    doNotBuildRules: true,
    divisor: [16, 16, 16],
    arguments: {
        candleTexture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [7, 0, 7],
                [9, 4, 9],
            ],
            faces: {
                up: {
                    texture: "@candleTexture",
                    uv: [10, 13, 11, 15],
                },
                down: {
                    texture: "@candleTexture",
                    uv: [9, 12, 12, 16],
                },
                north: {
                    texture: "@candleTexture",
                    uv: [0, 12, 2, 16],
                },
                south: {
                    texture: "@candleTexture",
                    uv: [3, 12, 5, 16],
                },
                east: {
                    texture: "@candleTexture",
                    uv: [6, 12, 8, 16],
                },
                west: {
                    texture: "@candleTexture",
                    uv: [0, 12, 2, 16],
                },
            },
        },
        {
            type: "quad",
            points: [
                [7, 6, 9],
                [9, 6, 7],
                [9, 4, 7],
                [7, 4, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
        {
            type: "quad",
            points: [
                [9, 6, 9],
                [7, 6, 7],
                [7, 4, 7],
                [9, 4, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
    ],
};
const candlesGeometry4 = {
    id: "dve_candle_state_4",
    doNotBuildRules: true,
    divisor: [16, 16, 16],
    arguments: {
        candleTexture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [7, 0, 7],
                [9, 3, 9],
            ],
            faces: {
                up: {
                    texture: "@candleTexture",
                    uv: [10, 13, 11, 15],
                },
                down: {
                    texture: "@candleTexture",
                    uv: [9, 12, 12, 1],
                },
                north: {
                    texture: "@candleTexture",
                    uv: [0, 13, 2, 1],
                },
                south: {
                    texture: "@candleTexture",
                    uv: [3, 13, 5, 1],
                },
                east: {
                    texture: "@candleTexture",
                    uv: [6, 13, 8, 1],
                },
                west: {
                    texture: "@candleTexture",
                    uv: [0, 13, 2, 1],
                },
            },
        },
        {
            type: "quad",
            points: [
                [7, 5, 9],
                [9, 5, 7],
                [9, 3, 7],
                [7, 3, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
        {
            type: "quad",
            points: [
                [9, 5, 9],
                [7, 5, 7],
                [7, 3, 7],
                [9, 3, 9],
            ],
            uv: [14, 14, 16, 16],
            texture: "@candleTexture",
            doubleSided: true,
        },
    ],
};
const candlesModel = {
    id: "dve_candle",
    divisor: [16, 16, 16],
    arguments: {
        candleTexture: {
            type: "texture",
        },
        candleLitTexture: {
            type: "texture",
        },
    },
    relationsSchema: [],
    properties: {
        dve_logic_data: [
            {
                type: "state",
                value: {
                    lit: "true",
                },
                true: [
                    {
                        type: "tag",
                        tagId: "dve_is_light_source",
                        value: true,
                    },
                ],
                false: [
                    {
                        type: "tag",
                        tagId: "dve_is_light_source",
                        value: false,
                    },
                ],
            },
        ],
        dve_placing_strategy: "*",
    },
    stateSchema: [
        {
            name: "num_candles",
            bitIndex: 0,
            bitSize: 2,
        },
        {
            name: "lit",
            bitIndex: 2,
            bitSize: 1,
            values: ["false", "true"],
        },
    ],
    effects: [
        {
            type: "fx-points",
            effectId: "candle_particles",
            values: {
                "num_candles=0,lit=true": [[8, 8.5, 8]],
                "num_candles=1,lit=true": [
                    [8 + -2, 8.5, 8],
                    [8 + 2, 8.5, 8],
                ],
                "num_candles=2,lit=true": [
                    [8 + -2, 8.5, 8 + 2],
                    [8 + 2, 7.5, 8 + 2],
                    [8 + 2, 6.5, 8 + -2],
                ],
                "num_candles=3,lit=true": [
                    [8 + -2, 8.5, 8 + 2],
                    [8 + 2, 7.5, 8 + 2],
                    [8 + 2, 6.5, 8 + -2],
                    [8 + -2, 5.5, 8 + -2],
                ],
            },
        },
    ],
    conditonalNodes: {},
    stateNodes: {
        "num_candles=0,lit=false": [
            {
                geometryId: "dve_candle_state_1",
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
        ],
        "num_candles=1,lit=false": [
            {
                geometryId: "dve_candle_state_1",
                position: [-2, 0, 0],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
            {
                geometryId: "dve_candle_state_2",
                position: [2, 0, 0],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
        ],
        "num_candles=2,lit=false": [
            {
                geometryId: "dve_candle_state_1",
                position: [-2, 0, 2],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
            {
                geometryId: "dve_candle_state_2",
                position: [2, 0, 2],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
            {
                geometryId: "dve_candle_state_3",
                position: [2, 0, -2],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
        ],
        "num_candles=3,lit=false": [
            {
                geometryId: "dve_candle_state_1",
                position: [-2, 0, 2],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
            {
                geometryId: "dve_candle_state_2",
                position: [2, 0, 2],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
            {
                geometryId: "dve_candle_state_3",
                position: [2, 0, -2],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
            {
                geometryId: "dve_candle_state_4",
                position: [-2, 0, -2],
                inputs: {
                    candleTexture: "@candleTexture",
                },
            },
        ],
        "num_candles=0,lit=true": [
            {
                geometryId: "dve_candle_state_1",
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
        ],
        "num_candles=1,lit=true": [
            {
                geometryId: "dve_candle_state_1",
                position: [-2, 0, 0],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
            {
                geometryId: "dve_candle_state_2",
                position: [2, 0, 0],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
        ],
        "num_candles=2,lit=true": [
            {
                geometryId: "dve_candle_state_1",
                position: [-2, 0, 2],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
            {
                geometryId: "dve_candle_state_2",
                position: [2, 0, 2],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
            {
                geometryId: "dve_candle_state_3",
                position: [2, 0, -2],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
        ],
        "num_candles=3,lit=true": [
            {
                geometryId: "dve_candle_state_1",
                position: [-2, 0, 2],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
            {
                geometryId: "dve_candle_state_2",
                position: [2, 0, 2],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
            {
                geometryId: "dve_candle_state_3",
                position: [2, 0, -2],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
            {
                geometryId: "dve_candle_state_4",
                position: [-2, 0, -2],
                inputs: {
                    candleTexture: "@candleLitTexture",
                },
            },
        ],
    },
};
const leverGeometryBase = {
    id: "dve_lever_model_base",
    divisor: [16, 16, 16],
    arguments: {
        texture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [4, 0, 4],
                [12, 3, 12],
            ],
            faces: {
                up: {
                    texture: "@texture",
                    uv: [4, 4, 12, 12],
                },
                down: {
                    texture: "@texture",
                    uv: [5, 4, 10, 12],
                },
                north: {
                    texture: "@texture",
                    uv: [5, 0, 10, 3],
                },
                south: {
                    texture: "@texture",
                    uv: [5, 0, 10, 3],
                },
                east: {
                    texture: "@texture",
                    uv: [4, 0, 12, 3],
                },
                west: {
                    texture: "@texture",
                    uv: [4, 0, 12, 3],
                },
            },
        },
    ],
};
const leverGeometryDown = {
    id: "dve_lever_model",
    divisor: [16, 16, 16],
    doNotBuildRules: true,
    arguments: {
        texture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [7, 0, 7],
                [9, 14, 9],
            ],
            faces: {
                up: {
                    texture: "@texture",
                    uv: [7, 0, 9, 14],
                },
                down: {
                    texture: "@texture",
                    uv: [7, 0, 9, 14],
                },
                north: {
                    texture: "@texture",
                    uv: [7, 0, 9, 14],
                },
                south: {
                    texture: "@texture",
                    uv: [7, 0, 9, 14],
                },
                east: {
                    texture: "@texture",
                    uv: [7, 0, 9, 14],
                },
                west: {
                    texture: "@texture",
                    uv: [7, 0, 9, 14],
                },
            },
        },
    ],
};
const leverGeometry = [leverGeometryBase, leverGeometryDown];
const leverModel = {
    id: "dve_lever",
    divisor: [16, 16, 16],
    arguments: {
        baseTexture: {
            type: "texture",
        },
        leverTexture: {
            type: "texture",
        },
    },
    properties: {
        dve_placing_strategy: "*",
    },
    relationsSchema: [],
    stateSchema: [
        {
            name: "placement",
            bitIndex: 0,
            bitSize: 3,
            values: ["down", "up", "north", "south", "east", "west"],
        },
        {
            name: "direction",
            bitIndex: 3,
            bitSize: 2,
            values: ["north", "south", "east", "west"],
        },
        {
            name: "state",
            bitIndex: 5,
            bitSize: 1,
            values: ["off", "on"],
        },
    ],
    conditonalNodes: {},
    stateNodes: {
        "placement=down,direction=north,state=off": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -2, -3],
                rotation: [-45, 0, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=down,direction=north,state=on": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -2, 3],
                rotation: [45, 0, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=down,direction=south,state=off": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -0.8, 3],
                rotation: [45, 0, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=down,direction=south,state=on": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -0.8, -3],
                rotation: [-45, 0, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=down,direction=east,state=off": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [-3, -8, 0],
                rotation: [0, 0, 45],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=down,direction=east,state=on": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [3, -8, 0],
                rotation: [0, 0, -45],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=down,direction=west,state=off": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [3, -8, 0],
                rotation: [0, 0, -45],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=down,direction=west,state=on": [
            {
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [-3, -8, 0],
                rotation: [0, 0, 45],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        //placment up
        "placement=up,direction=north,state=off": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [45, 0, 0],
                position: [0, 2, -3],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=up,direction=north,state=on": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [-45, 0, 0],
                position: [0, 2, 3],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=up,direction=south,state=off": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [-45, 0, 0],
                position: [0, 2, 3],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=up,direction=south,state=on": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [45, 0, 0],
                position: [0, 2, -3],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=up,direction=east,state=off": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [0, 0, -45],
                position: [-3, 2, -0],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=up,direction=east,state=on": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [0, 0, 45],
                position: [3, 2, -0],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=up,direction=west,state=off": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [0, 0, 45],
                position: [3, 2, -0],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=up,direction=west,state=on": [
            {
                rotation: [0, 0, 180],
                rotationPivot: [8, 8, 8],
                geometryId: "dve_lever_model_base",
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                rotation: [0, 0, -45],
                position: [-3, 2, -0],
                rotationPivot: [8, 8, 8],
                flip: [0, 1, 0],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        //placement north
        "placement=north,direction=north,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [-90 - 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=north,direction=north,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [-90 + 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=north,direction=south,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [-90 + 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=north,direction=south,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [-90 - 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=north,direction=east,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [-5, 0, 8],
                rotation: [-90, 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=north,direction=east,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [5, 0, 8],
                rotation: [-90, -45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=north,direction=west,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [-5, 0, 8],
                rotation: [-90, 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=north,direction=west,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [-90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [5, 0, 8],
                rotation: [-90, -45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=north,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [90 + 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=north,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [90 - 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=south,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [90 - 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=south,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [90 + 45, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=east,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [-5, 0, 8],
                rotation: [90, -45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=east,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [5, 0, 8],
                rotation: [90, 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=west,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [-5, 0, 8],
                rotation: [90, -45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=south,direction=west,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [90, 0, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [5, 0, 8],
                rotation: [90, 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=north,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [90, -90, 45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=north,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [90, -90, -45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=south,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [90, -90, -45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=south,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [90, -90, 45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=east,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, 5],
                rotation: [90, -90 + 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=east,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, -5],
                rotation: [90, -90 - 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=west,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, -5],
                rotation: [90, -90 - 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=east,direction=west,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, 90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, 5],
                rotation: [90, -90 + 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=north,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [90, 90, -45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=north,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [90, 90, 45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=south,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, 5, 8],
                rotation: [90, 90, 45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=south,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [0, -5, 8],
                rotation: [90, 90, -45],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=east,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, 5],
                rotation: [90, 90 - 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=east,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, -5],
                rotation: [90, 90 + 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=west,state=off": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, -5],
                rotation: [90, 90 + 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
        "placement=west,direction=west,state=on": [
            {
                geometryId: "dve_lever_model_base",
                rotation: [0, 0, -90],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@baseTexture",
                },
            },
            {
                geometryId: "dve_lever_model",
                position: [8, 0, 5],
                rotation: [90, 90 - 45, 0],
                rotationPivot: [8, 8, 8],
                inputs: {
                    texture: "@leverTexture",
                },
            },
        ],
    },
};
const diamondGeometry = {
    id: "dve_diamond",
    doNotBuildRules: true,
    arguments: {
        texture: {
            type: "texture",
        },
    },
    nodes: [
        //top
        {
            type: "triangle",
            points: [
                [0.5, 0.5, 0],
                [0.5, 1, 0.5],
                [0, 0.5, 0.5],
            ],
            texture: "@texture",
            uv: [
                [0.5, 0.5],
                [0.5, 1],
                [0, 0.5],
            ],
        },
        {
            type: "triangle",
            points: [
                [1, 0.5, 0.5],
                [0.5, 1, 0.5],
                [0.5, 0.5, 0],
            ],
            texture: "@texture",
            uv: [
                [1, 0.5],
                [0.5, 1],
                [0.5, 0.5],
            ],
        },
        {
            type: "triangle",
            points: [
                [0.5, 0.5, 1],
                [0.5, 1, 0.5],
                [1, 0.5, 0.5],
            ],
            texture: "@texture",
            uv: [
                [0.5, 0.5],
                [1, 0.5],
                [0.5, 1],
            ],
        },
        {
            type: "triangle",
            points: [
                [0, 0.5, 0.5],
                [0.5, 1, 0.5],
                [0.5, 0.5, 1],
            ],
            texture: "@texture",
            uv: [
                [0, 0.5],
                [0.5, 1],
                [0.5, 0.5],
            ],
        },
        //bottom
        {
            type: "triangle",
            points: [
                [0, 0.5, 0.5],
                [0.5, 0, 0.5],
                [0.5, 0.5, 0],
            ],
            texture: "@texture",
            uv: [
                [0, 0.5],
                [0.5, 1],
                [0.5, 0.5],
            ],
        },
        {
            type: "triangle",
            points: [
                [0.5, 0.5, 0],
                [0.5, 0, 0.5],
                [1, 0.5, 0.5],
            ],
            texture: "@texture",
            uv: [
                [0.5, 0.5],
                [0.5, 1],
                [1, 0.5],
            ],
        },
        {
            type: "triangle",
            points: [
                [1, 0.5, 0.5],
                [0.5, 0, 0.5],
                [0.5, 0.5, 1],
            ],
            texture: "@texture",
            uv: [
                [0.5, 1],
                [1, 0.5],
                [0.5, 0.5],
            ],
        },
        {
            type: "triangle",
            points: [
                [0.5, 0.5, 1],
                [0.5, 0, 0.5],
                [0, 0.5, 0.5],
            ],
            texture: "@texture",
            uv: [
                [0.5, 0.5],
                [0.5, 1],
                [0, 0.5],
            ],
        },
    ],
};
const diamondModel = {
    id: "dve_diamond",
    relationsSchema: [],
    stateSchema: [],
    arguments: {
        texture: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_diamond",
                inputs: {
                    texture: "@texture",
                },
            },
        ],
    },
};
const beachShadeGeometry = {
    id: "dve_beach_shade",
    doNotBuildRules: true,
    arguments: {
        poleTexture: {
            type: "texture",
        },
        canopyTexture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "custom",
            id: "beach_shade",
            inputs: {
                poleTexture: "@poleTexture",
                canopyTexture: "@canopyTexture",
            },
        },
    ],
};
const beachShadeModel = {
    id: "dve_beach_shade",
    relationsSchema: [],
    stateSchema: [],
    arguments: {
        poleTexture: {
            type: "texture",
        },
        canopyTexture: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_beach_shade",
                inputs: {
                    poleTexture: "@poleTexture",
                    canopyTexture: "@canopyTexture",
                },
            },
        ],
    },
};


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/FarmVoxelModels.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/FarmVoxelModels.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   farmGeometry: () => (/* binding */ farmGeometry),
/* harmony export */   farmModels: () => (/* binding */ farmModels)
/* harmony export */ });
const farmlandGeometry = {
    id: "dve_farmland",
    divisor: [16, 16, 16],
    arguments: {
        upTex: {
            type: "texture",
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        northTex: {
            type: "texture",
        },
        southTex: {
            type: "texture",
        },
        eastTex: {
            type: "texture",
        },
        westTex: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [16, 13, 16],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: [0, 0, 16, 16],
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: [0, 0, 16, 16],
                },
                north: {
                    texture: "@northTex",
                    uv: [0, 0, 16, 13],
                },
                south: {
                    texture: "@southTex",
                    uv: [0, 0, 16, 13],
                },
                east: {
                    texture: "@eastTex",
                    uv: [0, 0, 16, 13],
                },
                west: {
                    texture: "@westTex",
                    uv: [0, 0, 16, 13],
                },
            },
        },
    ],
};
const farmlandModel = {
    id: "dve_farmland",
    relationsSchema: [],
    stateSchema: [
        {
            name: "moist",
            bitIndex: 0,
            bitSize: 1,
            values: ["false", "true"],
        },
        {
            name: "rotation",
            bitIndex: 1,
            bitSize: 1,
            values: ["0", "90"],
        },
    ],
    arguments: {
        topTexture: {
            type: "texture",
        },
        sideTexture: {
            type: "texture",
        },
        moistTexture: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
        dve_simulation_behavior: "dve_frarmland",
    },
    stateNodes: {
        "moist=false,rotation=0": [
            {
                geometryId: "dve_farmland",
                inputs: {
                    upTex: "@topTexture",
                    downTex: "@sideTexture",
                    northTex: "@sideTexture",
                    southTex: "@sideTexture",
                    eastTex: "@sideTexture",
                    westTex: "@sideTexture",
                },
            },
        ],
        "moist=false,rotation=90": [
            {
                geometryId: "dve_farmland",
                inputs: {
                    upTex: "@topTexture",
                    upTexRotation: 90,
                    downTex: "@sideTexture",
                    northTex: "@sideTexture",
                    southTex: "@sideTexture",
                    eastTex: "@sideTexture",
                    westTex: "@sideTexture",
                },
            },
        ],
        "moist=true,rotation=0": [
            {
                geometryId: "dve_farmland",
                inputs: {
                    upTex: "@moistTexture",
                    downTex: "@sideTexture",
                    northTex: "@sideTexture",
                    southTex: "@sideTexture",
                    eastTex: "@sideTexture",
                    westTex: "@sideTexture",
                },
            },
        ],
        "moist=true,rotation=90": [
            {
                geometryId: "dve_farmland",
                inputs: {
                    upTex: "@moistTexture",
                    upTexRotation: 90,
                    downTex: "@sideTexture",
                    northTex: "@sideTexture",
                    southTex: "@sideTexture",
                    eastTex: "@sideTexture",
                    westTex: "@sideTexture",
                },
            },
        ],
    },
};
const cropGeometry = {
    id: "dve_crop",
    doNotBuildRules: true,
    cullingProcedure: {
        type: "none",
    },
    divisor: [16, 16, 16],
    arguments: {
        texture: {
            type: "texture",
        },
        doubleSided: {
            type: "boolean",
            default: true,
        },
    },
    nodes: [
        {
            type: "quad",
            points: [
                [16, 16, 2],
                [0, 16, 2],
                [0, 0, 2],
                [16, 0, 2],
            ],
            doubleSided: "@doubleSided",
            uv: [0, 0, 16, 16],
            texture: "@texture",
        },
        {
            type: "quad",
            points: [
                [16, 16, 14],
                [0, 16, 14],
                [0, 0, 14],
                [16, 0, 14],
            ],
            doubleSided: "@doubleSided",
            uv: [0, 0, 16, 16],
            texture: "@texture",
        },
        {
            type: "quad",
            points: [
                [2, 16, 16],
                [2, 16, 0],
                [2, 0, 0],
                [2, 0, 16],
            ],
            doubleSided: "@doubleSided",
            uv: [0, 0, 16, 16],
            texture: "@texture",
        },
        {
            type: "quad",
            points: [
                [14, 16, 16],
                [14, 16, 0],
                [14, 0, 0],
                [14, 0, 16],
            ],
            doubleSided: "@doubleSided",
            uv: [0, 0, 16, 16],
            texture: "@texture",
        },
    ],
};
const cropModel = {
    id: "dve_crop",
    divisor: [16, 16, 16],
    relationsSchema: [],
    stateSchema: [
        {
            name: "level",
            bitIndex: 0,
            bitSize: 3,
        },
    ],
    arguments: {
        doubleSided: {
            type: "boolean",
            default: false,
        },
        level1: {
            type: "texture",
        },
        level2: {
            type: "texture",
        },
        level3: {
            type: "texture",
        },
        level4: {
            type: "texture",
        },
        level5: {
            type: "texture",
        },
        level6: {
            type: "texture",
        },
        level7: {
            type: "texture",
        },
    },
    properties: {
        dve_placing_strategy: "*",
        dve_simulation_behavior: "dve_crop",
    },
    conditonalNodes: {},
    stateNodes: {
        "level=0": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level1",
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "level=1": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level2",
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "level=2": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level3",
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "level=3": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level4",
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "level=4": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level5",
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "level=5": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level6",
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "level=6": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level7",
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "level=7": [
            {
                geometryId: "dve_crop",
                position: [0, -3, 0],
                inputs: {
                    texture: "@level8",
                    doubleSided: "@doubleSided",
                },
            },
        ],
    },
};
const farmGeometry = [farmlandGeometry, cropGeometry];
const farmModels = [farmlandModel, cropModel];


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/LiquidVoxelModel.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/LiquidVoxelModel.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   liquidGeometry: () => (/* binding */ liquidGeometry),
/* harmony export */   liquidModel: () => (/* binding */ liquidModel)
/* harmony export */ });
const liquidGeometry = {
    id: "dve_liquid",
    arguments: {
        stillTexture: {
            type: "texture",
        },
        flowTexture: {
            type: "texture",
        },
    },
    nodes: [
        {
            type: "custom",
            id: "liquid",
            inputs: {
                stillTexture: "@stillTexture",
                flowTexture: "@flowTexture",
            },
        },
    ],
};
const liquidModel = {
    id: "dve_liquid",
    relationsSchema: [],
    stateSchema: [],
    arguments: {
        stillTexture: {
            type: "texture",
        },
        flowTexture: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    properties: {
        dve_placing_strategy: "*",
    },
    stateNodes: {
        "*": [
            {
                geometryId: "dve_liquid",
                inputs: {
                    stillTexture: "@stillTexture",
                    flowTexture: "@flowTexture",
                },
            },
        ],
    },
};


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/PanelVoxelGeometry.js"
/*!*****************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/PanelVoxelGeometry.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   diagonalFlatPanelEastWest: () => (/* binding */ diagonalFlatPanelEastWest),
/* harmony export */   diagonalFlatPanelWestEast: () => (/* binding */ diagonalFlatPanelWestEast),
/* harmony export */   thinPanel: () => (/* binding */ thinPanel)
/* harmony export */ });
const diagonalFlatPanelWestEast = {
    id: "dve_diagonal_flat_panel_west_east",
    arguments: {
        texture: {
            type: "texture",
        },
        uvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        textureRotation: {
            type: "int",
            default: 0,
        },
        doubleSided: {
            type: "boolean",
            default: false,
        },
    },
    nodes: [
        {
            type: "quad",
            points: [
                [0, 1, 1],
                [1, 1, 0],
                [1, 0, 0],
                [0, 0, 1],
            ],
            doubleSided: "@doubleSided",
            uv: "@uvs",
            texture: "@texture",
            rotation: "@textureRotation",
        },
    ],
};
const diagonalFlatPanelEastWest = {
    id: "dve_diagonal_flat_panel_east_west",
    arguments: {
        texture: {
            type: "texture",
        },
        uvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        textureRotation: {
            type: "int",
            default: 0,
        },
        transaprent: {
            type: "boolean",
            default: false,
        },
        doubleSided: {
            type: "boolean",
            default: false,
        },
    },
    nodes: [
        {
            type: "quad",
            points: [
                [1, 1, 1],
                [0, 1, 0],
                [0, 0, 0],
                [1, 0, 1],
            ],
            doubleSided: "@doubleSided",
            uv: "@uvs",
            texture: "@texture",
            rotation: "@textureRotation",
        },
    ],
};
const thinPanel = {
    id: "dve_thin_panel",
    arguments: {
        upTex: {
            type: "texture",
        },
        upUvs: {
            type: "box-uv",
            default: [0, 0, 1, 3 / 16],
        },
        upTexRotation: {
            type: "int",
            default: 0,
        },
        downTex: {
            type: "texture",
        },
        downUvs: {
            type: "box-uv",
            default: [0, 0, 1, 3 / 16],
        },
        downTexRotation: {
            type: "int",
            default: 0,
        },
        northTex: {
            type: "texture",
        },
        northUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        northTexRotation: {
            type: "int",
            default: 0,
        },
        southTex: {
            type: "texture",
        },
        southUvs: {
            type: "box-uv",
            default: [0, 0, 1, 1],
        },
        southTexRotation: {
            type: "int",
            default: 0,
        },
        eastTex: {
            type: "texture",
        },
        eastUvs: {
            type: "box-uv",
            default: [0, 0, 3 / 16, 1],
        },
        eastTexRotation: {
            type: "int",
            default: 0,
        },
        westTex: {
            type: "texture",
        },
        westUvs: {
            type: "box-uv",
            default: [0, 0, 3 / 16, 1],
        },
        westTexRotation: {
            type: "int",
            default: 0,
        },
    },
    nodes: [
        {
            type: "box",
            points: [
                [0, 0, 0],
                [1, 1, 3 / 16],
            ],
            faces: {
                up: {
                    texture: "@upTex",
                    uv: "@upUvs",
                    rotation: "@upTexRotation",
                },
                down: {
                    texture: "@downTex",
                    uv: "@downUvs",
                    rotation: "@downTexRotation",
                },
                north: {
                    texture: "@northTex",
                    uv: "@northUvs",
                    rotation: "@northTexRotation",
                },
                south: {
                    texture: "@southTex",
                    uv: "@southUvs",
                    rotation: "@southTexRotation",
                },
                east: {
                    texture: "@eastTex",
                    uv: "@eastUvs",
                    rotation: "@eastTexRotation",
                },
                west: {
                    texture: "@westTex",
                    uv: "@westUvs",
                    rotation: "@westTexRotation",
                },
            },
        },
    ],
};


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/PanelVoxelModels.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/PanelVoxelModels.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   orientedCrossedPannel: () => (/* binding */ orientedCrossedPannel),
/* harmony export */   simpleCrossedPannel: () => (/* binding */ simpleCrossedPannel),
/* harmony export */   simpleThinPannel: () => (/* binding */ simpleThinPannel),
/* harmony export */   simpleTransparentThinPannel: () => (/* binding */ simpleTransparentThinPannel)
/* harmony export */ });
const simpleThinPannel = {
    id: "dve_simple_thin_panel",
    relationsSchema: [],
    stateSchema: [
        {
            name: "placement",
            bitIndex: 0,
            bitSize: 3,
            values: ["down", "up", "north", "south", "east", "west"],
        },
    ],
    arguments: {
        upDownTextures: {
            type: "texture",
        },
        sideTextures: {
            type: "texture",
        },
    },
    properties: {
        dve_placing_strategy: "*",
    },
    conditonalNodes: {},
    stateNodes: {
        "placement=south": [
            {
                geometryId: "dve_thin_panel",
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=north": [
            {
                geometryId: "dve_thin_panel",
                rotation: [0, 180, 0],
                position: [0, 0, (16 - 3) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=west": [
            {
                geometryId: "dve_thin_panel",
                rotation: [0, 90, 0],
                position: [(-8 + 3 / 2) / 16, 0, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=east": [
            {
                geometryId: "dve_thin_panel",
                rotation: [0, -90, 0],
                position: [(8 - 3 / 2) / 16, 0, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=down": [
            {
                geometryId: "dve_thin_panel",
                rotation: [90, 0, 0],
                position: [0, (-8 + 3 / 2) / 16, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=up": [
            {
                geometryId: "dve_thin_panel",
                rotation: [-90, 0, 0],
                position: [0, (8 - 3 / 2) / 16, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
    },
};
const simpleTransparentThinPannel = {
    id: "dve_simple_transparent_thin_panel",
    relationsSchema: [],
    stateSchema: [
        {
            name: "placement",
            bitIndex: 0,
            bitSize: 3,
            values: ["down", "up", "north", "south", "east", "west"],
        },
    ],
    arguments: {
        upDownTextures: {
            type: "texture",
        },
        sideTextures: {
            type: "texture",
        },
    },
    properties: {
        dve_placing_strategy: "*",
    },
    conditonalNodes: {},
    stateNodes: {
        "placement=south": [
            {
                geometryId: "dve_thin_panel",
                cullingProcedure: {
                    type: "transparent",
                },
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=north": [
            {
                geometryId: "dve_thin_panel",
                cullingProcedure: {
                    type: "transparent",
                },
                rotation: [0, 180, 0],
                position: [0, 0, (16 - 3) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=west": [
            {
                geometryId: "dve_thin_panel",
                cullingProcedure: {
                    type: "transparent",
                },
                rotation: [0, 90, 0],
                position: [(-8 + 3 / 2) / 16, 0, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=east": [
            {
                geometryId: "dve_thin_panel",
                cullingProcedure: {
                    type: "transparent",
                },
                rotation: [0, -90, 0],
                position: [(8 - 3 / 2) / 16, 0, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=down": [
            {
                geometryId: "dve_thin_panel",
                cullingProcedure: {
                    type: "transparent",
                },
                rotation: [90, 0, 0],
                position: [0, (-8 + 3 / 2) / 16, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
        "placement=up": [
            {
                geometryId: "dve_thin_panel",
                cullingProcedure: {
                    type: "transparent",
                },
                rotation: [-90, 0, 0],
                position: [0, (8 - 3 / 2) / 16, (8 - 3 / 2) / 16],
                inputs: {
                    upTex: "@upDownTextures",
                    downTex: "@upDownTextures",
                    northTex: "@sideTextures",
                    southTex: "@sideTextures",
                    eastTex: "@sideTextures",
                    westTex: "@sideTextures",
                },
            },
        ],
    },
};
const simpleCrossedPannel = {
    id: "dve_simple_crossed_panels",
    relationsSchema: [],
    stateSchema: [],
    properties: {
        dve_placing_strategy: "*",
    },
    arguments: {
        texture: {
            type: "texture",
        },
        doubleSided: {
            type: "boolean",
            default: false,
        },
    },
    conditonalNodes: {},
    stateNodes: {
        "*": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
        ],
    },
};
const orientedCrossedPannel = {
    id: "dve_oriented_crossed_panels",
    relationsSchema: [],
    properties: {
        dve_placing_strategy: "*",
    },
    stateSchema: [
        {
            name: "placement",
            bitIndex: 0,
            bitSize: 3,
            values: ["down", "up", "north", "south", "east", "west"],
        },
        {
            name: "direction",
            bitIndex: 3,
            bitSize: 2,
            values: ["north", "south", "east", "west"],
        },
    ],
    arguments: {
        texture: {
            type: "texture",
        },
        doubleSided: {
            type: "boolean",
            default: false,
        },
    },
    conditonalNodes: {},
    stateNodes: {
        "placement=down,direction=north": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=down,direction=south": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=down,direction=east": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=down,direction=west": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=up,direction=north": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=up,direction=south": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=up,direction=east": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=up,direction=west": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=north,direction=north": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=north,direction=south": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=north,direction=east": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=north,direction=west": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=south,direction=north": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=south,direction=south": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=south,direction=east": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=south,direction=west": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=east,direction=north": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=east,direction=south": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=east,direction=east": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=east,direction=west": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=west,direction=north": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 0,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=west,direction=south": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 180,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=west,direction=east": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 270,
                    doubleSided: "@doubleSided",
                },
            },
        ],
        "placement=west,direction=west": [
            {
                geometryId: "dve_diagonal_flat_panel_west_east",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
            {
                geometryId: "dve_diagonal_flat_panel_east_west",
                inputs: {
                    texture: "@texture",
                    textureRotation: 90,
                    doubleSided: "@doubleSided",
                },
            },
        ],
    },
};


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Models/Defaults/StairVoxelModel.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Models/Defaults/StairVoxelModel.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   stair: () => (/* binding */ stair)
/* harmony export */ });
const stair = {
    id: "dve_simple_stair",
    relationsSchema: [],
    properties: {
        dve_placing_strategy: "*",
    },
    stateSchema: [
        {
            name: "placement",
            bitIndex: 0,
            bitSize: 3,
            values: ["down", "up", "north", "south", "east", "west"],
        },
        {
            name: "rotation",
            bitIndex: 3,
            bitSize: 2,
            values: ["0", "90", "180", "270"],
        },
        {
            name: "connected",
            bitIndex: 5,
            bitSize: 1,
            values: ["false", "true"],
        },
    ],
    arguments: {
        texture: {
            type: "texture",
        },
    },
    conditonalNodes: {},
    stateNodes: {
        "placement=up,rotation=0,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                position: [0, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=up,rotation=90,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=up,rotation=180,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=up,rotation=270,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=0,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                position: [0, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=180,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=90,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                position: [0.5, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=270,connected=false": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=0,connected=false": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=90,connected=false": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=180,connected=false": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=270,connected=false": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=0,connected=false": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                position: [0, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=90,connected=false": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_west_east",
                position: [0, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=180,connected=false": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                position: [0.5, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=270,connected=false": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                position: [0, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=0,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=90,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                position: [0, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=180,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                position: [0, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=270,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                position: [0, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=0,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                position: [0.5, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=90,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_south_north",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=180,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                position: [0.5, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=270,connected=false": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_quater_cube_up_down",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        //connected
        "placement=up,rotation=0,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=up,rotation=90,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=up,rotation=180,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=up,rotation=270,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=0,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=90,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=180,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=down,rotation=270,connected=true": [
            {
                geometryId: "dve_half_cube_down_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=0,connected=true": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=90,connected=true": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=180,connected=true": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=north,rotation=270,connected=true": [
            {
                position: [0, 0, 0.5],
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=0,connected=true": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=90,connected=true": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=180,connected=true": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=south,rotation=270,connected=true": [
            {
                geometryId: "dve_half_cube_south_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=0,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=90,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=180,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=east,rotation=270,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=0,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0.5, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=90,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0.5, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=180,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0, 0.5],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
        "placement=west,rotation=270,connected=true": [
            {
                geometryId: "dve_half_cube_west_half",
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
            {
                geometryId: "dve_eighth_cube",
                position: [0.5, 0, 0],
                inputs: {
                    upTex: "@texture",
                    downTex: "@texture",
                    northTex: "@texture",
                    southTex: "@texture",
                    eastTex: "@texture",
                    westTex: "@texture",
                },
            },
        ],
    },
};


/***/ },

/***/ "../../testing/VloxShared/dist/Data/TextureData.js"
/*!*********************************************************!*\
  !*** ../../testing/VloxShared/dist/Data/TextureData.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Textures: () => (/* binding */ Textures)
/* harmony export */ });
const Textures = [
    {
        id: "dve_debug_box",
        atlas: {
            tiles: [2, 3],
            namedTiles: [
                {
                    id: "top",
                    index: [0, 0],
                },
                {
                    id: "bottom",
                    index: [1, 0],
                },
                {
                    id: "north",
                    index: [0, 1],
                },
                {
                    id: "south",
                    index: [1, 1],
                },
                {
                    id: "east",
                    index: [0, 2],
                },
                {
                    id: "west",
                    index: [1, 2],
                },
            ],
        },
    },
    {
        id: "dve_dirt",
    },
    {
        id: "dve_farmland",
    },
    {
        id: "dve_farmland_moist",
    },
    {
        id: "dve_wheat",
        atlas: {
            tiles: [4, 2],
            namedTiles: [
                {
                    id: "1",
                    index: [0, 0],
                },
                {
                    id: "2",
                    index: [1, 0],
                },
                {
                    id: "3",
                    index: [2, 0],
                },
                {
                    id: "4",
                    index: [3, 0],
                },
                {
                    id: "5",
                    index: [0, 1],
                },
                {
                    id: "6",
                    index: [1, 1],
                },
                {
                    id: "7",
                    index: [2, 1],
                },
                {
                    id: "8",
                    index: [3, 1],
                },
            ],
        },
    },
    {
        id: "dve_candle",
        atlas: {
            tiles: [2, 2],
            namedTiles: [
                {
                    id: "default",
                    index: [0, 0],
                },
                {
                    id: "lit",
                    index: [1, 0],
                },
            ],
        },
    },
    {
        id: "dve_dream_stone",
        atlas: {
            tiles: [2, 2],
            namedTiles: [
                {
                    id: "default",
                    index: [0, 0],
                },
                {
                    id: "grassy-side",
                    index: [1, 0],
                },
                {
                    id: "grassy-top",
                    index: [0, 1],
                },
            ],
        },
    },
    {
        id: "dve_lever",
    },
    {
        id: "dve_dread_stone",
        atlas: {
            tiles: [2, 2],
            namedTiles: [
                {
                    id: "default",
                    index: [0, 0],
                },
                {
                    id: "grassy-side",
                    index: [1, 0],
                },
                {
                    id: "grassy-top",
                    index: [0, 1],
                },
            ],
        },
    },
    {
        id: "dve_data_holder",
        atlas: {
            tiles: [2, 2],
            namedTiles: [
                {
                    id: "default",
                    index: [0, 0],
                },
                {
                    id: "font",
                    index: [1, 0],
                },
            ],
        },
    },
    {
        id: "dve_dream_grass_block",
    },
    {
        id: "dve_dream_stone_pillar",
        atlas: {
            tiles: [2, 2],
            namedTiles: [
                {
                    id: "top",
                    index: [0, 0],
                },
                {
                    id: "side-connected",
                    index: [1, 0],
                },
                {
                    id: "side-up",
                    index: [0, 1],
                },
                {
                    id: "side-down",
                    index: [1, 1],
                },
            ],
        },
    },
    {
        id: "dve_dread_stone_pillar",
        atlas: {
            tiles: [2, 2],
            namedTiles: [
                {
                    id: "top",
                    index: [0, 0],
                },
                {
                    id: "side-connected",
                    index: [1, 0],
                },
                {
                    id: "side-up",
                    index: [0, 1],
                },
                {
                    id: "side-down",
                    index: [1, 1],
                },
            ],
        },
    },
    {
        id: "dve_dream_lamp",
    },
    {
        id: "dve_dread_lamp",
    },
    {
        id: "dve_dream_log",
    },
    {
        id: "dve_dream_grass",
    },
    {
        id: "dve_dread_grass",
    },
    {
        id: "dve_dream_vine",
    },
    {
        id: "dve_dream_leaves",
    },
    {
        id: "dve_liquid_dream_ether",
        variations: [
            {
                id: "still",
                atlas: {
                    tiles: [1, 6],
                },
                animated: {
                    frameTime: 100,
                    pingPong: true,
                },
            },
        ],
    },
    {
        id: "dve_liquid_dread_ether",
        variations: [
            {
                id: "still",
                atlas: {
                    tiles: [1, 6],
                },
                animated: {
                    frameTime: 100,
                    pingPong: true,
                },
            },
        ],
    },
    {
        id: "dve_foam",
        atlas: {
            tiles: [4, 3],
            namedTiles: [
                {
                    id: "top",
                    index: [0, 0],
                },
                {
                    id: "corner-top-right",
                    index: [1, 0],
                },
                {
                    id: "corner-top-left",
                    index: [2, 0],
                },
                {
                    id: "corner-top-left-top-right",
                    index: [3, 0],
                },
                {
                    id: "bottom",
                    index: [0, 1],
                },
                {
                    id: "corner-bottom-right",
                    index: [1, 1],
                },
                {
                    id: "corner-bottom-left",
                    index: [2, 1],
                },
                {
                    id: "corner-bottom-left-bottom-right",
                    index: [3, 1],
                },
                {
                    id: "right",
                    index: [0, 2],
                },
                {
                    id: "left",
                    index: [1, 2],
                },
            ],
        },
    },
];


/***/ },

/***/ "../../testing/VloxShared/dist/Data/VoxelData.js"
/*!*******************************************************!*\
  !*** ../../testing/VloxShared/dist/Data/VoxelData.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEVoxelData: () => (/* binding */ DVEVoxelData)
/* harmony export */ });
const DVEVoxelData = [
    {
        id: "dve_farmland",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_is_transparent: true,
            dve_voxel_material: "dirt",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_simulation_behavior: "dve_farmland",
            dve_model_data: {
                id: "dve_farmland",
                inputs: {
                    "*": {
                        topTexture: "dve_farmland",
                        moistTexture: "dve_farmland_moist",
                        sideTexture: "dve_dirt",
                    },
                },
            },
        },
    },
    {
        id: "dve_wheat",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_is_transparent: true,
            dve_voxel_material: "plant",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            // dve_simulation_behavior: "dve_crop",
            dve_model_data: {
                id: "dve_crop",
                inputs: {
                    "*": {
                        doubleSided: true,
                        level1: "dve_wheat:1",
                        level2: "dve_wheat:2",
                        level3: "dve_wheat:3",
                        level4: "dve_wheat:4",
                        level5: "dve_wheat:5",
                        level6: "dve_wheat:6",
                        level7: "dve_wheat:7",
                        level8: "dve_wheat:8",
                    },
                },
            },
        },
    },
    {
        id: "dve_dirt",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_is_transparent: true,
            dve_voxel_material: "dirt",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_model_data: {
                id: "dve_simple_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        texture: "dve_dirt",
                    },
                },
            },
        },
    },
    {
        id: "dve_sand",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_is_transparent: true,
            dve_voxel_material: "sand",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_model_data: {
                id: "dve_simple_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        texture: "dve_dirt",
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_named_states: [
                {
                    id: "dve_dream_leaves",
                    name: "Dream Leaves",
                    mod: "*",
                    state: "*",
                    properties: {},
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_dream_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_dread_stone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "grassy-stone",
            dve_named_states: [
                {
                    id: "dve_dread_stone",
                    name: "Dread Stone",
                    mod: "grassy=false",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "grassy=false",
                        state: "*",
                    },
                },
                {
                    id: "dve_grassy_dread_stone",
                    name: "Grassy Dread Stone",
                    mod: "grassy=true",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "grassy=true",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [
                    {
                        name: "grassy",
                        bitIndex: 0,
                        bitSize: 1,
                        values: ["false", "true"],
                    },
                ],
                modRelationSchema: [],
                inputs: {
                    "grassy=false": {
                        upTex: "dve_dread_stone:default",
                        downTex: "dve_dread_stone:default",
                        northTex: "dve_dread_stone:default",
                        southTex: "dve_dread_stone:default",
                        westTex: "dve_dread_stone:default",
                        eastTex: "dve_dread_stone:default",
                    },
                    "grassy=true": {
                        upTex: "dve_dread_stone:grassy-top",
                        downTex: "dve_dread_stone:default",
                        northTex: "dve_dread_stone:grassy-side",
                        southTex: "dve_dread_stone:grassy-side",
                        westTex: "dve_dread_stone:grassy-side",
                        eastTex: "dve_dread_stone:grassy-side",
                    },
                },
            },
        },
    },
    {
        id: "dve_debug_box",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_oriented_cube",
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_debug_box:top",
                        downTex: "dve_debug_box:bottom",
                        northTex: "dve_debug_box:north",
                        southTex: "dve_debug_box:south",
                        eastTex: "dve_debug_box:east",
                        westTex: "dve_debug_box:west",
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_grass",
        properties: {
            dve_substance: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_no_ao: true,
            dve_is_transparent: true,
            dve_voxel_material: "grass",
            dve_named_states: [
                {
                    id: "dve_dream_grass",
                    name: "Dream Grass",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_dream_grass",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_liquid_dream_ether",
        properties: {
            dve_is_transparent: true,
            dve_substance: "dve_liquid",
            dve_rendered_material: "dve_liquid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "water",
            dve_simulation_behavior: "dve_liquid",
            dve_model_data: {
                id: "dve_liquid",
                inputs: {
                    "*": {
                        stillTexture: {
                            type: "outlined",
                            texture: "dve_liquid_dream_ether:still",
                            textureRecrod: {
                                top: "dve_foam:top",
                                bottom: "dve_foam:bottom",
                                left: "dve_foam:left",
                                right: "dve_foam:right",
                                "corner-top-right": "dve_foam:corner-top-right",
                                "corner-top-left": "dve_foam:corner-top-left",
                                "corner-top-left-top-right": "dve_foam:corner-top-left-top-right",
                                "corner-bottom-right": "dve_foam:corner-bottom-right",
                                "corner-bottom-left": "dve_foam:corner-bottom-left",
                                "corner-bottom-left-bottom-right": "dve_foam:corner-bottom-left-bottom-right",
                            },
                        },
                        flowTexture: "dve_liquid_dream_ether:still",
                    },
                },
            },
        },
    },
    {
        id: "dve_liquid_dread_ether",
        properties: {
            dve_is_transparent: true,
            dve_substance: "dve_liquid",
            dve_rendered_material: "dve_liquid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "water",
            dve_simulation_behavior: "dve_liquid",
            dve_model_data: {
                id: "dve_liquid",
                inputs: {
                    "*": {
                        stillTexture: "dve_liquid_dread_ether:still",
                        flowTexture: "dve_liquid_dread_ether:still",
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_fence",
        properties: {
            dve_is_transparent: true,
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_named_states: [
                {
                    id: "dve_dream_fence",
                    name: "Dream Frence",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_fence",
                inputs: {
                    "*": {
                        upTex: "dve_dream_log",
                        downTex: "dve_dream_log",
                        northTex: "dve_dream_log",
                        southTex: "dve_dream_log",
                        eastTex: "dve_dream_log",
                        westTex: "dve_dream_log",
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_named_states: [
                {
                    id: "dve_dream_log",
                    name: "Dream Log",
                    mod: "*",
                    state: "*",
                    properties: {},
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_dream_log",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_stone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "grassy-stone",
            dve_named_states: [
                {
                    id: "dve_dream_stone",
                    name: "Dream Stone",
                    mod: "grassy=false",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "grassy=false",
                        state: "*",
                    },
                },
                {
                    id: "dve_grassy_dream_stone",
                    name: "Grassy Dream Stone",
                    mod: "grassy=true",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "grassy=true",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [
                    {
                        name: "grassy",
                        bitIndex: 0,
                        bitSize: 1,
                        values: ["false", "true"],
                    },
                ],
                modRelationSchema: [],
                inputs: {
                    "grassy=false": {
                        upTex: "dve_dream_stone:default",
                        downTex: "dve_dream_stone:default",
                        northTex: "dve_dream_stone:default",
                        southTex: "dve_dream_stone:default",
                        westTex: "dve_dream_stone:default",
                        eastTex: "dve_dream_stone:default",
                    },
                    "grassy=true": {
                        upTex: "dve_dream_stone:grassy-top",
                        downTex: "dve_dream_stone:default",
                        northTex: "dve_dream_stone:grassy-side",
                        southTex: "dve_dream_stone:grassy-side",
                        westTex: "dve_dream_stone:grassy-side",
                        eastTex: "dve_dream_stone:grassy-side",
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_lever",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_is_transparent: true,
            dve_voxel_material: "wax",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_named_states: [
                {
                    id: "dve_dream_lever",
                    name: "Lever",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "placement=down,direction=north,state=off",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_lever",
                inputs: {
                    "*": {
                        baseTexture: "dve_dream_stone:default",
                        leverTexture: "dve_lever",
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_candle",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_voxel_material: "wax",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_is_light_source: false,
            dve_light_value: [15, 15, 15],
            dve_model_data: {
                id: "dve_candle",
                inputs: {
                    "*": {
                        candleTexture: "dve_candle:default",
                        candleLitTexture: "dve_candle:lit",
                    },
                },
            },
        },
    },
    {
        id: "dve_dread_grass",
        properties: {
            dve_substance: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_no_ao: true,
            dve_is_transparent: true,
            dve_voxel_material: "grass",
            dve_named_states: [
                {
                    id: "dve_dread_grass",
                    name: "DreaD Grass",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_dread_grass",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_dread_stone_thin_panel",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "grassy-stone",
            dve_model_data: {
                id: "dve_simple_thin_panel",
                inputs: {
                    "*": {
                        upDownTextures: "dve_dread_stone:default",
                        sideTextures: "dve_dread_stone:default",
                    },
                },
            },
        },
    },
    {
        id: "dve_dread_stone_slab",
        properties: {
            dve_is_transparent: true,
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "grassy-stone",
            dve_named_states: [
                {
                    id: "dve_dread_stone_slab",
                    name: "Dread Stone Slab",
                    mod: "grassy=false",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "grassy=false",
                        state: "*",
                    },
                },
                {
                    id: "dve_grassy_dread_stone_slab",
                    name: "Grassy Dread Stone Slab",
                    mod: "grassy=true",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "grassy=true",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_half_cube",
                modSchema: [
                    {
                        name: "grassy",
                        bitIndex: 0,
                        bitSize: 1,
                        values: ["false", "true"],
                    },
                ],
                modRelationSchema: [],
                inputs: {
                    "grassy=false": {
                        upDownTextures: "dve_dread_stone:default",
                        sideTextures: "dve_dread_stone:default",
                    },
                    "grassy=true": {
                        upDownTextures: "dve_dread_stone:grassy-top",
                        sideTextures: "dve_dread_stone:grassy-top",
                    },
                },
            },
        },
    },
    {
        id: "dve_dread_stone_stair",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "grassy-stone",
            dve_named_states: [
                {
                    id: "dve_dream_lever",
                    name: "Lever",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "placement=down,direction=north,connected=false",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_stair",
                inputs: {
                    "*": {
                        texture: "dve_dread_stone:default",
                    },
                },
            },
        },
    },
    {
        id: "dve_dream_lamp",
        properties: {
            dve_substance: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_is_light_source: true,
            dve_light_value: [15, 0, 15],
            dve_named_states: [
                {
                    id: "dve_dream_lamp",
                    name: "Dream Lamp",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": { texture: "dve_dream_lamp" },
                },
            },
        },
    },
    {
        id: "dve_dread_lamp",
        properties: {
            dve_substance: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_is_light_source: true,
            dve_light_value: [15, 0, 0],
            dve_named_states: [
                {
                    id: "dve_dread_lamp",
                    name: "Dread Lamp",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": { texture: "dve_dread_lamp" },
                },
            },
        },
    },
    {
        id: "dve_dream_stone_pillar",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_named_states: [
                {
                    id: "dve_dream_stone_pillar",
                    name: "Dream Stone Pillar",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_pillar_cube",
                modRelationSchema: [],
                inputs: {
                    "*": {
                        sideConnectedTex: "dve_dream_stone_pillar:side-connected",
                        sideDisconnectedTex: "dve_dream_stone_pillar:top",
                        sideUpTex: "dve_dream_stone_pillar:side-up",
                        sideDownTex: "dve_dream_stone_pillar:side-down",
                        upTex: "dve_dream_stone_pillar:top",
                        downTex: "dve_dream_stone_pillar:top",
                    },
                },
            },
        },
    },
    {
        id: "dve_dread_stone_pillar",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_named_states: [
                {
                    id: "dve_dread_stone_pillar",
                    name: "Dread Stone Pillar",
                    mod: "*",
                    state: "*",
                    properties: [],
                    display: {
                        type: "model",
                        mod: "*",
                        state: "*",
                    },
                },
            ],
            dve_model_data: {
                id: "dve_pillar_cube",
                modRelationSchema: [],
                inputs: {
                    "*": {
                        sideConnectedTex: "dve_dread_stone_pillar:side-connected",
                        sideDisconnectedTex: "dve_dread_stone_pillar:top",
                        sideUpTex: "dve_dread_stone_pillar:side-up",
                        sideDownTex: "dve_dread_stone_pillar:side-down",
                        upTex: "dve_dread_stone_pillar:top",
                        downTex: "dve_dread_stone_pillar:top",
                    },
                },
            },
        },
    },
    {
        id: "dve_beach_chain",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_is_transparent: true,
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_chain",
                inputs: {
                    "*": {
                        texture: "dve_dream_log",
                    },
                },
            },
        },
    },
    {
        id: "dve_beach_diamond",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_is_transparent: true,
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_diamond",
                inputs: {
                    "*": {
                        texture: "dve_dream_stone:default",
                    },
                },
            },
        },
    },
    {
        id: "dve_beach_shade",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_is_transparent: true,
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_beach_shade",
                inputs: {
                    "*": {
                        poleTexture: "dve_dream_log",
                        canopyTexture: "dve_dream_leaves",
                    },
                },
            },
        },
    },
    //util
    /*
    {
      id: "dve_debug_box",
      properties: [
        "dve_substance": "dve_solid",
        "dve_shape_id": "dve_cube",
        ["dve_is_light_source", true],
        ["dve_light_value", [15, 15, 15]],
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
      ],
    },
    {
      id: "dve_light_debug",
      properties: [
        "dve_substance": "dve_solid",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
      ],
    },
    {
      id: "dve_data_holder",
      properties: [
        "dve_substance": "dve_solid",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_is_rich", true],
        ["dve_voxel_material", "stone"],
      ],
    },
    {
      id: "dve_marker_box",
  
      properties: [
        "dve_substance": "dve_solid",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
      ],
    },
    //dream
    {
      id: "dve_dream_stone",
  
      properties: [
        "dve_substance": "dve_solid",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        "dve_voxel_material": "grassy-stone",
      ],
    },
    {
      id: "dve_dream_stone_pillar",
      properties: [
        "dve_is_transparent": true,
        "dve_substance": "dve_solid",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
        [
          "dve_model_data",
          {
            id: "dve_pillar_cube",
            inputs: {
              "*": {
                "sideConnectedTex": ["dve_voxel", "dve_dream_stone_pillar"],
                "sideDisconnectedTex": [
                  "dve_solid",
                  "dve_dream_stone_pillar",
                  "top",
                ],
                "sideUpTex": [
                  "dve_solid",
                  "dve_dream_stone_pillar",
                  "side-top",
                ],
                "sideDownTex": [
                  "dve_solid",
                  "dve_dream_stone_pillar",
                  "side-bottom",
                ],
                "upTex": ["dve_voxel", "dve_dream_stone_pillar", "top"],
                "downTex": ["dve_voxel", "dve_dream_stone_pillar", "top"],
              },
            },
          },
        ],
      ],
    },
    {
      id: "dve_dream_grass_block",
      properties: [
        "dve_substance": "dve_flora",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
      ],
    },
    {
      id: "dve_dream_lamp",
      properties: [
        ["dve_substance", "dve_glow"],
        "dve_shape_id": "dve_cube",
        ["dve_is_light_source", true],
        ["dve_light_value", [15, 0, 15]],
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
      ],
    },
    {
      id: "dve_dream_stone_slab",
      properties: [
        "dve_substance": "dve_solid",
        ["dve_shape_id", "dve_half_cube"],
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        "dve_voxel_material": "grassy-stone",
      ],
    },
    {
      id: "dve_dream_log",
      properties: [
        "dve_substance": "dve_solid",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        "dve_voxel_material": "wood",
      ],
    },
  
    {
      id: "dve_dream_stone_stair",
      properties: [
        ["dve_substance", "dve_transparent"],
        ["dve_shape_id", "dve_stair"],
        ["dve_collider_id", "dve_stair"],
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
      ],
    },
    {
      id: "dve_dream_grass",
      properties: [
        "dve_substance": "dve_flora",
        ["dve_shape_id", "dve_crossed_panels"],
        ["dve_check_collisions", false],
        ["dve_voxel_material", "grass"],
      ],
    },
    {
      id: "dve_dream_vine",
      properties: [
        "dve_substance": "dve_flora",
        ["dve_shape_id", "dve_flat_panel"],
        ["dve_check_collisions", false],
        ["dve_voxel_material", "grass"],
      ],
    },
    {
      id: "dve_dream_leaves",
      properties: [
        "dve_substance": "dve_flora",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "grass"],
      ],
    },
    {
      id: "dve_liquid_dream_ether",
      properties: [
        ["dve_substance", "dve_liquid"],
        ["dve_shape_id", "dve_liquid"],
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "water"],
      ],
    },
    //dread
  
  
    {
      id: "dve_dread_grass_block",
      properties: [
        "dve_substance": "dve_flora",
        "dve_shape_id": "dve_cube",
        "dve_collider_id": "dve_cube",
        "dve_check_collisions": true,
        ["dve_voxel_material", "stone"],
      ],
    },
  
  
  
    */
];


/***/ }

}]);
//# sourceMappingURL=src_Demo_ts.bundle.js.map