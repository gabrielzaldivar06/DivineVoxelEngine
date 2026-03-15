"use strict";
(self["webpackChunkvlox_test"] = self["webpackChunkvlox_test"] || []).push([["src_BabylonApp_ts"],{

/***/ "./src/BabylonApp.ts"
/*!***************************!*\
  !*** ./src/BabylonApp.ts ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   App: () => (/* binding */ App)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_babylon_Init_Classic_InitDVEBRClassic__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Init/Classic/InitDVEBRClassic */ "../../packages/vlox-babylon/dist/Init/Classic/InitDVEBRClassic.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Init_CreateDisplayIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Init/CreateDisplayIndex */ "../../packages/vlox-babylon/dist/Init/CreateDisplayIndex.js");
/* harmony import */ var _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core */ "../../node_modules/@babylonjs/core/index.js");
/* harmony import */ var Classes__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! Classes */ "./src/Classes/index.ts");
/* harmony import */ var _dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @dvetesting/vlox/Data/VoxelData */ "../VloxShared/dist/Data/VoxelData.js");
/* harmony import */ var _dvetesting_vlox_Data_TextureData__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @dvetesting/vlox/Data/TextureData */ "../VloxShared/dist/Data/TextureData.js");
/* harmony import */ var _divinevoxel_vlox_Init_StartRenderer__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Init/StartRenderer */ "../../packages/vlox/dist/Init/StartRenderer.js");
/* harmony import */ var _divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @divinevoxel/vlox/Cache/CacheManager */ "../../packages/vlox/dist/Cache/CacheManager.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Debug_GenMap_DebugGenMap__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Debug/GenMap/DebugGenMap */ "../../packages/vlox-babylon/dist/Debug/GenMap/DebugGenMap.js");
/* harmony import */ var _amodx_binary__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @amodx/binary */ "../../libs/amodx/binary/dist/index.js");
/* harmony import */ var _amodx_core_Compression_Compression__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @amodx/core/Compression/Compression */ "../../libs/amodx/core/dist/Compression/Compression.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Init_Skybox_InitSkybox__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Init/Skybox/InitSkybox */ "../../packages/vlox-babylon/dist/Init/Skybox/InitSkybox.js");
/* harmony import */ var _Debug_Debug__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./Debug/Debug */ "./src/Debug/Debug.ts");
/* harmony import */ var _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @divinevoxel/vlox/Textures/TextureManager */ "../../packages/vlox/dist/Textures/TextureManager.js");









let ran = false;





const downloadFile = async (name, data, mimeType = "application/octet-stream") => {
    let blob;
    if (data instanceof HTMLImageElement) {
        const canvas = document.createElement("canvas");
        canvas.width = data.naturalWidth;
        canvas.height = data.naturalHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(data, 0, 0);
        blob = await new Promise((resolve, reject) => {
            canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Failed to create blob"))), mimeType, 1.0);
        });
    }
    else {
        blob = new Blob([data], { type: mimeType });
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};
async function App() {
    const appContainer = document.createElement("div");
    appContainer.id = "render-canvas-container";
    const canvas = document.createElement("canvas");
    canvas.id = "render-canvas";
    appContainer.append(canvas);
    if (_divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_7__.CacheManager.cacheLoadEnabled) {
        _amodx_binary__WEBPACK_IMPORTED_MODULE_9__.BinaryObject.setUseSharedMemory(true);
        const cachedData = _amodx_binary__WEBPACK_IMPORTED_MODULE_9__.BinaryObject.bufferToObject((await _amodx_core_Compression_Compression__WEBPACK_IMPORTED_MODULE_10__.Compressor.core.decompressArrayBuffer(await (await fetch("/dve-cache.bin")).arrayBuffer())).buffer);
        _amodx_binary__WEBPACK_IMPORTED_MODULE_9__.BinaryObject.setUseSharedMemory(false);
        _divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_7__.CacheManager.cachedData = cachedData;
    }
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
    const engine = new _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.Engine(canvas, antialias, {
        alpha: true,
        premultipliedAlpha: false,
    });
    engine.doNotHandleContextLost = true;
    engine.enableOfflineSupport = false;
    const nodes = new Classes__WEBPACK_IMPORTED_MODULE_3__.RenderNodes();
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
    const scene = new _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.Scene(engine);
    scene.clearColor.set(1, 1, 1, 0);
    const light = new _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.HemisphericLight("", new _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.Vector3(0, 0, 0), scene);
    light.specular.set(0, 0, 0);
    const urlParams = new URLSearchParams(new URL(window.location.href).searchParams);
    if (urlParams.has("read-compact-textures")) {
        _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_13__.TextureManager.registerTexture(_dvetesting_vlox_Data_TextureData__WEBPACK_IMPORTED_MODULE_5__.Textures);
        const paths = [
            "assets/compacted/dve_voxel",
            "assets/compacted/dve_item",
        ];
        for (const path of paths) {
            const json = await (await fetch(`${path}.json`)).json();
            await _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_13__.TextureManager.readCompactedTexture(json, `${path}.png`);
        }
    }
    const renderer = await (0,_divinevoxel_vlox_babylon_Init_Classic_InitDVEBRClassic__WEBPACK_IMPORTED_MODULE_0__["default"])({
        textureTypes: [],
        substances: [],
        scene: scene,
        textureData: _dvetesting_vlox_Data_TextureData__WEBPACK_IMPORTED_MODULE_5__.Textures,
    });
    if (urlParams.has("compact-textures")) {
        const compactedImages = await _divinevoxel_vlox_Textures_TextureManager__WEBPACK_IMPORTED_MODULE_13__.TextureManager.createCompactedTextures("assets/textures", [16, 16]);
        for (const image of compactedImages) {
            await downloadFile(`${image.data.type}.png`, image.image, "image/png");
            await downloadFile(`${image.data.type}.json`, JSON.stringify(image.data), "application/json");
        }
    }
    const DVER = await (0,_divinevoxel_vlox_Init_StartRenderer__WEBPACK_IMPORTED_MODULE_6__.StartRenderer)({
        renderer,
        worldWorker,
        mesherWorkers,
        generatorWorkers,
        voxels: _dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_4__.DVEVoxelData,
        memoryAndCPU: {
            useSharedMemory: true,
        },
    });
    await (0,_divinevoxel_vlox_babylon_Init_CreateDisplayIndex__WEBPACK_IMPORTED_MODULE_1__["default"])(_dvetesting_vlox_Data_VoxelData__WEBPACK_IMPORTED_MODULE_4__.DVEVoxelData);
    const skybox = (0,_divinevoxel_vlox_babylon_Init_Skybox_InitSkybox__WEBPACK_IMPORTED_MODULE_11__.InitSkybox)({
        renderer,
    });
    const camera = new _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.FreeCamera("", new _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.Vector3(-1, 64, -1), scene);
    camera.setTarget(new _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.Vector3(8, 0, 8));
    camera.speed = 1;
    camera.maxZ = 500;
    camera.minZ = 0.01;
    camera.fov = 1.8;
    camera.attachControl(canvas, true);
    scene.activeCamera = camera;
    scene.collisionsEnabled = false;
    camera.inertia = 0.2;
    nodes.camera = camera;
    //  nodes.camera = camera;
    nodes.scene = scene;
    nodes.canvas = canvas;
    nodes.engine = engine;
    const map = new _divinevoxel_vlox_babylon_Debug_GenMap_DebugGenMap__WEBPACK_IMPORTED_MODULE_8__.DebugGenMap(DVER);
    map.init(camera.globalPosition, _babylonjs_core__WEBPACK_IMPORTED_MODULE_2__.Vector3.Zero(), 0);
    (0,_Debug_Debug__WEBPACK_IMPORTED_MODULE_12__.Debug)(renderer);
    engine.runRenderLoop(() => {
        scene.render();
    });
    DVER.threads.world.runTask("start-world", []);
    return appContainer;
}


/***/ },

/***/ "./src/Classes/RednerNodes.ts"
/*!************************************!*\
  !*** ./src/Classes/RednerNodes.ts ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RenderNodes: () => (/* binding */ RenderNodes)
/* harmony export */ });
class RenderNodes {
    scene;
    camera;
    engine;
    canvas;
    DVER;
}


/***/ },

/***/ "./src/Classes/index.ts"
/*!******************************!*\
  !*** ./src/Classes/index.ts ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RenderNodes: () => (/* reexport safe */ _RednerNodes__WEBPACK_IMPORTED_MODULE_0__.RenderNodes)
/* harmony export */ });
/* harmony import */ var _RednerNodes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./RednerNodes */ "./src/Classes/RednerNodes.ts");



/***/ },

/***/ "./src/Debug/Debug.ts"
/*!****************************!*\
  !*** ./src/Debug/Debug.ts ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Debug: () => (/* binding */ Debug)
/* harmony export */ });
/* harmony import */ var _amodx_binary__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/binary */ "../../libs/amodx/binary/dist/index.js");
/* harmony import */ var _amodx_core_Compression_Compression__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/core/Compression/Compression */ "../../libs/amodx/core/dist/Compression/Compression.js");
/* harmony import */ var _divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Cache/CacheManager */ "../../packages/vlox/dist/Cache/CacheManager.js");
/* harmony import */ var dat_gui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! dat.gui */ "../../node_modules/dat.gui/build/dat.gui.module.js");
/* harmony import */ var _SceneDebug__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./SceneDebug */ "./src/Debug/SceneDebug.ts");





function Debug(renderer) {
    const gui = new dat_gui__WEBPACK_IMPORTED_MODULE_3__.GUI();
    const Debug = {};
    const actions = {
        async downloadCache() {
            const data = _amodx_binary__WEBPACK_IMPORTED_MODULE_0__.BinaryObject.objectToBuffer(_divinevoxel_vlox_Cache_CacheManager__WEBPACK_IMPORTED_MODULE_2__.CacheManager.getCachedData());
            const compressed = await _amodx_core_Compression_Compression__WEBPACK_IMPORTED_MODULE_1__.Compressor.core.compressArrayBuffer(data);
            const blob = new Blob([compressed], {});
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "dve-cache.bin";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        },
    };
    const debugFolder = gui.addFolder("Debug");
    debugFolder.add(actions, "downloadCache");
    debugFolder.open();
    (0,_SceneDebug__WEBPACK_IMPORTED_MODULE_4__.SceneDebug)(gui, renderer);
}


/***/ },

/***/ "./src/Debug/SceneDebug.ts"
/*!*********************************!*\
  !*** ./src/Debug/SceneDebug.ts ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SceneDebug: () => (/* binding */ SceneDebug)
/* harmony export */ });
function SceneDebug(gui, renderer) {
    const sceneUBO = renderer.sceneOptions.ubo;
    const sceneOptions = renderer.sceneOptions;
    const folder = gui.addFolder("Scene Options");
    const colors = {
        sky: {
            r: sceneUBO.skyColor.r * 255,
            g: sceneUBO.skyColor.g * 255,
            b: sceneUBO.skyColor.b * 255,
        },
        fog: {
            r: sceneUBO.fogColor.r * 255,
            g: sceneUBO.fogColor.g * 255,
            b: sceneUBO.fogColor.b * 255,
        },
    };
    const fogFolder = folder.addFolder("Fog");
    fogFolder.addColor(colors, "fog").onChange((color) => {
        sceneUBO.setFogColor(color.r / 255, color.g / 255, color.b / 255);
    });
    fogFolder.add(sceneOptions.fog, "density", 0, 1);
    fogFolder.add(sceneOptions.fog, "heightFactor", 0, 1);
    fogFolder.add(sceneOptions.fog, "skyShade");
    fogFolder.add(sceneOptions.fog, "mode", {
        Off: 0,
        Exp: 1,
        Volumetric: 2,
        Animated: 3,
    });
    const skyFolder = folder.addFolder("Sky");
    skyFolder.addColor(colors, "sky").onChange((color) => {
        sceneUBO.setSkyColor(color.r / 255, color.g / 255, color.b / 255);
    });
    skyFolder.add(sceneOptions.sky, "horizon", 0, 256, 1);
    skyFolder.add(sceneOptions.sky, "horizonEnd", 0, 256, 1);
    skyFolder.add(sceneOptions.sky, "startBlend", 0, 256, 1);
    skyFolder.add(sceneOptions.sky, "endBlend", 0, 256, 1);
    const shadingFolder = folder.addFolder("Shading");
    shadingFolder.add(sceneOptions.shade, "doSun");
    shadingFolder.add(sceneOptions.shade, "doRGB");
    shadingFolder.add(sceneOptions.shade, "doAO");
    shadingFolder.add(sceneOptions.shade, "doColor");
    const levelsFolder = folder.addFolder("Light Levels");
    levelsFolder.add(sceneOptions.levels, "sunLevel", 0, 1, 0.01);
    levelsFolder.add(sceneOptions.levels, "baseLevel", 0, 1, 0.01);
    folder.open();
}


/***/ },

/***/ "../../libs/amodx/core/dist/Compression/Compression.js"
/*!*************************************************************!*\
  !*** ../../libs/amodx/core/dist/Compression/Compression.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Compressor: () => (/* binding */ Compressor)
/* harmony export */ });
/* harmony import */ var _CompressorCore_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CompressorCore.js */ "../../libs/amodx/core/dist/Compression/CompressorCore.js");

const Compressor = {
    core: _CompressorCore_js__WEBPACK_IMPORTED_MODULE_0__["default"],
    version: 0.0,
    async compressArray(array) {
        const returnArray = await this.core.compressArrayBuffer(array.buffer);
        return returnArray;
    },
    async decompressArray(buffer, type) {
        const returnData = await this.core.decompressArrayBuffer(buffer);
        return this.core.processArray(type, returnData);
    },
};


/***/ },

/***/ "../../libs/amodx/core/dist/Compression/CompressorCore.js"
/*!****************************************************************!*\
  !*** ../../libs/amodx/core/dist/Compression/CompressorCore.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({
    async compressArrayBuffer(input) {
        //@ts-ignore
        const cs = new CompressionStream("gzip");
        const writer = cs.writable.getWriter();
        writer.write(input);
        writer.close();
        const output = [];
        const reader = cs.readable.getReader();
        let totalSize = 0;
        while (true) {
            const { value, done } = await reader.read();
            if (done)
                break;
            output.push(value);
            totalSize += value.byteLength;
        }
        const concatenated = new Uint8Array(totalSize);
        let offset = 0;
        for (const array of output) {
            concatenated.set(array, offset);
            offset += array.byteLength;
        }
        return concatenated;
    },
    async decompressArrayBuffer(input) {
        //@ts-ignore
        const ds = new DecompressionStream("gzip");
        const writer = await ds.writable.getWriter();
        writer.write(input);
        const output = [];
        const reader = await ds.readable.getReader();
        writer.close();
        let totalSize = 0;
        while (true) {
            const { value, done } = await reader.read();
            if (done)
                break;
            output.push(value);
            totalSize += value.byteLength;
        }
        const concatenated = new Uint8Array(totalSize);
        let offset = 0;
        for (const array of output) {
            concatenated.set(array, offset);
            offset += array.byteLength;
        }
        return concatenated;
    },
    processArray(type, array) {
        const returnArray = this.getArray[type](array.buffer);
        return returnArray;
    },
    getArray: {
        Int8: (buffer) => {
            return new Int8Array(buffer);
        },
        Uint8: (buffer) => {
            return new Uint8Array(buffer);
        },
        Uint8Clamped: (buffer) => {
            return new Uint8ClampedArray(buffer);
        },
        Int16: (buffer) => {
            return new Int16Array(buffer);
        },
        Uint16: (buffer) => {
            return new Uint16Array(buffer);
        },
        Int32: (buffer) => {
            return new Int32Array(buffer);
        },
        Uint32: (buffer) => {
            return new Uint32Array(buffer);
        },
        Float32: (buffer) => {
            return new Float32Array(buffer);
        },
        Float64: (buffer) => {
            return new Float64Array(buffer);
        },
        BigInt64: (buffer) => {
            return new BigInt64Array(buffer);
        },
        BigUint64: (buffer) => {
            return new BigUint64Array(buffer);
        },
    },
});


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
        "dveSunDirection",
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

/***/ "../../packages/vlox-babylon/dist/LOD/LODBandCalculator.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/LOD/LODBandCalculator.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bandFromDistance: () => (/* binding */ bandFromDistance),
/* harmony export */   calculateLODBand: () => (/* binding */ calculateLODBand),
/* harmony export */   initialBand: () => (/* binding */ initialBand)
/* harmony export */ });
/* harmony import */ var _LODConstants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./LODConstants */ "../../packages/vlox-babylon/dist/LOD/LODConstants.js");
/**
 * LODBandCalculator — Fase 4
 *
 * Stateless calculator: given a sector position and camera position,
 * determines the LOD band. Uses center-of-sector distance.
 */

/**
 * Compute current LOD band for a sector given camera distance.
 * Assumes `previousBand` is used for hysteresis (prevents ping-pong).
 *
 * @param sectorCenterX World X of sector center
 * @param sectorCenterY World Y of sector center
 * @param sectorCenterZ World Z of sector center
 * @param camX Camera world X
 * @param camY Camera world Y
 * @param camZ Camera world Z
 * @param previousBand The band this sector was in last frame
 */
function calculateLODBand(sectorCenterX, sectorCenterY, sectorCenterZ, camX, camY, camZ, previousBand) {
    const dx = sectorCenterX - camX;
    const dy = sectorCenterY - camY;
    const dz = sectorCenterZ - camZ;
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    return bandFromDistance(dist, previousBand);
}
/**
 * Determine band from raw distance, applying hysteresis to the
 * previous band to prevent rapid switching at boundaries.
 */
function bandFromDistance(dist, previousBand) {
    // Moving AWAY from camera (ascending bands) — use normal thresholds.
    // Moving TOWARD camera (descending bands) — subtract hysteresis.
    //
    // Example: Near exit at 40+5=45m, so you must reach 45m before
    // switching to TransitionNM. But once in TransitionNM, you
    // re-enter Near only when dist < 40m.
    const h = _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_HYSTERESIS;
    if (previousBand === 0 /* LODBand.Near */) {
        if (dist >= _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[1 /* LODBand.TransitionNearMid */] + h) {
            return 1 /* LODBand.TransitionNearMid */;
        }
        return 0 /* LODBand.Near */;
    }
    if (previousBand === 1 /* LODBand.TransitionNearMid */) {
        if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[1 /* LODBand.TransitionNearMid */])
            return 0 /* LODBand.Near */;
        if (dist >= _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[2 /* LODBand.Mid */] + h)
            return 2 /* LODBand.Mid */;
        return 1 /* LODBand.TransitionNearMid */;
    }
    if (previousBand === 2 /* LODBand.Mid */) {
        if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[2 /* LODBand.Mid */] - h)
            return 1 /* LODBand.TransitionNearMid */;
        if (dist >= _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[3 /* LODBand.TransitionMidFar */] + h) {
            return 3 /* LODBand.TransitionMidFar */;
        }
        return 2 /* LODBand.Mid */;
    }
    if (previousBand === 3 /* LODBand.TransitionMidFar */) {
        if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[3 /* LODBand.TransitionMidFar */])
            return 2 /* LODBand.Mid */;
        if (dist >= _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[4 /* LODBand.Far */] + h)
            return 4 /* LODBand.Far */;
        return 3 /* LODBand.TransitionMidFar */;
    }
    // previousBand === Far
    if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[4 /* LODBand.Far */] - h)
        return 3 /* LODBand.TransitionMidFar */;
    return 4 /* LODBand.Far */;
}
/**
 * Determine initial LOD band for a newly appearing sector (no history).
 */
function initialBand(dist) {
    if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[1 /* LODBand.TransitionNearMid */])
        return 0 /* LODBand.Near */;
    if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[2 /* LODBand.Mid */])
        return 1 /* LODBand.TransitionNearMid */;
    if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[3 /* LODBand.TransitionMidFar */])
        return 2 /* LODBand.Mid */;
    if (dist < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_ENTER[4 /* LODBand.Far */])
        return 3 /* LODBand.TransitionMidFar */;
    return 4 /* LODBand.Far */;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/LOD/LODConstants.js"
/*!************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/LOD/LODConstants.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LOD_ENTER: () => (/* binding */ LOD_ENTER),
/* harmony export */   LOD_HYSTERESIS: () => (/* binding */ LOD_HYSTERESIS),
/* harmony export */   LOD_MAX_REMESH_PER_FRAME: () => (/* binding */ LOD_MAX_REMESH_PER_FRAME),
/* harmony export */   morphFactorForDistance: () => (/* binding */ morphFactorForDistance),
/* harmony export */   subdivisionForBand: () => (/* binding */ subdivisionForBand)
/* harmony export */ });
/**
 * LODConstants — Fase 4
 *
 * Shared constants and types for the hybrid LOD system.
 * Band thresholds, hysteresis values, and LOD band enum.
 */
/** Distance thresholds for entering each band. */
const LOD_ENTER = {
    [0 /* LODBand.Near */]: 0,
    [1 /* LODBand.TransitionNearMid */]: 40,
    [2 /* LODBand.Mid */]: 50,
    [3 /* LODBand.TransitionMidFar */]: 80,
    [4 /* LODBand.Far */]: 90,
};
/** Hysteresis: exit thresholds are shifted by this amount to prevent ping-pong. */
const LOD_HYSTERESIS = 5;
/** Maximum sectors allowed to re-mesh per frame (rate limiting). */
const LOD_MAX_REMESH_PER_FRAME = 2;
/**
 * Subdivision level per LOD band.
 * Near/TransitionNM use the edgeBoundary-based adaptive level.
 * Mid uses a reduced level. Far always 0 (standard quad).
 */
function subdivisionForBand(band, edgeBoundary) {
    switch (band) {
        case 0 /* LODBand.Near */:
        case 1 /* LODBand.TransitionNearMid */:
            // Adaptive: 3×3 for strong edges, 2×2 for moderate
            if (edgeBoundary > 0.7)
                return 3;
            if (edgeBoundary > 0.3)
                return 2;
            return 0;
        case 2 /* LODBand.Mid */:
        case 3 /* LODBand.TransitionMidFar */:
            // Reduced: 2×2 for strong edges only
            if (edgeBoundary > 0.5)
                return 2;
            return 0;
        case 4 /* LODBand.Far */:
        default:
            return 0; // Standard quad
    }
}
/**
 * Morph factor for transition bands.
 * Returns 0.0 in stable bands, 0→1 gradient in transition bands.
 */
function morphFactorForDistance(dist) {
    if (dist >= LOD_ENTER[1 /* LODBand.TransitionNearMid */] && dist < LOD_ENTER[2 /* LODBand.Mid */]) {
        // Near→Mid transition: 40→50m
        return smoothstep(LOD_ENTER[1 /* LODBand.TransitionNearMid */], LOD_ENTER[2 /* LODBand.Mid */], dist);
    }
    if (dist >= LOD_ENTER[3 /* LODBand.TransitionMidFar */] && dist < LOD_ENTER[4 /* LODBand.Far */]) {
        // Mid→Far transition: 80→90m
        return smoothstep(LOD_ENTER[3 /* LODBand.TransitionMidFar */], LOD_ENTER[4 /* LODBand.Far */], dist);
    }
    return 0.0;
}
function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/LOD/LODSectorTracker.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/LOD/LODSectorTracker.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LODSectorTracker: () => (/* binding */ LODSectorTracker)
/* harmony export */ });
/* harmony import */ var _LODConstants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./LODConstants */ "../../packages/vlox-babylon/dist/LOD/LODConstants.js");
/* harmony import */ var _LODBandCalculator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./LODBandCalculator */ "../../packages/vlox-babylon/dist/LOD/LODBandCalculator.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _divinevoxel_vlox_Renderer_MeshRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Renderer/MeshRegister */ "../../packages/vlox/dist/Renderer/MeshRegister.js");
/**
 * LODSectorTracker — Fase 4
 *
 * Per-frame LOD state manager. Tracks the current LOD band of every
 * active sector, detects band transitions, and enqueues re-mesh
 * requests with rate limiting (max N re-meshes per frame).
 *
 * Also exposes per-sector morph alpha so the shader plugin can read it.
 */




/**
 * Builds a composite key from sector position for the state map.
 */
function sectorKey(dimId, x, y, z) {
    return `${dimId}_${x}_${y}_${z}`;
}
class LODSectorTracker {
    /** Current LOD state per sector. */
    _states = new Map();
    /** Queue of sectors that need re-meshing this frame (rate-limited). */
    _remeshQueue = [];
    /** Callback to trigger a sector re-mesh at a particular LOD level. */
    onRemeshNeeded = null;
    /**
     * Call once per frame. Iterates all active sectors through MeshRegister,
     * computes LOD bands, and processes band transitions.
     *
     * @returns Number of re-mesh requests dispatched this frame.
     */
    update(camX, camY, camZ) {
        const halfBoundsX = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x * 0.5;
        const halfBoundsY = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y * 0.5;
        const halfBoundsZ = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z * 0.5;
        const activeKeys = new Set();
        for (const [dimId, dimension] of _divinevoxel_vlox_Renderer_MeshRegister__WEBPACK_IMPORTED_MODULE_3__.MeshRegister._dimensions) {
            for (const [, sector] of dimension) {
                const cx = sector.position[0] + halfBoundsX;
                const cy = sector.position[1] + halfBoundsY;
                const cz = sector.position[2] + halfBoundsZ;
                const key = sectorKey(dimId, sector.position[0], sector.position[1], sector.position[2]);
                activeKeys.add(key);
                let state = this._states.get(key);
                if (!state) {
                    const dx = cx - camX;
                    const dy = cy - camY;
                    const dz = cz - camZ;
                    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
                    state = {
                        band: (0,_LODBandCalculator__WEBPACK_IMPORTED_MODULE_1__.initialBand)(dist),
                        distance: dist,
                        cx,
                        cy,
                        cz,
                    };
                    this._states.set(key, state);
                    continue; // First frame: no transition needed
                }
                // Update center (sector doesn't move, but just be consistent)
                state.cx = cx;
                state.cy = cy;
                state.cz = cz;
                const previousBand = state.band;
                const newBand = (0,_LODBandCalculator__WEBPACK_IMPORTED_MODULE_1__.calculateLODBand)(cx, cy, cz, camX, camY, camZ, previousBand);
                // Update distance for morph factor queries
                const dx = cx - camX;
                const dy = cy - camY;
                const dz = cz - camZ;
                state.distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
                if (newBand !== previousBand) {
                    state.band = newBand;
                    // Only queue re-mesh when crossing a stable-band boundary
                    // (transition bands use the same geometry with morph shader)
                    const crossedStable = needsRemesh(previousBand, newBand);
                    if (crossedStable) {
                        this._remeshQueue.push({
                            dimensionId: dimId,
                            x: sector.position[0],
                            y: sector.position[1],
                            z: sector.position[2],
                            targetBand: newBand,
                        });
                    }
                }
            }
        }
        // Prune removed sectors
        for (const key of this._states.keys()) {
            if (!activeKeys.has(key)) {
                this._states.delete(key);
            }
        }
        // Dispatch rate-limited re-meshes
        let dispatched = 0;
        while (this._remeshQueue.length > 0 &&
            dispatched < _LODConstants__WEBPACK_IMPORTED_MODULE_0__.LOD_MAX_REMESH_PER_FRAME) {
            const request = this._remeshQueue.shift();
            if (this.onRemeshNeeded) {
                this.onRemeshNeeded(request);
            }
            dispatched++;
        }
        return dispatched;
    }
    /**
     * Get the current LOD band for a sector.
     */
    getBand(dimId, x, y, z) {
        const state = this._states.get(sectorKey(dimId, x, y, z));
        return state ? state.band : 4 /* LODBand.Far */;
    }
    /**
     * Get the distance from camera for a sector.
     */
    getDistance(dimId, x, y, z) {
        const state = this._states.get(sectorKey(dimId, x, y, z));
        return state ? state.distance : Infinity;
    }
    /**
     * Number of pending re-mesh requests waiting in queue.
     */
    get pendingRemeshCount() {
        return this._remeshQueue.length;
    }
    dispose() {
        this._states.clear();
        this._remeshQueue.length = 0;
        this.onRemeshNeeded = null;
    }
}
/**
 * Determine whether a band transition requires a geometry re-mesh.
 * Transitions between stable bands (Near↔Mid, Mid↔Far) need it.
 * Moving within transition bands does NOT need re-mesh (shader handles it).
 */
function needsRemesh(from, to) {
    // Re-mesh when entering or leaving a stable band
    // Near→TransitionNM: no (transition shader handles)
    // TransitionNM→Mid: YES (subdivision level changes)
    // Mid→TransitionMF: no
    // TransitionMF→Far: YES
    // And the reverse directions
    if (from === 1 /* LODBand.TransitionNearMid */ && to === 2 /* LODBand.Mid */)
        return true;
    if (from === 2 /* LODBand.Mid */ && to === 1 /* LODBand.TransitionNearMid */)
        return true;
    if (from === 3 /* LODBand.TransitionMidFar */ && to === 4 /* LODBand.Far */)
        return true;
    if (from === 4 /* LODBand.Far */ && to === 3 /* LODBand.TransitionMidFar */)
        return true;
    return false;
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

/***/ "../../packages/vlox-babylon/dist/Matereials/PBR/MaterialFamilyProfiles.js"
/*!*********************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Matereials/PBR/MaterialFamilyProfiles.js ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TerrainMaterialFamily: () => (/* binding */ TerrainMaterialFamily),
/* harmony export */   applyActiveTerrainMaterialProfiles: () => (/* binding */ applyActiveTerrainMaterialProfiles),
/* harmony export */   applyTerrainMaterialProfileLayer: () => (/* binding */ applyTerrainMaterialProfileLayer),
/* harmony export */   classifyTerrainMaterial: () => (/* binding */ classifyTerrainMaterial),
/* harmony export */   getMaterialImportProfile: () => (/* binding */ getMaterialImportProfile),
/* harmony export */   getOptimumInspiredProfile: () => (/* binding */ getOptimumInspiredProfile),
/* harmony export */   getPBRPremiumProfile: () => (/* binding */ getPBRPremiumProfile),
/* harmony export */   getTriplanarProfile: () => (/* binding */ getTriplanarProfile),
/* harmony export */   getUniversalisInspiredProfile: () => (/* binding */ getUniversalisInspiredProfile),
/* harmony export */   getVisualV2Profile: () => (/* binding */ getVisualV2Profile),
/* harmony export */   getWetnessProfile: () => (/* binding */ getWetnessProfile)
/* harmony export */ });
const TerrainMaterialFamily = {
    Default: "default",
    Soil: "soil",
    Rock: "rock",
    Flora: "flora",
    Liquid: "liquid",
    Wood: "wood",
    Cultivated: "cultivated",
    Exotic: "exotic",
};
function classifyTerrainMaterial(id) {
    const lowerId = id.toLowerCase();
    const isLiquid = lowerId.includes("liquid") ||
        lowerId.includes("foam") ||
        lowerId.includes("ether");
    const isTransparent = lowerId.includes("transparent");
    const isGlow = lowerId.includes("glow");
    const isFlora = lowerId.includes("flora") ||
        lowerId.includes("grass") ||
        lowerId.includes("leaves") ||
        lowerId.includes("vine") ||
        lowerId.includes("wheat");
    const isCultivated = lowerId.includes("farmland");
    const isSoil = lowerId.includes("dirt") ||
        lowerId.includes("mud") ||
        lowerId.includes("sand");
    const isWood = lowerId.includes("log") || lowerId.includes("wood");
    const isExotic = lowerId.includes("dream") || lowerId.includes("dread");
    const isRock = lowerId.includes("rock") ||
        lowerId.includes("stone") ||
        lowerId.includes("gravel") ||
        lowerId.includes("pillar");
    let family = TerrainMaterialFamily.Default;
    if (isLiquid)
        family = TerrainMaterialFamily.Liquid;
    else if (isFlora)
        family = TerrainMaterialFamily.Flora;
    else if (isCultivated)
        family = TerrainMaterialFamily.Cultivated;
    else if (isSoil)
        family = TerrainMaterialFamily.Soil;
    else if (isWood)
        family = TerrainMaterialFamily.Wood;
    else if (isExotic)
        family = TerrainMaterialFamily.Exotic;
    else if (isRock)
        family = TerrainMaterialFamily.Rock;
    return {
        id,
        family,
        isLiquid,
        isTransparent,
        isGlow,
        isFlora,
        isRock,
        isWood,
        isSoil,
        isCultivated,
        isExotic,
    };
}
function applyTerrainMaterialProfileLayer(pbr, layer) {
    if (!layer)
        return;
    if (layer.disableLighting !== undefined) {
        pbr.disableLighting = layer.disableLighting;
    }
    if (layer.alpha !== undefined) {
        pbr.alpha = layer.alpha;
    }
    if (layer.metallic !== undefined) {
        pbr.metallic = layer.metallic;
    }
    if (layer.roughnessAtLeast !== undefined) {
        pbr.roughness = Math.max(pbr.roughness ?? 0, layer.roughnessAtLeast);
    }
    if (layer.roughnessAtMost !== undefined) {
        pbr.roughness = Math.min(pbr.roughness ?? 1, layer.roughnessAtMost);
    }
    if (layer.environmentIntensityAtLeast !== undefined) {
        pbr.environmentIntensity = Math.max(pbr.environmentIntensity, layer.environmentIntensityAtLeast);
    }
    if (layer.directIntensityAtLeast !== undefined) {
        pbr.directIntensity = Math.max(pbr.directIntensity, layer.directIntensityAtLeast);
    }
    if (layer.emissiveIntensityAtLeast !== undefined) {
        pbr.emissiveIntensity = Math.max(pbr.emissiveIntensity ?? 0, layer.emissiveIntensityAtLeast);
    }
    if (layer.albedoColor) {
        pbr.albedoColor.set(...layer.albedoColor);
    }
    if (layer.reflectivityColor) {
        pbr.reflectivityColor.set(...layer.reflectivityColor);
    }
    if (layer.reflectionColor) {
        pbr.reflectionColor.set(...layer.reflectionColor);
    }
    if (layer.emissiveColor) {
        pbr.emissiveColor.set(...layer.emissiveColor);
    }
}
function getMaterialImportProfile(material) {
    if (material.isLiquid) {
        return {
            disableLighting: true,
            alpha: 1,
            roughnessAtMost: 0.18,
            metallic: 0,
            albedoColor: [0.2, 0.4, 0.58],
            environmentIntensityAtLeast: 0.6,
            directIntensityAtLeast: 0.4,
            reflectivityColor: [0.34, 0.42, 0.5],
            reflectionColor: [0.08, 0.14, 0.18],
            emissiveColor: [0.22, 0.36, 0.44],
        };
    }
    if (material.isTransparent)
        return null;
    return {
        environmentIntensityAtLeast: material.isRock ? 1.02 : 0.96,
        directIntensityAtLeast: 1.14,
        roughnessAtMost: material.isFlora ? 0.94 : 0.84,
        emissiveIntensityAtLeast: material.isGlow ? 1.1 : undefined,
    };
}
function getVisualV2Profile(material) {
    return {
        environmentIntensityAtLeast: material.isLiquid ? 1.1 : 0.72,
        directIntensityAtLeast: material.isLiquid ? 0.95 : 1.08,
        roughnessAtMost: material.isLiquid ? undefined : material.isFlora ? 0.96 : 0.88,
        emissiveIntensityAtLeast: material.isGlow ? 1.2 : undefined,
    };
}
function getTriplanarProfile(material) {
    if (material.isLiquid || material.isTransparent)
        return null;
    return {
        roughnessAtLeast: material.isFlora ? 0.96 : 0.9,
        environmentIntensityAtLeast: 0.82,
    };
}
function getWetnessProfile(material) {
    if (material.isLiquid) {
        return {
            roughnessAtMost: 0.02,
            alpha: 0.82,
            environmentIntensityAtLeast: 1.25,
            reflectivityColor: [0.95, 0.95, 0.95],
        };
    }
    if (material.isTransparent || material.isFlora)
        return null;
    return {
        roughnessAtMost: 0.72,
        metallic: 0.02,
        environmentIntensityAtLeast: 0.92,
    };
}
function getOptimumInspiredProfile(material) {
    if (material.isLiquid) {
        return {
            disableLighting: false,
            alpha: 0.88,
            roughnessAtMost: 0.12,
            environmentIntensityAtLeast: 1.02,
            directIntensityAtLeast: 0.86,
            reflectivityColor: [0.78, 0.84, 0.9],
        };
    }
    if (material.isTransparent)
        return null;
    return {
        directIntensityAtLeast: 1.08,
        environmentIntensityAtLeast: material.isFlora ? 0.82 : 0.92,
        roughnessAtMost: material.isFlora ? 0.95 : 0.82,
    };
}
function getUniversalisInspiredProfile(material) {
    if (material.isLiquid) {
        return {
            disableLighting: false,
            alpha: 0.78,
            roughnessAtMost: 0.04,
            metallic: 0,
            environmentIntensityAtLeast: 1.28,
            directIntensityAtLeast: 0.82,
            albedoColor: [0.16, 0.28, 0.38],
            reflectivityColor: [0.88, 0.92, 0.98],
            reflectionColor: [0.22, 0.3, 0.38],
            emissiveColor: [0.04, 0.08, 0.1],
        };
    }
    if (material.isTransparent)
        return null;
    return {
        directIntensityAtLeast: 1.04,
        environmentIntensityAtLeast: material.isFlora ? 0.86 : 0.96,
        roughnessAtMost: material.isFlora ? 0.96 : 0.8,
    };
}
function getPBRPremiumProfile(material) {
    if (material.isLiquid) {
        return {
            roughnessAtMost: 0.12,
            alpha: 0.86,
            environmentIntensityAtLeast: 0.18,
            directIntensityAtLeast: 0.9,
            metallic: 0,
            reflectivityColor: [0.72, 0.82, 0.9],
        };
    }
    if (material.isTransparent)
        return null;
    if (material.isRock) {
        return {
            directIntensityAtLeast: 1.12,
            environmentIntensityAtLeast: 1.02,
            roughnessAtMost: 0.88,
            metallic: 0,
        };
    }
    if (material.isWood) {
        return {
            directIntensityAtLeast: 1.12,
            environmentIntensityAtLeast: 0.96,
            roughnessAtMost: 0.88,
        };
    }
    if (material.isFlora) {
        return {
            directIntensityAtLeast: 1.12,
            environmentIntensityAtLeast: 0.88,
            roughnessAtMost: 0.96,
        };
    }
    if (material.isExotic) {
        return {
            directIntensityAtLeast: 1.12,
            environmentIntensityAtLeast: 1.04,
            roughnessAtMost: 0.8,
            emissiveIntensityAtLeast: material.isGlow ? 1.42 : undefined,
        };
    }
    return {
        directIntensityAtLeast: 1.12,
        environmentIntensityAtLeast: 0.98,
        roughnessAtMost: 0.88,
    };
}
function applyActiveTerrainMaterialProfiles(pbr, materialId, terrain) {
    const classification = classifyTerrainMaterial(materialId);
    const isMaterialImport = terrain.benchmarkPreset === "material-import";
    const isOptimumInspired = terrain.benchmarkPreset === "optimum-inspired";
    const isUniversalisInspired = terrain.benchmarkPreset === "universalis-inspired";
    const isPBRPremium = terrain.benchmarkPreset === "pbr-premium";
    const isPBRPremiumV2 = terrain.benchmarkPreset === "pbr-premium-v2";
    if (isMaterialImport) {
        applyTerrainMaterialProfileLayer(pbr, getMaterialImportProfile(classification));
    }
    if (terrain.visualV2) {
        applyTerrainMaterialProfileLayer(pbr, getVisualV2Profile(classification));
    }
    if (terrain.materialTriplanar) {
        applyTerrainMaterialProfileLayer(pbr, getTriplanarProfile(classification));
    }
    if (terrain.materialWetness) {
        applyTerrainMaterialProfileLayer(pbr, getWetnessProfile(classification));
    }
    if (isOptimumInspired) {
        applyTerrainMaterialProfileLayer(pbr, getOptimumInspiredProfile(classification));
    }
    if (isUniversalisInspired) {
        applyTerrainMaterialProfileLayer(pbr, getUniversalisInspiredProfile(classification));
    }
    if (isPBRPremium) {
        applyTerrainMaterialProfileLayer(pbr, getPBRPremiumProfile(classification));
    }
    if (isPBRPremiumV2) {
        applyTerrainMaterialProfileLayer(pbr, getUniversalisInspiredProfile(classification));
        applyTerrainMaterialProfileLayer(pbr, getPBRPremiumProfile(classification));
    }
    pbr.metadata = {
        ...(pbr.metadata || {}),
        terrainPhase1: {
            family: classification.family,
            visualV2: Boolean(terrain.visualV2),
            materialTriplanar: Boolean(terrain.materialTriplanar),
            materialWetness: Boolean(terrain.materialWetness),
            materialImport: isMaterialImport,
            optimumInspired: isOptimumInspired,
            universalisInspired: isUniversalisInspired,
            pbrPremium: isPBRPremium,
            pbrPremiumV2: isPBRPremiumV2,
        },
    };
    return classification;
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
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "worldContext", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.ColorOffset, 3));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "voxelData", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VoxelDataOFfset, 4));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "metadata", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.MetadataOffset, 4));
        // Dissolution padding attributes
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "dissolutionProximity", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, 3, 1));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "pullStrength", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, 7, 1));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "subdivLevel", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, 11, 1));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "pullDirectionBias", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, 17, 1));
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "phNormalized", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, 27, 1));
        // R06: Vertex-baked AO — packed at padding[26]
        geo.setVerticesBuffer(new _babylonjs_core_Meshes_buffer_js__WEBPACK_IMPORTED_MODULE_1__.VertexBuffer(engine, buffer, "subdivAO", false, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, 26, 1));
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
/** Draw-call budget enforcement — tracks consecutive over-budget frames. */
let _budgetWarningCooldown = 0;
const _BUDGET_WARN_INTERVAL = 300; // frames between warnings
const sectorCenter = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3();
const sectorDirection = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3();
const forwardDirection = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_1__.Vector3();
function getPremiumResidentSectorDistance() {
    const terrain = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.settings.terrain;
    const benchmarkPreset = String(terrain.benchmarkPreset || "");
    if (benchmarkPreset !== "pbr-premium" &&
        benchmarkPreset !== "pbr-premium-v2" &&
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
    const disableMeshCulling = scene.metadata?.disableMeshCulling === true;
    for (const [, dimension] of _divinevoxel_vlox_Renderer_MeshRegister__WEBPACK_IMPORTED_MODULE_3__.MeshRegister._dimensions) {
        for (const [, sector] of dimension) {
            const residentSector = isResidentSector(sector, camera.globalPosition);
            min.set(sector.position[0], sector.position[1], sector.position[2]);
            max.set(sector.position[0] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.x, sector.position[1] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y, sector.position[2] + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.z);
            boundingBox.reConstruct(min, max);
            const sectorVisible = disableMeshCulling ||
                residentSector ||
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
                    if (disableMeshCulling ||
                        residentSector ||
                        camera.isInFrustum(mesh.getBoundingInfo())) {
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
    // Draw-call budget enforcement
    const budget = _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.settings.terrain.maxSceneMeshes;
    const activeMeshCount = scene.meshes.length;
    if (activeMeshCount > budget) {
        if (_budgetWarningCooldown <= 0) {
            console.warn(`[DVE] Scene mesh budget exceeded: ${activeMeshCount}/${budget} active meshes. ` +
                `Each mesh = 1+ draw call per render pass. ` +
                `Increase terrain.maxSceneMeshes or reduce visible sections/materials.`);
            _budgetWarningCooldown = _BUDGET_WARN_INTERVAL;
        }
        else {
            _budgetWarningCooldown--;
        }
    }
    else {
        _budgetWarningCooldown = Math.max(0, _budgetWarningCooldown - 1);
    }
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
/* harmony import */ var _Splats_SplatManager__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../Splats/SplatManager */ "../../packages/vlox-babylon/dist/Splats/SplatManager.js");
/* harmony import */ var _LOD_LODSectorTracker__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../LOD/LODSectorTracker */ "../../packages/vlox-babylon/dist/LOD/LODSectorTracker.js");
/* harmony import */ var _divinevoxel_vlox_Renderer_MeshManager__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @divinevoxel/vlox/Renderer/MeshManager */ "../../packages/vlox/dist/Renderer/MeshManager.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _divinevoxel_vlox_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels/Data/VoxelTag.types */ "../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js");
/* harmony import */ var _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../Matereials/PBR/MaterialFamilyProfiles */ "../../packages/vlox-babylon/dist/Matereials/PBR/MaterialFamilyProfiles.js");















/** Neutral base color per material family for fracture splats. */
function familyDefaultColor(family) {
    switch (family) {
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__.TerrainMaterialFamily.Soil:
            return [120, 90, 60];
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__.TerrainMaterialFamily.Flora:
            return [80, 130, 55];
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__.TerrainMaterialFamily.Wood:
            return [140, 100, 60];
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__.TerrainMaterialFamily.Rock:
            return [140, 140, 135];
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__.TerrainMaterialFamily.Cultivated:
            return [110, 95, 55];
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__.TerrainMaterialFamily.Exotic:
            return [160, 80, 180];
        default:
            return [130, 120, 110];
    }
}
class DVEBabylonRenderer extends _divinevoxel_vlox_Renderer_DVERenderer__WEBPACK_IMPORTED_MODULE_0__.DVERenderer {
    static instance;
    sectorMeshes;
    engine;
    scene;
    foManager;
    meshCuller;
    materials = new _Matereials_DVEBRNodeMaterialsManager__WEBPACK_IMPORTED_MODULE_4__.DVEBRMaterialRegister();
    sceneOptions;
    splatManager = null;
    lodTracker = null;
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
        // Initialize SplatManager when dissolutionSplats is enabled
        if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.terrain.dissolutionSplats) {
            this.splatManager = new _Splats_SplatManager__WEBPACK_IMPORTED_MODULE_9__.SplatManager(this.scene);
            _divinevoxel_vlox_Renderer_MeshManager__WEBPACK_IMPORTED_MODULE_11__.MeshManager.onSectionUpdated = (sectorKey, meshes) => {
                this.splatManager.processSectionMeshes(sectorKey, meshes);
            };
            _divinevoxel_vlox_Renderer_MeshManager__WEBPACK_IMPORTED_MODULE_11__.MeshManager.onSectorRemoved = (sectorKey) => {
                this.splatManager.removeSector(sectorKey);
            };
            // Wire fracture splats: when a voxel is erased, emit dynamic splats
            _divinevoxel_vlox_Renderer_MeshManager__WEBPACK_IMPORTED_MODULE_11__.MeshManager.onVoxelErased = (_dimensionId, x, y, z, voxelId) => {
                if (!this.splatManager)
                    return;
                const tags = _divinevoxel_vlox_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_12__.VoxelTagsRegister.VoxelTags[voxelId];
                if (!tags)
                    return;
                const materialName = tags[_divinevoxel_vlox_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_13__.VoxelTagIds.renderedMaterial] ||
                    tags[_divinevoxel_vlox_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_13__.VoxelTagIds.voxelMaterial] ||
                    "";
                const mc = (0,_Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_14__.classifyTerrainMaterial)(materialName);
                const shearStrength = tags[_divinevoxel_vlox_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_13__.VoxelTagIds.shearStrength] || 100;
                // Derive a neutral color from the material family
                const color = familyDefaultColor(mc.family);
                this.splatManager.handleVoxelErased(x, y, z, mc.family, shearStrength, color);
            };
        }
        // Initialize LODSectorTracker when lodMorph is enabled
        if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.terrain.lodMorph) {
            this.lodTracker = new _LOD_LODSectorTracker__WEBPACK_IMPORTED_MODULE_10__.LODSectorTracker();
            this.scene.registerBeforeRender(() => {
                const camera = this.scene.activeCamera;
                if (!camera || !this.lodTracker)
                    return;
                const pos = camera.globalPosition;
                this.lodTracker.update(pos.x, pos.y, pos.z);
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
        geometry.setVerticesBuffer(new _babylonjs_core_Buffers_buffer__WEBPACK_IMPORTED_MODULE_5__.VertexBuffer(engine, verticesBuffer, "worldContext", true, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.VertexFloatSize, undefined, _divinevoxel_vlox_Mesher_Voxels_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_6__.VoxelMeshVertexStructCursor.ColorOffset, 4, undefined, undefined, undefined, undefined, false), undefined, false);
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

// dveSunDirection: world-space direction the DirectionalLight points (FROM scene TOWARD nothing).
// Negate it to get the vector FROM scene TOWARD the sun.
uniform vec3 dveSunDirection;

vec3 getSkyColor(vec3 fogColor) {
    float heightBlend = smoothstep(scene_skyOptions.x, scene_skyOptions.z, worldPOS.y);
    vec3 skyBase = mix(fogColor, scene_skyColor, heightBlend);

    // --- Sun disk + atmospheric glow ---
    vec3 viewDir = normalize(worldPOS - cameraPosition);
    vec3 sunDir  = normalize(-dveSunDirection); // direction FROM scene TO sun

    float cosAngle = dot(viewDir, sunDir);

    // Hard sun disk (very tight cone, ~0.27°)
    float sunDisk = smoothstep(0.9998, 1.0, cosAngle);

    // Soft atmospheric halo decays with angular distance
    float angularDist = acos(clamp(cosAngle, -1.0, 1.0));
    float sunHalo = exp(-angularDist * angularDist * 3.8) * 0.45;

    // Horizon scatter: warm band near the sun on the horizon
    float belowHorizon = clamp(-sunDir.y * 2.5, 0.0, 1.0); // brighter when sun is low
    float scatter = exp(-angularDist * angularDist * 0.9) * belowHorizon * 0.25;

    vec3 sunColor  = vec3(1.4, 1.35, 1.1);  // warm white disk
    vec3 haloColor = vec3(1.2, 1.0, 0.65);  // golden halo
    vec3 scatterColor = vec3(1.1, 0.7, 0.4); // orange scatter near horizon

    // Only draw sun elements above a minimum elevation (avoid sun underground)
    float sunVisible = smoothstep(-0.12, 0.02, sunDir.y);

    return skyBase
         + sunColor   * sunDisk  * sunVisible
         + haloColor  * sunHalo  * sunVisible
         + scatterColor * scatter;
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

/***/ "../../packages/vlox-babylon/dist/Splats/AtmosphericSplatEmitter.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Splats/AtmosphericSplatEmitter.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   emitAtmosphericSplats: () => (/* binding */ emitAtmosphericSplats)
/* harmony export */ });
/* harmony import */ var _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Matereials/PBR/MaterialFamilyProfiles */ "../../packages/vlox-babylon/dist/Matereials/PBR/MaterialFamilyProfiles.js");
/**
 * AtmosphericSplatEmitter — Stretch Goal S1
 *
 * Emits ambient atmospheric splats (dust, spores, mineral haze, energy wisps)
 * in the air surrounding dissolution zones. These are static splats that float
 * near organic surface boundaries, creating depth and atmosphere.
 *
 * Particles are:
 *  - Positioned using seeded random around high-dissolution vertices
 *  - Offset from the surface into the air (normal direction + random spread)
 *  - Very small (0.01–0.06 scale) and transparent (0.05–0.35 opacity)
 *  - Per-family styled: soil→dust, flora→spores, rock→mineral dust, exotic→wisps
 *  - Altitude-biased: density varies with world Y
 */

// Vertex buffer layout (stride 28)
const STRIDE = 28;
const POS_X = 0;
const POS_Y = 1;
const POS_Z = 2;
const DISSOLUTION_PROXIMITY = 3;
const NORMAL_X = 4;
const NORMAL_Y = 5;
const NORMAL_Z = 6;
const WORLD_CTX_R = 14;
const WORLD_CTX_G = 15;
const WORLD_CTX_B = 16;
const PROXIMITY_THRESHOLD = 0.4;
const MAX_ATMOSPHERIC_PER_SECTION = 30;
function getAtmosphericProfile(family) {
    switch (family) {
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Soil:
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Cultivated:
            return {
                maxCount: 12,
                scaleRange: [0.02, 0.05],
                opacityRange: [0.08, 0.25],
                floatRange: [0.3, 1.5],
                lateralSpread: 0.8,
                shape: 1, // irregular dust
                tint: [180, 160, 130],
                altitudeCurve: [30, 0.02], // ground-level preference
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Flora:
            return {
                maxCount: 18,
                scaleRange: [0.015, 0.04],
                opacityRange: [0.06, 0.2],
                floatRange: [0.5, 2.0],
                lateralSpread: 1.2,
                shape: 0, // circular spores/pollen
                tint: [200, 220, 150],
                altitudeCurve: [50, 0.015], // canopy-level preference
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Rock:
            return {
                maxCount: 6,
                scaleRange: [0.01, 0.03],
                opacityRange: [0.05, 0.15],
                floatRange: [0.2, 1.0],
                lateralSpread: 0.5,
                shape: 2, // angular mineral dust
                tint: [160, 160, 170],
                altitudeCurve: [20, 0.01], // low/cavern
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Wood:
            return {
                maxCount: 8,
                scaleRange: [0.02, 0.04],
                opacityRange: [0.07, 0.2],
                floatRange: [0.3, 1.2],
                lateralSpread: 0.6,
                shape: 3, // elongated sawdust
                tint: [170, 140, 100],
                altitudeCurve: [40, 0.02],
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Exotic:
            return {
                maxCount: 10,
                scaleRange: [0.03, 0.06],
                opacityRange: [0.12, 0.35],
                floatRange: [0.5, 2.5],
                lateralSpread: 1.5,
                shape: 0, // circular wisps
                tint: [180, 140, 220],
                altitudeCurve: [40, 0.008], // broad altitude range
            };
        default:
            return {
                maxCount: 5,
                scaleRange: [0.02, 0.04],
                opacityRange: [0.06, 0.18],
                floatRange: [0.3, 1.2],
                lateralSpread: 0.6,
                shape: 0,
                tint: [180, 180, 180],
                altitudeCurve: [30, 0.02],
            };
    }
}
/**
 * Deterministic hash for seeded random per-vertex atmospheric offset.
 * Returns pseudo-random float in [0, 1).
 */
function hashSeed(a, b, c, salt) {
    let h = ((a * 73856093) ^ (b * 19349663) ^ (c * 83492791) ^ (salt * 56843531)) | 0;
    h = ((h >> 13) ^ h);
    h = (h * (h * h * 15731 + 789221) + 1376312589) | 0;
    return (h & 0x7fffffff) / 0x7fffffff;
}
/**
 * Altitude density multiplier: Gaussian falloff around optimal Y.
 */
function altitudeDensity(worldY, optimalY, falloff) {
    const dy = worldY - optimalY;
    return Math.exp(-dy * dy * falloff);
}
/**
 * Scan a vertex buffer and emit atmospheric ambient splats around dissolution zones.
 */
function emitAtmosphericSplats(vertices, options) {
    const classification = (0,_Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.classifyTerrainMaterial)(options.materialId);
    if (classification.isLiquid || classification.isTransparent)
        return [];
    const profile = getAtmosphericProfile(classification.family);
    const vertexCount = (vertices.length / STRIDE) | 0;
    const [ox, oy, oz] = options.sectionOrigin;
    const candidates = [];
    for (let i = 0; i < vertexCount; i++) {
        const base = i * STRIDE;
        const proximity = vertices[base + DISSOLUTION_PROXIMITY];
        if (proximity < PROXIMITY_THRESHOLD)
            continue;
        candidates.push({
            wx: vertices[base + POS_X] + ox,
            wy: vertices[base + POS_Y] + oy,
            wz: vertices[base + POS_Z] + oz,
            nx: vertices[base + NORMAL_X],
            ny: vertices[base + NORMAL_Y],
            nz: vertices[base + NORMAL_Z],
            proximity,
            colorR: Math.min(255, Math.max(0, (vertices[base + WORLD_CTX_R] * 255) | 0)),
            colorG: Math.min(255, Math.max(0, (vertices[base + WORLD_CTX_G] * 255) | 0)),
            colorB: Math.min(255, Math.max(0, (vertices[base + WORLD_CTX_B] * 255) | 0)),
        });
    }
    if (candidates.length === 0)
        return [];
    // Subsample candidates deterministically to stay within budget
    const maxSplats = Math.min(profile.maxCount, MAX_ATMOSPHERIC_PER_SECTION);
    const step = Math.max(1, Math.floor(candidates.length / maxSplats));
    const splats = [];
    const [optY, falloff] = profile.altitudeCurve;
    for (let ci = 0; ci < candidates.length && splats.length < maxSplats; ci += step) {
        const c = candidates[ci];
        // Altitude-based density: skip some particles at non-optimal heights
        const altDensity = altitudeDensity(c.wy, optY, falloff);
        const r0 = hashSeed(c.wx | 0, c.wy | 0, c.wz | 0, 0);
        if (r0 > altDensity * 0.8 + 0.2)
            continue;
        // Random offsets for position
        const r1 = hashSeed(c.wx | 0, c.wy | 0, c.wz | 0, 1);
        const r2 = hashSeed(c.wx | 0, c.wy | 0, c.wz | 0, 2);
        const r3 = hashSeed(c.wx | 0, c.wy | 0, c.wz | 0, 3);
        const r4 = hashSeed(c.wx | 0, c.wy | 0, c.wz | 0, 4);
        const r5 = hashSeed(c.wx | 0, c.wy | 0, c.wz | 0, 5);
        // Float distance from surface along normal
        const floatDist = profile.floatRange[0] +
            r1 * (profile.floatRange[1] - profile.floatRange[0]);
        // Lateral scatter (perpendicular to normal)
        const theta = r2 * Math.PI * 2;
        const lateralR = r3 * profile.lateralSpread;
        // Build a rough tangent from normal
        const absNx = Math.abs(c.nx);
        const absNy = Math.abs(c.ny);
        let tx, ty, tz;
        if (absNx < absNy) {
            // tangent = cross(normal, X)
            tx = 0;
            ty = -c.nz;
            tz = c.ny;
        }
        else {
            // tangent = cross(normal, Y)
            tx = c.nz;
            ty = 0;
            tz = -c.nx;
        }
        const tLen = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1;
        tx /= tLen;
        ty /= tLen;
        tz /= tLen;
        // Bitangent = cross(normal, tangent)
        const bx = c.ny * tz - c.nz * ty;
        const by = c.nz * tx - c.nx * tz;
        const bz = c.nx * ty - c.ny * tx;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);
        const px = c.wx +
            c.nx * floatDist +
            (tx * cosT + bx * sinT) * lateralR;
        const py = c.wy +
            c.ny * floatDist +
            (ty * cosT + by * sinT) * lateralR;
        const pz = c.wz +
            c.nz * floatDist +
            (tz * cosT + bz * sinT) * lateralR;
        // Scale and opacity from profile ranges
        const scale = profile.scaleRange[0] +
            r4 * (profile.scaleRange[1] - profile.scaleRange[0]);
        const opacity = profile.opacityRange[0] +
            r5 * (profile.opacityRange[1] - profile.opacityRange[0]);
        // Color: blend surface color with family tint (70% tint, 30% surface)
        const color = [
            Math.min(255, ((profile.tint[0] * 0.7 + c.colorR * 0.3) | 0)),
            Math.min(255, ((profile.tint[1] * 0.7 + c.colorG * 0.3) | 0)),
            Math.min(255, ((profile.tint[2] * 0.7 + c.colorB * 0.3) | 0)),
        ];
        splats.push({
            position: [px, py, pz],
            scale: scale * (0.5 + altDensity * 0.5),
            opacity: opacity * altDensity,
            color,
            shape: profile.shape,
        });
    }
    return splats;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Splats/DVEGaussianSplatRenderer.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Splats/DVEGaussianSplatRenderer.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEGaussianSplatRenderer: () => (/* binding */ DVEGaussianSplatRenderer)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Meshes_thinInstanceMesh__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Meshes/thinInstanceMesh */ "../../node_modules/@babylonjs/core/Meshes/thinInstanceMesh.js");
/* harmony import */ var _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _babylonjs_core_Meshes_mesh_vertexData__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh.vertexData */ "../../node_modules/@babylonjs/core/Meshes/mesh.vertexData.js");
/* harmony import */ var _babylonjs_core_Materials_shaderMaterial__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Materials/shaderMaterial */ "../../node_modules/@babylonjs/core/Materials/shaderMaterial.js");
/* harmony import */ var _babylonjs_core_Materials_effect__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Materials/effect */ "../../node_modules/@babylonjs/core/Materials/effect.js");
/* harmony import */ var _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Engines/engine */ "../../node_modules/@babylonjs/core/Engines/engine.js");
/**
 * DVEGaussianSplatRenderer — Fase 3 Entregable 3.3, 3.7
 *
 * Evolved from DVEGaussianSplatProto: sector-keyed static splat management,
 * dynamic splat placeholder (Fase 5), pool management with pre-allocated
 * Float32Array, and material-family shape variation in the fragment shader.
 *
 * Integration: runs ALONGSIDE the normal voxel pipeline.
 * Uses Thin Instances of a single master quad for GPU throughput.
 */






// ─────────────────────────────────────────────────
// 1. GLSL Shaders (with shape variation — Entregable 3.7)
// ─────────────────────────────────────────────────
const SPLAT_VERTEX = /* glsl */ `#version 300 es
precision highp float;

// Per-vertex (unit quad)
in vec3 position;
in vec2 uv;

// Per-instance (Thin Instances custom buffers)
// splatData: 4 floats per instance
//   [0] = scale     (world-space radius)
//   [1] = opacity   (0..1 peak alpha)
//   [2] = colorPacked (R8G8B8 packed as float via intBitsToFloat)
//   [3] = shapeType (0 circular, 1 irregular, 2 angular, 3 elongated, 4 blade)
// splatOctNormal: 2 floats per instance — G03 octahedral-encoded surface normal

in vec4 splatData;
in vec2 splatOctNormal; // G03: octahedral-encoded per-splat surface normal

#ifdef INSTANCES
in vec4 world0;
in vec4 world1;
in vec4 world2;
in vec4 world3;
#endif

uniform mat4 viewProjection;
uniform mat4 view;
uniform vec3 dveSplatCamPos;
uniform vec3 dveSplatSunDir;
uniform float dveSplatFadeNear;
uniform float dveSplatFadeFar;
uniform float dveSplatTime;
// E01: Scene fog uniforms — match BabylonJS FOGMODE_EXP2
uniform vec3 dveSplatFogColor;
uniform float dveSplatFogDensity;

out vec2 vUV;
out float vOpacity;
out vec3 vColor;
out float vShapeType;
out float vNdotL;
out float vBacklight;
out float vFogFactor; // E01: EXP2 fog factor (0=clear, 1=fully fogged)

vec3 unpackColor(float packed) {
  uint bits = floatBitsToUint(packed);
  return vec3(
    float((bits >> 16u) & 0xFFu) / 255.0,
    float((bits >> 8u)  & 0xFFu) / 255.0,
    float( bits         & 0xFFu) / 255.0
  );
}

// G03: Decode octahedral-encoded normal (2 floats → unit vec3)
vec3 dve_decodeOctahedral(vec2 enc) {
  vec2 f = enc * 2.0 - 1.0;
  vec3 n = vec3(f.x, f.y, 1.0 - abs(f.x) - abs(f.y));
  float t = clamp(-n.z, 0.0, 1.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.y += n.y >= 0.0 ? -t : t;
  return normalize(n);
}

void main() {
#ifdef INSTANCES
  mat4 worldMat = mat4(world0, world1, world2, world3);
#else
  mat4 worldMat = mat4(1.0);
#endif

  float scale     = splatData.x;
  vOpacity        = splatData.y;
  vColor          = unpackColor(splatData.z);
  vShapeType      = splatData.w;

  // Billboard
  vec3 camRight = vec3(view[0][0], view[1][0], view[2][0]);
  vec3 camUp    = vec3(view[0][1], view[1][1], view[2][1]);

  // Elongated (type 3) and blade (type 4) shapes stretch Y by 2.5 in the shader
  float yStretch = vShapeType > 2.5 ? 2.5 : 1.0;

  vec3 worldCenter = (worldMat * vec4(0.0, 0.0, 0.0, 1.0)).xyz;

  // R05: Compute camera distance first so we can apply size variation before billboard
  float camDist = length(worldCenter - dveSplatCamPos);

  // R05: Distance-based scale variation — distant splats grow to maintain apparent coverage.
  // At 20 m the splat is native size; at 80 m it grows to 2.5× to remain visible.
  float distScale = 1.0 + smoothstep(20.0, 80.0, camDist) * 1.5;
  scale *= distScale;

  // G02: Micro-movement — gentle sway based on world position hash
  float splatHash = fract(sin(dot(worldCenter.xz, vec2(12.9898, 78.233))) * 43758.5453);

  // E04: Per-splat brightness/warmth variation using position hash for natural non-uniformity.
  // Breaks up the "uniform tile" look when many splats of the same voxel are visible.
  float dve_colorVar = (splatHash - 0.5) * 0.22;       // \u00b111% brightness shift
  float dve_warmth   = max(0.0, splatHash - 0.62) * 0.30; // subtle warm tint on 38% of splats
  vColor = clamp(
    vColor * (1.0 + dve_colorVar) + vec3(dve_warmth * 0.06, dve_warmth * 0.03, -dve_warmth * 0.02),
    0.0, 1.0
  );

  // E03: Blade wind — tip-heavy horizontal-only sway.
  // position.y ranges -0.5 (root) to +0.5 (tip); tip of blade moves 2.8\u00d7 more than root.
  // Non-blade shapes (type \u22643.5) keep the standard symmetric sway.
  float bladeHeightFactor = vShapeType > 3.5 ? clamp(position.y + 0.5, 0.01, 1.0) * 2.8 : 1.0;
  float swayX = sin(dveSplatTime * 0.8 + splatHash * 6.28) * scale * 0.06 * bladeHeightFactor;
  float swayY = vShapeType > 3.5 ? 0.0 : sin(dveSplatTime * 1.1 + splatHash * 3.14) * scale * 0.04;
  vec3 offsetPos   = worldCenter
                   + camRight * (position.x * scale + swayX)
                   + camUp    * (position.y * scale * yStretch + swayY);

  // E01: EXP2 fog factor — matches BabylonJS FOGMODE_EXP2 formula, capped at 0.85 so splats
  // never become 100% opaque fog (they should dissolve, not teleport into a wall of color).
  vFogFactor = clamp(1.0 - exp(-dveSplatFogDensity * dveSplatFogDensity * camDist * camDist), 0.0, 0.85);

  // G01+G03: N·L using per-splat decoded octahedral normal (replaces hardcoded hemisphere approx)
  vec3 splatNormal = dve_decodeOctahedral(splatOctNormal);
  vec3 sunDir = normalize(-dveSplatSunDir);
  vNdotL = max(0.0, dot(splatNormal, sunDir) * 0.5 + 0.5);
  vec3 viewDir = normalize(dveSplatCamPos - worldCenter);
  vBacklight = max(0.0, dot(viewDir, sunDir)) * 0.3;

  gl_Position = viewProjection * vec4(offsetPos, 1.0);
  vUV = uv;

  // Distance fade: reduce opacity in transition bands
  float distFade = 1.0 - smoothstep(dveSplatFadeNear, dveSplatFadeFar, camDist);
  vOpacity *= distFade;
}
`;
const SPLAT_FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

in vec2 vUV;
in float vOpacity;
in vec3 vColor;
in float vShapeType;
in float vNdotL;
in float vBacklight;
in float vFogFactor;    // E01: pre-computed EXP2 fog factor
uniform vec3 dveSplatFogColor; // E01: scene fog colour

out vec4 fragColor;

// Simple hash for splat seed
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 centered = vUV * 2.0 - 1.0;
  float r2 = dot(centered, centered);
  // R18: Blade (type 4) uses full-quad UV space — skip the unit-circle clip
  if (r2 > 1.0 && vShapeType < 3.5) discard;

  float sharpness = 3.0;
  float alpha;

  if (vShapeType < 0.5) {
    // 0 — Circular: soft gaussian with slight FBM-style edge wobble
    float seed = hash12(gl_FragCoord.xy * 0.012);
    float wobble = hash12(centered * 4.2 + seed) * 0.14 - 0.07;
    alpha = exp(-(r2 + wobble) * sharpness);
  } else if (vShapeType < 1.5) {
    // 1 — Irregular (soil/patch): organic SDF blend — no hard step, smooth organic edge
    float seed = hash12(gl_FragCoord.xy * 0.01);
    float noise1 = hash12(centered * 2.6 + vec2(seed * 13.1, seed * 7.3));
    float noise2 = hash12(centered * 5.8 + vec2(seed * 27.3, seed * 41.7));
    float organicR = length(centered) * (1.0 + (noise1 * 0.7 + noise2 * 0.3) * 0.55 - 0.27);
    alpha = smoothstep(1.1, 0.55, organicR);
  } else if (vShapeType < 2.5) {
    // 2 — Angular (rock): box falloff
    alpha = 1.0 - smoothstep(0.3, 0.5, max(abs(centered.x), abs(centered.y)));
  } else if (vShapeType < 3.5) {
    // 3 — Elongated (flora): stretched gaussian
    vec2 stretched = vec2(centered.x * 2.5, centered.y);
    alpha = exp(-dot(stretched, stretched) * sharpness);
  } else {
    // 4 — R18 Blade: tall thin vertical billboard, bottom-anchored, tapers to tip
    // vUV.x = 0..1 across width; vUV.y = 0(bottom)..1(top)
    float bladeHalfWidth = 0.18 * (1.0 - vUV.y * 0.55); // narrows toward tip
    float edgeDist = abs(vUV.x - 0.5) * 2.0; // 0 = center, 1 = edge
    float bladeSide = smoothstep(bladeHalfWidth + 0.06, bladeHalfWidth, edgeDist);
    float bladeBase = smoothstep(0.0, 0.12, vUV.y); // fade in from root
    float bladeTip  = 1.0 - smoothstep(0.72, 1.0, vUV.y); // fade at tip
    alpha = bladeSide * bladeBase * bladeTip;
  }

  alpha *= vOpacity;
  if (alpha < 0.01) discard;

  // G01: Apply SSS-style lighting to splat color
  float splatLighting = 0.25 + vNdotL * 0.55 + vBacklight;
  vec3 litColor = vColor * splatLighting;
  // SSS warmth: backlit splats get warm tint
  litColor += vColor * vec3(1.4, 0.9, 0.7) * vBacklight * 0.3;

  // E01: Apply scene fog — blend lit colour toward fog colour and bleed out alpha.
  // dveSplatFogDensity is 0 when fog is disabled, so this is a no-op in clear air.
  vec3 finalLit   = mix(litColor,  dveSplatFogColor, vFogFactor);
  float finalAlpha = alpha * (1.0 - vFogFactor * 0.65);

  fragColor = vec4(finalLit * finalAlpha, finalAlpha);
}
`;
// ─────────────────────────────────────────────────
// 3. Renderer Class
// ─────────────────────────────────────────────────
class DVEGaussianSplatRenderer {
    _scene;
    _maxSplats;
    _masterQuad;
    _material;
    _matrixBuffer;
    _splatBuffer;
    /** G03: Per-instance octahedral-encoded splat normal (2 floats each) */
    _normalBuffer;
    _totalInstanceCount = 0;
    _dirty = true;
    /** Sector key → static SplatInstance[] */
    _staticSplats = new Map();
    /** Dynamic splats (Fase 5 placeholder) */
    _dynamicSplats = [];
    /** Distance fade near/far thresholds. */
    _fadeNear = 40;
    _fadeFar = 90;
    constructor(_scene, _maxSplats = 50_000) {
        this._scene = _scene;
        this._maxSplats = _maxSplats;
        this._registerShaders();
        this._material = this._createMaterial();
        this._masterQuad = this._createMasterQuad();
        this._matrixBuffer = new Float32Array(this._maxSplats * 16);
        this._splatBuffer = new Float32Array(this._maxSplats * 4);
        this._normalBuffer = new Float32Array(this._maxSplats * 2); // G03: oct-encoded normals
    }
    // ── Shader Registration ──
    _registerShaders() {
        _babylonjs_core_Materials_effect__WEBPACK_IMPORTED_MODULE_4__.Effect.ShadersStore["dveSplatVertexShader"] = SPLAT_VERTEX;
        _babylonjs_core_Materials_effect__WEBPACK_IMPORTED_MODULE_4__.Effect.ShadersStore["dveSplatFragmentShader"] = SPLAT_FRAGMENT;
    }
    // ── Material ──
    _createMaterial() {
        const mat = new _babylonjs_core_Materials_shaderMaterial__WEBPACK_IMPORTED_MODULE_3__.ShaderMaterial("dveSplatMat", this._scene, {
            vertex: "dveSplat",
            fragment: "dveSplat",
        }, {
            attributes: [
                "position", "uv",
                "world0", "world1", "world2", "world3",
                "splatData",
                "splatOctNormal", // G03: per-instance octahedral-encoded normal
            ],
            uniforms: ["viewProjection", "view", "dveSplatCamPos", "dveSplatSunDir", "dveSplatFadeNear", "dveSplatFadeFar", "dveSplatTime",
                "dveSplatFogDensity", "dveSplatFogColor"], // E01: fog uniforms
            defines: ["INSTANCES"],
        });
        mat.disableDepthWrite = true;
        mat.backFaceCulling = false;
        mat.alphaMode = _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_5__.Engine.ALPHA_ADD;
        return mat;
    }
    // ── Master Quad Geometry ──
    _createMasterQuad() {
        const mesh = new _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_1__.Mesh("dveSplatQuad", this._scene);
        const vd = new _babylonjs_core_Meshes_mesh_vertexData__WEBPACK_IMPORTED_MODULE_2__.VertexData();
        vd.positions = [
            -0.5, -0.5, 0,
            0.5, -0.5, 0,
            0.5, 0.5, 0,
            -0.5, 0.5, 0,
        ];
        vd.indices = [0, 1, 2, 0, 2, 3];
        vd.uvs = [0, 0, 1, 0, 1, 1, 0, 1];
        vd.applyToMesh(mesh);
        mesh.material = this._material;
        mesh.isVisible = false;
        return mesh;
    }
    // ── Pack Color ──
    _packColor(r, g, b) {
        const bits = ((r & 0xff) << 16) | ((g & 0xff) << 8) | (b & 0xff);
        const buf = new ArrayBuffer(4);
        new Uint32Array(buf)[0] = bits;
        return new Float32Array(buf)[0];
    }
    // ── G03: Octahedral normal encoding (unit vec3 → 2 floats in [0,1]) ──
    _encodeOctahedral(nx, ny, nz) {
        const sum = Math.abs(nx) + Math.abs(ny) + Math.abs(nz) || 1;
        let ox = nx / sum;
        let oy = ny / sum;
        if (nz < 0) {
            const tx = ox, ty = oy;
            ox = (1 - Math.abs(ty)) * (tx >= 0 ? 1 : -1);
            oy = (1 - Math.abs(tx)) * (ty >= 0 ? 1 : -1);
        }
        return [ox * 0.5 + 0.5, oy * 0.5 + 0.5];
    }
    // ── Static Splat Management ──
    addStaticSplats(sectorKey, splats) {
        if (splats.length === 0)
            return;
        this._staticSplats.set(sectorKey, splats);
        this._dirty = true;
    }
    removeStaticSplats(sectorKey) {
        if (this._staticSplats.delete(sectorKey)) {
            this._dirty = true;
        }
    }
    hasStaticSplats(sectorKey) {
        return this._staticSplats.has(sectorKey);
    }
    // ── Dynamic Splats (Fase 5 placeholder) ──
    addDynamicSplats(splats) {
        for (const s of splats)
            this._dynamicSplats.push(s);
        this._dirty = true;
    }
    clearDynamicSplats() {
        if (this._dynamicSplats.length) {
            this._dynamicSplats.length = 0;
            this._dirty = true;
        }
    }
    // ── Rebuild & Upload ──
    /**
     * Call once per frame. Rebuilds instance buffers only when dirty.
     */
    update() {
        // Update camera-based uniforms every frame
        const camera = this._scene.activeCamera;
        if (camera) {
            const pos = camera.globalPosition;
            this._material.setVector3("dveSplatCamPos", pos);
            this._material.setFloat("dveSplatFadeNear", this._fadeNear);
            this._material.setFloat("dveSplatFadeFar", this._fadeFar);
        }
        // G01+G02: Bind sun direction and time for SSS lighting + micro-movement
        this._material.setFloat("dveSplatTime", performance.now() * 0.001);
        // Find directional light for sun direction
        const lights = this._scene.lights;
        for (let i = 0; i < lights.length; i++) {
            const light = lights[i];
            if (light.direction) {
                const d = light.direction;
                const len = Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z) || 1;
                this._material.setVector3("dveSplatSunDir", { x: d.x / len, y: d.y / len, z: d.z / len });
                break;
            }
        }
        // E01: Fog uniforms — mirror BabylonJS FOGMODE_EXP2; density=0 when fog is disabled.
        const fogMode = this._scene.fogMode ?? 0;
        this._material.setFloat("dveSplatFogDensity", fogMode !== 0 ? this._scene.fogDensity : 0.0);
        this._material.setColor3("dveSplatFogColor", this._scene.fogColor);
        if (!this._dirty)
            return;
        this._dirty = false;
        // Collect all splats
        let total = 0;
        for (const batch of this._staticSplats.values()) {
            total += batch.length;
        }
        total += this._dynamicSplats.length;
        if (total === 0) {
            this._masterQuad.isVisible = false;
            this._totalInstanceCount = 0;
            return;
        }
        const count = Math.min(total, this._maxSplats);
        this._masterQuad.isVisible = true;
        let idx = 0;
        const writeSplat = (s) => {
            if (idx >= count)
                return;
            const mo = idx * 16;
            // Identity matrix with translation
            this._matrixBuffer[mo] = 1;
            this._matrixBuffer[mo + 1] = 0;
            this._matrixBuffer[mo + 2] = 0;
            this._matrixBuffer[mo + 3] = 0;
            this._matrixBuffer[mo + 4] = 0;
            this._matrixBuffer[mo + 5] = 1;
            this._matrixBuffer[mo + 6] = 0;
            this._matrixBuffer[mo + 7] = 0;
            this._matrixBuffer[mo + 8] = 0;
            this._matrixBuffer[mo + 9] = 0;
            this._matrixBuffer[mo + 10] = 1;
            this._matrixBuffer[mo + 11] = 0;
            this._matrixBuffer[mo + 12] = s.position[0];
            this._matrixBuffer[mo + 13] = s.position[1];
            this._matrixBuffer[mo + 14] = s.position[2];
            this._matrixBuffer[mo + 15] = 1;
            const so = idx * 4;
            this._splatBuffer[so] = s.scale;
            this._splatBuffer[so + 1] = s.opacity;
            this._splatBuffer[so + 2] = this._packColor(...s.color);
            this._splatBuffer[so + 3] = s.shape;
            // G03: Encode per-splat surface normal as octahedral (2 floats)
            const sn = s.normal ?? [0, 1, 0];
            const [oX, oY] = this._encodeOctahedral(sn[0], sn[1], sn[2]);
            const no = idx * 2;
            this._normalBuffer[no] = oX;
            this._normalBuffer[no + 1] = oY;
            idx++;
        };
        for (const batch of this._staticSplats.values()) {
            for (const s of batch)
                writeSplat(s);
        }
        for (const s of this._dynamicSplats)
            writeSplat(s);
        this._totalInstanceCount = idx;
        this._masterQuad.thinInstanceSetBuffer("matrix", this._matrixBuffer.subarray(0, idx * 16), 16, false);
        this._masterQuad.thinInstanceSetBuffer("splatData", this._splatBuffer.subarray(0, idx * 4), 4, false);
        this._masterQuad.thinInstanceSetBuffer("splatOctNormal", this._normalBuffer.subarray(0, idx * 2), 2, false);
        this._masterQuad.thinInstanceCount = idx;
    }
    get totalSplats() {
        return this._totalInstanceCount;
    }
    /** Set distance thresholds for splat fade (default: 40, 90). */
    setFadeDistances(near, far) {
        this._fadeNear = near;
        this._fadeFar = far;
    }
    dispose() {
        this._masterQuad.dispose();
        this._material.dispose();
        this._staticSplats.clear();
        this._dynamicSplats.length = 0;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Splats/DissolutionSplatEmitter.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Splats/DissolutionSplatEmitter.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   emitDissolutionSplats: () => (/* binding */ emitDissolutionSplats),
/* harmony export */   getHighErosionPositions: () => (/* binding */ getHighErosionPositions),
/* harmony export */   setAtlasSource: () => (/* binding */ setAtlasSource)
/* harmony export */ });
/* harmony import */ var _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Matereials/PBR/MaterialFamilyProfiles */ "../../packages/vlox-babylon/dist/Matereials/PBR/MaterialFamilyProfiles.js");
/**
 * DissolutionSplatEmitter — Fase 3 Entregable 3.1, 3.2, 3.5, 3.8
 *
 * Scans a section's vertex buffer (stride 28) for sub-vertices with high
 * dissolutionProximity (padding[3] > threshold). For each candidate it emits
 * a SplatInstance that inherits the texel color at that UV position,
 * is sized by porosity, and faded by proximity.
 *
 * Physics-driven spread: adhesion controls extra splats beyond the voxel
 * edge. Drip splats: for adhesion > 0.7 on downward faces, vertical chains
 * of splats simulate goteo.
 */

// Vertex layout constants (stride 28 floats)
const STRIDE = 28;
const POS_X = 0;
const POS_Y = 1;
const POS_Z = 2;
const DISSOLUTION_PROXIMITY = 3; // padding[3]
const NORMAL_X = 4;
const NORMAL_Y = 5;
const NORMAL_Z = 6;
const TEX_INDEX_X = 8;
const UV_U = 12;
const UV_V = 13;
const WORLD_CTX_R = 14; // worldContext — used as color fallback
const WORLD_CTX_G = 15;
const WORLD_CTX_B = 16;
const PROXIMITY_THRESHOLD = 0.35;
const MAX_SPLATS_PER_SECTION = 800;
const NORMAL_OFFSET = 0.05;
/**
 * Determine the splat shapeType from the material family.
 *  0 = circular (default)
 *  1 = irregular (soil)
 *  2 = angular (rock)
 *  3 = elongated (flora)
 */
function shapeForFamily(family) {
    switch (family) {
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Soil:
            return 1;
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Rock:
            return 2;
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Flora:
            return 3;
        default:
            return 0;
    }
}
/**
 * Attempt to sample the texel color from the atlas canvas.
 * If no atlas is available or sampling fails, returns null so the caller
 * can use the worldContext fallback.
 */
let _atlasCanvas = null;
let _atlasCtx = null;
let _atlasWidth = 0;
let _atlasHeight = 0;
function setAtlasSource(canvas) {
    _atlasCanvas = canvas;
    _atlasCtx = canvas.getContext("2d", { willReadFrequently: true });
    _atlasWidth = canvas.width;
    _atlasHeight = canvas.height;
}
function sampleAtlasColor(u, v, _textureIndex) {
    if (!_atlasCtx || !_atlasWidth)
        return null;
    const px = Math.min(Math.floor(u * _atlasWidth), _atlasWidth - 1);
    const py = Math.min(Math.floor((1 - v) * _atlasHeight), _atlasHeight - 1);
    const pixel = _atlasCtx.getImageData(px, py, 1, 1).data;
    return [pixel[0], pixel[1], pixel[2]];
}
/**
 * Emit splats from a vertex buffer.
 * Returns an array of SplatInstance capped at MAX_SPLATS_PER_SECTION.
 */
function emitDissolutionSplats(vertices, options) {
    const classification = (0,_Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.classifyTerrainMaterial)(options.materialId);
    // Skip materials that should NOT generate dissolution splats
    if (classification.isLiquid || classification.isTransparent)
        return [];
    const family = classification.family;
    const shape = shapeForFamily(family);
    const vertexCount = (vertices.length / STRIDE) | 0;
    const [ox, oy, oz] = options.sectionOrigin;
    const adhesion = options.physics?.adhesion ?? 0;
    const porosity = options.physics?.porosity ?? 0;
    const candidates = [];
    for (let i = 0; i < vertexCount; i++) {
        const base = i * STRIDE;
        const proximity = vertices[base + DISSOLUTION_PROXIMITY];
        if (proximity < PROXIMITY_THRESHOLD)
            continue;
        // World position
        const px = vertices[base + POS_X] + ox;
        const py = vertices[base + POS_Y] + oy;
        const pz = vertices[base + POS_Z] + oz;
        // Normal
        const nx = vertices[base + NORMAL_X];
        const ny = vertices[base + NORMAL_Y];
        const nz = vertices[base + NORMAL_Z];
        // Color: try atlas, fallback to worldContext
        const u = vertices[base + UV_U];
        const v = vertices[base + UV_V];
        const texIdx = vertices[base + TEX_INDEX_X];
        let color = sampleAtlasColor(u, v, texIdx);
        if (!color) {
            // Fallback: use worldContext as rough color (0-1 → 0-255)
            color = [
                Math.min(255, Math.max(0, (vertices[base + WORLD_CTX_R] * 255) | 0)),
                Math.min(255, Math.max(0, (vertices[base + WORLD_CTX_G] * 255) | 0)),
                Math.min(255, Math.max(0, (vertices[base + WORLD_CTX_B] * 255) | 0)),
            ];
        }
        candidates.push({
            px,
            py,
            pz,
            nx,
            ny,
            nz,
            proximity,
            color,
            porosity,
            shape,
        });
    }
    // Budget enforcement: sort descending by proximity, trim
    if (candidates.length > MAX_SPLATS_PER_SECTION) {
        candidates.sort((a, b) => b.proximity - a.proximity);
        candidates.length = MAX_SPLATS_PER_SECTION;
    }
    const splats = [];
    const dripBudget = MAX_SPLATS_PER_SECTION - candidates.length;
    let dripCount = 0;
    for (const c of candidates) {
        // Base splat — slightly outside the surface
        const scale = 0.2 + c.porosity * 0.3;
        const opacity = 1.0 - c.proximity;
        splats.push({
            position: [
                c.px + c.nx * NORMAL_OFFSET,
                c.py + c.ny * NORMAL_OFFSET,
                c.pz + c.nz * NORMAL_OFFSET,
            ],
            scale,
            opacity: Math.max(0.05, opacity),
            color: c.color,
            shape: c.shape,
            normal: [c.nx, c.ny, c.nz], // G03: pass through vertex normal for per-splat N·L
        });
        // Physics spread: adhesion pushes splats further out
        if (adhesion > 0.3) {
            const extraSpread = adhesion * 0.3;
            splats.push({
                position: [
                    c.px + c.nx * (NORMAL_OFFSET + extraSpread),
                    c.py + c.ny * (NORMAL_OFFSET + extraSpread),
                    c.pz + c.nz * (NORMAL_OFFSET + extraSpread),
                ],
                scale: scale * 0.7,
                opacity: Math.max(0.05, opacity * 0.6),
                color: c.color,
                shape: c.shape,
                normal: [c.nx, c.ny, c.nz], // G03
            });
        }
        // Drip splats: adhesion > 0.7 on downward faces
        if (adhesion > 0.7 && c.ny < -0.5 && dripCount < dripBudget) {
            const dripLength = Math.min(3, Math.floor((adhesion - 0.7) * 10));
            for (let d = 1; d <= dripLength && dripCount < dripBudget; d++) {
                const t = d / (dripLength + 1);
                splats.push({
                    position: [c.px, c.py - d * 0.15, c.pz],
                    scale: scale * (1.0 - t),
                    opacity: Math.max(0.05, opacity * (1.0 - t * 0.5)),
                    color: c.color,
                    shape: 1, // irregular for drips
                    normal: [0, -1, 0], // G03: drips face downward
                });
                dripCount++;
            }
        }
        // R18: Grass blade billboards for top-facing flora vertices.
        // Uses a deterministic per-position seed to avoid emitting blades on every vertex.
        const bladeSeed = Math.abs(Math.sin(c.px * 3.7 + c.py * 5.1 + c.pz * 2.9)) % 1.0;
        if (classification.isFlora &&
            c.ny > 0.7 &&
            bladeSeed < 0.20 &&
            splats.length < MAX_SPLATS_PER_SECTION - 6) {
            for (let b = 0; b < 6; b++) {
                const theta = (b / 6) * Math.PI * 2;
                const r = 0.08 + (b % 3) * 0.06;
                splats.push({
                    position: [
                        c.px + Math.cos(theta) * r,
                        c.py + 0.08,
                        c.pz + Math.sin(theta) * r,
                    ],
                    scale: 0.15 + b * 0.022,
                    opacity: 0.72,
                    color: c.color,
                    shape: 4, // R18: blade shape
                    normal: [0, 1, 0],
                });
            }
        }
    }
    // Final budget cap (spread + drips could exceed)
    if (splats.length > MAX_SPLATS_PER_SECTION) {
        splats.length = MAX_SPLATS_PER_SECTION;
    }
    return splats;
}
/**
 * R12: Collect the top-N highest-erosion world positions from a vertex buffer.
 * Used by ErosionParticleEmitter to spawn ambient dust at active erosion zones.
 * @param vertices - Section vertex buffer (stride 28)
 * @param sectionOrigin - World-space offset [x, y, z]
 * @param maxCount - Maximum positions to return (default 30)
 */
function getHighErosionPositions(vertices, sectionOrigin, maxCount = 30) {
    const [ox, oy, oz] = sectionOrigin;
    const vertexCount = (vertices.length / STRIDE) | 0;
    // Collect candidates above threshold sorted by proximity
    const candidates = [];
    for (let i = 0; i < vertexCount; i++) {
        const base = i * STRIDE;
        const proximity = vertices[base + DISSOLUTION_PROXIMITY];
        if (proximity < PROXIMITY_THRESHOLD)
            continue;
        candidates.push({
            pos: [
                vertices[base + POS_X] + ox,
                vertices[base + POS_Y] + oy,
                vertices[base + POS_Z] + oz,
            ],
            prox: proximity,
        });
    }
    candidates.sort((a, b) => b.prox - a.prox);
    if (candidates.length > maxCount)
        candidates.length = maxCount;
    return candidates.map((c) => c.pos);
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Splats/DynamicSplatPool.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Splats/DynamicSplatPool.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DynamicSplatPool: () => (/* binding */ DynamicSplatPool)
/* harmony export */ });
/**
 * DynamicSplatPool — Fase 5 Entregable 5.6
 *
 * Pre-allocated pool of dynamic splat instances with physics.
 * Zero allocations post-init. Expired splats are recycled.
 *
 * Each frame: update physics (gravity, position, opacity fade),
 * collect alive splats for rendering.
 */
const DEFAULT_POOL_SIZE = 500;
class DynamicSplatPool {
    _pool;
    _activeCount = 0;
    /** Rate limit: max fracture events per frame. */
    _pendingEmissions = [];
    _maxEmissionsPerFrame = 1;
    constructor(poolSize = DEFAULT_POOL_SIZE) {
        this._pool = new Array(poolSize);
        for (let i = 0; i < poolSize; i++) {
            this._pool[i] = this._createEmpty();
        }
    }
    _createEmpty() {
        return {
            position: [0, 0, 0],
            scale: 0,
            opacity: 0,
            color: [0, 0, 0],
            shape: 0,
            velocity: [0, 0, 0],
            lifetime: 0,
            age: 0,
            gravity: 0,
            baseOpacity: 0,
        };
    }
    /**
     * Enqueue a batch of fracture splats. They'll be activated
     * on the next update (rate-limited to avoid CPU spikes).
     */
    enqueue(splats) {
        this._pendingEmissions.push(splats);
    }
    /**
     * Update physics for all active splats and process pending emissions.
     * Call once per frame.
     *
     * @param dt Delta time in seconds
     * @returns Array of SplatInstance for rendering (alive only)
     */
    update(dt) {
        // Process pending emissions (rate-limited)
        let emissionsThisFrame = 0;
        while (this._pendingEmissions.length > 0 &&
            emissionsThisFrame < this._maxEmissionsPerFrame) {
            const batch = this._pendingEmissions.shift();
            this._activateBatch(batch);
            emissionsThisFrame++;
        }
        // Physics update for active splats
        const result = [];
        let writeIdx = 0;
        for (let i = 0; i < this._activeCount; i++) {
            const s = this._pool[i];
            s.age += dt;
            if (s.age >= s.lifetime) {
                // Expired — swap with last active, don't increment writeIdx
                this._activeCount--;
                if (i < this._activeCount) {
                    this._copySlot(this._pool[this._activeCount], this._pool[i]);
                    this._resetSlot(this._pool[this._activeCount]);
                    i--; // Re-check swapped element
                }
                continue;
            }
            // Apply gravity
            s.velocity[1] -= s.gravity * dt;
            // Integrate position
            s.position[0] += s.velocity[0] * dt;
            s.position[1] += s.velocity[1] * dt;
            s.position[2] += s.velocity[2] * dt;
            // Fade opacity: linear fade-out in last 40% of lifetime
            const lifeRatio = s.age / s.lifetime;
            if (lifeRatio > 0.6) {
                s.opacity = s.baseOpacity * (1 - (lifeRatio - 0.6) / 0.4);
            }
            // Collect for rendering
            result.push({
                position: [s.position[0], s.position[1], s.position[2]],
                scale: s.scale,
                opacity: Math.max(0, s.opacity),
                color: [s.color[0], s.color[1], s.color[2]],
                shape: s.shape,
            });
            writeIdx++;
        }
        return result;
    }
    _activateBatch(splats) {
        for (const src of splats) {
            if (this._activeCount >= this._pool.length)
                break;
            this._copyFrom(src, this._pool[this._activeCount]);
            this._activeCount++;
        }
    }
    _copyFrom(src, dst) {
        dst.position[0] = src.position[0];
        dst.position[1] = src.position[1];
        dst.position[2] = src.position[2];
        dst.scale = src.scale;
        dst.opacity = src.opacity;
        dst.color[0] = src.color[0];
        dst.color[1] = src.color[1];
        dst.color[2] = src.color[2];
        dst.shape = src.shape;
        dst.velocity[0] = src.velocity[0];
        dst.velocity[1] = src.velocity[1];
        dst.velocity[2] = src.velocity[2];
        dst.lifetime = src.lifetime;
        dst.age = src.age;
        dst.gravity = src.gravity;
        dst.baseOpacity = src.baseOpacity;
    }
    _copySlot(src, dst) {
        this._copyFrom(src, dst);
    }
    _resetSlot(slot) {
        slot.opacity = 0;
        slot.age = 0;
        slot.lifetime = 0;
    }
    get activeCount() {
        return this._activeCount;
    }
    get pendingCount() {
        return this._pendingEmissions.length;
    }
    dispose() {
        this._activeCount = 0;
        this._pendingEmissions.length = 0;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Splats/FractureSplatEmitter.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Splats/FractureSplatEmitter.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   emitFractureSplats: () => (/* binding */ emitFractureSplats)
/* harmony export */ });
/* harmony import */ var _FractureSplatProfile__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./FractureSplatProfile */ "../../packages/vlox-babylon/dist/Splats/FractureSplatProfile.js");
/**
 * FractureSplatEmitter — Fase 5 Entregable 5.2, 5.8
 *
 * Generates dynamic fracture splats when a voxel is destroyed.
 * Input: voxel position + material family + color.
 * Output: DynamicSplatInstance[] with velocity/lifetime for physics.
 *
 * Shape variation (Entregable 5.8): soil=irregular, rock=angular,
 * flora=elongated strips that float.
 */

// Deterministic-ish random from position seed
function hashSeed(x, y, z, i) {
    let h = (x * 73856093) ^ (y * 19349669) ^ (z * 83492791) ^ (i * 45678901);
    h = ((h >> 16) ^ h) * 0x45d9f3b;
    h = ((h >> 16) ^ h) * 0x45d9f3b;
    h = (h >> 16) ^ h;
    return (h & 0x7fffffff) / 0x7fffffff; // 0..1
}
/**
 * Emit fracture splats for a destroyed voxel.
 *
 * @param x World X of destroyed voxel
 * @param y World Y of destroyed voxel
 * @param z World Z of destroyed voxel
 * @param family Material family string (TerrainMaterialFamily value)
 * @param shearStrength Physics shear strength
 * @param color RGB [0-255] color of the voxel
 */
function emitFractureSplats(x, y, z, family, shearStrength, color) {
    const baseProfile = (0,_FractureSplatProfile__WEBPACK_IMPORTED_MODULE_0__.getFractureProfile)(family);
    const profile = (0,_FractureSplatProfile__WEBPACK_IMPORTED_MODULE_0__.adjustProfileByShear)(baseProfile, shearStrength);
    const splats = [];
    const cx = x + 0.5; // Center of voxel
    const cy = y + 0.5;
    const cz = z + 0.5;
    for (let i = 0; i < profile.count; i++) {
        const r0 = hashSeed(x, y, z, i * 7 + 0);
        const r1 = hashSeed(x, y, z, i * 7 + 1);
        const r2 = hashSeed(x, y, z, i * 7 + 2);
        const r3 = hashSeed(x, y, z, i * 7 + 3);
        const r4 = hashSeed(x, y, z, i * 7 + 4);
        const r5 = hashSeed(x, y, z, i * 7 + 5);
        // Random position within the voxel volume
        const px = cx + (r0 - 0.5) * 0.8;
        const py = cy + (r1 - 0.5) * 0.8;
        const pz = cz + (r2 - 0.5) * 0.8;
        // Radial velocity: outward from center + upward bias
        const theta = r3 * Math.PI * 2;
        const phi = r4 * Math.PI;
        const speed = profile.velocity * (0.5 + r5 * 0.5);
        const sinPhi = Math.sin(phi);
        const vx = Math.cos(theta) * sinPhi * speed;
        const vy = Math.abs(Math.cos(phi)) * speed * (1 + profile.upwardBias) -
            speed * 0.1;
        const vz = Math.sin(theta) * sinPhi * speed;
        // Color variation: ±15 per channel
        const colorVar = 15;
        const cr = Math.max(0, Math.min(255, color[0] + (r0 - 0.5) * colorVar * 2));
        const cg = Math.max(0, Math.min(255, color[1] + (r1 - 0.5) * colorVar * 2));
        const cb = Math.max(0, Math.min(255, color[2] + (r2 - 0.5) * colorVar * 2));
        // Scale variation: ±30%
        const scale = profile.scale * (0.7 + r3 * 0.6);
        // Opacity: 0.6-1.0
        const opacity = 0.6 + r4 * 0.4;
        splats.push({
            position: [px, py, pz],
            scale,
            opacity,
            color: [cr, cg, cb],
            shape: profile.shape,
            velocity: [vx, vy, vz],
            lifetime: profile.lifetime * (0.7 + r5 * 0.6),
            age: 0,
            gravity: profile.gravity,
            baseOpacity: opacity,
        });
    }
    return splats;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Splats/FractureSplatProfile.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Splats/FractureSplatProfile.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   adjustProfileByShear: () => (/* binding */ adjustProfileByShear),
/* harmony export */   getFractureProfile: () => (/* binding */ getFractureProfile)
/* harmony export */ });
/* harmony import */ var _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Matereials/PBR/MaterialFamilyProfiles */ "../../packages/vlox-babylon/dist/Matereials/PBR/MaterialFamilyProfiles.js");
/**
 * FractureSplatProfile — Fase 5 Entregable 5.1
 *
 * Defines fracture particle profiles per material family.
 * Profiles dictate: splat count, ejection velocity, lifetime,
 * gravity, shape, and scale based on the material's shearStrength.
 */

/**
 * Get fracture profile for a material family.
 * Fine-tuned per family for visual fidelity — see master plan §5.1.
 */
function getFractureProfile(family) {
    switch (family) {
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Soil:
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Cultivated:
            // Soft materials: many particles, slow, diffuse cloud
            return {
                count: 40,
                velocity: 2,
                lifetime: 2,
                gravity: 3,
                shape: 1, // irregular
                scale: 0.12,
                upwardBias: 0.3,
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Flora:
            // Leaves/vines: float slowly, elongated strips
            return {
                count: 30,
                velocity: 1.5,
                lifetime: 2.5,
                gravity: 2,
                shape: 3, // elongated
                scale: 0.1,
                upwardBias: 0.5,
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Wood:
            // Splinters: moderate speed, angular
            return {
                count: 20,
                velocity: 3.5,
                lifetime: 1.5,
                gravity: 5,
                shape: 2, // angular
                scale: 0.08,
                upwardBias: 0.25,
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Rock:
            // Hard fragments: fast, angular, heavy
            return {
                count: 25,
                velocity: 4,
                lifetime: 1.5,
                gravity: 6,
                shape: 2, // angular
                scale: 0.09,
                upwardBias: 0.2,
            };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_0__.TerrainMaterialFamily.Exotic:
            // Exotic: mid speed, circular (energy-like)
            return {
                count: 20,
                velocity: 5,
                lifetime: 1.2,
                gravity: 4,
                shape: 0, // circular
                scale: 0.07,
                upwardBias: 0.35,
            };
        default:
            return {
                count: 15,
                velocity: 3,
                lifetime: 1.5,
                gravity: 5,
                shape: 0,
                scale: 0.08,
                upwardBias: 0.25,
            };
    }
}
/**
 * Adjust profile based on raw shearStrength value.
 * Low shear → more particles, slower. High shear → fewer, faster.
 */
function adjustProfileByShear(base, shearStrength) {
    if (shearStrength < 30) {
        // Very soft (clay, mud)
        return {
            ...base,
            count: Math.min(base.count + 15, 60),
            velocity: base.velocity * 0.7,
            gravity: base.gravity * 0.7,
        };
    }
    if (shearStrength > 200) {
        // Very hard (obsidian, deepslate)
        return {
            ...base,
            count: Math.max(base.count - 10, 10),
            velocity: base.velocity * 1.5,
            gravity: base.gravity * 1.3,
            lifetime: base.lifetime * 0.7,
        };
    }
    return base;
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Splats/SplatManager.js"
/*!***************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Splats/SplatManager.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SplatManager: () => (/* binding */ SplatManager)
/* harmony export */ });
/* harmony import */ var _DVEGaussianSplatRenderer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DVEGaussianSplatRenderer */ "../../packages/vlox-babylon/dist/Splats/DVEGaussianSplatRenderer.js");
/* harmony import */ var _DissolutionSplatEmitter__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./DissolutionSplatEmitter */ "../../packages/vlox-babylon/dist/Splats/DissolutionSplatEmitter.js");
/* harmony import */ var _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Matereials/PBR/MaterialFamilyProfiles */ "../../packages/vlox-babylon/dist/Matereials/PBR/MaterialFamilyProfiles.js");
/* harmony import */ var _divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Mesher/Voxels/Models/TransitionMaterialIds */ "../../packages/vlox/dist/Mesher/Voxels/Models/TransitionMaterialIds.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _DynamicSplatPool__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./DynamicSplatPool */ "../../packages/vlox-babylon/dist/Splats/DynamicSplatPool.js");
/* harmony import */ var _FractureSplatEmitter__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./FractureSplatEmitter */ "../../packages/vlox-babylon/dist/Splats/FractureSplatEmitter.js");
/* harmony import */ var _AtmosphericSplatEmitter__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./AtmosphericSplatEmitter */ "../../packages/vlox-babylon/dist/Splats/AtmosphericSplatEmitter.js");
/**
 * SplatManager — Fase 3 Entregable 3.4, 3.6 + Fase 5 Entregable 5.4, 5.5, 5.7
 *
 * Coordinates DissolutionSplatEmitter → DVEGaussianSplatRenderer.
 * Hooks into MeshManager via the onSectionUpdated / onSectorRemoved
 * callbacks added to MeshManager. On each section mesh update, checks
 * whether the material is organic, emits splats, and registers them
 * with the renderer keyed by sector.
 *
 * Fase 5: Dynamic fracture splats with physics (gravity, velocity, fade).
 * Fracture events are enqueued via handleVoxelErased() and processed
 * through DynamicSplatPool with rate limiting.
 */








/** Default physics estimates by material family. */
function defaultPhysics(family) {
    switch (family) {
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__.TerrainMaterialFamily.Soil:
            return { adhesion: 0.55, porosity: 0.3, shearStrength: 80 };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__.TerrainMaterialFamily.Flora:
            return { adhesion: 0.3, porosity: 0.4, shearStrength: 40 };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__.TerrainMaterialFamily.Wood:
            return { adhesion: 0.6, porosity: 0.15, shearStrength: 200 };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__.TerrainMaterialFamily.Cultivated:
            return { adhesion: 0.5, porosity: 0.35, shearStrength: 60 };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__.TerrainMaterialFamily.Rock:
            return { adhesion: 0.1, porosity: 0.05, shearStrength: 500 };
        case _Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__.TerrainMaterialFamily.Exotic:
            return { adhesion: 0.3, porosity: 0.2, shearStrength: 150 };
        default:
            return { adhesion: 0.2, porosity: 0.1, shearStrength: 100 };
    }
}
/**
 * Build a composite sector key from location data.
 * Format: "dim_x_y_z" — unique per section within a sector.
 */
function sectionKey(sectionOrigin, materialId) {
    return `${sectionOrigin[0]}_${sectionOrigin[1]}_${sectionOrigin[2]}_${materialId}`;
}
class SplatManager {
    _renderer;
    _physicsOverrides = new Map();
    /** Track which section keys are active so we can clean up on sector remove */
    _activeSections = new Map();
    /** Track atmospheric splat keys separately */
    _activeAtmospheric = new Map();
    _disposed = false;
    /** Fase 5: Dynamic fracture splat pool with physics. */
    _dynamicPool;
    _lastTime = 0;
    constructor(scene) {
        this._renderer = new _DVEGaussianSplatRenderer__WEBPACK_IMPORTED_MODULE_0__.DVEGaussianSplatRenderer(scene);
        this._dynamicPool = new _DynamicSplatPool__WEBPACK_IMPORTED_MODULE_5__.DynamicSplatPool(500);
        this._lastTime = performance.now() * 0.001;
        // Per-frame update
        scene.registerBeforeRender(() => {
            if (this._disposed)
                return;
            // Dynamic pool physics update
            const now = performance.now() * 0.001;
            const dt = Math.min(now - this._lastTime, 0.1); // Cap at 100ms
            this._lastTime = now;
            this._renderer.clearDynamicSplats();
            const aliveSplats = this._dynamicPool.update(dt);
            if (aliveSplats.length > 0) {
                this._renderer.addDynamicSplats(aliveSplats);
            }
            this._renderer.update();
        });
    }
    /** Register exact physics for a material (overrides family default). */
    registerPhysics(materialId, physics) {
        this._physicsOverrides.set(materialId, physics);
    }
    /**
     * Called when a section mesh is created or updated.
     * Iterates the sub-meshes, emits splats for organic materials,
     * and registers them with the renderer.
     */
    processSectionMeshes(sectorKey, meshUpdates) {
        if (!_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.settings.terrain.dissolutionSplats)
            return;
        // Ensure we have a set for this sector
        if (!this._activeSections.has(sectorKey)) {
            this._activeSections.set(sectorKey, new Set());
        }
        const active = this._activeSections.get(sectorKey);
        const newKeys = new Set();
        for (const update of meshUpdates) {
            const baseMat = (0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_3__.getBaseMaterialId)(update.materialId);
            const classification = (0,_Matereials_PBR_MaterialFamilyProfiles__WEBPACK_IMPORTED_MODULE_2__.classifyTerrainMaterial)(baseMat);
            // Skip non-organic materials — no dissolution splats for liquids, transparent
            if (classification.isLiquid || classification.isTransparent)
                continue;
            const physics = this._physicsOverrides.get(baseMat) ??
                defaultPhysics(classification.family);
            const key = sectionKey(update.sectionOrigin, update.materialId);
            newKeys.add(key);
            const options = {
                sectionOrigin: update.sectionOrigin,
                materialId: baseMat,
                physics,
            };
            const splats = (0,_DissolutionSplatEmitter__WEBPACK_IMPORTED_MODULE_1__.emitDissolutionSplats)(update.vertices, options);
            // Remove old splats for this key if any, then add new
            this._renderer.removeStaticSplats(key);
            if (splats.length > 0) {
                this._renderer.addStaticSplats(key, splats);
            }
        }
        // Atmospheric splats (S1): emit ambient particles around dissolution zones
        if (_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.settings.terrain.atmosphericSplats) {
            if (!this._activeAtmospheric.has(sectorKey)) {
                this._activeAtmospheric.set(sectorKey, new Set());
            }
            const activeAtmo = this._activeAtmospheric.get(sectorKey);
            const newAtmoKeys = new Set();
            for (const update of meshUpdates) {
                const baseMat = (0,_divinevoxel_vlox_Mesher_Voxels_Models_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_3__.getBaseMaterialId)(update.materialId);
                const atmoKey = `atmo_${sectionKey(update.sectionOrigin, update.materialId)}`;
                newAtmoKeys.add(atmoKey);
                const atmoOptions = {
                    sectionOrigin: update.sectionOrigin,
                    materialId: baseMat,
                };
                const atmoSplats = (0,_AtmosphericSplatEmitter__WEBPACK_IMPORTED_MODULE_7__.emitAtmosphericSplats)(update.vertices, atmoOptions);
                this._renderer.removeStaticSplats(atmoKey);
                if (atmoSplats.length > 0) {
                    this._renderer.addStaticSplats(atmoKey, atmoSplats);
                }
            }
            for (const oldKey of activeAtmo) {
                if (!newAtmoKeys.has(oldKey)) {
                    this._renderer.removeStaticSplats(oldKey);
                }
            }
            this._activeAtmospheric.set(sectorKey, newAtmoKeys);
        }
        // Clean up old section keys that are no longer present
        for (const oldKey of active) {
            if (!newKeys.has(oldKey)) {
                this._renderer.removeStaticSplats(oldKey);
            }
        }
        // Update tracking
        this._activeSections.set(sectorKey, newKeys);
    }
    /**
     * Called when a sector is removed. Cleans up all splats for that sector.
     */
    removeSector(sectorKey) {
        const active = this._activeSections.get(sectorKey);
        if (active) {
            for (const key of active) {
                this._renderer.removeStaticSplats(key);
            }
            this._activeSections.delete(sectorKey);
        }
        const activeAtmo = this._activeAtmospheric.get(sectorKey);
        if (activeAtmo) {
            for (const key of activeAtmo) {
                this._renderer.removeStaticSplats(key);
            }
            this._activeAtmospheric.delete(sectorKey);
        }
    }
    get renderer() {
        return this._renderer;
    }
    /**
     * Fase 5: Handle a voxel erase event.
     * Generates fracture splats based on the material family + physics.
     *
     * @param x World X of destroyed voxel
     * @param y World Y of destroyed voxel
     * @param z World Z of destroyed voxel
     * @param family Material family string
     * @param shearStrength Physics shear strength
     * @param color RGB [0-255] color of the voxel
     */
    handleVoxelErased(x, y, z, family, shearStrength, color) {
        const splats = (0,_FractureSplatEmitter__WEBPACK_IMPORTED_MODULE_6__.emitFractureSplats)(x, y, z, family, shearStrength, color);
        this._dynamicPool.enqueue(splats);
    }
    dispose() {
        this._disposed = true;
        this._renderer.dispose();
        this._dynamicPool.dispose();
        this._activeSections.clear();
        this._activeAtmospheric.clear();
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
    static onSectionUpdated = null;
    static onSectorRemoved = null;
    static onVoxelErased = null;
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
        // Fire splat callback with mesh data
        if (this.onSectionUpdated) {
            const sectorKey = `${location[0]}_${location[1]}_${location[2]}_${location[3]}`;
            const totalMeshes = compacted.getTotalMeshes();
            const meshes = [];
            const cbMeshData = new _Mesher_Voxels_Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_1__.CompactedMeshData();
            for (let i = 0; i < totalMeshes; i++) {
                compacted.getMeshData(i, cbMeshData);
                meshes.push({
                    materialId: cbMeshData.materialId,
                    vertices: cbMeshData.verticies,
                    sectionOrigin: [location[1], location[2], location[3]],
                });
            }
            this.onSectionUpdated(sectorKey, meshes);
        }
    }
    static removeSector(dimensionId, x, y, z) {
        const sectorKey = `${dimensionId}_${x}_${y}_${z}`;
        const sector = _MeshRegister_js__WEBPACK_IMPORTED_MODULE_0__.MeshRegister.sectors.remove(dimensionId, x, y, z);
        if (!sector)
            return false;
        sector.dipose();
        if (this.onSectorRemoved) {
            this.onSectorRemoved(sectorKey);
        }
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
    radiation;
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
        this.radiation = new Proxy([], {
            get: () => 0,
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
    get radiation() {
        return this._proxy.radiation;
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
/* harmony import */ var _Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Data/VoxelTag.types */ "../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js");
/* harmony import */ var _Data_VoxelPropertiesRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Data/VoxelPropertiesRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelPropertiesRegister.js");
/* harmony import */ var _Voxels_Interaction_Placing_VoxelPlacingStrategyRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Voxels/Interaction/Placing/VoxelPlacingStrategyRegister */ "../../packages/vlox/dist/Voxels/Interaction/Placing/VoxelPlacingStrategyRegister.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");





function BuildTagAndPaletteData(props) {
    const logic = {};
    const models = new Map(props.models.map((_) => [_.id, _]));
    for (const voxel of props.voxels) {
        const tags = {};
        const voxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIds.getNumberId(voxel.id);
        _Data_VoxelPropertiesRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelPropertiesRegister.VoxelProperties[voxelId] = voxel.properties;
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
            _Voxels_Interaction_Placing_VoxelPlacingStrategyRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelPlacingStrategyRegister.register(voxel.id, voxel.properties["dve_placing_strategy"]);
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
        if (tags[_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_1__.VoxelTagIds.isRadiationSource]) {
            _Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTagsRegister.RadiationSourceIds.add(voxelId);
        }
    }
    for (const substance of props.substances) {
        const tags = {};
        const substanceId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.substance.getNumberId(substance.id);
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

/***/ "../VloxShared/dist/Data/ExpandedVoxelData.js"
/*!****************************************************!*\
  !*** ../VloxShared/dist/Data/ExpandedVoxelData.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExpandedVoxelData: () => (/* binding */ ExpandedVoxelData)
/* harmony export */ });
/**
 * Expanded voxel palette — auto-generated by expand-voxel-palette.mjs
 * 164 new voxel types: stones, ores, metals, wood, earth, nether, ice, glass,
 * decorative, wool, terracotta, leaves, logs (with side/top textures).
 */
const ExpandedVoxelData = [
    {
        id: "dve_stone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_stone",
                    },
                },
            },
        },
    },
    {
        id: "dve_cobblestone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_cobblestone",
                    },
                },
            },
        },
    },
    {
        id: "dve_mossy_cobblestone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_mossy_cobblestone",
                    },
                },
            },
        },
    },
    {
        id: "dve_andesite",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_andesite",
                    },
                },
            },
        },
    },
    {
        id: "dve_polished_andesite",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_polished_andesite",
                    },
                },
            },
        },
    },
    {
        id: "dve_diorite",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_diorite",
                    },
                },
            },
        },
    },
    {
        id: "dve_polished_diorite",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_polished_diorite",
                    },
                },
            },
        },
    },
    {
        id: "dve_polished_granite",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_polished_granite",
                    },
                },
            },
        },
    },
    {
        id: "dve_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_obsidian",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_obsidian",
                    },
                },
            },
        },
    },
    {
        id: "dve_crying_obsidian",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_is_light_source: true,
            dve_light_value: [10, 0, 10],
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_crying_obsidian",
                    },
                },
            },
        },
    },
    {
        id: "dve_end_stone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_end_stone",
                    },
                },
            },
        },
    },
    {
        id: "dve_end_stone_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_end_stone_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_nether_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_nether_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_red_nether_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_red_nether_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_quartz_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_quartz_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_smooth_stone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_smooth_stone",
                    },
                },
            },
        },
    },
    {
        id: "dve_tuff",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_tuff",
                    },
                },
            },
        },
    },
    {
        id: "dve_calcite",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_calcite",
                    },
                },
            },
        },
    },
    {
        id: "dve_dripstone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_dripstone",
                    },
                },
            },
        },
    },
    {
        id: "dve_mud_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_mud_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_cobbled_deepslate",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_cobbled_deepslate",
                    },
                },
            },
        },
    },
    {
        id: "dve_blackstone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_blackstone",
                    },
                },
            },
        },
    },
    {
        id: "dve_polished_blackstone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_polished_blackstone",
                    },
                },
            },
        },
    },
    {
        id: "dve_polished_blackstone_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_polished_blackstone_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_stone_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_stone_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_mossy_stone_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_mossy_stone_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_cracked_stone_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_cracked_stone_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_chiseled_stone_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_chiseled_stone_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_tiles",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_tiles",
                    },
                },
            },
        },
    },
    {
        id: "dve_prismarine",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_prismarine",
                    },
                },
            },
        },
    },
    {
        id: "dve_dark_prismarine",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_dark_prismarine",
                    },
                },
            },
        },
    },
    {
        id: "dve_prismarine_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_prismarine_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_bedrock",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_bedrock",
                    },
                },
            },
        },
    },
    {
        id: "dve_sandstone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_sandstone",
                    },
                },
            },
        },
    },
    {
        id: "dve_cut_sandstone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_cut_sandstone",
                    },
                },
            },
        },
    },
    {
        id: "dve_granite",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_granite",
                    },
                },
            },
        },
    },
    {
        id: "dve_coal_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_coal_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_iron_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_iron_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_gold_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_gold_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_diamond_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_diamond_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_emerald_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_emerald_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_lapis_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_lapis_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_redstone_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_redstone_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_copper_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_copper_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_coal_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_coal_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_iron_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_iron_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_gold_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_gold_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_diamond_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_diamond_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_emerald_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_emerald_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_lapis_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_lapis_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_redstone_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_redstone_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_deepslate_copper_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_deepslate_copper_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_nether_gold_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_nether_gold_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_nether_quartz_ore",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_nether_quartz_ore",
                    },
                },
            },
        },
    },
    {
        id: "dve_iron_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_iron_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_gold_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_gold_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_diamond_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_diamond_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_emerald_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_emerald_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_lapis_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_lapis_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_redstone_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_redstone_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_netherite_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_netherite_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_copper_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_copper_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_raw_copper_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_raw_copper_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_raw_iron_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_raw_iron_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_raw_gold_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_raw_gold_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_amethyst_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_amethyst_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_exposed_copper",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_exposed_copper",
                    },
                },
            },
        },
    },
    {
        id: "dve_weathered_copper",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_weathered_copper",
                    },
                },
            },
        },
    },
    {
        id: "dve_oxidized_copper",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_oxidized_copper",
                    },
                },
            },
        },
    },
    {
        id: "dve_oak_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_oak_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_birch_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_birch_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_spruce_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_spruce_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_jungle_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_jungle_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_acacia_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_acacia_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_dark_oak_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_dark_oak_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_cherry_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_cherry_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_mangrove_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_mangrove_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_crimson_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_crimson_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_warped_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_warped_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_bamboo_planks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_bamboo_planks",
                    },
                },
            },
        },
    },
    {
        id: "dve_bamboo_mosaic",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_bamboo_mosaic",
                    },
                },
            },
        },
    },
    {
        id: "dve_clay",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_clay",
                    },
                },
            },
        },
    },
    {
        id: "dve_gravel",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_gravel",
                    },
                },
            },
        },
    },
    {
        id: "dve_coarse_dirt",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_coarse_dirt",
                    },
                },
            },
        },
    },
    {
        id: "dve_mud",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_mud",
                    },
                },
            },
        },
    },
    {
        id: "dve_snow",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_snow",
                    },
                },
            },
        },
    },
    {
        id: "dve_red_sand",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "sand",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_red_sand",
                    },
                },
            },
        },
    },
    {
        id: "dve_moss_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_moss_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_soul_sand",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_soul_sand",
                    },
                },
            },
        },
    },
    {
        id: "dve_netherrack",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_netherrack",
                    },
                },
            },
        },
    },
    {
        id: "dve_magma",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_is_light_source: true,
            dve_light_value: [3, 1, 0],
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_magma",
                    },
                },
            },
        },
    },
    {
        id: "dve_nether_wart_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_nether_wart_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_warped_wart_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_warped_wart_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_shroomlight",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_is_light_source: true,
            dve_light_value: [15, 12, 8],
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_shroomlight",
                    },
                },
            },
        },
    },
    {
        id: "dve_crimson_nylium",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_crimson_nylium",
                    },
                },
            },
        },
    },
    {
        id: "dve_warped_nylium",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_warped_nylium",
                    },
                },
            },
        },
    },
    {
        id: "dve_gilded_blackstone",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_gilded_blackstone",
                    },
                },
            },
        },
    },
    {
        id: "dve_blue_ice",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_blue_ice",
                    },
                },
            },
        },
    },
    {
        id: "dve_packed_ice",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_packed_ice",
                    },
                },
            },
        },
    },
    {
        id: "dve_ice",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_is_transparent: true,
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_ice",
                    },
                },
            },
        },
    },
    {
        id: "dve_glass",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_is_transparent: true,
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_glass",
                    },
                },
            },
        },
    },
    {
        id: "dve_bookshelf",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_bookshelf",
                    },
                },
            },
        },
    },
    {
        id: "dve_honeycomb_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_honeycomb_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_sea_lantern",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_is_light_source: true,
            dve_light_value: [15, 15, 15],
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_sea_lantern",
                    },
                },
            },
        },
    },
    {
        id: "dve_sponge",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_sponge",
                    },
                },
            },
        },
    },
    {
        id: "dve_wet_sponge",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_wet_sponge",
                    },
                },
            },
        },
    },
    {
        id: "dve_slime_block",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_is_transparent: true,
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_slime_block",
                    },
                },
            },
        },
    },
    {
        id: "dve_resin_bricks",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_resin_bricks",
                    },
                },
            },
        },
    },
    {
        id: "dve_white_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_white_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_orange_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_orange_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_magenta_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_magenta_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_light_blue_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_light_blue_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_yellow_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_yellow_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_lime_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_lime_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_pink_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_pink_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_gray_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_gray_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_light_gray_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_light_gray_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_cyan_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_cyan_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_purple_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_purple_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_blue_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_blue_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_brown_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_brown_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_green_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_green_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_red_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_red_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_black_wool",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "dirt",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_black_wool",
                    },
                },
            },
        },
    },
    {
        id: "dve_white_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_white_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_white_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_white_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_orange_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_orange_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_cyan_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_cyan_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_blue_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_blue_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_gray_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_gray_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_green_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_green_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_magenta_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_magenta_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_yellow_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_yellow_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_light_gray_glazed_terracotta",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "stone",
            dve_model_data: {
                id: "dve_simple_cube",
                inputs: {
                    "*": {
                        texture: "dve_light_gray_glazed_terracotta",
                    },
                },
            },
        },
    },
    {
        id: "dve_birch_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_birch_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_spruce_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_spruce_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_jungle_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_jungle_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_acacia_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_acacia_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_dark_oak_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_dark_oak_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_cherry_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_cherry_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_mangrove_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_mangrove_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_azalea_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_azalea_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_flowering_azalea_leaves",
        properties: {
            dve_substance: "dve_flora",
            dve_rendered_material: "dve_flora",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "leaves",
            dve_model_data: {
                id: "dve_simple_crossed_panels",
                inputs: {
                    "*": {
                        texture: "dve_flowering_azalea_leaves",
                        doubleSided: true,
                    },
                },
            },
        },
    },
    {
        id: "dve_oak_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_oak_log_top",
                        downTex: "dve_oak_log_top",
                        northTex: "dve_oak_log_side",
                        southTex: "dve_oak_log_side",
                        westTex: "dve_oak_log_side",
                        eastTex: "dve_oak_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_birch_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_birch_log_top",
                        downTex: "dve_birch_log_top",
                        northTex: "dve_birch_log_side",
                        southTex: "dve_birch_log_side",
                        westTex: "dve_birch_log_side",
                        eastTex: "dve_birch_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_spruce_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_spruce_log_top",
                        downTex: "dve_spruce_log_top",
                        northTex: "dve_spruce_log_side",
                        southTex: "dve_spruce_log_side",
                        westTex: "dve_spruce_log_side",
                        eastTex: "dve_spruce_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_jungle_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_jungle_log_top",
                        downTex: "dve_jungle_log_top",
                        northTex: "dve_jungle_log_side",
                        southTex: "dve_jungle_log_side",
                        westTex: "dve_jungle_log_side",
                        eastTex: "dve_jungle_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_acacia_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_acacia_log_top",
                        downTex: "dve_acacia_log_top",
                        northTex: "dve_acacia_log_side",
                        southTex: "dve_acacia_log_side",
                        westTex: "dve_acacia_log_side",
                        eastTex: "dve_acacia_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_dark_oak_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_dark_oak_log_top",
                        downTex: "dve_dark_oak_log_top",
                        northTex: "dve_dark_oak_log_side",
                        southTex: "dve_dark_oak_log_side",
                        westTex: "dve_dark_oak_log_side",
                        eastTex: "dve_dark_oak_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_cherry_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_cherry_log_top",
                        downTex: "dve_cherry_log_top",
                        northTex: "dve_cherry_log_side",
                        southTex: "dve_cherry_log_side",
                        westTex: "dve_cherry_log_side",
                        eastTex: "dve_cherry_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_mangrove_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_mangrove_log_top",
                        downTex: "dve_mangrove_log_top",
                        northTex: "dve_mangrove_log_side",
                        southTex: "dve_mangrove_log_side",
                        westTex: "dve_mangrove_log_side",
                        eastTex: "dve_mangrove_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_crimson_stem",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_crimson_stem_top",
                        downTex: "dve_crimson_stem_top",
                        northTex: "dve_crimson_stem_side",
                        southTex: "dve_crimson_stem_side",
                        westTex: "dve_crimson_stem_side",
                        eastTex: "dve_crimson_stem_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_warped_stem",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_warped_stem_top",
                        downTex: "dve_warped_stem_top",
                        northTex: "dve_warped_stem_side",
                        southTex: "dve_warped_stem_side",
                        westTex: "dve_warped_stem_side",
                        eastTex: "dve_warped_stem_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_bamboo_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_bamboo_log_top",
                        downTex: "dve_bamboo_log_top",
                        northTex: "dve_bamboo_log_side",
                        southTex: "dve_bamboo_log_side",
                        westTex: "dve_bamboo_log_side",
                        eastTex: "dve_bamboo_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_oak_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_oak_log_top",
                        downTex: "dve_stripped_oak_log_top",
                        northTex: "dve_stripped_oak_log_side",
                        southTex: "dve_stripped_oak_log_side",
                        westTex: "dve_stripped_oak_log_side",
                        eastTex: "dve_stripped_oak_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_birch_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_birch_log_top",
                        downTex: "dve_stripped_birch_log_top",
                        northTex: "dve_stripped_birch_log_side",
                        southTex: "dve_stripped_birch_log_side",
                        westTex: "dve_stripped_birch_log_side",
                        eastTex: "dve_stripped_birch_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_spruce_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_spruce_log_top",
                        downTex: "dve_stripped_spruce_log_top",
                        northTex: "dve_stripped_spruce_log_side",
                        southTex: "dve_stripped_spruce_log_side",
                        westTex: "dve_stripped_spruce_log_side",
                        eastTex: "dve_stripped_spruce_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_dark_oak_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_dark_oak_log_top",
                        downTex: "dve_stripped_dark_oak_log_top",
                        northTex: "dve_stripped_dark_oak_log_side",
                        southTex: "dve_stripped_dark_oak_log_side",
                        westTex: "dve_stripped_dark_oak_log_side",
                        eastTex: "dve_stripped_dark_oak_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_cherry_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_cherry_log_top",
                        downTex: "dve_stripped_cherry_log_top",
                        northTex: "dve_stripped_cherry_log_side",
                        southTex: "dve_stripped_cherry_log_side",
                        westTex: "dve_stripped_cherry_log_side",
                        eastTex: "dve_stripped_cherry_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_jungle_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_jungle_log_top",
                        downTex: "dve_stripped_jungle_log_top",
                        northTex: "dve_stripped_jungle_log_side",
                        southTex: "dve_stripped_jungle_log_side",
                        westTex: "dve_stripped_jungle_log_side",
                        eastTex: "dve_stripped_jungle_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_acacia_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_acacia_log_top",
                        downTex: "dve_stripped_acacia_log_top",
                        northTex: "dve_stripped_acacia_log_side",
                        southTex: "dve_stripped_acacia_log_side",
                        westTex: "dve_stripped_acacia_log_side",
                        eastTex: "dve_stripped_acacia_log_side",
                    },
                },
            },
        },
    },
    {
        id: "dve_stripped_mangrove_log",
        properties: {
            dve_substance: "dve_solid",
            dve_rendered_material: "dve_solid",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_voxel_material: "wood",
            dve_model_data: {
                id: "dve_full_texture_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        upTex: "dve_stripped_mangrove_log_top",
                        downTex: "dve_stripped_mangrove_log_top",
                        northTex: "dve_stripped_mangrove_log_side",
                        southTex: "dve_stripped_mangrove_log_side",
                        westTex: "dve_stripped_mangrove_log_side",
                        eastTex: "dve_stripped_mangrove_log_side",
                    },
                },
            },
        },
    },
];


/***/ },

/***/ "../VloxShared/dist/Data/TextureData.js"
/*!**********************************************!*\
  !*** ../VloxShared/dist/Data/TextureData.js ***!
  \**********************************************/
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
    // ══════════════════════════════════════════════════════════════
    // EXPANDED PALETTE — auto-generated by expand-voxel-palette.mjs
    // ══════════════════════════════════════════════════════════════
    // ── Stones & Construction ─────────────────────────────────────
    { id: "dve_stone" },
    { id: "dve_cobblestone" },
    { id: "dve_mossy_cobblestone" },
    { id: "dve_andesite" },
    { id: "dve_polished_andesite" },
    { id: "dve_diorite" },
    { id: "dve_polished_diorite" },
    { id: "dve_polished_granite" },
    { id: "dve_bricks" },
    { id: "dve_obsidian" },
    { id: "dve_crying_obsidian" },
    { id: "dve_end_stone" },
    { id: "dve_end_stone_bricks" },
    { id: "dve_nether_bricks" },
    { id: "dve_red_nether_bricks" },
    { id: "dve_quartz_bricks" },
    { id: "dve_smooth_stone" },
    { id: "dve_tuff" },
    { id: "dve_calcite" },
    { id: "dve_dripstone" },
    { id: "dve_mud_bricks" },
    { id: "dve_cobbled_deepslate" },
    { id: "dve_blackstone" },
    { id: "dve_polished_blackstone" },
    { id: "dve_polished_blackstone_bricks" },
    { id: "dve_stone_bricks" },
    { id: "dve_mossy_stone_bricks" },
    { id: "dve_cracked_stone_bricks" },
    { id: "dve_chiseled_stone_bricks" },
    { id: "dve_deepslate_bricks" },
    { id: "dve_deepslate_tiles" },
    { id: "dve_prismarine" },
    { id: "dve_dark_prismarine" },
    { id: "dve_prismarine_bricks" },
    { id: "dve_bedrock" },
    { id: "dve_sandstone" },
    { id: "dve_cut_sandstone" },
    { id: "dve_granite" },
    // ── Ores ──────────────────────────────────────────────────────
    { id: "dve_coal_ore" },
    { id: "dve_iron_ore" },
    { id: "dve_gold_ore" },
    { id: "dve_diamond_ore" },
    { id: "dve_emerald_ore" },
    { id: "dve_lapis_ore" },
    { id: "dve_redstone_ore" },
    { id: "dve_copper_ore" },
    { id: "dve_deepslate_coal_ore" },
    { id: "dve_deepslate_iron_ore" },
    { id: "dve_deepslate_gold_ore" },
    { id: "dve_deepslate_diamond_ore" },
    { id: "dve_deepslate_emerald_ore" },
    { id: "dve_deepslate_lapis_ore" },
    { id: "dve_deepslate_redstone_ore" },
    { id: "dve_deepslate_copper_ore" },
    { id: "dve_nether_gold_ore" },
    { id: "dve_nether_quartz_ore" },
    // ── Metal & Mineral Blocks ────────────────────────────────────
    { id: "dve_iron_block" },
    { id: "dve_gold_block" },
    { id: "dve_diamond_block" },
    { id: "dve_emerald_block" },
    { id: "dve_lapis_block" },
    { id: "dve_redstone_block" },
    { id: "dve_netherite_block" },
    { id: "dve_copper_block" },
    { id: "dve_raw_copper_block" },
    { id: "dve_raw_iron_block" },
    { id: "dve_raw_gold_block" },
    { id: "dve_amethyst_block" },
    { id: "dve_exposed_copper" },
    { id: "dve_weathered_copper" },
    { id: "dve_oxidized_copper" },
    // ── Wood Planks ───────────────────────────────────────────────
    { id: "dve_oak_planks" },
    { id: "dve_birch_planks" },
    { id: "dve_spruce_planks" },
    { id: "dve_jungle_planks" },
    { id: "dve_acacia_planks" },
    { id: "dve_dark_oak_planks" },
    { id: "dve_cherry_planks" },
    { id: "dve_mangrove_planks" },
    { id: "dve_crimson_planks" },
    { id: "dve_warped_planks" },
    { id: "dve_bamboo_planks" },
    { id: "dve_bamboo_mosaic" },
    // ── Earth & Nature ────────────────────────────────────────────
    { id: "dve_clay" },
    { id: "dve_gravel" },
    { id: "dve_coarse_dirt" },
    { id: "dve_mud" },
    { id: "dve_snow" },
    { id: "dve_red_sand" },
    { id: "dve_moss_block" },
    { id: "dve_soul_sand" },
    // ── Nether & End ──────────────────────────────────────────────
    { id: "dve_netherrack" },
    { id: "dve_magma" },
    { id: "dve_nether_wart_block" },
    { id: "dve_warped_wart_block" },
    { id: "dve_shroomlight" },
    { id: "dve_crimson_nylium" },
    { id: "dve_warped_nylium" },
    { id: "dve_gilded_blackstone" },
    // ── Ice & Glass ───────────────────────────────────────────────
    { id: "dve_blue_ice" },
    { id: "dve_packed_ice" },
    { id: "dve_ice" },
    { id: "dve_glass" },
    // ── Decorative & Misc ─────────────────────────────────────────
    { id: "dve_bookshelf" },
    { id: "dve_honeycomb_block" },
    { id: "dve_sea_lantern" },
    { id: "dve_sponge" },
    { id: "dve_wet_sponge" },
    { id: "dve_slime_block" },
    { id: "dve_resin_bricks" },
    // ── Wool ──────────────────────────────────────────────────────
    { id: "dve_white_wool" },
    { id: "dve_orange_wool" },
    { id: "dve_magenta_wool" },
    { id: "dve_light_blue_wool" },
    { id: "dve_yellow_wool" },
    { id: "dve_lime_wool" },
    { id: "dve_pink_wool" },
    { id: "dve_gray_wool" },
    { id: "dve_light_gray_wool" },
    { id: "dve_cyan_wool" },
    { id: "dve_purple_wool" },
    { id: "dve_blue_wool" },
    { id: "dve_brown_wool" },
    { id: "dve_green_wool" },
    { id: "dve_red_wool" },
    { id: "dve_black_wool" },
    // ── Terracotta ────────────────────────────────────────────────
    { id: "dve_white_terracotta" },
    { id: "dve_white_glazed_terracotta" },
    { id: "dve_orange_glazed_terracotta" },
    { id: "dve_cyan_glazed_terracotta" },
    { id: "dve_blue_glazed_terracotta" },
    { id: "dve_gray_glazed_terracotta" },
    { id: "dve_green_glazed_terracotta" },
    { id: "dve_magenta_glazed_terracotta" },
    { id: "dve_yellow_glazed_terracotta" },
    { id: "dve_light_gray_glazed_terracotta" },
    // ── Leaves (flora) ────────────────────────────────────────────
    { id: "dve_birch_leaves" },
    { id: "dve_spruce_leaves" },
    { id: "dve_jungle_leaves" },
    { id: "dve_acacia_leaves" },
    { id: "dve_dark_oak_leaves" },
    { id: "dve_cherry_leaves" },
    { id: "dve_mangrove_leaves" },
    { id: "dve_azalea_leaves" },
    { id: "dve_flowering_azalea_leaves" },
    // ── Log sides + tops ──────────────────────────────────────────
    { id: "dve_oak_log_side" },
    { id: "dve_oak_log_top" },
    { id: "dve_birch_log_side" },
    { id: "dve_birch_log_top" },
    { id: "dve_spruce_log_side" },
    { id: "dve_spruce_log_top" },
    { id: "dve_jungle_log_side" },
    { id: "dve_jungle_log_top" },
    { id: "dve_acacia_log_side" },
    { id: "dve_acacia_log_top" },
    { id: "dve_dark_oak_log_side" },
    { id: "dve_dark_oak_log_top" },
    { id: "dve_cherry_log_side" },
    { id: "dve_cherry_log_top" },
    { id: "dve_mangrove_log_side" },
    { id: "dve_mangrove_log_top" },
    { id: "dve_crimson_stem_side" },
    { id: "dve_crimson_stem_top" },
    { id: "dve_warped_stem_side" },
    { id: "dve_warped_stem_top" },
    { id: "dve_bamboo_log_side" },
    { id: "dve_bamboo_log_top" },
    // ── Stripped log sides + tops ─────────────────────────────────
    { id: "dve_stripped_oak_log_side" },
    { id: "dve_stripped_oak_log_top" },
    { id: "dve_stripped_birch_log_side" },
    { id: "dve_stripped_birch_log_top" },
    { id: "dve_stripped_spruce_log_side" },
    { id: "dve_stripped_spruce_log_top" },
    { id: "dve_stripped_dark_oak_log_side" },
    { id: "dve_stripped_dark_oak_log_top" },
    { id: "dve_stripped_cherry_log_side" },
    { id: "dve_stripped_cherry_log_top" },
    { id: "dve_stripped_jungle_log_side" },
    { id: "dve_stripped_jungle_log_top" },
    { id: "dve_stripped_acacia_log_side" },
    { id: "dve_stripped_acacia_log_top" },
    { id: "dve_stripped_mangrove_log_side" },
    { id: "dve_stripped_mangrove_log_top" },
];


/***/ },

/***/ "../VloxShared/dist/Data/VoxelData.js"
/*!********************************************!*\
  !*** ../VloxShared/dist/Data/VoxelData.js ***!
  \********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DVEVoxelData: () => (/* binding */ DVEVoxelData)
/* harmony export */ });
/* harmony import */ var _ExpandedVoxelData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ExpandedVoxelData */ "../VloxShared/dist/Data/ExpandedVoxelData.js");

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
            dve_is_transparent: false,
            dve_voxel_material: "sand",
            dve_collider_id: "dve_cube",
            dve_check_collisions: true,
            dve_model_data: {
                id: "dve_simple_cube",
                modSchema: [],
                modRelationSchema: [],
                inputs: {
                    "*": {
                        texture: "dve_sand",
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
    // ══════════════════════════════════════════════════════════════
    // EXPANDED PALETTE (164 new voxel types)
    // ══════════════════════════════════════════════════════════════
    ..._ExpandedVoxelData__WEBPACK_IMPORTED_MODULE_0__.ExpandedVoxelData,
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
//# sourceMappingURL=src_BabylonApp_ts.bundle.js.map