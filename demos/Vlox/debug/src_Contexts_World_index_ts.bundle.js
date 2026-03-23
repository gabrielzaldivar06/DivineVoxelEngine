/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Contexts/World/index.ts"
/*!*************************************!*\
  !*** ./src/Contexts/World/index.ts ***!
  \*************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _divinevoxel_vlox_Init_StartWorld__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Init/StartWorld */ "../../packages/vlox/dist/Init/StartWorld.js");
/* harmony import */ var _divinevoxel_vlox_babylon_Debug_GenMap_InitDebugMapWorld__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox-babylon/Debug/GenMap/InitDebugMapWorld */ "../../packages/vlox-babylon/dist/Debug/GenMap/InitDebugMapWorld.js");
/* harmony import */ var _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/WorldSimulation */ "../../packages/vlox/dist/WorldSimulation/index.js");
/* harmony import */ var _divinevoxel_vlox_Util_TickInterval__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/Util/TickInterval */ "../../packages/vlox/dist/Util/TickInterval.js");
/* harmony import */ var _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @divinevoxel/vlox/Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _divinevoxel_vlox_Builder_World_InitTasks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @divinevoxel/vlox/Builder/World/InitTasks */ "../../packages/vlox/dist/Builder/World/InitTasks.js");
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _divinevoxel_vlox_WorldSimulation_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @divinevoxel/vlox/WorldSimulation/Hydrology/HydrologyDebugMetrics */ "../../packages/vlox/dist/WorldSimulation/Hydrology/HydrologyDebugMetrics.js");








const defaultWorldRadius = {
    renderRadius: 150,
    generationRadius: 250,
    maxRadius: 300,
};
function resolveWorldRadiusConfig(config) {
    return {
        renderRadius: config?.renderRadius ?? defaultWorldRadius.renderRadius,
        generationRadius: config?.generationRadius ?? defaultWorldRadius.generationRadius,
        maxRadius: config?.maxRadius ?? defaultWorldRadius.maxRadius,
    };
}
function getWorldSimulationState() {
    return {
        simulationPaused: !_divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.doTickUpdates,
        flowEnabled: _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.doFlow,
    };
}
const DVEW = await (0,_divinevoxel_vlox_Init_StartWorld__WEBPACK_IMPORTED_MODULE_0__.StartWorld)();
_divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.init({
    parent: DVEW.threads.parent,
    meshers: DVEW.threads.meshers,
    generators: DVEW.threads.generators,
});
(0,_divinevoxel_vlox_Builder_World_InitTasks__WEBPACK_IMPORTED_MODULE_5__.InitTasks)();
const tickInterval = new _divinevoxel_vlox_Util_TickInterval__WEBPACK_IMPORTED_MODULE_3__.TickInterval(() => {
    const now = performance.now();
    (0,_divinevoxel_vlox_WorldSimulation_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_7__.beginHydrologyDebugTick)(now);
    const pendingVoxelUpdates = _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.tick() ?? 0;
    (0,_divinevoxel_vlox_WorldSimulation_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_7__.endHydrologyDebugTick)(performance.now(), pendingVoxelUpdates);
}, 50);
_amodx_threads__WEBPACK_IMPORTED_MODULE_6__.Threads.registerTask("enable-debug-map", async () => {
    (0,_divinevoxel_vlox_babylon_Debug_GenMap_InitDebugMapWorld__WEBPACK_IMPORTED_MODULE_1__["default"])();
});
_amodx_threads__WEBPACK_IMPORTED_MODULE_6__.Threads.registerTask("start-world", async (config) => {
    const position = {
        x: config?.origin?.x ?? 0,
        y: config?.origin?.y ?? 0,
        z: config?.origin?.z ?? 0,
    };
    const initialLoad = resolveWorldRadiusConfig(config?.initialLoad);
    const streaming = resolveWorldRadiusConfig(config?.streaming);
    (0,_divinevoxel_vlox_WorldSimulation_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_7__.resetHydrologyDebugMetrics)(_divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.doFlow);
    _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.doTickUpdates = false;
    await _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.Procedures.InitalLoad({
        //  logTasks: true,
        genData: {
            position,
            renderRadius: initialLoad.renderRadius,
            generationRadius: initialLoad.generationRadius,
            maxRadius: initialLoad.maxRadius,
        },
    });
    await _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.Procedures.InitalLoad({
        buildOnly: true,
        genData: {
            position,
            renderRadius: initialLoad.renderRadius,
            generationRadius: initialLoad.generationRadius,
            maxRadius: initialLoad.maxRadius,
        },
    });
    const generator = _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.createGenerator({
        position,
        renderRadius: streaming.renderRadius,
        generationRadius: streaming.generationRadius,
        maxRadius: streaming.maxRadius,
    });
    _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.addGenerator(generator);
    _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.doTickUpdates = true;
    (0,_divinevoxel_vlox_WorldSimulation_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_7__.setHydrologyDebugWorldStart)(performance.now(), _divinevoxel_vlox_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.doFlow);
    tickInterval.start();
    const dimension = _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.getDimension(0);
    const brush = dimension.getBrush();
});
_amodx_threads__WEBPACK_IMPORTED_MODULE_6__.Threads.registerTask("set-simulation-paused", (data) => {
    _divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.doTickUpdates = !(data?.paused ?? false);
    return [getWorldSimulationState()];
});
_amodx_threads__WEBPACK_IMPORTED_MODULE_6__.Threads.registerTask("get-simulation-state", () => {
    return [getWorldSimulationState()];
});
_amodx_threads__WEBPACK_IMPORTED_MODULE_6__.Threads.registerTask("get-hydrology-stats", () => {
    return [
        {
            ...(0,_divinevoxel_vlox_WorldSimulation_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_7__.getHydrologyDebugMetricsSnapshot)(),
            simulationPaused: !_divinevoxel_vlox_WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.doTickUpdates,
        },
    ];
});
_amodx_threads__WEBPACK_IMPORTED_MODULE_6__.Threads.registerTask("world-ready", () => { });

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ "../../packages/vlox-babylon/dist/Debug/GenMap/InitDebugMapWorld.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Debug/GenMap/InitDebugMapWorld.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Engines/engine */ "../../node_modules/@babylonjs/core/Engines/engine.js");
/* harmony import */ var _babylonjs_core_scene__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babylonjs/core/scene */ "../../node_modules/@babylonjs/core/scene.js");
/* harmony import */ var _babylonjs_core_Cameras_arcRotateCamera__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Cameras/arcRotateCamera */ "../../node_modules/@babylonjs/core/Cameras/arcRotateCamera.js");
/* harmony import */ var _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");
/* harmony import */ var _babylonjs_core_Lights_hemisphericLight__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babylonjs/core/Lights/hemisphericLight */ "../../node_modules/@babylonjs/core/Lights/hemisphericLight.js");
/* harmony import */ var _babylonjs_core_Materials_standardMaterial__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @babylonjs/core/Materials/standardMaterial */ "../../node_modules/@babylonjs/core/Materials/standardMaterial.js");
/* harmony import */ var _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @babylonjs/core/Maths/math.color */ "../../node_modules/@babylonjs/core/Maths/math.color.js");
/* harmony import */ var _babylonjs_core_Meshes_transformNode__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @babylonjs/core/Meshes/transformNode */ "../../node_modules/@babylonjs/core/Meshes/transformNode.js");
/* harmony import */ var _babylonjs_core_Maths_math_axis__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @babylonjs/core/Maths/math.axis */ "../../node_modules/@babylonjs/core/Maths/math.axis.js");
/* harmony import */ var _Internal_GenMap__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Internal/GenMap */ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMap.js");
/* harmony import */ var _divinevoxel_vlox_Util_TickInterval__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @divinevoxel/vlox/Util/TickInterval */ "../../packages/vlox/dist/Util/TickInterval.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");














/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(followPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_12__.Vector3Like.Create()) {
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("update-debug-map-position", ([x, y, z]) => {
        followPosition.x = x;
        followPosition.y = y;
        followPosition.z = z;
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("set-debug-map-canvas", (canvas) => {
        // Babylon.js setup
        const engine = new _babylonjs_core_Engines_engine__WEBPACK_IMPORTED_MODULE_1__.Engine(canvas);
        const scene = new _babylonjs_core_scene__WEBPACK_IMPORTED_MODULE_2__.Scene(engine);
        engine.setSize(canvas.width, canvas.height);
        engine.resize();
        const camera = new _babylonjs_core_Cameras_arcRotateCamera__WEBPACK_IMPORTED_MODULE_3__.ArcRotateCamera("", Math.PI, 0, 800, _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__.Vector3.Zero(), scene);
        //  camera.attachControl(canvas, true);
        camera.panningSensibility = 1;
        const light = new _babylonjs_core_Lights_hemisphericLight__WEBPACK_IMPORTED_MODULE_5__.HemisphericLight("", new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__.Vector3(0, 1, 0), scene);
        light.specular.set(0, 0, 0);
        scene.activeCamera = camera;
        const material = new _babylonjs_core_Materials_standardMaterial__WEBPACK_IMPORTED_MODULE_6__.StandardMaterial("", scene);
        material.diffuseColor = new _babylonjs_core_Maths_math_color__WEBPACK_IMPORTED_MODULE_7__.Color3(0, 1, 1);
        let map = new _Internal_GenMap__WEBPACK_IMPORTED_MODULE_10__.GenMap();
        const follow = new _babylonjs_core_Meshes_transformNode__WEBPACK_IMPORTED_MODULE_8__.TransformNode("follow", scene);
        const fixedParent = new _babylonjs_core_Meshes_transformNode__WEBPACK_IMPORTED_MODULE_8__.TransformNode("fixedParent", scene);
        let lastWidth = 0, lastHeight = 0;
        engine.runRenderLoop(() => {
            const width = canvas.width;
            const height = canvas.height;
            if (width !== lastWidth || height !== lastHeight) {
                engine.resize();
                lastWidth = width;
                lastHeight = height;
            }
            follow.position.x = followPosition.x;
            follow.position.y = followPosition.y;
            follow.position.z = followPosition.z;
            fixedParent.position.x = followPosition.x;
            fixedParent.position.y = followPosition.y;
            fixedParent.position.z = followPosition.z;
            const direction = camera.getDirection(new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__.Vector3(0, 0, 1)).normalize();
            const normalized = new _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__.Vector3(direction.x, 0, direction.z).normalize();
            const angle = Math.atan2(normalized.x, normalized.z);
            const rotationQuaternion = _babylonjs_core_Maths_math_vector__WEBPACK_IMPORTED_MODULE_4__.Quaternion.RotationAxis(_babylonjs_core_Maths_math_axis__WEBPACK_IMPORTED_MODULE_9__.Axis.Y, angle);
            follow.rotationQuaternion = rotationQuaternion;
            follow.position.y = 10;
            fixedParent.position.y = 10;
            camera.radius = 800;
            camera.position.x = follow.position.x;
            camera.position.z = follow.position.z;
            camera.setTarget(follow.position);
            scene.render();
        });
        map.init(scene);
        const interval = new _divinevoxel_vlox_Util_TickInterval__WEBPACK_IMPORTED_MODULE_11__.TickInterval(() => {
            map.updateTiles([
                0,
                followPosition.x,
                followPosition.y,
                followPosition.z,
            ]);
        }, 500);
        interval.start();
    });
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMap.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMap.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenMap: () => (/* binding */ GenMap)
/* harmony export */ });
/* harmony import */ var _GenMapTile__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./GenMapTile */ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTile.js");
/* harmony import */ var _GenMapTilesRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./GenMapTilesRegister */ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTilesRegister.js");
/* harmony import */ var _Tools_EntityTool__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Tools/EntityTool */ "../../packages/vlox-babylon/dist/Tools/EntityTool.js");
/* harmony import */ var _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babylonjs/core/Meshes/mesh */ "../../node_modules/@babylonjs/core/Meshes/mesh.js");
/* harmony import */ var _babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babylonjs/core/Meshes/buffer */ "../../node_modules/@babylonjs/core/Meshes/buffer.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _divinevoxel_vlox_Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @divinevoxel/vlox/Math/CardinalNeighbors.js */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _GenMapTileMaterial__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./GenMapTileMaterial */ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTileMaterial.js");
/* harmony import */ var _Quad__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Quad */ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/Quad.js");










const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_7__.Vector3Like.Create();
class GenMap {
    static Constants = {
        MAX_TILES: 2_000,
    };
    tilesRegister = new _GenMapTilesRegister__WEBPACK_IMPORTED_MODULE_1__.GenMapTilesRegister(this);
    tilesMaterial;
    _colorBuffer;
    _instanceTool;
    _instanceMesh;
    _previousLocation;
    _searchQueue = [];
    _lastPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_7__.Vector3Like.Create(-Infinity, -Infinity, -Infinity);
    _visitedMap = new Map();
    constructor() { }
    init(scene) {
        const quadData = _Quad__WEBPACK_IMPORTED_MODULE_9__.Quad.GetQuad();
        this._instanceMesh = new _babylonjs_core_Meshes_mesh__WEBPACK_IMPORTED_MODULE_3__.Mesh("world-map-tile-base", scene);
        this._instanceMesh.setVerticesData(_babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_4__.VertexBuffer.PositionKind, quadData.positions);
        this._instanceMesh.setVerticesData(_babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_4__.VertexBuffer.NormalKind, quadData.normals);
        this._instanceMesh.setVerticesData(_babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_4__.VertexBuffer.UVKind, quadData.uvs);
        this._instanceMesh.setVerticesData(_babylonjs_core_Meshes_buffer__WEBPACK_IMPORTED_MODULE_4__.VertexBuffer.UVKind, quadData.uvs);
        this._instanceMesh.setIndices(quadData.indicies);
        this._instanceTool = new _Tools_EntityTool__WEBPACK_IMPORTED_MODULE_2__.EntityTool(this._instanceMesh);
        this._instanceMesh.alwaysSelectAsActiveMesh = true;
        this.tilesMaterial = _GenMapTileMaterial__WEBPACK_IMPORTED_MODULE_8__.GenMapTileMaterial.create(scene);
        this._instanceMesh.material = this.tilesMaterial;
        this._instanceTool.setInstanceAmount(GenMap.Constants.MAX_TILES);
        const colorBuffer = new Float32Array(GenMap.Constants.MAX_TILES * 4);
        this._instanceTool.mesh.thinInstanceSetBuffer("tileColor", colorBuffer, 4, false);
        this._colorBuffer = colorBuffer;
    }
    updateTiles(location) {
        if (!this._previousLocation) {
            this._previousLocation = [...location];
        }
        _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.sector.getPosition(location[1], 0, location[3], tempPosition);
        const worldColumnPOSX = tempPosition.x;
        const worldColumnPOSY = tempPosition.y;
        const worldColumnPOSZ = tempPosition.z;
        let needActiveUpdate = true;
        if (this._lastPosition.x == worldColumnPOSX &&
            this._lastPosition.y == worldColumnPOSY &&
            this._lastPosition.z == worldColumnPOSZ) {
            needActiveUpdate = false;
        }
        this._lastPosition.x = worldColumnPOSX;
        this._lastPosition.y = worldColumnPOSY;
        this._lastPosition.z = worldColumnPOSZ;
        for (let i = _GenMapTile__WEBPACK_IMPORTED_MODULE_0__.GenMapTile.Tiles.length - 1; i > -1; i--) {
            _GenMapTile__WEBPACK_IMPORTED_MODULE_0__.GenMapTile.Tiles[i].update();
            if (needActiveUpdate) {
                const distance = (0,_amodx_math__WEBPACK_IMPORTED_MODULE_7__.Distance3D)(worldColumnPOSX, 0, worldColumnPOSZ, ..._GenMapTile__WEBPACK_IMPORTED_MODULE_0__.GenMapTile.Tiles[i].position);
                if (distance > 300) {
                    const tile = _GenMapTile__WEBPACK_IMPORTED_MODULE_0__.GenMapTile.Tiles[i];
                    this.tilesRegister.sectors.remove(tile.dimensonId, ...tile.position);
                    _GenMapTile__WEBPACK_IMPORTED_MODULE_0__.GenMapTile.Tiles.splice(i, 1);
                }
            }
        }
        if (!needActiveUpdate) {
            this._instanceTool.mesh.thinInstanceBufferUpdated("tileColor");
            return;
        }
        this._searchQueue.push(worldColumnPOSX, worldColumnPOSY, worldColumnPOSZ);
        while (this._searchQueue.length) {
            const cx = this._searchQueue.shift();
            const cy = this._searchQueue.shift();
            const cz = this._searchQueue.shift();
            const distance = (0,_amodx_math__WEBPACK_IMPORTED_MODULE_7__.Distance3D)(worldColumnPOSX, worldColumnPOSY, worldColumnPOSZ, cx, cy, cz);
            if (distance > 300)
                continue;
            const sectorKey = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.hash.hashXYZ(cx, cy, cz);
            if (this._visitedMap.has(sectorKey))
                continue;
            this._visitedMap.set(sectorKey, true);
            if (!this.tilesRegister.sectors.get(location[0], cx, cy, cz)) {
                this.tilesRegister.sectors.add(location[0], cx, cy, cz);
            }
            for (let i = 0; i < _divinevoxel_vlox_Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_6__.MooreNeighborhood2D.length; i++) {
                const n = _divinevoxel_vlox_Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_6__.MooreNeighborhood2D[i];
                const nx = cx + n[0] * _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.sector.bounds.x;
                const nz = cz + n[1] * _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.sector.bounds.z;
                const columnPOS = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.sector.getPosition(nx, cy, nz, tempPosition);
                this._searchQueue.push(columnPOS.x, columnPOS.y, columnPOS.z);
            }
        }
        this._visitedMap.clear();
        this._instanceTool.mesh.thinInstanceBufferUpdated("tileColor");
        this._instanceTool.mesh.thinInstanceBufferUpdated("matrix");
    }
    dispose() {
        this._instanceMesh.dispose();
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTile.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTile.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenMapTile: () => (/* binding */ GenMapTile)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/World */ "../../packages/vlox/dist/World/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");


class GenMapTile {
    worldMap;
    static Tiles = [];
    static Pool = [];
    _instance;
    _dispoed = false;
    _sector = null;
    dimensonId = 0;
    position = [0, 0, 0];
    constructor(worldMap) {
        this.worldMap = worldMap;
    }
    set(dimensonId, x, y, z) {
        const instance = this.worldMap._instanceTool.getInstance();
        if (!instance) {
            console.warn(`Could not load tile instance for ${location}`);
        }
        else {
            this._instance = instance;
        }
        this.dimensonId = dimensonId;
        this.position[0] = x;
        this.position[1] = y;
        this.position[2] = z;
        GenMapTile.Tiles.push(this);
        this._instance.setPosition(...this.position);
        this.setColor(0.0, 0.0, 0.0, 1.0);
        this.update();
    }
    update() {
        if (this._dispoed) {
            this.setColor(1.0, 0.0, 0.0, 1.0);
            return;
        }
        if (!this._sector) {
            const sector = _divinevoxel_vlox_World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.get(this.dimensonId, this.position[0], this.position[1], this.position[2]);
            if (!sector) {
                this.setColor(0.0, 0.0, 0.0, 1.0);
                return;
            }
            this._sector = sector;
        }
        if (this._sector) {
            this.setColor(1.0, 1.0, 1.0, 1.0);
        }
        if (this._sector.isCheckedOut()) {
            this.setColor(1, 0, 0, 1.0);
            return;
        }
        const sector = this._sector;
        if (sector.isReleased()) {
            this.setColor(1.0, 1.0, 0.0, 1.0); // Green
            return;
        }
        if (sector.isDisplayDirty()) {
            this.setColor(0.0, 0.0, 1.0, 1.0); // Blue
            return;
        }
        if (sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldGenDone) &&
            sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldDecorDone) &&
            sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldSunDone) &&
            sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldPropagationDone)) {
            this.setColor(0.0, 1.0, 0.0, 1.0); // Green
            return;
        }
        if (sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldSunDone)) {
            this.setColor(1.0, 1.0, 0.0, 1.0); // Yellow
            return;
        }
        if (sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldPropagationDone)) {
            this.setColor(0.5, 0.0, 0.5, 1.0); // Purple
            return;
        }
        if (sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldDecorDone)) {
            this.setColor(0.0, 0.0, 1.0, 1.0); // Blue
            return;
        }
        if (sector.getBitFlag(_divinevoxel_vlox_World__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldGenDone)) {
            this.setColor(0.0, 1.0, 1.0, 1.0); // Cyan
            return;
        }
        this.setColor(1.0, 1.0, 1.0, 1.0);
    }
    setColor(r, g, b, a = 1) {
        let index = this._instance.index * 4;
        this.worldMap._colorBuffer[index] = r;
        this.worldMap._colorBuffer[index + 1] = g;
        this.worldMap._colorBuffer[index + 2] = b;
        this.worldMap._colorBuffer[index + 3] = a;
    }
    dispose() {
        this._sector = null;
        this._dispoed = true;
        GenMapTile.Pool.push(this);
        this._instance.destroy();
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTileMaterial.js"
/*!************************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTileMaterial.js ***!
  \************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenMapTileMaterial: () => (/* binding */ GenMapTileMaterial)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Materials_effect__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Materials/effect */ "../../node_modules/@babylonjs/core/Materials/effect.js");
/* harmony import */ var _babylonjs_core_Materials_shaderMaterial__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Materials/shaderMaterial */ "../../node_modules/@babylonjs/core/Materials/shaderMaterial.js");


class GenMapTileMaterial {
    static Code = {
        Vertex: {
            GLSL: /* glsl  */ `#version 300 es
precision highp float;
in vec3 position;
in vec2 uv;
uniform mat4 worldViewProjection;
uniform mat4 viewProjection;
#ifdef INSTANCES
//matricies
in vec4 world0;
in vec4 world1;
in vec4 world2;
in vec4 world3;
//custom attributes
in vec4 tileColor;
out vec4 vColor;
out vec2 vUV;
#endif
void main() {
#ifdef INSTANCES
    mat4 finalWorld = mat4(world0, world1, world2, world3); 
    vColor = tileColor;
    vUV = uv;
    gl_Position = viewProjection * finalWorld * vec4(position, 1.0);  
#endif      
#ifndef INSTANCES
    vec4 p = vec4(position, 1.);
    gl_Position = worldViewProjection * p;
#endif
}      
      `,
        },
        Fragment: {
            GLSL: /* glsl  */ `
#version 300 es
precision highp float;
in vec4 vColor;
in vec2 vUV;
out vec4 FragColor;

const float borderWidth = .4;
const vec4 borderColor = vec4(1.);

void main() {
    float borderSize = borderWidth / 2.0;
    vec2 uv = (vUV + vec2(.49,.49)) * 2.0 - 1.0;
    vec2 innerUV = abs(uv) - borderSize;
    float borderFactor = smoothstep(0.0, borderSize, min(innerUV.x, innerUV.y));
    
    vec4 innerColor = vColor;
    vec4 outerColor = borderColor;
    
    FragColor = mix(outerColor, innerColor, borderFactor);
}
`,
        },
    };
    static create(scene) {
        const shaderName = `worldTiles`;
        _babylonjs_core_Materials_effect__WEBPACK_IMPORTED_MODULE_0__.Effect.ShadersStore[`${shaderName}VertexShader`] = this.Code.Vertex.GLSL;
        _babylonjs_core_Materials_effect__WEBPACK_IMPORTED_MODULE_0__.Effect.ShadersStore[`${shaderName}FragmentShader`] =
            this.Code.Fragment.GLSL;
        const shaderMaterial = new _babylonjs_core_Materials_shaderMaterial__WEBPACK_IMPORTED_MODULE_1__.ShaderMaterial(shaderName, scene, shaderName, {
            uniforms: ["viewProjection"],
            attributes: [
                "position",
                "world0",
                "world1",
                "world2",
                "world3",
                "tileColor",
                "uv",
            ],
        });
        //  shaderMaterial.wireframe = true;
        return shaderMaterial;
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTilesRegister.js"
/*!*************************************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTilesRegister.js ***!
  \*************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenMapTilesRegister: () => (/* binding */ GenMapTilesRegister)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _GenMapTile__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./GenMapTile */ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/GenMapTile.js");



const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
const tempPositionArray = [0, 0, 0];
class GenMapTilesRegister {
    worldMap;
    _dimensions = new Map();
    constructor(worldMap) {
        this.worldMap = worldMap;
        this._dimensions.set(0, {
            sectors: new Map(),
        });
    }
    clearAll() {
        for (const [dkey, dim] of this._dimensions) {
            this.dimensions.remove(dkey);
        }
        this._dimensions.set(0, {
            sectors: new Map(),
        });
    }
    dimensions = {
        add: (id) => {
            const dimesnion = new Map();
            this._dimensions.set(id, {
                sectors: new Map(),
            });
            return dimesnion;
        },
        get: (id) => {
            return this._dimensions.get(id);
        },
        remove: (id) => {
            const dimension = this._dimensions.get(id);
            if (!dimension)
                return false;
            dimension.sectors.forEach((column) => {
                column.dispose();
            });
            this._dimensions.delete(id);
            return true;
        },
    };
    sectors = {
        add: (dimensionId, x, y, z) => {
            const dimension = this.dimensions.get(dimensionId);
            const tile = _GenMapTile__WEBPACK_IMPORTED_MODULE_2__.GenMapTile.Pool.length
                ? _GenMapTile__WEBPACK_IMPORTED_MODULE_2__.GenMapTile.Pool.shift()
                : new _GenMapTile__WEBPACK_IMPORTED_MODULE_2__.GenMapTile(this.worldMap);
            tile.set(dimensionId, ..._divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPositionVec3Array(x, y, z, tempPositionArray));
            tile._dispoed = false;
            dimension.sectors.set(_divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashVec3Array(tile.position), tile);
            return tile;
        },
        remove: (dimensionId, x, y, z) => {
            const dimension = this.dimensions.get(dimensionId);
            const sectorKey = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashVec3(_divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(x, y, z, tempPosition));
            const sector = dimension.sectors.get(sectorKey);
            if (!sector)
                return false;
            sector.dispose();
            dimension.sectors.delete(sectorKey);
            return sector;
        },
        get: (dimensionId, x, y, z) => {
            const dimension = this.dimensions.get(dimensionId);
            if (!dimension)
                return false;
            return dimension.sectors.get(_divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashVec3(_divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(x, y, z, tempPosition)));
        },
    };
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Debug/GenMap/Internal/Quad.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Debug/GenMap/Internal/Quad.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Quad: () => (/* binding */ Quad)
/* harmony export */ });
class Quad {
    static GetQuad(meterSize = [16, 16]) {
        const positions = [
            //1
            0,
            0,
            0,
            //2
            meterSize[0],
            0,
            0,
            //3
            meterSize[0],
            0,
            meterSize[1],
            //3
            0,
            0,
            meterSize[1],
        ];
        const normals = [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0];
        const indicies = [0, 1, 2, 2, 3, 0];
        const uvs = [
            //1
            0, 0,
            //2
            1, 0,
            //3
            1, 1,
            //4
            0, 1,
        ];
        return {
            positions,
            indicies,
            normals,
            uvs,
        };
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Tools/EntityInstance.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Tools/EntityInstance.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EntityInstance: () => (/* binding */ EntityInstance)
/* harmony export */ });
/* harmony import */ var _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babylonjs/core/Maths/math.vector.js */ "../../node_modules/@babylonjs/core/Maths/math.vector.js");

const tempMatrix = new _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Matrix();
const translation = new _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Vector3();
const scale = new _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Vector3();
const quaternion = new _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Quaternion();
const scaledPivot = new _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Vector3();
const rotatedScaledPivot = new _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Vector3();
class EntityInstance {
    index;
    _tool;
    constructor(index, _tool) {
        this.index = index;
        this._tool = _tool;
    }
    setVisible(visible) {
        this._tool._visibleArray[this.index] = visible ? 1 : 0;
        this.syncMatrix();
    }
    syncMatrix() {
        const dataIndex = this.index * 3;
        const posX = this._tool._positionArray[dataIndex];
        const posY = this._tool._positionArray[dataIndex + 1];
        const posZ = this._tool._positionArray[dataIndex + 2];
        let scaleX = this._tool._scaleArray[dataIndex];
        let scaleY = this._tool._scaleArray[dataIndex + 1];
        let scaleZ = this._tool._scaleArray[dataIndex + 2];
        if (!this._tool._visibleArray[this.index]) {
            scaleX = 0;
            scaleY = 0;
            scaleZ = 0;
        }
        scale.set(scaleX, scaleY, scaleZ);
        const rotX = this._tool._rotationArray[dataIndex];
        const rotY = this._tool._rotationArray[dataIndex + 1];
        const rotZ = this._tool._rotationArray[dataIndex + 2];
        _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Quaternion.RotationYawPitchRollToRef(rotY, rotX, rotZ, quaternion);
        const pivotX = this._tool._pivotArray[dataIndex];
        const pivotY = this._tool._pivotArray[dataIndex + 1];
        const pivotZ = this._tool._pivotArray[dataIndex + 2];
        scaledPivot.set(pivotX * scaleX, pivotY * scaleY, pivotZ * scaleZ);
        scaledPivot.rotateByQuaternionToRef(quaternion, rotatedScaledPivot);
        translation.set(posX + pivotX - rotatedScaledPivot.x, posY + pivotY - rotatedScaledPivot.y, posZ + pivotZ - rotatedScaledPivot.z);
        _babylonjs_core_Maths_math_vector_js__WEBPACK_IMPORTED_MODULE_0__.Matrix.ComposeToRef(scale, quaternion, translation, tempMatrix);
        const trueIndex = this.index * 16;
        for (let i = 0; i < 16; i++) {
            this._tool._matrixArray[trueIndex + i] = tempMatrix.m[i];
        }
    }
    setPosition(x, y, z) {
        const idx = this.index * 3;
        this._tool._positionArray[idx] = x;
        this._tool._positionArray[idx + 1] = y;
        this._tool._positionArray[idx + 2] = z;
        this.syncMatrix();
    }
    setRotation(x, y, z) {
        const idx = this.index * 3;
        this._tool._rotationArray[idx] = x;
        this._tool._rotationArray[idx + 1] = y;
        this._tool._rotationArray[idx + 2] = z;
        this.syncMatrix();
    }
    setPivot(x, y, z, sync = false) {
        const idx = this.index * 3;
        this._tool._pivotArray[idx] = x;
        this._tool._pivotArray[idx + 1] = y;
        this._tool._pivotArray[idx + 2] = z;
        if (sync)
            this.syncMatrix();
    }
    setData(positionX, positionY, positionZ, scaleX, scaleY, scaleZ, rotationX, rotationY, rotationZ) {
        const idx = this.index * 3;
        this._tool._positionArray[idx] = positionX;
        this._tool._positionArray[idx + 1] = positionY;
        this._tool._positionArray[idx + 2] = positionZ;
        this._tool._scaleArray[idx] = scaleX;
        this._tool._scaleArray[idx + 1] = scaleY;
        this._tool._scaleArray[idx + 2] = scaleZ;
        this._tool._rotationArray[idx] = rotationX;
        this._tool._rotationArray[idx + 1] = rotationY;
        this._tool._rotationArray[idx + 2] = rotationZ;
        this.syncMatrix();
    }
    destroy() {
        const trueIndex = this.index * 16;
        for (let i = trueIndex; i < trueIndex + 16; i++) {
            this._tool._matrixArray[i] = 0;
        }
        this._tool._instances.push(this);
        this._tool._usedInstances.delete(this);
    }
}


/***/ },

/***/ "../../packages/vlox-babylon/dist/Tools/EntityTool.js"
/*!************************************************************!*\
  !*** ../../packages/vlox-babylon/dist/Tools/EntityTool.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EntityTool: () => (/* binding */ EntityTool)
/* harmony export */ });
/* harmony import */ var _EntityInstance_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./EntityInstance.js */ "../../packages/vlox-babylon/dist/Tools/EntityInstance.js");
/* harmony import */ var _babylonjs_core_Meshes_thinInstanceMesh__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babylonjs/core/Meshes/thinInstanceMesh */ "../../node_modules/@babylonjs/core/Meshes/thinInstanceMesh.js");


class EntityTool {
    mesh;
    _instanceAmount = 0;
    _visibleArray;
    _positionArray;
    _rotationArray;
    _pivotArray;
    _scaleArray;
    _matrixArray;
    _instances = [];
    _usedInstances = new Set();
    _bufferIds = [];
    constructor(mesh) {
        this.mesh = mesh;
    }
    addBuffer(id, buffer, stride) {
        this.mesh.thinInstanceSetBuffer(id, buffer, stride, false);
        this._bufferIds.push(id);
    }
    setInstanceAmount(amount) {
        this._matrixArray = new Float32Array(amount * 16);
        this._visibleArray = new Uint8Array(amount);
        this._positionArray = new Float32Array(amount * 3);
        this._pivotArray = new Float32Array(amount * 3);
        this._rotationArray = new Float32Array(amount * 3);
        this._scaleArray = new Float32Array(amount * 3);
        this.addBuffer("matrix", this._matrixArray, 16);
        this._instanceAmount = amount;
        let i = this._instanceAmount;
        while (i--) {
            const newInstance = new _EntityInstance_js__WEBPACK_IMPORTED_MODULE_0__.EntityInstance(i, this);
            this._instances.push(newInstance);
        }
        this.update();
    }
    getInstance() {
        const instance = this._instances.shift();
        if (!instance)
            return false;
        this._visibleArray[instance.index] = 1;
        instance.setData(0, 0, 0, 1, 1, 1, 0, 0, 0);
        this._usedInstances.add(instance);
        return instance;
    }
    returnAll() {
        for (const instance of this._usedInstances) {
            this._visibleArray[instance.index] = 0;
            const trueIndex = instance.index * 16;
            for (let i = trueIndex; i < trueIndex + 16; i++) {
                this._matrixArray[i] = 0;
            }
            this._instances.push(instance);
        }
        this._usedInstances.clear();
    }
    update() {
        for (let i = 0; i < this._bufferIds.length; i++) {
            this.mesh.thinInstanceBufferUpdated(this._bufferIds[i]);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Builder/World/InitTasks.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/Builder/World/InitTasks.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitTasks: () => (/* binding */ InitTasks)
/* harmony export */ });
/* harmony import */ var _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../WorldSimulation */ "../../packages/vlox/dist/WorldSimulation/index.js");
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Templates/VoxelTemplateRegister */ "../../packages/vlox/dist/Templates/VoxelTemplateRegister.js");
/* harmony import */ var _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Templates/Path/VoxelPath */ "../../packages/vlox/dist/Templates/Path/VoxelPath.js");
/* harmony import */ var _Voxels_Interaction_Functions_PickVoxelWorld__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Voxels/Interaction/Functions/PickVoxelWorld */ "../../packages/vlox/dist/Voxels/Interaction/Functions/PickVoxelWorld.js");
/* harmony import */ var _World__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../World */ "../../packages/vlox/dist/World/index.js");
/* harmony import */ var _World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../World/Lock/Function/LockSectors */ "../../packages/vlox/dist/World/Lock/Function/LockSectors.js");
/* harmony import */ var _World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../World/Lock/Function/UnLockSectors */ "../../packages/vlox/dist/World/Lock/Function/UnLockSectors.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");
/* harmony import */ var _Templates_Selection_VoxelSurfaceSelection__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../Templates/Selection/VoxelSurfaceSelection */ "../../packages/vlox/dist/Templates/Selection/VoxelSurfaceSelection.js");
/* harmony import */ var _Templates_Selection_VoxelBFSSelection__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../Templates/Selection/VoxelBFSSelection */ "../../packages/vlox/dist/Templates/Selection/VoxelBFSSelection.js");
/* harmony import */ var _Templates_Full_Functions_CreateFullTemplate__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../Templates/Full/Functions/CreateFullTemplate */ "../../packages/vlox/dist/Templates/Full/Functions/CreateFullTemplate.js");
/* harmony import */ var _Templates_Functions_ExtrudeSelection__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../Templates/Functions/ExtrudeSelection */ "../../packages/vlox/dist/Templates/Functions/ExtrudeSelection.js");
/* harmony import */ var _Tasks_Paint_Paint_ReplaceVoxelTemplate__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../Tasks/Paint/Paint/ReplaceVoxelTemplate */ "../../packages/vlox/dist/Tasks/Paint/Paint/ReplaceVoxelTemplate.js");















function InitTasks() {
    const dimension = _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__.WorldSimulation.getDimension(0);
    const brush = dimension.getBrush();
    const cursor = new _World__WEBPACK_IMPORTED_MODULE_6__.WorldCursor();
    const surfaceSelection = new _Templates_Selection_VoxelSurfaceSelection__WEBPACK_IMPORTED_MODULE_10__.VoxelSurfaceSelection();
    const bfsSelection = new _Templates_Selection_VoxelBFSSelection__WEBPACK_IMPORTED_MODULE_11__.VoxelBFSSelection();
    const updateData = {
        includedAreas: [],
    };
    const buildAreaBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox();
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("get-box-area-template", async ([min, max]) => {
        const areaBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(min, max);
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(cursor.dimension, areaBounds);
        const archived = (0,_Templates_Full_Functions_CreateFullTemplate__WEBPACK_IMPORTED_MODULE_12__["default"])(cursor, { min, max });
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(cursor.dimension, areaBounds);
        return [archived];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("set-build-area", async ([min, max]) => {
        buildAreaBounds.setMinMax(_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(...min), _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(...max));
        updateData.includedAreas = [[min, max]];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("pick-voxel", async ([position, direction, length]) => {
        const pickedVoxel = await (0,_Voxels_Interaction_Functions_PickVoxelWorld__WEBPACK_IMPORTED_MODULE_5__["default"])(cursor, position, direction, length);
        //pick voxels error when not using shared memory if the secotrs are check out
        return [pickedVoxel?.toJSON() || null];
    });
    /**
     * Selections
     */
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("get-voxel-surface-selection", async ([position, normal, extrusion, maxSize]) => {
        const selBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(position.x, position.y, position.z), _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(position.x, position.y, position.z));
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(cursor.dimension, selBounds);
        surfaceSelection.reConstruct(cursor, position, normal, extrusion, maxSize);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(cursor.dimension, selBounds);
        return [surfaceSelection.toJSON()];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("get-extruded-voxel-selection-template", async ([selectionData, normal]) => {
        const selection = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTemplateRegister.createSelection(selectionData);
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(cursor.dimension, selection.bounds);
        const fullVoxelTemplate = (0,_Templates_Functions_ExtrudeSelection__WEBPACK_IMPORTED_MODULE_13__.ExtrudeSelection)(cursor, selection, normal);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(cursor.dimension, selection.bounds);
        return [fullVoxelTemplate.toJSON()];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("get-voxel-bfs-selection", async ([position, maxSize]) => {
        const bfsBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(position.x, position.y, position.z), _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(position.x, position.y, position.z));
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(cursor.dimension, bfsBounds);
        bfsSelection.reConstruct(cursor, position, maxSize);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(cursor.dimension, bfsBounds);
        return [bfsSelection.toJSON()];
    });
    /**
     * Painting
     */
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("paint-voxel", async ([location, raw]) => {
        const voxelBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]), _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]));
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], voxelBounds);
        brush.setXYZ(location[1], location[2], location[3]);
        brush.setRaw(raw);
        brush.paint(updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], voxelBounds);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("erase-voxel", async (location) => {
        const voxelBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]), _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]));
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], voxelBounds);
        cursor.setFocalPoint(location[0], location[1], location[2], location[3]);
        const erasedVoxelId = cursor.getVoxel(location[1], location[2], location[3])?.getVoxelId() || 0;
        brush.dimension = location[0];
        brush.setXYZ(location[1], location[2], location[3]);
        brush.erase(updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], voxelBounds);
        return [erasedVoxelId];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("create-voxel-template", async ([location, bounds]) => {
        const boundingBox = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(bounds.min, bounds.max);
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], boundingBox);
        const template = (0,_Templates_Full_Functions_CreateFullTemplate__WEBPACK_IMPORTED_MODULE_12__["default"])(cursor, bounds, true);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], boundingBox);
        return [template];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("paint-voxel-template", async ([location, data]) => {
        const template = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTemplateRegister.create(data);
        brush.dimension = location[0];
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], template.bounds);
        brush
            .setXYZ(location[1], location[2], location[3])
            .paintTemplate(template, updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], template.bounds);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("replace-voxel-template", async ([location, data]) => {
        const template = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTemplateRegister.create(data);
        brush.dimension = location[0];
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], template.bounds);
        (0,_Tasks_Paint_Paint_ReplaceVoxelTemplate__WEBPACK_IMPORTED_MODULE_14__["default"])(location[0], [location[1], location[2], location[3]], data, updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], template.bounds);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("erase-voxel-template", async ([location, data]) => {
        brush.dimension = location[0];
        const template = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTemplateRegister.create(data);
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], template.bounds);
        brush
            .setXYZ(location[1], location[2], location[3])
            .eraseTemplate(template, updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], template.bounds);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("erase-voxel-selection", async ([location, selectionData]) => {
        brush.dimension = location[0];
        const selection = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTemplateRegister.createSelection(selectionData);
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], selection.bounds);
        brush
            .setXYZ(location[1], location[2], location[3])
            .eraseSelection(selection, updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], selection.bounds);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("paint-voxel-path", async ([location, data]) => {
        const pathBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]), _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]));
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], pathBounds);
        brush.dimension = location[0];
        brush
            .setXYZ(location[1], location[2], location[3])
            .paintPath(new _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_4__.VoxelPath(data), updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], pathBounds);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("erase-voxel-path", async ([location, data]) => {
        const pathBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_9__.BoundingBox(_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]), _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create(location[1], location[2], location[3]));
        await (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_7__["default"])(location[0], pathBounds);
        brush.dimension = location[0];
        brush
            .setXYZ(location[1], location[2], location[3])
            .erasePath(new _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_4__.VoxelPath(data), updateData);
        await (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(location[0], pathBounds);
    });
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/World/DivineVoxelEngineWorld.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/World/DivineVoxelEngineWorld.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DivineVoxelEngineWorld: () => (/* binding */ DivineVoxelEngineWorld)
/* harmony export */ });
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _WorldThreads_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./WorldThreads.js */ "../../packages/vlox/dist/Contexts/World/WorldThreads.js");
//objects

//functions


/**# Divine Voxel Engine World
 * ---
 * This handles everything in the world worker context.
 */
class DivineVoxelEngineWorld {
    static environment = "browser";
    static instance;
    TC = _amodx_threads___WEBPACK_IMPORTED_MODULE_1__.Threads;
    settings = _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__.EngineSettings;
    threads = new _WorldThreads_js__WEBPACK_IMPORTED_MODULE_2__.WorldThreadManager();
    constructor() {
        if (DivineVoxelEngineWorld.instance)
            return DivineVoxelEngineWorld.instance;
        DivineVoxelEngineWorld.instance = this;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/World/WorldThreads.js"
/*!***************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/World/WorldThreads.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldThreadManager: () => (/* binding */ WorldThreadManager)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Base_ThreadManager_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Base/ThreadManager.js */ "../../packages/vlox/dist/Contexts/Base/ThreadManager.js");


class WorldThreadManager extends _Base_ThreadManager_js__WEBPACK_IMPORTED_MODULE_1__.ThreadManager {
    meshers = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.createThreadPool("meshers");
    generators = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.createThreadPool("generators");
    parent = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.parent;
    nexus = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.createThread("nexus");
    constructor() {
        super();
        this.addThread(this.meshers);
        this.addThread(this.generators);
        this.addThread(this.parent);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Init/StartWorld.js"
/*!***************************************************!*\
  !*** ../../packages/vlox/dist/Init/StartWorld.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StartWorld: () => (/* binding */ StartWorld)
/* harmony export */ });
/* harmony import */ var _Contexts_Base_Remote_InitDataSync__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Contexts/Base/Remote/InitDataSync */ "../../packages/vlox/dist/Contexts/Base/Remote/InitDataSync.js");
/* harmony import */ var _Contexts_World_DivineVoxelEngineWorld__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Contexts/World/DivineVoxelEngineWorld */ "../../packages/vlox/dist/Contexts/World/DivineVoxelEngineWorld.js");
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _World_InitTasks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../World/InitTasks */ "../../packages/vlox/dist/World/InitTasks.js");
/* harmony import */ var _Util_Environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Util/Environment */ "../../packages/vlox/dist/Util/Environment.js");





async function StartWorld(props = {}) {
    const DVEW = new _Contexts_World_DivineVoxelEngineWorld__WEBPACK_IMPORTED_MODULE_1__.DivineVoxelEngineWorld();
    _Contexts_World_DivineVoxelEngineWorld__WEBPACK_IMPORTED_MODULE_1__.DivineVoxelEngineWorld.environment = _Util_Environment__WEBPACK_IMPORTED_MODULE_4__.Environment.isNode()
        ? "node"
        : "browser";
    _amodx_threads___WEBPACK_IMPORTED_MODULE_2__.Threads.threadName = "world";
    let parent = "render";
    if (_Contexts_World_DivineVoxelEngineWorld__WEBPACK_IMPORTED_MODULE_1__.DivineVoxelEngineWorld.environment == "node") {
        parent = "server";
    }
    await _amodx_threads___WEBPACK_IMPORTED_MODULE_2__.Threads.init("world", self, parent);
    let ready = false;
    (0,_Contexts_Base_Remote_InitDataSync__WEBPACK_IMPORTED_MODULE_0__["default"])({
        onSync(data) {
            if (data.threads.nexus) {
                DVEW.threads.addThread(DVEW.threads.nexus);
            }
            ready = true;
        },
    });
    await new Promise((resolve) => {
        const readyCheck = () => {
            if (ready)
                return resolve(true);
            setTimeout(readyCheck, 10);
        };
        readyCheck();
    });
    const threads = [
        DVEW.threads.parent,
        ...DVEW.threads.meshers.getThreads(),
        ...DVEW.threads.generators.getThreads(),
    ];
    if (DVEW.threads.nexus.isPortSet) {
        threads.push(DVEW.threads.nexus);
    }
    (0,_World_InitTasks__WEBPACK_IMPORTED_MODULE_3__["default"])({
        threads,
        worldStorage: props.worldStorage,
    });
    return DVEW;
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

/***/ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelSelection.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelSelection.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ EraseVoxelSelection)
/* harmony export */ });
/* harmony import */ var _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../VoxelUpdateTask */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Common */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Templates/VoxelTemplateRegister */ "../../packages/vlox/dist/Templates/VoxelTemplateRegister.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");





const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__.VoxelUpdateTask();
function EraseVoxelSelection(dimension, [ox, oy, oz], selectionData, updateData) {
    const selection = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelTemplateRegister.createSelection(selectionData);
    tasks.setOriginAt([dimension, ox, oy, oz]);
    let needsPowerRemove = false;
    const { x: sx, y: sy, z: sz } = selection.bounds.size;
    for (let x = 0; x < sx; x++) {
        for (let y = 0; y < sy; y++) {
            for (let z = 0; z < sz; z++) {
                const tx = ox + x;
                const ty = oy + y;
                const tz = oz + z;
                if (!selection.isSelected(tx, ty, tz))
                    continue;
                if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(tx, ty, tz, updateData))
                    continue;
                if (!tasks.sDataCursor.inBounds(tx, ty, tz))
                    continue;
                const voxel = tasks.sDataCursor.getVoxel(tx, ty, tz);
                if (!voxel || voxel.isAir())
                    continue;
                const foundPower = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.doPower ? voxel.getPower() : -1;
                voxel.ids[voxel._index] = 0;
                voxel.level[voxel._index] = 0;
                voxel.secondary[voxel._index] = 0;
                voxel.light[voxel._index] = 0;
                voxel.updateVoxel(1);
                if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.doPower && foundPower > -1) {
                    const v = tasks.sDataCursor.getVoxel(tx, ty, tz);
                    if (v) {
                        v.setLevel(foundPower);
                        tasks.power.remove.push(tx, ty, tz);
                        needsPowerRemove = true;
                    }
                }
            }
        }
    }
    (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, ox, oy, oz, ox + sx, oy + sy, oz + sz);
    if (needsPowerRemove) {
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_4__.PowerRemove)(tasks);
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_4__.PowerUpdate)(tasks);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/Paint/ReplaceVoxelTemplate.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Paint/ReplaceVoxelTemplate.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ReplaceVoxelTemplate)
/* harmony export */ });
/* harmony import */ var _Common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Common */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Templates/VoxelTemplateRegister */ "../../packages/vlox/dist/Templates/VoxelTemplateRegister.js");
/* harmony import */ var _WorldSimulation__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../WorldSimulation */ "../../packages/vlox/dist/WorldSimulation/index.js");
/* harmony import */ var _WorldSimulation_Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../WorldSimulation/Voxels/Behaviors */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/index.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../VoxelUpdateTask */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");








const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_5__.VoxelUpdateTask();
const raw = [0, 0, 0, 0];
function getBehavior(voxelId) {
    if (!voxelId)
        return null;
    const tags = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_4__.VoxelTagsRegister.VoxelTags[voxelId];
    if (!tags)
        return null;
    return _WorldSimulation_Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_3__.VoxelBehaviorsRegister.get(tags["dve_simulation_behavior"] || "default");
}
function ReplaceVoxelTemplate(dimension, [ox, oy, oz], templateData, updateData) {
    const voxelTemplate = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_1__.VoxelTemplateRegister.create(templateData);
    tasks.setOriginAt([dimension, ox, oy, oz]);
    const simulation = _WorldSimulation__WEBPACK_IMPORTED_MODULE_2__.WorldSimulation.getDimension(dimension).simulation;
    let needsPowerRemove = false;
    let needsPowerUpdate = false;
    const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
    for (let x = 0; x < sx; x++) {
        for (let y = 0; y < sy; y++) {
            for (let z = 0; z < sz; z++) {
                const tx = ox + x;
                const ty = oy + y;
                const tz = oz + z;
                const index = voxelTemplate.getIndex(x, y, z);
                if (!voxelTemplate.isIncluded(index))
                    continue;
                if (!(0,_Common__WEBPACK_IMPORTED_MODULE_0__.canUpdate)(tx, ty, tz, updateData))
                    continue;
                if (!tasks.sDataCursor.inBounds(tx, ty, tz))
                    continue;
                const voxel = tasks.sDataCursor.getVoxel(tx, ty, tz);
                if (!voxel)
                    continue;
                const previousRaw = voxel.getRaw();
                const previousId = previousRaw[0];
                const previousBehavior = getBehavior(previousId);
                voxelTemplate.getRaw(index, raw);
                const changed = previousRaw[0] !== raw[0] ||
                    previousRaw[1] !== raw[1] ||
                    previousRaw[2] !== raw[2] ||
                    previousRaw[3] !== raw[3];
                if (!changed)
                    continue;
                // Power removal for old voxel
                const oldPower = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_6__.EngineSettings.doPower ? voxel.getPower() : -1;
                if (previousId !== 0 && previousBehavior) {
                    previousBehavior.onErase(simulation, tx, ty, tz);
                }
                voxel.setRaw(raw);
                voxel.updateVoxel(raw[0] === 0 ? 1 : 0);
                if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_6__.EngineSettings.doPower) {
                    // Remove power from old voxel if it had any
                    if (oldPower > -1) {
                        const v = tasks.sDataCursor.getVoxel(tx, ty, tz);
                        if (v) {
                            v.setLevel(oldPower);
                            tasks.power.remove.push(tx, ty, tz);
                            needsPowerRemove = true;
                        }
                    }
                    // Update power for new voxel if it affects logic
                    if (raw[0] !== 0) {
                        const v = tasks.sDataCursor.getVoxel(tx, ty, tz);
                        if (v && v.doesVoxelAffectLogic()) {
                            tasks.setOriginAt([dimension, tx, ty, tz]);
                            (0,_Common__WEBPACK_IMPORTED_MODULE_0__.updatePowerTask)(tasks);
                            tasks.power.update.push(tx, ty, tz);
                            needsPowerUpdate = true;
                        }
                    }
                }
                const nextBehavior = getBehavior(raw[0]);
                if (raw[0] !== 0 && nextBehavior) {
                    nextBehavior.onPaint(simulation, tx, ty, tz);
                }
            }
        }
    }
    tasks.setOriginAt([dimension, ox, oy, oz]);
    (0,_Common__WEBPACK_IMPORTED_MODULE_0__.updateArea)(tasks, ox, oy, oz, ox + sx, oy + sy, oz + sz);
    if (needsPowerRemove) {
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_7__.PowerRemove)(tasks);
    }
    if (needsPowerRemove || needsPowerUpdate) {
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_7__.PowerUpdate)(tasks);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Full/Functions/CreateFullTemplate.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Full/Functions/CreateFullTemplate.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CreateFullTemplate)
/* harmony export */ });
/* harmony import */ var _FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../FullVoxelTemplate */ "../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");


function CreateFullTemplate(dataCursor, bounds, storeLight = false) {
    const { x: sx, y: sy, z: sz } = bounds.min;
    const { x: ex, y: ey, z: ez } = bounds.max;
    const template = _FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_0__.FullVoxelTemplate.CreateNew([ex - sx, ey - sy, ez - sz]);
    const index = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Flat3DIndex.GetXZYOrder();
    index.setBounds(template.bounds.x, template.bounds.y, template.bounds.z);
    for (let x = sx; x < ex; x++) {
        for (let y = sy; y < ey; y++) {
            for (let z = sz; z < ez; z++) {
                if (!dataCursor.inBounds(x, y, z))
                    continue;
                const voxel = dataCursor.getVoxel(x, y, z);
                if (!voxel)
                    continue;
                const vIndex = index.getIndexXYZ(x - sx, y - sy, z - sz);
                template.ids[vIndex] = voxel.ids[voxel._index];
                template.level[vIndex] = voxel.level[voxel._index];
                template.secondary[vIndex] = voxel.secondary[voxel._index];
                if (storeLight)
                    template.light[vIndex] = voxel.light[voxel._index];
            }
        }
    }
    return template;
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Functions/ExtrudeSelection.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Functions/ExtrudeSelection.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ExtrudeSelection: () => (/* binding */ ExtrudeSelection)
/* harmony export */ });
/* harmony import */ var _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Full/FullVoxelTemplate */ "../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js");

function ExtrudeSelection(cursor, selection, normal) {
    const size = selection.bounds.size;
    const template = new _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_0__.FullVoxelTemplate(_Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_0__.FullVoxelTemplate.CreateNew([size.x, size.y, size.z]));
    for (let x = selection.origin.x; x < selection.origin.x + size.x; x++) {
        for (let y = selection.origin.y; y < selection.origin.y + size.y; y++) {
            for (let z = selection.origin.z; z < selection.origin.z + size.z; z++) {
                if (selection.isSelected(x, y, z)) {
                    let nx = x;
                    let ny = y;
                    let nz = z;
                    const index = template.getIndex(x - selection.origin.x, y - selection.origin.y, z - selection.origin.z);
                    while (true) {
                        nx -= normal.x;
                        ny -= normal.y;
                        nz -= normal.z;
                        if (!selection.isSelected(nx, ny, nz)) {
                            const voxel = cursor.getVoxel(nx, ny, nz);
                            if (!voxel || voxel.isAir())
                                break;
                            template.ids[index] = voxel.ids[voxel._index];
                            template.level[index] = voxel.level[voxel._index];
                            template.secondary[index] = voxel.secondary[voxel._index];
                            break;
                        }
                        if (x < selection.origin.x || x >= selection.origin.x + size.x)
                            continue;
                        if (y < selection.origin.y || y >= selection.origin.y + size.y)
                            continue;
                        if (z < selection.origin.z || z >= selection.origin.z + size.z)
                            continue;
                        const nIndex = template.getIndex(nx - selection.origin.x, ny - selection.origin.y, nz - selection.origin.z);
                        if (!template.isAir(nIndex)) {
                            template.ids[index] = template.ids[nIndex];
                            template.level[index] = template.level[nIndex];
                            template.secondary[index] = template.secondary[nIndex];
                        }
                    }
                }
            }
        }
    }
    return template;
}


/***/ },

/***/ "../../packages/vlox/dist/Tools/Tasks/TasksTool.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Tools/Tasks/TasksTool.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LocationTaskToolTask: () => (/* binding */ LocationTaskToolTask),
/* harmony export */   TaskTool: () => (/* binding */ TaskTool),
/* harmony export */   TaskToolTask: () => (/* binding */ TaskToolTask)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Tasks/TasksIds.js */ "../../packages/vlox/dist/Tasks/TasksIds.js");
/* harmony import */ var _Util_LocationData__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/LocationData */ "../../packages/vlox/dist/Util/LocationData.js");



class TaskQueue {
    _task;
    _queue = [];
    constructor(_task) {
        this._task = _task;
    }
    add(data) {
        this._queue.push(data);
    }
    clear() {
        this._queue.length = 0;
    }
    run() {
        return new Promise((resolve) => {
            let waitingFor = 0;
            const onDone = () => {
                waitingFor--;
                if (waitingFor <= 0)
                    resolve(true);
            };
            while (this._queue.length) {
                const data = this._queue.shift();
                waitingFor++;
                this._task.run(data, null, onDone);
            }
        });
    }
}
class LocationTaskToolTask {
    id;
    _count = 0;
    _threads;
    constructor(id, threads) {
        this.id = id;
        if (threads instanceof _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Thread) {
            this._threads = [threads];
        }
        else {
            this._threads = [...threads.getThreads()];
        }
    }
    run(location, transfer, onDone, thread = this._threads[this._count]) {
        const view = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.createBinaryTask(16);
        (0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_2__.setLocationData)(view, location);
        thread.runBinaryTask(this.id, view, onDone);
        this._count++;
        if (this._count >= this._threads.length)
            this._count = 0;
    }
    runAsync(location) {
        return new Promise((resolve) => {
            this.run(location, null, resolve);
        });
    }
    createQueue() {
        return new TaskQueue(this);
    }
}
class TaskToolTask {
    id;
    _count = 0;
    _threads;
    constructor(id, threads) {
        this.id = id;
        if (threads instanceof _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Thread) {
            this._threads = [threads];
        }
        else {
            this._threads = [...threads.getThreads()];
        }
    }
    run(data, transfer, onDone) {
        const thread = this._threads[this._count];
        thread.runTask(this.id, data, transfer, onDone);
        this._count++;
        if (this._count >= this._threads.length)
            this._count = 0;
    }
    runAsync(data, transfer) {
        return new Promise((resolve) => {
            this.run(data, transfer, resolve);
        });
    }
    createQueue() {
        return new TaskQueue(this);
    }
}
class VoxelTasks {
    tool;
    paint;
    paintTemplate;
    paintPath;
    erase;
    eraseTemplate;
    eraseSelection;
    erasePath;
    constructor(tool) {
        this.tool = tool;
        this.paint = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.PaintVoxel, tool.generators);
        this.paintTemplate = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.PaintVoxelTemplate, tool.generators);
        this.paintPath = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.PaintVoxelPath, tool.generators);
        this.erase = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.EraseVoxel, tool.generators);
        this.eraseTemplate = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.EraseVoxelTemplate, tool.generators);
        this.eraseSelection = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.EraseVoxelSelection, tool.generators);
        this.erasePath = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.EraseVoxelPath, tool.generators);
    }
}
class BuildTask {
    tool;
    sectionSnapShot;
    section;
    sector;
    constructor(tool) {
        this.tool = tool;
        this.section = new LocationTaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.BuildSection, tool.meshers);
        this.sectionSnapShot = new TaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.BuildSectionSnapShot, tool.meshers);
        this.sector = new LocationTaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.BuildSector, tool.meshers);
    }
}
class SimulationTasks {
    tool;
    logic;
    propagation;
    constructor(tool) {
        this.tool = tool;
    }
}
class GenerationTasks {
    tool;
    propagation;
    generate;
    decorate;
    worldSun;
    constructor(tool) {
        this.tool = tool;
        this.propagation = new LocationTaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.WorldPropagation, tool.generators);
        this.generate = new LocationTaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.Generate, tool.generators);
        this.decorate = new LocationTaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.Decorate, tool.generators);
        this.worldSun = new LocationTaskToolTask(_Tasks_TasksIds_js__WEBPACK_IMPORTED_MODULE_1__.TasksIds.WorldSun, tool.generators);
    }
}
class TaskTool {
    meshers;
    generators;
    voxel;
    build;
    generation;
    simulation;
    constructor(meshers, generators) {
        this.meshers = meshers;
        this.generators = generators;
        this.voxel = new VoxelTasks(this);
        this.build = new BuildTask(this);
        this.generation = new GenerationTasks(this);
        this.simulation = new SimulationTasks(this);
    }
    getMesher() {
        if (this.meshers instanceof _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Thread)
            return this.meshers;
        return this.meshers.nextThread();
    }
    getGenerator() {
        if (this.generators instanceof _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Thread)
            return this.generators;
        return this.generators.nextThread();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Util/PriorityQueue.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Util/PriorityQueue.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PriorityQueue: () => (/* binding */ PriorityQueue)
/* harmony export */ });
class PriorityQueue {
    heap = [];
    parentIndex(index) {
        return Math.floor((index - 1) / 2);
    }
    leftChildIndex(index) {
        return 2 * index + 1;
    }
    rightChildIndex(index) {
        return 2 * index + 2;
    }
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }
    enqueue(item) {
        this.heap.push(item);
        this.heapifyUp();
    }
    dequeue() {
        if (this.heap.length === 0)
            return undefined;
        if (this.heap.length === 1)
            return this.heap.pop();
        const root = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();
        return root;
    }
    peek() {
        return this.heap[0];
    }
    heapifyUp() {
        let index = this.heap.length - 1;
        while (index > 0 &&
            this.heap[this.parentIndex(index)].priority > this.heap[index].priority) {
            this.swap(index, this.parentIndex(index));
            index = this.parentIndex(index);
        }
    }
    heapifyDown() {
        let index = 0;
        while (this.leftChildIndex(index) < this.heap.length) {
            let smallerChildIndex = this.leftChildIndex(index);
            if (this.rightChildIndex(index) < this.heap.length &&
                this.heap[this.rightChildIndex(index)].priority <
                    this.heap[smallerChildIndex].priority) {
                smallerChildIndex = this.rightChildIndex(index);
            }
            if (this.heap[index].priority <= this.heap[smallerChildIndex].priority) {
                break;
            }
            this.swap(index, smallerChildIndex);
            index = smallerChildIndex;
        }
    }
    isEmpty() {
        return this.heap.length === 0;
    }
    size() {
        return this.heap.length;
    }
}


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

/***/ "../../packages/vlox/dist/Voxels/Interaction/Functions/PickVoxel.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Interaction/Functions/PickVoxel.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PickVoxel)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _VoxelPickResult__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../VoxelPickResult */ "../../packages/vlox/dist/Voxels/Interaction/VoxelPickResult.js");
/* harmony import */ var _Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Math/UtilFunctions */ "../../packages/vlox/dist/Math/UtilFunctions.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");




const bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__.BoundingBox();
function PickVoxel(cursor, rayStart, rayDirection, rayLength) {
    const rayDir = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(...rayDirection);
    const rayOrigin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(...rayStart);
    const offset = cursor.volumePosition
        ? cursor.volumePosition
        : _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds.setMinMax(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Add(cursor.volumeBounds.min, offset), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Add(cursor.volumeBounds.max, offset));
    const invDir = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Divide(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(1, 1, 1), rayDir);
    const tDelta = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(Math.abs(invDir.x), Math.abs(invDir.y), Math.abs(invDir.z));
    const tEnter = bounds.rayIntersection(rayOrigin, rayDir);
    if (!isFinite(tEnter)) {
        return null;
    }
    let traveled = Math.max(tEnter - 0.5, 0.0);
    const pos = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Add(rayOrigin, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.MultiplyScalar(rayDir, traveled));
    const voxel = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FloorInPlace(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(pos));
    const step = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(rayDir.x >= 0.0 ? 1 : -1, rayDir.y >= 0.0 ? 1 : -1, rayDir.z >= 0.0 ? 1 : -1);
    const tMax = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create((rayDir.x >= 0 ? voxel.x + 1 - pos.x : pos.x - voxel.x) * tDelta.x +
        traveled, (rayDir.y >= 0 ? voxel.y + 1 - pos.y : pos.y - voxel.y) * tDelta.y +
        traveled, (rayDir.z >= 0 ? voxel.z + 1 - pos.z : pos.z - voxel.z) * tDelta.z +
        traveled);
    const normal = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    const maxDist = rayLength;
    while (true) {
        let cursorX = voxel.x;
        let cursorY = voxel.y;
        let cursorZ = voxel.z;
        if (cursor.inBounds(cursorX, cursorY, cursorZ)) {
            const voxel = cursor.getVoxel(cursorX, cursorY, cursorZ);
            if (voxel && voxel.isRenderable()) {
                const urd = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray((0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_2__.closestUnitNormal)(rayDir));
                const n = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(normal);
                const pos = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(cursorX, cursorY, cursorZ);
                const un = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray((0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_2__.closestUnitNormal)(n));
                // Compute delta: fractional position on the intersected face
                let delta = 0;
                if (n.x !== 0 || n.y !== 0 || n.z !== 0) {
                    const hitPoint = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Add(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(rayOrigin), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.MultiplyScalar(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(rayDir), traveled));
                    if (n.x !== 0) {
                        delta = hitPoint.y - Math.floor(hitPoint.y);
                    }
                    else if (n.y !== 0) {
                        delta = hitPoint.z - Math.floor(hitPoint.z);
                    }
                    else {
                        delta = hitPoint.y - Math.floor(hitPoint.y);
                    }
                }
                return new _VoxelPickResult__WEBPACK_IMPORTED_MODULE_1__.VoxelPickResult(rayOrigin, rayDir, rayLength, voxel.getRaw(), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(pos), n, traveled, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Add(pos, normal), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray((0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_2__.closestUnitNormal)(rayDir)), (0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_2__.closestVoxelFace)(urd), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray((0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_2__.closestUnitNormal)(n)), (0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_2__.closestVoxelFace)(un), delta);
            }
        }
        if (tMax.x < tMax.y && tMax.x < tMax.z) {
            traveled = tMax.x;
            tMax.x += tDelta.x;
            voxel.x += step.x;
            normal.x = -step.x;
            normal.y = 0;
            normal.z = 0;
        }
        else if (tMax.y < tMax.z) {
            traveled = tMax.y;
            tMax.y += tDelta.y;
            voxel.y += step.y;
            normal.x = 0;
            normal.y = -step.y;
            normal.z = 0;
        }
        else {
            traveled = tMax.z;
            tMax.z += tDelta.z;
            voxel.z += step.z;
            normal.x = 0;
            normal.y = 0;
            normal.z = -step.z;
        }
        if (traveled > maxDist) {
            break;
        }
    }
    return null;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Interaction/Functions/PickVoxelWorld.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Interaction/Functions/PickVoxelWorld.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PickVoxelWorld)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _PickVoxel__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./PickVoxel */ "../../packages/vlox/dist/Voxels/Interaction/Functions/PickVoxel.js");
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _World_Cursor_SectorCursor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../World/Cursor/SectorCursor */ "../../packages/vlox/dist/World/Cursor/SectorCursor.js");





/**# PickVoxelWorld
 * Will pick the voxel world and make sure each sector is available before picking it.
 *
 * Useful if the engine is not using shared memory.
 */
async function PickVoxelWorld(cursor, rayStart, rayDirection, rayLength) {
    let t = 0;
    const d = 4;
    const rayDir = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(...rayDirection);
    const rayPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    const visited = new Set();
    const sectorCursor = new _World_Cursor_SectorCursor__WEBPACK_IMPORTED_MODULE_4__.SectorCursor();
    while (t < rayLength) {
        rayPosition.x = rayStart[0] + t * rayDir.x;
        rayPosition.y = rayStart[1] + t * rayDir.y;
        rayPosition.z = rayStart[2] + t * rayDir.z;
        t += d;
        const { x, y, z } = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.transformPosition(rayPosition);
        if (!_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.inBounds(x, y, z))
            continue;
        const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__.WorldRegister.sectors.get(cursor.dimension, x, y, z);
        if (!sector)
            continue;
        if (visited.has(sector))
            continue;
        visited.add(sector);
        await sector.waitTillCheckedIn();
        sectorCursor.loadSector(cursor.dimension, x, y, z);
        const result = (0,_PickVoxel__WEBPACK_IMPORTED_MODULE_1__["default"])(sectorCursor, rayStart, rayDirection, rayLength);
        if (result !== null)
            return result;
    }
    return null;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Interaction/VoxelPickResult.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Interaction/VoxelPickResult.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelPickResult: () => (/* binding */ VoxelPickResult)
/* harmony export */ });
/* harmony import */ var _Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Voxels/Cursor/VoxelCursor */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js");

class VoxelPickResult {
    rayOrigin;
    rayDirection;
    rayLength;
    voxelData;
    position;
    normal;
    distance;
    normalPosition;
    unitRayDirection;
    unitRayVoxelFace;
    unitNormal;
    unitNormalFace;
    delta;
    voxel;
    static FromJSON(data) {
        return new VoxelPickResult(data.rayOrigin, data.rayDirection, data.rayLength, data.voxelData, data.position, data.normal, data.distance, data.normalPosition, data.unitRayDirection, data.unitRayVoxelFace, data.unitNormal, data.unitNormalFace, data.delta);
    }
    constructor(rayOrigin, rayDirection, rayLength, voxelData, position, normal, distance, normalPosition, unitRayDirection, unitRayVoxelFace, unitNormal, unitNormalFace, delta) {
        this.rayOrigin = rayOrigin;
        this.rayDirection = rayDirection;
        this.rayLength = rayLength;
        this.voxelData = voxelData;
        this.position = position;
        this.normal = normal;
        this.distance = distance;
        this.normalPosition = normalPosition;
        this.unitRayDirection = unitRayDirection;
        this.unitRayVoxelFace = unitRayVoxelFace;
        this.unitNormal = unitNormal;
        this.unitNormalFace = unitNormalFace;
        this.delta = delta;
        this.voxel = new _Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_0__.VoxelCursor();
        this.voxel.setRaw(voxelData);
        this.voxel.loadIn();
    }
    clone() {
        return VoxelPickResult.FromJSON(this.toJSON());
    }
    toJSON() {
        return {
            rayOrigin: { ...this.rayOrigin },
            rayDirection: { ...this.rayDirection },
            rayLength: this.rayLength,
            position: { ...this.position },
            normal: { ...this.normal },
            distance: this.distance,
            normalPosition: { ...this.normalPosition },
            unitRayDirection: { ...this.unitRayDirection },
            unitRayVoxelFace: this.unitRayVoxelFace,
            unitNormal: { ...this.unitNormal },
            unitNormalFace: this.unitNormalFace,
            voxelData: [...this.voxelData],
            delta: this.delta,
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/InitTasks.js"
/*!***************************************************!*\
  !*** ../../packages/vlox/dist/World/InitTasks.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Lock_WorldLock_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Lock/WorldLock.js */ "../../packages/vlox/dist/World/Lock/WorldLock.js");
/* harmony import */ var _Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Types/WorldDataSyncIds.js */ "../../packages/vlox/dist/World/Types/WorldDataSyncIds.js");
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _SnapShot_SnapShots_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./SnapShot/SnapShots.js */ "../../packages/vlox/dist/World/SnapShot/SnapShots.js");

//data






/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__({ threads, worldStorage, }) {
    _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.setSecotrBufferPool(true);
    const loadInMap = new Map();
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("cache-snap-shot", (data) => {
        const snapShot = _SnapShot_SnapShots_js__WEBPACK_IMPORTED_MODULE_6__.SnapShots._pendingCache.pop();
        snapShot.restore(data);
        _SnapShot_SnapShots_js__WEBPACK_IMPORTED_MODULE_6__.SnapShots._readyCache.push(snapShot);
    });
    //normal array buffers only
    if (!_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.memoryAndCPU.useSharedMemory) {
        _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_4__.WorldDataSyncIds.CheckInSector, async (data) => {
            const sector = _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.get(...data[0]);
            if (!sector) {
                console.warn("Tried checking in sector that is not loaded in world", data);
                return;
            }
            sector.setBuffer(data[1]);
            sector.setCheckedOut(false);
        });
    }
    //shared memeory only
    if (_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.memoryAndCPU.useSharedMemory) {
        /*
    [sectors]
    */
        _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister._hooks.sectors.onNew = (location, sector) => {
            for (const thread of threads) {
                thread.runTask(_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_4__.WorldDataSyncIds.SyncSector, [location, sector.buffer]);
            }
        };
        _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister._hooks.sectors.onRemove = (location) => {
            for (const thread of threads) {
                thread.runTask(_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_4__.WorldDataSyncIds.UnSyncSector, location);
            }
        };
        /*
    [dimensions]
    */
        _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister._hooks.dimension.onNew = (data) => {
            for (const thread of threads) {
                thread.runTask(_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_4__.WorldDataSyncIds.SyncDimension, data);
            }
        };
    }
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("add-sector", async (location) => {
        const sector = _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.get(location[0], location[1], location[2], location[3]);
        if (sector) {
            if (_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.memoryAndCPU.useSharedMemory) {
                for (const thread of threads) {
                    thread.runTask(_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_4__.WorldDataSyncIds.SyncSector, [location, sector]);
                }
            }
            return;
        }
        if (!sector && !worldStorage) {
            _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.new(location[0], location[1], location[2], location[3]);
        }
        if (worldStorage) {
            const sectorPos = _WorldSpaces_js__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.getPosition(location[1], location[2], location[3]);
            const sectorLocation = [
                location[0],
                sectorPos.x,
                sectorPos.y,
                sectorPos.z,
            ];
            const sectorId = sectorLocation.toString();
            if (loadInMap.has(sectorId))
                return;
            loadInMap.set(sectorId, true);
            const success = await worldStorage.loadSector(sectorLocation);
            loadInMap.delete(sectorId);
            if (!success) {
                _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.new(sectorLocation[0], sectorLocation[1], sectorLocation[2], sectorLocation[3]);
            }
            return;
        }
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("world-alloc", async (data) => {
        await _Lock_WorldLock_js__WEBPACK_IMPORTED_MODULE_3__.WorldLock.addLock(data);
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("world-dealloc", async (data) => {
        await _Lock_WorldLock_js__WEBPACK_IMPORTED_MODULE_3__.WorldLock.removeLock(data);
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("load-sector", ([location, sector]) => {
        _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.add(location[0], location[1], location[2], location[3], sector);
        if (_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.memoryAndCPU.useSharedMemory) {
            for (const thread of threads) {
                thread.runTask(_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_4__.WorldDataSyncIds.SyncSector, [location, sector]);
            }
        }
        return [true];
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("clear-all", () => {
        _WorldRegister_js__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.clearAll();
    });
}


/***/ },

/***/ "../../packages/vlox/dist/World/Lock/Function/LockSectors.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/World/Lock/Function/LockSectors.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ LockSectors)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _WorldRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");



async function LockSectors(dimension, bounds) {
    const { min, max } = bounds.getMinMax();
    const { x: sx, y: sy, z: sz, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(min.x, min.y, min.z, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create());
    const { x: ex, y: ey, z: ez, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(max.x, max.y, max.z, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create());
    const { x: sectorSizeX, y: sectorSizeY, z: sectorSizeZ, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds;
    const waitingToLockSectors = [];
    for (let x = sx - sectorSizeX; x < ex + sectorSizeX; x += sectorSizeX) {
        for (let z = sz - sectorSizeZ; z < ez + sectorSizeZ; z += sectorSizeZ) {
            for (let y = sy - sectorSizeY; y < ey + sectorSizeY; y += sectorSizeY) {
                const sector = _WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.get(dimension, x, y, z);
                if (!sector)
                    continue;
                if (sector.isCheckedOut()) {
                    waitingToLockSectors.push(sector);
                    continue;
                }
                sector.setLocked(true);
            }
        }
    }
    const proms = [];
    for (const _ of waitingToLockSectors) {
        proms.push(_.waitTillCheckedIn());
    }
    await Promise.all(proms);
    for (const sector of waitingToLockSectors) {
        sector.setLocked(true);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Lock/Function/UnLockSectors.js"
/*!*********************************************************************!*\
  !*** ../../packages/vlox/dist/World/Lock/Function/UnLockSectors.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ UnLockSectors)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _WorldRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");



async function UnLockSectors(dimension, bounds) {
    const { min, max } = bounds.getMinMax();
    const { x: sx, y: sy, z: sz, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(min.x, min.y, min.z, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create());
    const { x: ex, y: ey, z: ez, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(max.x, max.y, max.z, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create());
    const { x: sectorSizeX, y: sectorSizeY, z: sectorSizeZ, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds;
    const waitingToLockSectors = [];
    for (let x = sx - sectorSizeX; x < ex + sectorSizeX; x += sectorSizeX) {
        for (let z = sz - sectorSizeZ; z < ez + sectorSizeZ; z += sectorSizeZ) {
            for (let y = sy - sectorSizeY; y < ey + sectorSizeY; y += sectorSizeY) {
                const sector = _WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.get(dimension, x, y, z);
                if (!sector)
                    continue;
                if (sector.isCheckedOut()) {
                    waitingToLockSectors.push(sector);
                    continue;
                }
                sector.setLocked(false);
            }
        }
    }
    const proms = [];
    for (const _ of waitingToLockSectors) {
        proms.push(_.waitTillCheckedIn());
    }
    await Promise.all(proms);
    for (const sector of waitingToLockSectors) {
        sector.setLocked(false);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Lock/WorldLock.js"
/*!********************************************************!*\
  !*** ../../packages/vlox/dist/World/Lock/WorldLock.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldLock: () => (/* binding */ WorldLock)
/* harmony export */ });
/* harmony import */ var _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../World/WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");


class WorldLock {
    static locks = new Map();
    static _loadMap = new Map();
    static worldStorage = null;
    static addLock(taskData) {
        return new Promise(async (resolve) => {
            this.locks.set(taskData.toString(), taskData);
            const [dim, [ssx, ssy, ssz], [esx, esy, esz]] = taskData;
            const { x: sx, y: sy, z: sz, } = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(ssx, ssy, ssz);
            const { x: ex, y: ey, z: ez, } = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(esx, esy, esz);
            const run = async () => {
                let allFound = true;
                for (let y = sy; y < ey + _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y; y += _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y) {
                    for (let x = sx; x <= ex; x += _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.x) {
                        for (let z = sz; z <= ez; z += _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.z) {
                            const sectorPos = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(x, y, z);
                            const location = [
                                taskData[0],
                                sectorPos.x,
                                sectorPos.y,
                                sectorPos.z,
                            ];
                            location[0] = dim;
                            if (_World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(location[0], location[1], location[2], location[3]))
                                continue;
                            allFound = false;
                            const key = location.toString();
                            if (this._loadMap.has(key))
                                continue;
                            this._loadMap.set(key, true);
                            let success = false;
                            if (!this.worldStorage) {
                                if (_World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(location[0], location[1], location[2], location[3])) {
                                    success = true;
                                }
                            }
                            else {
                                success = await this.worldStorage.loadSector(location);
                            }
                            this._loadMap.delete(key);
                            if (_World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(location[0], location[1], location[2], location[3]))
                                return;
                            if (!success) {
                                _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.new(location[0], location[1], location[2], location[3]);
                            }
                        }
                    }
                }
                return allFound;
            };
            const didRun = await run();
            if (didRun)
                return resolve(true);
            const readyCheck = async () => {
                const didRun = await run();
                if (didRun) {
                    resolve(true);
                    return;
                }
                setTimeout(readyCheck, 10);
            };
            readyCheck();
        });
    }
    static removeLock(data) {
        this.locks.delete(data.toString());
    }
    static isLocked(sdim, x, y, z) {
        if (!this.locks.size)
            return false;
        let locked = false;
        for (const [key, [dim, [sx, sy, sz], [ex, ey, ez]]] of this.locks) {
            if (dim != sdim)
                continue;
            if (x >= sx && y >= sy && z >= sz && x <= ex && y <= ey && z <= ez)
                continue;
            locked = true;
            break;
        }
        return locked;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Sector/index.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/World/Sector/index.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Sector: () => (/* reexport safe */ _Sector__WEBPACK_IMPORTED_MODULE_0__.Sector)
/* harmony export */ });
/* harmony import */ var _Sector__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Sector */ "../../packages/vlox/dist/World/Sector/Sector.js");



/***/ },

/***/ "../../packages/vlox/dist/World/SnapShot/SectionSnapShot.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/World/SnapShot/SectionSnapShot.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionSnapShot: () => (/* binding */ SectionSnapShot)
/* harmony export */ });
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Section_Section__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Section/Section */ "../../packages/vlox/dist/World/Section/Section.js");
/* harmony import */ var _WorldRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");



class SectionSnapShot {
    sections = [];
    location = [0, 0, 0, 0];
    _buffers = [];
    _used = [];
    _sectionSizeX = 0;
    _sectionSizeY = 0;
    _sectionSizeZ = 0;
    constructor() {
        const totalSections = 27;
        for (let i = 0; i < totalSections; i++) {
            const buffer = new ArrayBuffer(_Section_Section__WEBPACK_IMPORTED_MODULE_1__.Section.GetBufferSize());
            this.sections.push(new Uint8Array(buffer));
            this._buffers.push(buffer);
            this._used[i] = false;
        }
        this._updateSizes();
    }
    _updateSizes() {
        this._sectionSizeX = _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x;
        this._sectionSizeY = _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y;
        this._sectionSizeZ = _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z;
    }
    reset() {
        const totalSections = 27;
        this.sections.length = 0;
        this._buffers.length = 0;
        this._used.length = 0;
        for (let i = 0; i < totalSections; i++) {
            const buffer = new ArrayBuffer(_Section_Section__WEBPACK_IMPORTED_MODULE_1__.Section.GetBufferSize());
            this.sections.push(new Uint8Array(buffer));
            this._buffers.push(buffer);
            this._used[i] = false;
        }
        this._isTransfered = false;
        this._updateSizes();
    }
    setLocation(dimension, x, y, z) {
        this.location[0] = dimension;
        this.location[1] = x;
        this.location[2] = y;
        this.location[3] = z;
    }
    storeSnapShot() {
        // Guard: reallocate any section buffer whose size doesn't match the current
        // WorldSpaces configuration. This handles two failure modes:
        //   1. Snapshot was constructed/cached before WorldSpaces was fully configured
        //      (buffer too small → set() throws RangeError).
        //   2. Buffer was neutered after an ArrayBuffer transfer and was never properly
        //      restored (byteLength === 0 → set() throws TypeError).
        const expectedSize = _Section_Section__WEBPACK_IMPORTED_MODULE_1__.Section.GetBufferSize();
        for (let i = 0; i < this.sections.length; i++) {
            if (this.sections[i].byteLength !== expectedSize) {
                const buf = new ArrayBuffer(expectedSize);
                this._buffers[i] = buf;
                this.sections[i] = new Uint8Array(buf);
            }
        }
        this._updateSizes();
        const sizeX = this._sectionSizeX;
        const sizeY = this._sectionSizeY;
        const sizeZ = this._sectionSizeZ;
        const dim = this.location[0];
        const ox = this.location[1];
        const oy = this.location[2];
        const oz = this.location[3];
        const sections = this.sections;
        const used = this._used;
        const world = _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.world;
        const sectorReg = _WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors;
        let index = 0;
        for (let z = 0; z < 3; z++) {
            const wz = oz + (z - 1) * sizeZ;
            for (let y = 0; y < 3; y++) {
                const wy = oy + (y - 1) * sizeY;
                for (let x = 0; x < 3; x++) {
                    const wx = ox + (x - 1) * sizeX;
                    const i = index++;
                    const snapShotSection = sections[i];
                    const beenUsed = used[i];
                    if (!world.inBounds(wx, wy, wz)) {
                        if (beenUsed)
                            snapShotSection.fill(0);
                        used[i] = false;
                        continue;
                    }
                    const sector = sectorReg.get(dim, wx, wy, wz);
                    if (!sector) {
                        if (beenUsed)
                            snapShotSection.fill(0);
                        used[i] = false;
                        continue;
                    }
                    used[i] = true;
                    const sectionView = sector.getSection(wx, wy, wz).view;
                    // Guard: source sector buffer may be detached when using non-shared
                    // memory (ArrayBuffer gets neutered after worker transfer).
                    if (sectionView.buffer.byteLength === 0) {
                        snapShotSection.fill(0);
                        used[i] = false;
                        continue;
                    }
                    snapShotSection.set(sectionView);
                }
            }
        }
    }
    _isTransfered = false;
    isTransfered() {
        return this._isTransfered;
    }
    transfer() {
        this._isTransfered = true;
        return [
            {
                location: this.location,
                sections: this.sections,
                used: this._used,
            },
            this._buffers,
        ];
    }
    restore(data) {
        this.sections = data.sections;
        this.location = data.location;
        this._used = data.used;
        this._isTransfered = false;
        for (let i = 0; i < this.sections.length; i++) {
            this._buffers[i] = this.sections[i].buffer;
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/SnapShot/SnapShots.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/World/SnapShot/SnapShots.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SnapShots: () => (/* binding */ SnapShots)
/* harmony export */ });
/* harmony import */ var _SectionSnapShot__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SectionSnapShot */ "../../packages/vlox/dist/World/SnapShot/SectionSnapShot.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");




class SnapShots {
    static _readyCache = [];
    static _pendingCache = [];
    static bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    static getSnapShotBounds(x, y, z) {
        this.bounds.setMinMax(_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.transformPosition(_amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Subtract({ x, y, z }, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds)), _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.transformPosition(_amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Add({ x, y, z }, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds)));
        return this.bounds;
    }
    static createSnapShot(dimension, x, y, z) {
        let snapShot = this._readyCache.length
            ? this._readyCache.pop()
            : new _SectionSnapShot__WEBPACK_IMPORTED_MODULE_0__.SectionSnapShot();
        if (snapShot.isTransfered()) {
            snapShot.reset();
        }
        snapShot.setLocation(dimension, x, y, z);
        snapShot.storeSnapShot();
        return snapShot;
    }
    static transferSnapShot(snapShot) {
        this._pendingCache.push(snapShot);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Dimensions/DimensionSegment.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Dimensions/DimensionSegment.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DimensionSegment: () => (/* binding */ DimensionSegment)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Tasks_TaskSegment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Tasks/TaskSegment */ "../../packages/vlox/dist/WorldSimulation/Tasks/TaskSegment.js");
/* harmony import */ var _SimulationSector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./SimulationSector */ "../../packages/vlox/dist/WorldSimulation/Dimensions/SimulationSector.js");
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _DimensionSimulation__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./DimensionSimulation */ "../../packages/vlox/dist/WorldSimulation/Dimensions/DimensionSimulation.js");
/* harmony import */ var _Tools_SimulationBrush__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Tools/SimulationBrush */ "../../packages/vlox/dist/WorldSimulation/Tools/SimulationBrush.js");






const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
class ActiveSectors {
    dimension;
    _sectors = [];
    _map = new Map();
    constructor(dimension) {
        this.dimension = dimension;
    }
    add(x, y, z) {
        _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.getPosition(x, y, z, tempPosition);
        const key = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.hash.hashVec3(tempPosition);
        if (this._map.has(key))
            return false;
        const newSector = new _SimulationSector__WEBPACK_IMPORTED_MODULE_2__.SimulationSector(this.dimension);
        newSector.position[0] = tempPosition.x;
        newSector.position[1] = tempPosition.y;
        newSector.position[2] = tempPosition.z;
        this._sectors.push(newSector);
        this._map.set(key, newSector);
    }
    clearAll() {
        this._sectors = [];
        this._map.clear();
    }
    get(x, y, z) {
        const key = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.hash.hashVec3(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.getPosition(x, y, z, tempPosition));
        if (!this._map.has(key))
            return null;
        return this._map.get(key);
    }
    remove(x, y, z) {
        const key = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.hash.hashVec3(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.getPosition(x, y, z, tempPosition));
        if (!this._map.has(key))
            return false;
        for (let i = 0; i < this._sectors.length; i++) {
            if (this._sectors[i])
                this._sectors.splice(i, 1);
        }
    }
}
class DimensionSegment {
    id;
    taskTool;
    tick = 0;
    tasks = new Map();
    activeSectors = new ActiveSectors(this);
    generators = [];
    simulation = new _DimensionSimulation__WEBPACK_IMPORTED_MODULE_4__.DimensionSimulation(this);
    _updatePosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    constructor(id, taskTool) {
        this.id = id;
        this.taskTool = taskTool;
    }
    getBrush() {
        return new _Tools_SimulationBrush__WEBPACK_IMPORTED_MODULE_5__.SimulationBrush(this);
    }
    incrementTick() {
        this.tick++;
    }
    getTick() {
        return this.tick;
    }
    addGenerator(generator) {
        this.generators.push(generator);
    }
    removeGenerator(generator) {
        for (let i = 0; i < this.generators.length; i++) {
            if (this.generators[i] == generator)
                this.generators.splice(i, 1);
        }
    }
    getUpdatePosition() {
        const numGenerators = this.generators.length;
        if (numGenerators === 0) {
            this._updatePosition.x = 0;
            this._updatePosition.y = 0;
            this._updatePosition.z = 0;
            return this._updatePosition;
        }
        if (numGenerators === 1) {
            this._updatePosition.x = this.generators[0].position.x;
            this._updatePosition.y = this.generators[0].position.y;
            this._updatePosition.z = this.generators[0].position.z;
            return this._updatePosition;
        }
        let sumX = 0, sumY = 0, sumZ = 0;
        for (let i = 0; i < numGenerators; i++) {
            sumX += this.generators[i].position.x;
            sumY += this.generators[i].position.y;
            sumZ += this.generators[i].position.z;
        }
        this._updatePosition.x = sumX / numGenerators;
        this._updatePosition.y = sumY / numGenerators;
        this._updatePosition.z = sumZ / numGenerators;
        return this._updatePosition;
    }
    addTask(id, generationTask) {
        this.tasks.set(id, new _Tasks_TaskSegment__WEBPACK_IMPORTED_MODULE_1__.TaskSegment(this, generationTask));
    }
    getTask(id) {
        const task = this.tasks.get(id);
        if (!task)
            throw new Error(`Task with id [${id}] not registered in dimension segment ${this.id}`);
        return task;
    }
    clearAllTasks() {
        for (const [key, task] of this.tasks) {
            task.clearAll();
        }
    }
    clearAll() {
        this.activeSectors.clearAll();
        this.clearAllTasks();
    }
    logTasks() {
        const tasks = [];
        for (const [key, task] of this.tasks) {
            tasks.push(`${key} | ${task.waitingFor}`);
        }
        return tasks.join("\n");
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Dimensions/DimensionSimulation.js"
/*!**********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Dimensions/DimensionSimulation.js ***!
  \**********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DimensionSimulation: () => (/* binding */ DimensionSimulation)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../World/Cursor/WorldCursor */ "../../packages/vlox/dist/World/Cursor/WorldCursor.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Voxels_Ticks_VoxelTickUpdate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Voxels/Ticks/VoxelTickUpdate */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdate.js");
/* harmony import */ var _Util_PriorityQueue__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Util/PriorityQueue */ "../../packages/vlox/dist/Util/PriorityQueue.js");
/* harmony import */ var _Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Hydrology/HydrologyDebugMetrics */ "../../packages/vlox/dist/WorldSimulation/Hydrology/HydrologyDebugMetrics.js");







const NegativeInfinityVec3 = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(-Infinity, -Infinity, -Infinity);
const InfinityVec3 = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(Infinity, Infinity, Infinity);
const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
class UpdatedBounds {
    displayMin = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Clone(InfinityVec3);
    displayMax = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Clone(NegativeInfinityVec3);
    dimension = 0;
    start(dimension) {
        this.dimension = dimension || 0;
        _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Copy(this.displayMin, InfinityVec3);
        _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Copy(this.displayMax, NegativeInfinityVec3);
    }
    updateDisplay(x, y, z) {
        if (x < this.displayMin.x)
            this.displayMin.x = x;
        if (y < this.displayMin.y)
            this.displayMin.y = y;
        if (z < this.displayMin.z)
            this.displayMin.z = z;
        if (x > this.displayMax.x)
            this.displayMax.x = x;
        if (y > this.displayMax.y)
            this.displayMax.y = y;
        if (z > this.displayMax.z)
            this.displayMax.z = z;
    }
    markDisplayDirty() {
        if (this.displayMax.x == -Infinity ||
            this.displayMax.y == -Infinity ||
            this.displayMax.z == -Infinity)
            return false;
        if (this.displayMin.x == Infinity ||
            this.displayMin.y == Infinity ||
            this.displayMin.z == Infinity)
            return false;
        const minSectionPos = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.getPosition(this.displayMin.x - 1, this.displayMin.y - 1, this.displayMin.z - 1, tempPosition);
        const minX = minSectionPos.x;
        const minY = minSectionPos.y;
        const minZ = minSectionPos.z;
        const maxSectionPos = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.getPosition(this.displayMax.x + 1, this.displayMax.y + 1, this.displayMax.z + 1, tempPosition);
        const maxX = maxSectionPos.x;
        const maxY = maxSectionPos.y;
        const maxZ = maxSectionPos.z;
        for (let x = minX; x <= maxX; x += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x) {
            for (let z = minZ; z <= maxZ; z += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z) {
                for (let y = minY; y <= maxY; y += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y) {
                    if (!_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.world.inBounds(x, y, z))
                        continue;
                    const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.get(this.dimension, x, y, z);
                    if (!sector)
                        continue;
                    const section = sector.getSection(x, y, z);
                    if (!section.canRender())
                        continue;
                    section.incrementTick(section._Ticks.displayDirty);
                }
            }
        }
        return true;
    }
}
class DimensionSimulation {
    dimension;
    cursor = new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor();
    nDataCursor = new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor();
    sDataCursor = new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor();
    tickCursor = {
        [0 /* VoxelFaces.Up */]: new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor(),
        [1 /* VoxelFaces.Down */]: new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor(),
        [2 /* VoxelFaces.North */]: new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor(),
        [3 /* VoxelFaces.South */]: new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor(),
        [4 /* VoxelFaces.East */]: new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor(),
        [5 /* VoxelFaces.West */]: new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_1__.WorldCursor(),
    };
    bounds = new UpdatedBounds();
    brush;
    updateQueue = new _Util_PriorityQueue__WEBPACK_IMPORTED_MODULE_5__.PriorityQueue();
    constructor(dimension) {
        this.dimension = dimension;
        this.brush = dimension.getBrush();
    }
    setOrigin(x, y, z) {
        this.cursor.setFocalPoint(this.dimension.id, x, y, z);
        this.nDataCursor.setFocalPoint(this.dimension.id, x, y, z);
        this.sDataCursor.setFocalPoint(this.dimension.id, x, y, z);
    }
    getVoxelForUpdate(x, y, z) {
        const voxel = this.cursor.getVoxel(x, y, z);
        if (!voxel)
            throw new Error(`Tried to run tick update on voxel that does not exist at [${x} ${y} ${z}]`);
        return voxel;
    }
    scheduleUpdate(type, x, y, z, delay, data = null) {
        if (type === "dve_liquid") {
            (0,_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_6__.recordHydrologyLiquidSchedule)();
        }
        const active = this.dimension.activeSectors.get(x, y, z);
        if (!active)
            throw new Error(`Tried to schedule a voxel update on a non loaded active sector`);
        const update = new _Voxels_Ticks_VoxelTickUpdate__WEBPACK_IMPORTED_MODULE_4__.VoxelTickUpdate(type, x, y, z, data);
        active.tickQueue.addTick(update, delay);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Dimensions/Generator.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Dimensions/Generator.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Generator: () => (/* binding */ Generator)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Shapes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Shapes */ "../../libs/amodx/math/dist/Shapes/index.js");
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");



class Generator {
    position;
    _dimension = 0;
    _building = true;
    _generating = true;
    _isNew = true;
    _dirty = true;
    _waitingForCull = false;
    _cullTime = 0;
    _culling = true;
    _cachedPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    _sectorPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    _genCircle = new _amodx_math_Shapes__WEBPACK_IMPORTED_MODULE_1__.Circle({ x: 0, y: 0 }, 0);
    _tickCircle = new _amodx_math_Shapes__WEBPACK_IMPORTED_MODULE_1__.Circle({ x: 0, y: 0 }, 0);
    _renderCircle = new _amodx_math_Shapes__WEBPACK_IMPORTED_MODULE_1__.Circle({ x: 0, y: 0 }, 0);
    _maxCircle = new _amodx_math_Shapes__WEBPACK_IMPORTED_MODULE_1__.Circle({ x: 0, y: 0 }, 10);
    constructor(data) {
        this._dimension = data.dimension;
        this.position = data.position;
        this._building =
            typeof data.building !== "undefined" ? data.building : true;
        this._culling = typeof data.culling !== "undefined" ? data.culling : true;
        this._renderCircle.radius = data.renderRadius;
        this._genCircle.radius = data.generationRadius;
        this._tickCircle.radius = data.generationRadius;
        this._maxCircle.radius = data.maxRadius;
    }
    update() {
        this._dirty = false;
        _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getPosition(this.position.x, 0, this.position.z, this._sectorPosition);
        if (!_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this._sectorPosition, this._cachedPosition)) {
            this._dirty = true;
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this._cachedPosition, this._sectorPosition);
        }
        this._renderCircle.center.x = this._sectorPosition.x;
        this._renderCircle.center.y = this._sectorPosition.z;
        this._genCircle.center.x = this._sectorPosition.x;
        this._genCircle.center.y = this._sectorPosition.z;
        this._tickCircle.center.x = this._sectorPosition.x;
        this._tickCircle.center.y = this._sectorPosition.z;
        this._maxCircle.center.x = this._sectorPosition.x;
        this._maxCircle.center.y = this._sectorPosition.z;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Dimensions/SectorState.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Dimensions/SectorState.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectorState: () => (/* binding */ SectorState)
/* harmony export */ });
/* harmony import */ var _World_Sector__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/Sector */ "../../packages/vlox/dist/World/Sector/index.js");

class SectorState {
    simSector;
    isLoaded = true;
    isGenerated = true;
    genAlldone = true;
    allLoaded = true;
    nWorldGenAllDone = true;
    nDecorAllDone = true;
    nSunAllDone = true;
    nPropagtionAllDone = true;
    constructor(simSector) {
        this.simSector = simSector;
    }
    resset() {
        this.isLoaded = true;
        this.isGenerated = true;
        this.genAlldone = true;
        this.allLoaded = true;
        this.nWorldGenAllDone = true;
        this.nDecorAllDone = true;
        this.nSunAllDone = true;
        this.nPropagtionAllDone = true;
    }
    update() {
        if (!this.simSector.sector)
            throw new Error(`Sector must be set`);
        const state = this;
        state.resset();
        for (const simSector of this.simSector.neighbors) {
            const sector = simSector.sector;
            if (!sector || sector.isCheckedOut()) {
                state.genAlldone = false;
                state.nWorldGenAllDone = false;
                state.nPropagtionAllDone = false;
                state.nSunAllDone = false;
                state.nDecorAllDone = false;
                state.allLoaded = false;
                break;
            }
            if (!sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldGenDone)) {
                state.nWorldGenAllDone = false;
            }
            if (!sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldDecorDone)) {
                state.nDecorAllDone = false;
            }
            if (!sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldSunDone)) {
                state.nSunAllDone = false;
            }
            if (!sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_0__.Sector.FlagIds.isWorldPropagationDone)) {
                state.nPropagtionAllDone = false;
            }
        }
        return this;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Dimensions/SimulationSector.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Dimensions/SimulationSector.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SimulationSector: () => (/* binding */ SimulationSector)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _SectorState__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./SectorState */ "../../packages/vlox/dist/WorldSimulation/Dimensions/SectorState.js");
/* harmony import */ var _World_Sector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/Sector */ "../../packages/vlox/dist/World/Sector/index.js");
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Internal/WorldSimulationTasks */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTasks.js");
/* harmony import */ var _Tick_TickQueue__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Tick/TickQueue */ "../../packages/vlox/dist/WorldSimulation/Tick/TickQueue.js");
/* harmony import */ var _Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Voxels/Behaviors */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/index.js");
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _World_Types_WorldDataSyncIds__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../World/Types/WorldDataSyncIds */ "../../packages/vlox/dist/World/Types/WorldDataSyncIds.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _World_Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../World/Cursor/SectionCursor */ "../../packages/vlox/dist/World/Cursor/SectionCursor.js");












const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
class SimulationSector {
    dimension;
    position = [0, 0, 0];
    renderering = false;
    generating = false;
    ticking = false;
    state = new _SectorState__WEBPACK_IMPORTED_MODULE_1__.SectorState(this);
    sector = null;
    _rendered = false;
    _genAllDone = false;
    _firstTick = false;
    /**An array of the last tick each section was built at */
    _displayTicks = new Uint32Array(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.sectionVolumne);
    tickQueue;
    sectionCursor = new _World_Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_11__.SectionCursor();
    neighbors = [];
    fullNeighbors = false;
    maxNeighbors = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_8__.MooreNeighborhood2D.length - 1;
    constructor(dimension) {
        this.dimension = dimension;
        this.tickQueue = new _Tick_TickQueue__WEBPACK_IMPORTED_MODULE_6__.TickQueue(dimension);
    }
    updateNeighbors() {
        this.neighbors.length = 0;
        const [cx, cy, cz] = this.position;
        this.fullNeighbors = true;
        for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_8__.MooreNeighborhood2D.length; i++) {
            const [nx, nz] = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_8__.MooreNeighborhood2D[i];
            if (nx === 0 && nz === 0)
                continue;
            const sectorPOS = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.getPosition(cx + nx * _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.x, cy, cz + nz * _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.z, tempPosition);
            const sector = this.dimension.activeSectors.get(sectorPOS.x, cy, sectorPOS.z);
            if (!sector) {
                this.fullNeighbors = false;
                continue;
            }
            this.neighbors.push(sector);
        }
    }
    canCheckOut() {
        if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__.EngineSettings.settings.memoryAndCPU.useSharedMemory)
            return true;
        if (!this.fullNeighbors)
            return false;
        if (!this.sector || this.sector.isCheckedOut() || this.sector.isLocked())
            return false;
        for (const simSector of this.neighbors) {
            if (!simSector.sector)
                return false;
            if (simSector.sector.isCheckedOut() || simSector.sector.isLocked())
                return false;
        }
        return true;
    }
    checkOut(thread) {
        if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__.EngineSettings.settings.memoryAndCPU.useSharedMemory)
            return;
        if (!this.sector)
            return;
        for (const simSector of this.neighbors) {
            const sector = simSector?.sector;
            sector.setCheckedOut(true);
            thread.runTask(_World_Types_WorldDataSyncIds__WEBPACK_IMPORTED_MODULE_9__.WorldDataSyncIds.CheckInSector, [[this.dimension.id, ...simSector.position], sector.buffer], [sector.buffer]);
        }
        this.sector.setCheckedOut(true);
        thread.runTask(_World_Types_WorldDataSyncIds__WEBPACK_IMPORTED_MODULE_9__.WorldDataSyncIds.CheckInSector, [[this.dimension.id, ...this.position], this.sector.buffer], [this.sector.buffer]);
    }
    checkIn(thread) {
        if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__.EngineSettings.settings.memoryAndCPU.useSharedMemory)
            return;
        if (!this.sector)
            return;
        for (const simSector of this.neighbors) {
            thread.runTask(_World_Types_WorldDataSyncIds__WEBPACK_IMPORTED_MODULE_9__.WorldDataSyncIds.CheckOutSector, [
                this.dimension.id,
                ...simSector.position,
            ]);
        }
        thread.runTask(_World_Types_WorldDataSyncIds__WEBPACK_IMPORTED_MODULE_9__.WorldDataSyncIds.CheckOutSector, [
            this.dimension.id,
            ...this.position,
        ]);
    }
    tickUpdate(doTickUpdate = true) {
        if (!this.fullNeighbors)
            return false;
        if (this.sector?.isCheckedOut()) {
            return false;
        }
        if ((!this.renderering && !this.ticking) || !this.sector)
            return false;
        if (!this._genAllDone)
            return false;
        let renderedSection = false;
        const sector = this.sector;
        if (this.renderering) {
            for (const section of sector.sections) {
                if (!this._rendered ||
                    this._displayTicks[section.index] !==
                        section.getTick(section._Ticks.displayDirty)) {
                    this._displayTicks[section.index] = section.getTick(section._Ticks.displayDirty);
                    _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationTasks.buildTasks.add(this.dimension.id, ...section.position);
                    renderedSection = true;
                }
            }
            this._rendered = true;
        }
        if (this.ticking && doTickUpdate) {
            this.dimension.simulation.setOrigin(...this.position);
            this.dimension.simulation.bounds.start(this.dimension.id);
            this.tickQueue.run();
            const [min, max] = sector.getMinMax();
            if (min == Math.abs(Infinity) || max == Math.abs(Infinity))
                return true;
            const height = max - min + 1;
            let attempts = 100;
            let ticks = 20;
            while (attempts) {
                const randomX = Math.floor(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.section.bounds.x * Math.random()) +
                    this.sector.position[0];
                const randomY = Math.floor(height * Math.random()) + min + this.sector.position[1];
                const randomZ = Math.floor(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.section.bounds.z * Math.random()) +
                    this.sector.position[2];
                const voxel = this.dimension.simulation.nDataCursor.getVoxel(randomX, randomY, randomZ);
                if (!voxel || voxel.isAir()) {
                    attempts--;
                    continue;
                }
                const behavior = _Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_7__.VoxelBehaviorsRegister.get(voxel.tags["dve_simulation_behavior"]);
                behavior.onTick(this.dimension.simulation, randomX, randomY, randomZ);
                ticks--;
                if (!ticks)
                    break;
            }
            let allNeighborsTicking = true;
            for (const neighbors of this.neighbors) {
                if (!neighbors.ticking || !neighbors._genAllDone) {
                    allNeighborsTicking = false;
                    break;
                }
            }
            if (!this._firstTick && this.renderering && allNeighborsTicking) {
                for (const section of sector.sections) {
                    this.sectionCursor.setSection(section);
                    const [minY, maxY] = section.getMinMax();
                    if (minY == Infinity && maxY == -Infinity) {
                        continue;
                    }
                    const { x: cx, y: cy, z: cz } = this.sectionCursor._sectionPosition;
                    const slice = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.section.bounds.x * _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.section.bounds.z;
                    const startY = minY * slice;
                    const endY = (maxY + 1) * slice;
                    //  console.warn([startY,endY],{...this.sectionCursor._voxelPosition})
                    for (let i = startY; i < endY; i++) {
                        if (!(i % slice)) {
                            const y = i / slice;
                            if (!section.getHasVoxel(y) && !section.getHasVoxelDirty(y)) {
                                i += slice - 1;
                                continue;
                            }
                        }
                        if (!section.ids[i] || section.getBuried(i))
                            continue;
                        const voxel = this.sectionCursor.getVoxelAtIndex(i);
                        const x = cx + this.sectionCursor._voxelPosition.x;
                        const y = cy + this.sectionCursor._voxelPosition.y;
                        const z = cz + this.sectionCursor._voxelPosition.z;
                        const behavior = _Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_7__.VoxelBehaviorsRegister.get(voxel.tags["dve_simulation_behavior"]);
                        behavior.needUpdate(this.dimension.simulation, x, y, z);
                    }
                }
                this._firstTick = true;
            }
            this.dimension.simulation.bounds.markDisplayDirty();
        }
        return true;
    }
    updateGenAllDone() {
        if (this._genAllDone)
            return 0;
        if (!this.sector) {
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_4__.WorldRegister.sectors.get(this.dimension.id, ...this.position);
            if (!sector) {
                return 1;
            }
            this.sector = sector;
        }
        const state = this.state.update();
        if (state.nSunAllDone &&
            this.sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_2__.Sector.FlagIds.isWorldSunDone)) {
            this._genAllDone = true;
            return 2;
        }
        return 3;
    }
    generateUpdate() {
        if (!this.fullNeighbors)
            return false;
        if (this.sector?.isCheckedOut())
            return;
        if (this._genAllDone)
            return true;
        if (!this.generating)
            return false;
        if (!this.sector) {
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_4__.WorldRegister.sectors.get(this.dimension.id, ...this.position);
            if (!sector) {
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationTasks.worldLoadTasks.add(this.dimension.id, ...this.position);
                return;
            }
            this.sector = sector;
        }
        const sector = this.sector;
        const state = this.state.update();
        /*     if (sector.getBitFlag(Sector.FlagIds.isWorldGenDone)) {
          console.log(
            "world gen set true",
            state.nWorldGenAllDone,
            state.allLoaded
          );
        } */
        if (state.allLoaded && !sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_2__.Sector.FlagIds.isWorldGenDone)) {
            // console.log("add to world gen", ...this.position);
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationTasks.worldGenTasks.add(this.dimension.id, ...this.position);
            return true;
        }
        if (state.nWorldGenAllDone &&
            !sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_2__.Sector.FlagIds.isWorldDecorDone)) {
            //  console.log("add to world decor");
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationTasks.worldDecorateTasks.add(this.dimension.id, ...this.position);
            return true;
        }
        if (state.nDecorAllDone &&
            !sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_2__.Sector.FlagIds.isWorldPropagationDone)) {
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationTasks.worldPropagationTasks.add(this.dimension.id, ...this.position);
            return true;
        }
        if (state.nPropagtionAllDone &&
            !sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_2__.Sector.FlagIds.isWorldSunDone)) {
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationTasks.worldSunTasks.add(this.dimension.id, ...this.position);
            return true;
        }
        if (state.nSunAllDone && sector.getBitFlag(_World_Sector__WEBPACK_IMPORTED_MODULE_2__.Sector.FlagIds.isWorldSunDone)) {
            this._genAllDone = true;
            return true;
        }
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Hydrology/HydrologyDebugMetrics.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Hydrology/HydrologyDebugMetrics.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   beginHydrologyDebugTick: () => (/* binding */ beginHydrologyDebugTick),
/* harmony export */   endHydrologyDebugTick: () => (/* binding */ endHydrologyDebugTick),
/* harmony export */   getHydrologyDebugMetricsSnapshot: () => (/* binding */ getHydrologyDebugMetricsSnapshot),
/* harmony export */   recordHydrologyLiquidRun: () => (/* binding */ recordHydrologyLiquidRun),
/* harmony export */   recordHydrologyLiquidSchedule: () => (/* binding */ recordHydrologyLiquidSchedule),
/* harmony export */   recordHydrologyWorldFlowActivation: () => (/* binding */ recordHydrologyWorldFlowActivation),
/* harmony export */   resetHydrologyDebugMetrics: () => (/* binding */ resetHydrologyDebugMetrics),
/* harmony export */   setHydrologyDebugWorldStart: () => (/* binding */ setHydrologyDebugWorldStart)
/* harmony export */ });
const state = {
    flowEnabled: false,
    tickCount: 0,
    lastTickMs: 0,
    avgTickMs: 0,
    pendingVoxelUpdates: 0,
    liquidRuns: 0,
    liquidSchedules: 0,
    worldFlowActivations: 0,
    settledTickStreak: 0,
    settled: false,
    equilibriumTimeMs: null,
    worldAgeMs: 0,
    worldStartMs: 0,
    lastTickStartMs: 0,
    lastActiveWorldAgeMs: 0,
};
function resetHydrologyDebugMetrics(flowEnabled = false) {
    state.flowEnabled = flowEnabled;
    state.tickCount = 0;
    state.lastTickMs = 0;
    state.avgTickMs = 0;
    state.pendingVoxelUpdates = 0;
    state.liquidRuns = 0;
    state.liquidSchedules = 0;
    state.worldFlowActivations = 0;
    state.settledTickStreak = 0;
    state.settled = false;
    state.equilibriumTimeMs = null;
    state.worldAgeMs = 0;
    state.worldStartMs = 0;
    state.lastTickStartMs = 0;
    state.lastActiveWorldAgeMs = 0;
}
function setHydrologyDebugWorldStart(nowMs, flowEnabled) {
    state.worldStartMs = nowMs;
    state.lastTickStartMs = nowMs;
    state.flowEnabled = flowEnabled;
}
function beginHydrologyDebugTick(nowMs) {
    state.lastTickStartMs = nowMs;
    state.liquidRuns = 0;
    state.liquidSchedules = 0;
    state.worldFlowActivations = 0;
}
function recordHydrologyLiquidRun() {
    state.liquidRuns++;
}
function recordHydrologyLiquidSchedule() {
    state.liquidSchedules++;
}
function recordHydrologyWorldFlowActivation() {
    state.worldFlowActivations++;
}
function endHydrologyDebugTick(nowMs, pendingVoxelUpdates) {
    state.tickCount++;
    state.lastTickMs = Math.max(0, nowMs - state.lastTickStartMs);
    state.avgTickMs += (state.lastTickMs - state.avgTickMs) / state.tickCount;
    state.pendingVoxelUpdates = pendingVoxelUpdates;
    state.worldAgeMs = state.worldStartMs > 0 ? Math.max(0, nowMs - state.worldStartMs) : 0;
    const active = pendingVoxelUpdates > 0 ||
        state.liquidRuns > 0 ||
        state.liquidSchedules > 0 ||
        state.worldFlowActivations > 0;
    if (active) {
        state.settledTickStreak = 0;
        state.settled = false;
        state.lastActiveWorldAgeMs = state.worldAgeMs;
        return;
    }
    state.settledTickStreak++;
    if (state.settledTickStreak >= 10) {
        state.settled = true;
        if (state.equilibriumTimeMs == null) {
            state.equilibriumTimeMs = state.worldAgeMs;
        }
    }
}
function getHydrologyDebugMetricsSnapshot() {
    return {
        flowEnabled: state.flowEnabled,
        tickCount: state.tickCount,
        lastTickMs: state.lastTickMs,
        avgTickMs: state.avgTickMs,
        pendingVoxelUpdates: state.pendingVoxelUpdates,
        liquidRuns: state.liquidRuns,
        liquidSchedules: state.liquidSchedules,
        worldFlowActivations: state.worldFlowActivations,
        settledTickStreak: state.settledTickStreak,
        settled: state.settled,
        equilibriumTimeMs: state.equilibriumTimeMs,
        worldAgeMs: state.worldAgeMs,
    };
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationDimensions.js"
/*!**************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationDimensions.js ***!
  \**************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldSimulationDimensions: () => (/* binding */ WorldSimulationDimensions)
/* harmony export */ });
/* harmony import */ var _Dimensions_DimensionSegment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Dimensions/DimensionSegment */ "../../packages/vlox/dist/WorldSimulation/Dimensions/DimensionSegment.js");
/* harmony import */ var _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Tasks/TaskRegister */ "../../packages/vlox/dist/WorldSimulation/Tasks/TaskRegister.js");
/* harmony import */ var _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./WorldSimulationTools */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js");



class WorldSimulationDimensions {
    static _dimensions = new Map();
    static addDimension(dimensionId) {
        const segment = new _Dimensions_DimensionSegment__WEBPACK_IMPORTED_MODULE_0__.DimensionSegment(dimensionId, _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool);
        _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_1__.TaskRegister.addToDimension(segment);
        this._dimensions.set(dimensionId, segment);
    }
    static getDimension(dimensionId) {
        const dimension = this._dimensions.get(dimensionId);
        if (!dimension) {
            throw new Error(`Dimension with id [${dimensionId}] is not registered`);
        }
        return dimension;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTasks.js"
/*!*********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTasks.js ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldSimulationTasks: () => (/* binding */ WorldSimulationTasks)
/* harmony export */ });
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _World_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../World/index */ "../../packages/vlox/dist/World/index.js");
/* harmony import */ var _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./WorldSimulationTools */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js");
/* harmony import */ var _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Tasks/TaskRegister */ "../../packages/vlox/dist/WorldSimulation/Tasks/TaskRegister.js");
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Util_LocationData__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Util/LocationData */ "../../packages/vlox/dist/Util/LocationData.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _World_SnapShot_SnapShots__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../World/SnapShot/SnapShots */ "../../packages/vlox/dist/World/SnapShot/SnapShots.js");
/* harmony import */ var _World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../World/Lock/Function/LockSectors */ "../../packages/vlox/dist/World/Lock/Function/LockSectors.js");
/* harmony import */ var _World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../World/Lock/Function/UnLockSectors */ "../../packages/vlox/dist/World/Lock/Function/UnLockSectors.js");










function createAndTransferSnapShot(task, taskId, dim, x, y, z) {
    task.completeTask(taskId);
    const snapShot = _World_SnapShot_SnapShots__WEBPACK_IMPORTED_MODULE_7__.SnapShots.createSnapShot(dim, x, y, z);
    _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.build.sectionSnapShot.run(...snapShot.transfer());
    _World_SnapShot_SnapShots__WEBPACK_IMPORTED_MODULE_7__.SnapShots.transferSnapShot(snapShot);
    (0,_World_Lock_Function_UnLockSectors__WEBPACK_IMPORTED_MODULE_9__["default"])(dim, _World_SnapShot_SnapShots__WEBPACK_IMPORTED_MODULE_7__.SnapShots.getSnapShotBounds(x, y, z));
}
class WorldSimulationTasks {
    /**# Load Sectors
     * ---
     */
    static worldLoadTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "load",
        generationTask: true,
        checkInRequired: false,
        async run(dimesnion, location, taskId, task) {
            const [dimension, x, y, z] = location;
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(location[0], x, y, z);
            if (sector)
                return task.completeTask(taskId);
            if (!_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage) {
                _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.new(location[0], x, y, z);
                return task.completeTask(taskId);
            }
            const loaded = await _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage.loadSector([
                dimension,
                x,
                y,
                z,
            ]);
            if (!loaded) {
                _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.new(location[0], x, y, z);
            }
            task.completeTask(taskId);
        },
    });
    /**# Generate Sectors
     * ---
     */
    static worldGenTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "generate",
        generationTask: true,
        checkInRequired: true,
        log: true,
        sort: true,
        checkDone(location) {
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(...location);
            if (!sector || sector.isCheckedOut())
                return false;
            const worldGenDone = sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldGenDone);
            return worldGenDone;
        },
        run(dimension, location, taskId, task, simSector) {
            if (simSector.sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldGenDone))
                return task.completeTask(taskId);
            const generator = _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.getGenerator();
            simSector.checkOut(generator);
            _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.generation.generate.run(location, null, () => {
                simSector.checkIn(generator);
            }, generator);
        },
    });
    /**# Decorate Sectors
     * ---
     */
    static worldDecorateTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "decorate",
        generationTask: true,
        checkInRequired: true,
        checkDone(location) {
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(...location);
            if (!sector || sector.isCheckedOut())
                return false;
            return sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldDecorDone);
        },
        run(dimension, location, taskId, task, simSector) {
            if (simSector.sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldDecorDone))
                return task.completeTask(taskId);
            const generator = _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.getGenerator();
            simSector.checkOut(generator);
            _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.generation.decorate.run(location, null, () => {
                simSector.checkIn(generator);
            }, generator);
        },
    });
    /**# World Propagation
     * ---
     */
    static worldPropagationTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "world_propagation",
        generationTask: true,
        checkInRequired: true,
        checkDone(location) {
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(...location);
            if (!sector || sector.isCheckedOut())
                return false;
            return sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldPropagationDone);
        },
        run(dimension, location, taskId, task, simSector) {
            if (simSector.sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldPropagationDone))
                return task.completeTask(taskId);
            const generator = _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.getGenerator();
            simSector.checkOut(generator);
            _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.generation.propagation.run(location, null, () => {
                simSector.checkIn(generator);
            }, generator);
        },
    });
    /**# World Sun
     * ---
     */
    static worldSunTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "wolrd_sun",
        generationTask: true,
        checkInRequired: true,
        checkDone(location) {
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(...location);
            if (!sector || sector.isCheckedOut())
                return false;
            return sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldSunDone);
        },
        run(dimension, location, taskId, task, simSector) {
            if (simSector.sector.getBitFlag(_World_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.isWorldSunDone))
                return task.completeTask(taskId);
            const generator = _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.getGenerator();
            simSector.checkOut(generator);
            _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.generation.worldSun.run(location, null, () => {
                simSector.checkIn(generator);
            }, generator);
        },
    });
    /**# Save Sector
     * ---
     */
    static saveTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "save",
        checkInRequired: false,
        async run(dimension, location, taskId, task) {
            if (!_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage)
                return task.completeTask(taskId);
            await _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage.saveSector(location);
            task.completeTask(taskId);
        },
    });
    /**# Save & Unload Sector
     * ---
     */
    static unloadTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "unload",
        checkInRequired: false,
        async run(dimension, location, taskId, task) {
            if (!_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage) {
                _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.removeAt(location);
                return task.completeTask(taskId);
            }
            await _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage.unloadSector(location);
            task.completeTask(taskId);
        },
    });
    /**# Build Task
     * ---
     */
    static buildTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "build",
        sort: true,
        checkInRequired: false,
        run(dimension, location, taskId, task, simSector) {
            simSector
                .sector?.getSection(location[1], location[2], location[3])
                ?.setInProgress(true);
            if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_6__.EngineSettings.settings.memoryAndCPU.useSharedMemory) {
                _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.taskTool.build.section
                    .runAsync(location)
                    .then(() => {
                    task.completeTask(taskId);
                });
                return;
            }
            const [dim, x, y, z] = location;
            (0,_World_Lock_Function_LockSectors__WEBPACK_IMPORTED_MODULE_8__["default"])(dim, _World_SnapShot_SnapShots__WEBPACK_IMPORTED_MODULE_7__.SnapShots.getSnapShotBounds(x, y, z)).then(() => {
                createAndTransferSnapShot(task, taskId, dim, x, y, z);
            });
        },
    });
    static unbuildTasks = _Tasks_TaskRegister__WEBPACK_IMPORTED_MODULE_3__.TaskRegister.addTasks({
        id: "unbuild",
        sort: true,
        checkInRequired: false,
        run(dimension, location, taskId, task) {
            const view = _amodx_threads__WEBPACK_IMPORTED_MODULE_4__.Threads.createBinaryTask(16);
            (0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_5__.setLocationData)(view, location);
            _WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.parent.runBinaryTask("remove-sector", view);
            dimension.activeSectors.get(location[1], location[2], location[3])._rendered = false;
            task.completeTask(taskId);
        },
    });
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js"
/*!*********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldSimulationTools: () => (/* binding */ WorldSimulationTools)
/* harmony export */ });
class WorldSimulationTools {
    static taskTool;
    static worldStorage = null;
    static parent;
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Internal/runActiveSectorUpdate.js"
/*!**********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Internal/runActiveSectorUpdate.js ***!
  \**********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   runActiveSectorUpdate: () => (/* binding */ runActiveSectorUpdate)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WorldSimulationDimensions */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationDimensions.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./WorldSimulationTasks */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTasks.js");





const sectorSquare = new _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Square();
const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create();
const unrender = new Set();
const render = new Set();
const removedSectors = [];
const queue = [];
const vistedMap = new Set();
function runActiveSectorUpdate() {
    sectorSquare.sideLength = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x;
    for (const [, dimension] of _WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__.WorldSimulationDimensions._dimensions) {
        for (let i = dimension.activeSectors._sectors.length - 1; i > -1; i--) {
            const sector = dimension.activeSectors._sectors[i];
            sector.generating = false;
            sector.renderering = false;
            sector.ticking = false;
            const [cx, cy, cz] = sector.position;
            sectorSquare.center.x = cx + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x / 2;
            sectorSquare.center.y = cz + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.z / 2;
            for (let g = 0; g < dimension.generators.length; g++) {
                const generator = dimension.generators[g];
                generator._maxCircle.center.x =
                    generator._sectorPosition.x + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x / 2;
                generator._maxCircle.center.y =
                    generator._sectorPosition.z + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.z / 2;
                if (!_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Circle.IsSquareInsideOrTouchingCircle(sectorSquare, generator._maxCircle)) {
                    removedSectors.push(sector);
                    dimension.activeSectors._map.delete(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.hash.hashXYZ(cx, cy, cz));
                    dimension.activeSectors._sectors.splice(i, 1);
                }
            }
        }
        for (let g = 0; g < dimension.generators.length; g++) {
            const generator = dimension.generators[g];
            const sectorPosition = generator._sectorPosition;
            queue.push(sectorPosition.x, sectorPosition.y, sectorPosition.z);
            generator._renderCircle.center.x =
                sectorPosition.x + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x / 2;
            generator._renderCircle.center.y =
                sectorPosition.z + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.z / 2;
            generator._genCircle.center.x =
                sectorPosition.x + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x / 2;
            generator._genCircle.center.y =
                sectorPosition.z + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.z / 2;
            generator._maxCircle.center.x =
                sectorPosition.x + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x / 2;
            generator._maxCircle.center.y =
                sectorPosition.z + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.z / 2;
            while (queue.length) {
                const cx = queue.shift();
                const cy = queue.shift();
                const cz = queue.shift();
                const key = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.hash.hashXYZ(cx, cy, cz);
                if (vistedMap.has(key))
                    continue;
                vistedMap.add(key);
                sectorSquare.sideLength = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x;
                sectorSquare.center.x = cx + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x / 2;
                sectorSquare.center.y = cz + _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.z / 2;
                if (!_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Circle.IsSquareInsideOrTouchingCircle(sectorSquare, generator._maxCircle))
                    continue;
                if (!dimension.activeSectors._map.has(key)) {
                    dimension.activeSectors.add(cx, cy, cz);
                }
                const sector = dimension.activeSectors._map.get(key);
                if (_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Circle.IsSquareInsideOrTouchingCircle(sectorSquare, generator._genCircle)) {
                    sector.generating = true;
                }
                if (_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Circle.IsSquareInsideOrTouchingCircle(sectorSquare, generator._renderCircle)) {
                    render.add(sector);
                    unrender.delete(sector);
                    sector.renderering = true;
                }
                else {
                    if (!render.has(sector) && sector._rendered) {
                        unrender.add(sector);
                    }
                }
                if (_amodx_math__WEBPACK_IMPORTED_MODULE_2__.Circle.IsSquareInsideOrTouchingCircle(sectorSquare, generator._tickCircle)) {
                    sector.ticking = true;
                }
                for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_3__.MooreNeighborhood2D.length; i++) {
                    const sectorPOS = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.getPosition(cx + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_3__.MooreNeighborhood2D[i][0] * _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.x, cy, cz + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_3__.MooreNeighborhood2D[i][1] * _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.bounds.z, tempPosition);
                    queue.push(sectorPOS.x, sectorPOS.y, sectorPOS.z);
                }
            }
            vistedMap.clear();
        }
        for (const sector of unrender) {
            _WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTasks.unbuildTasks.add(dimension.id, ...sector.position);
        }
        for (const removed of removedSectors) {
            _WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTasks.unloadTasks.add(dimension.id, ...removed.position);
        }
        removedSectors.length = 0;
        render.clear();
        unrender.clear();
        for (let i = 0; i < dimension.activeSectors._sectors.length; i++) {
            dimension.activeSectors._sectors[i].updateNeighbors();
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Procedures/InitalLoad.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Procedures/InitalLoad.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitalLoad: () => (/* binding */ InitalLoad)
/* harmony export */ });
/* harmony import */ var _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../WorldSimulation */ "../../packages/vlox/dist/WorldSimulation/WorldSimulation.js");
/* harmony import */ var _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Internal/WorldSimulationDimensions */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationDimensions.js");
/* harmony import */ var _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Internal/WorldSimulationTools */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js");
/* harmony import */ var _SaveAllSectors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SaveAllSectors */ "../../packages/vlox/dist/WorldSimulation/Procedures/SaveAllSectors.js");




/**# InitalLoad
 * ---
 * Load the world without building.
 */
async function InitalLoad(props) {
    return new Promise((resolve) => {
        const generator = _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__.WorldSimulation.createGenerator({
            ...props.genData,
            building: false,
            culling: false,
        });
        if (!_Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__.WorldSimulationDimensions._dimensions.has(generator._dimension)) {
            _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__.WorldSimulationDimensions.addDimension(generator._dimension);
        }
        const dimension = _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__.WorldSimulationDimensions.getDimension(props.dimension || 0);
        let done = false;
        generator._building = props.buildOnly || false;
        _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__.WorldSimulation.addGenerator(generator);
        let timeOut = null;
        const update = () => {
            if (done)
                return;
            _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__.WorldSimulation.tick(props.buildOnly ? false : true, props.buildOnly || false);
            timeOut = setTimeout(update, 0);
        };
        update();
        const inte = setInterval(() => {
            if (props.logTasks) {
                console.log(_WorldSimulation__WEBPACK_IMPORTED_MODULE_0__.WorldSimulation.logTasks());
            }
            let allDone = true;
            if (props.buildOnly) {
                const task = dimension.tasks.get("build");
                if (task.waitingFor > 0 || task._task.size > 0) {
                    allDone = false;
                }
            }
            else {
                for (const [key, task] of dimension.tasks) {
                    if (!task.generationTask)
                        continue;
                    if (task.waitingFor > 0 || task._task.size > 0) {
                        allDone = false;
                        break;
                    }
                }
            }
            if (!allDone)
                return;
            done = true;
            clearInterval(inte);
            clearTimeout(timeOut);
            _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__.WorldSimulation.removeGenerator(generator);
            (async () => {
                if (!props.buildOnly) {
                    if (_Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage) {
                        await (0,_SaveAllSectors__WEBPACK_IMPORTED_MODULE_3__["default"])();
                    }
                }
                resolve(true);
            })();
        }, 250);
    });
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Procedures/SaveAllSectors.js"
/*!*****************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Procedures/SaveAllSectors.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SaveAllSectors)
/* harmony export */ });
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Internal/WorldSimulationDimensions */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationDimensions.js");
/* harmony import */ var _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Internal/WorldSimulationTools */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js");



/**# Save All Sectors
 * ---
 * Save all sectors that are loaded.
 */
async function SaveAllSectors() {
    const worldStorage = _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_2__.WorldSimulationTools.worldStorage;
    if (!worldStorage)
        return;
    const proms = [];
    for (const [dimensionId] of _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_1__.WorldSimulationDimensions._dimensions) {
        const dimension = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.dimensions.get(dimensionId);
        for (const [key, sector] of dimension.sectors) {
            if (sector.isStored())
                continue;
            proms.push(worldStorage.saveSector([dimensionId, ...sector.position]));
        }
    }
    await Promise.all(proms);
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Tasks/SimulationTaskBase.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Tasks/SimulationTaskBase.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SimulationTaskBase: () => (/* binding */ SimulationTaskBase)
/* harmony export */ });
/* harmony import */ var _Internal_WorldSimulationDimensions_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Internal/WorldSimulationDimensions.js */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationDimensions.js");

class SimulationTaskBase {
    data;
    constructor(data) {
        this.data = data;
    }
    getTotal(dimensionId) {
        const dimension = _Internal_WorldSimulationDimensions_js__WEBPACK_IMPORTED_MODULE_0__.WorldSimulationDimensions.getDimension(dimensionId);
        const task = dimension.getTask(this.data.id);
        return task.nodes.length;
    }
    getTotalWaitingFor(dimensionId) {
        const dimension = _Internal_WorldSimulationDimensions_js__WEBPACK_IMPORTED_MODULE_0__.WorldSimulationDimensions.getDimension(dimensionId);
        const task = dimension.getTask(this.data.id);
        return task.waitingFor;
    }
    add(dimensionId, x, y, z) {
        const dimension = _Internal_WorldSimulationDimensions_js__WEBPACK_IMPORTED_MODULE_0__.WorldSimulationDimensions.getDimension(dimensionId);
        const task = dimension.getTask(this.data.id);
        if (task.has(x, y, z))
            return;
        task.add(x, y, z);
    }
    runTask(max = 10) {
        for (const [key, dimension] of _Internal_WorldSimulationDimensions_js__WEBPACK_IMPORTED_MODULE_0__.WorldSimulationDimensions._dimensions) {
            const task = dimension.getTask(this.data.id);
            if (this.data.checkDone) {
                for (const [id, taskData] of task._task) {
                    if (this.data.checkDone(taskData)) {
                        task.completeTask(id);
                    }
                }
            }
            if (task.waitingFor >= max)
                continue;
            if (this.data.sort) {
                const updatePosition = dimension.getUpdatePosition();
                task.sort(updatePosition.x, updatePosition.y, updatePosition.z);
            }
            const addBack = [];
            for (const location of task.run()) {
                const [d, x, y, z] = location;
                const sector = dimension.activeSectors.get(x, y, z);
                if (!sector || (this.data.checkInRequired && !sector.canCheckOut())) {
                    addBack.push(x, y, z);
                    continue;
                }
                const taskId = task.addTask(x, y, z);
                this.data.run(dimension, location, taskId, task, sector);
                if (task.waitingFor > max)
                    break;
            }
            for (let i = 0; i < addBack.length; i += 3) {
                task.add(addBack[i], addBack[i + 1], addBack[i + 2]);
            }
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Tasks/TaskRegister.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Tasks/TaskRegister.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TaskRegister: () => (/* binding */ TaskRegister)
/* harmony export */ });
/* harmony import */ var _SimulationTaskBase__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./SimulationTaskBase */ "../../packages/vlox/dist/WorldSimulation/Tasks/SimulationTaskBase.js");

class TaskRegister {
    static tasks = [];
    static addTasks(data) {
        const newTask = new _SimulationTaskBase__WEBPACK_IMPORTED_MODULE_0__.SimulationTaskBase(data);
        this.tasks.push(newTask);
        return newTask;
    }
    static addToDimension(dimension) {
        for (const task of this.tasks) {
            dimension.addTask(task.data.id, task.data.generationTask || false);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Tasks/TaskSegment.js"
/*!*********************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Tasks/TaskSegment.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TaskSegment: () => (/* binding */ TaskSegment)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");


const pool = [];
const sortPosition = [0, 0, 0];
const sort = (a, b) => {
    const ad = (0,_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Distance3D)(sortPosition[0], sortPosition[1], sortPosition[2], a[1], a[2], a[3]);
    const bd = (0,_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Distance3D)(sortPosition[0], sortPosition[1], sortPosition[2], b[1], b[2], b[3]);
    return bd - ad;
};
class TaskSegment {
    dimension;
    generationTask;
    log;
    _hash = new Set();
    nodes = [];
    waitingFor = 0;
    _taskCount = 0;
    _task = new Map();
    constructor(dimension, generationTask, log = false) {
        this.dimension = dimension;
        this.generationTask = generationTask;
        this.log = log;
    }
    clearAll() {
        this.nodes = [];
        this._task.clear();
    }
    _getLocationData(dimension, x, y, z) {
        const location = pool.length ? pool.pop() : [0, 0, 0, 0];
        location[0] = dimension;
        location[1] = x;
        location[2] = y;
        location[3] = z;
        return location;
    }
    completeTask(id) {
        const locationData = this._task.get(id);
        if (!locationData)
            return false;
        this._hash.delete(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashXYZ(locationData[1], locationData[2], locationData[3]));
        this._task.delete(id);
        pool.push(locationData);
        this.waitingFor--;
        return true;
    }
    addTask(x, y, z) {
        const id = this._taskCount;
        this._task.set(id, this._getLocationData(this.dimension.id, x, y, z));
        this._taskCount++;
        this.waitingFor++;
        return id;
    }
    has(x, y, z) {
        return this._hash.has(_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashXYZ(x, y, z));
    }
    add(x, y, z) {
        const key = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashXYZ(x, y, z);
        if (this._hash.has(key))
            return false;
        this._hash.add(key);
        const location = this._getLocationData(this.dimension.id, x, y, z);
        this.nodes.push(location);
    }
    sort(x, y, z) {
        const sections = this.nodes;
        sortPosition[0] = x;
        sortPosition[1] = y;
        sortPosition[2] = z;
        this.nodes.sort(sort);
        return sections;
    }
    *run() {
        while (this.nodes.length) {
            const vec = this.nodes.pop();
            const key = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.hash.hashXYZ(vec[1], vec[2], vec[3]);
            this._hash.delete(key);
            yield vec;
            pool.push(vec);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Tick/TickQueue.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Tick/TickQueue.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TickQueue: () => (/* binding */ TickQueue)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Voxels_Ticks_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Voxels/Ticks/index */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/index.js");


const tickArrayPool = [];
class TickQueue {
    dimension;
    constructor(dimension) {
        this.dimension = dimension;
    }
    ticks = new Map();
    getTotalTicks() {
        const tick = this.dimension.getTick();
        const updates = this.ticks.get(tick);
        if (!updates)
            return 0;
        return updates.length;
    }
    addTick(data, delay = 0) {
        const trueTick = this.dimension.getTick() + 1 + delay;
        if (!this.ticks.get(trueTick)) {
            this.ticks.set(trueTick, tickArrayPool.length ? tickArrayPool.shift() : []);
        }
        const ticks = this.ticks.get(trueTick);
        for (let i = 0; i < ticks.length; i++) {
            if (this.compareTick(data, ticks[i])) {
                return;
            }
        }
        ticks.push(data);
    }
    compareTick(tick, otherTick) {
        if (!(tick.type == otherTick.type && _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(otherTick, tick)))
            return false;
        if (!tick.data)
            return true;
        if (typeof tick.data == "number") {
            return tick.data == otherTick.data;
        }
        if (typeof tick.data == "string") {
            return tick.data == otherTick.data;
        }
        return JSON.stringify(tick.data) == JSON.stringify(otherTick.data);
    }
    run() {
        const tick = this.dimension.getTick();
        const updates = this.ticks.get(tick);
        if (!updates)
            return false;
        while (updates.length) {
            const update = updates.shift();
            const type = _Voxels_Ticks_index__WEBPACK_IMPORTED_MODULE_1__.VoxelTickUpdateRegister.getUpdateType(update.type);
            type.run(this.dimension.simulation, update);
        }
        this.ticks.delete(tick);
        tickArrayPool.push(updates);
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Tools/SimulationBrush.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Tools/SimulationBrush.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SimulationBrush: () => (/* binding */ SimulationBrush)
/* harmony export */ });
/* harmony import */ var _Tools_Brush_Brush__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Tools/Brush/Brush */ "../../packages/vlox/dist/Tools/Brush/Brush.js");
/* harmony import */ var _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Internal/WorldSimulationTools */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js");
/* harmony import */ var _Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Voxels/Behaviors */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/index.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Tasks_Paint_Paint_PaintVoxel__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Tasks/Paint/Paint/PaintVoxel */ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxel.js");
/* harmony import */ var _Tasks_Paint_Paint_PaintVoxelTemplate__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Tasks/Paint/Paint/PaintVoxelTemplate */ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelTemplate.js");
/* harmony import */ var _Tasks_Paint_Paint_PaintVoxelPath__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../Tasks/Paint/Paint/PaintVoxelPath */ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelPath.js");
/* harmony import */ var _Tasks_Paint_Erase_EraseVoxel__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../Tasks/Paint/Erase/EraseVoxel */ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxel.js");
/* harmony import */ var _Tasks_Paint_Erase_EraseVoxelTemplate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../Tasks/Paint/Erase/EraseVoxelTemplate */ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelTemplate.js");
/* harmony import */ var _Tasks_Paint_Erase_EraseVoxelPath__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../Tasks/Paint/Erase/EraseVoxelPath */ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelPath.js");
/* harmony import */ var _Tasks_Paint_Erase_EraseVoxelSelection__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../Tasks/Paint/Erase/EraseVoxelSelection */ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelSelection.js");
/* harmony import */ var _Tasks_Paint_Common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../Tasks/Paint/Common */ "../../packages/vlox/dist/Tasks/Paint/Common.js");













function getBehaviorForVoxelId(voxelId) {
    const tags = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.VoxelTags[voxelId];
    return _Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_2__.VoxelBehaviorsRegister.get(tags?.["dve_simulation_behavior"] || "default");
}
function forEachVoxelPathPosition(voxelPath, updateData, visitor) {
    const visited = new Set();
    for (let i = 0; i < voxelPath.segments.length; i++) {
        const { start, end } = voxelPath.segments[i];
        const [sx, sy, sz] = start;
        const [ex, ey, ez] = end;
        const dx = ex - sx;
        const dy = ey - sy;
        const dz = ez - sz;
        const steps = Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
        if (steps === 0) {
            if (!(0,_Tasks_Paint_Common__WEBPACK_IMPORTED_MODULE_12__.canUpdate)(sx, sy, sz, updateData))
                continue;
            const key = `${sx}:${sy}:${sz}`;
            if (visited.has(key))
                continue;
            visited.add(key);
            visitor(sx, sy, sz);
            continue;
        }
        const stepX = dx / steps;
        const stepY = dy / steps;
        const stepZ = dz / steps;
        let x = sx;
        let y = sy;
        let z = sz;
        for (let step = 0; step <= steps; step++) {
            const vx = Math.floor(x);
            const vy = Math.floor(y);
            const vz = Math.floor(z);
            x += stepX;
            y += stepY;
            z += stepZ;
            if (!(0,_Tasks_Paint_Common__WEBPACK_IMPORTED_MODULE_12__.canUpdate)(vx, vy, vz, updateData))
                continue;
            const key = `${vx}:${vy}:${vz}`;
            if (visited.has(key))
                continue;
            visited.add(key);
            visitor(vx, vy, vz);
        }
    }
}
class SimulationBrush extends _Tools_Brush_Brush__WEBPACK_IMPORTED_MODULE_0__.BrushTool {
    _dimension;
    taskTool;
    _location = [0, 0, 0, 0];
    _mapLocation() {
        this._location[0] = this._dimension.id;
        this._location[1] = this.x;
        this._location[2] = this.y;
        this._location[3] = this.z;
    }
    constructor(_dimension) {
        super();
        this._dimension = _dimension;
        this.taskTool = _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_1__.WorldSimulationTools.taskTool;
    }
    paint(updateData = {}) {
        this._mapLocation();
        const x = this.x;
        const y = this.y;
        const z = this.z;
        const tags = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.VoxelTags[_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIds.getNumberId(this.data.id)];
        const behavior = _Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_2__.VoxelBehaviorsRegister.get(tags?.["dve_simulation_behavior"] || "default");
        (0,_Tasks_Paint_Paint_PaintVoxel__WEBPACK_IMPORTED_MODULE_5__.PaintVoxel)(this._location, this.getRaw(), updateData);
        behavior.onPaint(this._dimension.simulation, x, y, z);
        return this;
    }
    async paintAsync(updateData = {}) {
        this._mapLocation();
        const x = this.x;
        const y = this.y;
        const z = this.z;
        const tags = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.VoxelTags[_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIds.getNumberId(this.data.id)];
        const behavior = _Voxels_Behaviors__WEBPACK_IMPORTED_MODULE_2__.VoxelBehaviorsRegister.get(tags?.["dve_simulation_behavior"] || "default");
        await this.taskTool.voxel.paint.runAsync([
            this._location,
            this.getRaw(),
            updateData,
        ]);
        behavior.onPaint(this._dimension.simulation, x, y, z);
    }
    paintTemplate(voxelTemplate, updateData = {}) {
        (0,_Tasks_Paint_Paint_PaintVoxelTemplate__WEBPACK_IMPORTED_MODULE_6__["default"])(this.dimension, [this.x, this.y, this.z], voxelTemplate.toJSON(), updateData);
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    const voxel = this.dataCursor.getVoxel(tx, ty, tz);
                    if (voxelTemplate.isAir(voxelTemplate.getIndex(x, y, z)))
                        continue;
                    if (!voxel)
                        continue;
                    const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
                    behavior.onPaint(this._dimension.simulation, tx, ty, tz);
                }
            }
        }
        return this;
    }
    async paintTemplateAsync(voxelTemplate, updateData = {}) {
        await this.taskTool.voxel.paintTemplate.runAsync([
            this.dimension,
            [this.x, this.y, this.z],
            voxelTemplate.toJSON(),
            updateData,
        ]);
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    const voxel = this.dataCursor.getVoxel(tx, ty, tz);
                    if (voxelTemplate.isAir(voxelTemplate.getIndex(x, y, z)))
                        continue;
                    if (!voxel)
                        continue;
                    const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
                    behavior.onPaint(this._dimension.simulation, tx, ty, tz);
                }
            }
        }
        return this;
    }
    paintPath(voxelPath, updateData = {}) {
        (0,_Tasks_Paint_Paint_PaintVoxelPath__WEBPACK_IMPORTED_MODULE_7__["default"])(this.dimension, [this.x, this.y, this.z], voxelPath.toJSON(), updateData);
        forEachVoxelPathPosition(voxelPath, updateData, (tx, ty, tz) => {
            const voxel = this.dataCursor.getVoxel(tx, ty, tz);
            if (!voxel || voxel.isAir())
                return;
            const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
            behavior.onPaint(this._dimension.simulation, tx, ty, tz);
        });
        return this;
    }
    async paintPathAsync(voxelPath, updateData = {}) {
        await this.taskTool.voxel.paintPath.runAsync([
            this.dimension,
            [this.x, this.y, this.z],
            voxelPath.toJSON(),
            updateData,
        ]);
        forEachVoxelPathPosition(voxelPath, updateData, (tx, ty, tz) => {
            const voxel = this.dataCursor.getVoxel(tx, ty, tz);
            if (!voxel || voxel.isAir())
                return;
            const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
            behavior.onPaint(this._dimension.simulation, tx, ty, tz);
        });
        return this;
    }
    erase(updateData = {}) {
        this._mapLocation();
        const x = this.x;
        const y = this.y;
        const z = this.z;
        const voxel = this._dimension.simulation.getVoxelForUpdate(x, y, z);
        if (!voxel || voxel.isAir()) {
            (0,_Tasks_Paint_Erase_EraseVoxel__WEBPACK_IMPORTED_MODULE_8__.EraseVoxel)(this._location, updateData);
            return this;
        }
        const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
        (0,_Tasks_Paint_Erase_EraseVoxel__WEBPACK_IMPORTED_MODULE_8__.EraseVoxel)(this._location, updateData);
        behavior.onErase(this._dimension.simulation, x, y, z);
        return this;
    }
    async eraseAsync(updateData = {}) {
        this._mapLocation();
        const x = this.x;
        const y = this.y;
        const z = this.z;
        const voxel = this._dimension.simulation.getVoxelForUpdate(x, y, z);
        if (!voxel || voxel.isAir()) {
            await this.taskTool.voxel.erase.runAsync([this._location, updateData]);
            return;
        }
        const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
        await this.taskTool.voxel.erase.runAsync([this._location, updateData]);
        behavior.onErase(this._dimension.simulation, x, y, z);
    }
    eraseTemplate(voxelTemplate, updateData = {}) {
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    if (voxelTemplate.isAir(voxelTemplate.getIndex(x, y, z)))
                        continue;
                    const voxel = this.dataCursor.getVoxel(tx, ty, tz);
                    if (!voxel || voxel.isAir())
                        continue;
                    const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
                    behavior.onErase(this._dimension.simulation, tx, ty, tz);
                }
            }
        }
        (0,_Tasks_Paint_Erase_EraseVoxelTemplate__WEBPACK_IMPORTED_MODULE_9__["default"])(this.dimension, [this.x, this.y, this.z], voxelTemplate.toJSON(), updateData);
        return this;
    }
    async eraseTemplateAsync(voxelTemplate, updateData = {}) {
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    if (voxelTemplate.isAir(voxelTemplate.getIndex(x, y, z)))
                        continue;
                    const voxel = this.dataCursor.getVoxel(tx, ty, tz);
                    if (!voxel || voxel.isAir())
                        continue;
                    const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
                    behavior.onErase(this._dimension.simulation, tx, ty, tz);
                }
            }
        }
        await this.taskTool.voxel.eraseTemplate.runAsync([
            this.dimension,
            [this.x, this.y, this.z],
            voxelTemplate.toJSON(),
            updateData,
        ]);
        return this;
    }
    eraseSelection(selection, updateData = {}) {
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = selection.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    if (!selection.isSelected(tx, ty, tz))
                        continue;
                    const voxel = this.dataCursor.getVoxel(tx, ty, tz);
                    if (!voxel || voxel.isAir())
                        continue;
                    const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
                    behavior.onErase(this._dimension.simulation, tx, ty, tz);
                }
            }
        }
        (0,_Tasks_Paint_Erase_EraseVoxelSelection__WEBPACK_IMPORTED_MODULE_11__["default"])(this.dimension, [this.x, this.y, this.z], selection.toJSON(), updateData);
        return this;
    }
    async eraseSelectionAsync(selection, updateData = {}) {
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = selection.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    if (!selection.isSelected(tx, ty, tz))
                        continue;
                    const voxel = this.dataCursor.getVoxel(tx, ty, tz);
                    if (!voxel || voxel.isAir())
                        continue;
                    const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
                    behavior.onErase(this._dimension.simulation, tx, ty, tz);
                }
            }
        }
        await this.taskTool.voxel.eraseSelection.runAsync([
            this.dimension,
            [this.x, this.y, this.z],
            selection.toJSON(),
            updateData,
        ]);
        return this;
    }
    erasePath(voxelPath, updateData = {}) {
        forEachVoxelPathPosition(voxelPath, updateData, (tx, ty, tz) => {
            const voxel = this.dataCursor.getVoxel(tx, ty, tz);
            if (!voxel || voxel.isAir())
                return;
            const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
            behavior.onErase(this._dimension.simulation, tx, ty, tz);
        });
        (0,_Tasks_Paint_Erase_EraseVoxelPath__WEBPACK_IMPORTED_MODULE_10__["default"])(this.dimension, [this.x, this.y, this.z], voxelPath.toJSON(), updateData);
        return this;
    }
    async erasePathAsync(voxelPath, updateData = {}) {
        forEachVoxelPathPosition(voxelPath, updateData, (tx, ty, tz) => {
            const voxel = this.dataCursor.getVoxel(tx, ty, tz);
            if (!voxel || voxel.isAir())
                return;
            const behavior = getBehaviorForVoxelId(voxel.getVoxelId());
            behavior.onErase(this._dimension.simulation, tx, ty, tz);
        });
        await this.taskTool.voxel.erasePath.runAsync([
            this.dimension,
            [this.x, this.y, this.z],
            voxelPath.toJSON(),
            updateData,
        ]);
        return this;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/CropVoxelBehavior.js"
/*!********************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/CropVoxelBehavior.js ***!
  \********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../VoxelBehaviorsRegister */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister.js");
/* harmony import */ var _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Voxels/State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");


_VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelBehaviorsRegister.register({
    type: "dve_crop",
    onTick(simulation, voxel, x, y, z) {
        const downVoxel = simulation.nDataCursor.getVoxel(x, y - 1, z);
        if (downVoxel &&
            downVoxel.tags["dve_simulation_behavior"] == "dve_farmland") {
            const waterLevel = downVoxel.getLevel();
            if (waterLevel <= 0)
                return;
            const schema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__.VoxelSchemas.getStateSchema(voxel.getStringId());
            const plantLevel = schema
                .startEncoding(voxel.getState())
                .getNumber("level");
            if (plantLevel >= 7)
                return;
            voxel.setState(schema
                .startEncoding()
                .setNumber("level", plantLevel + 1)
                .getEncoded());
            simulation.bounds.updateDisplay(x, y, z);
        }
    },
});


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/DefaultVoxelBehavior.js"
/*!***********************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/DefaultVoxelBehavior.js ***!
  \***********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../VoxelBehaviorsRegister */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister.js");

_VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelBehaviorsRegister.register({
    type: "dve_default",
    needUpdate(simulation, voxel, x, y, z) {
        return false;
    },
    onInteract(simulation, voxel, x, y, z) { },
    onPaint(simulation, voxel, x, y, z) { },
    onErase(simulation, voxel, x, y, z) { },
    onTick(simulation, voxel, x, y, z) {
        //  console.log("tick the default", voxel.getStringId(),x,y,z);
    },
});


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/FarmlandVoxelBehavior.js"
/*!************************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/FarmlandVoxelBehavior.js ***!
  \************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../VoxelBehaviorsRegister */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister.js");
/* harmony import */ var _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Voxels/State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");


const levelChecks = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 0, 1],
    [0, 0, -1],
];
_VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelBehaviorsRegister.register({
    type: "dve_farmland",
    onTick(simulation, voxel, x, y, z) {
        let currentLevel = voxel.getLevel();
        let foundHigherLevel = false;
        let maxLevel = -1;
        for (let i = 0; i < 4; i++) {
            const nx = levelChecks[i][0] + x;
            const ny = levelChecks[i][1] + y;
            const nz = levelChecks[i][2] + z;
            const nVoxel = simulation.nDataCursor.getVoxel(nx, ny, nz);
            if (!nVoxel)
                continue;
            if (!nVoxel.isSameVoxel(voxel) && !nVoxel.substanceTags["dve_is_liquid"])
                continue;
            const nLevel = nVoxel.getLevel();
            if (currentLevel < nLevel) {
                foundHigherLevel = true;
            }
            if (maxLevel < nLevel) {
                maxLevel = nLevel;
            }
        }
        maxLevel = Math.max(0, maxLevel - 1);
        if (!foundHigherLevel) {
            if (currentLevel == 0) {
                if (Math.random() > 0.1)
                    return;
                const upVoxel = simulation.nDataCursor.getVoxel(x, y + 1, z);
                if (upVoxel && upVoxel.tags["dve_simulation_behavior"] == "dve_crop") {
                    return;
                }
                //turn to dirt
                voxel.setStringId("dve_dirt");
                voxel.setState(0);
                voxel.setMod(0);
                simulation.bounds.updateDisplay(x, y, z);
                return;
            }
            const newLevel = currentLevel - 1;
            if (newLevel == 0) {
                const schema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__.VoxelSchemas.getStateSchema(voxel.getStringId());
                voxel.setState(schema
                    .startEncoding(voxel.getState())
                    .setValue("moist", "false")
                    .getEncoded());
                simulation.bounds.updateDisplay(x, y, z);
            }
            voxel.setLevel(newLevel);
            return;
        }
        if (foundHigherLevel) {
            if (currentLevel < maxLevel) {
                const newLevel = currentLevel + 1;
                if (currentLevel == 0) {
                    const schema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_1__.VoxelSchemas.getStateSchema(voxel.getStringId());
                    voxel.setState(schema
                        .startEncoding(voxel.getState())
                        .setValue("moist", "true")
                        .getEncoded());
                    simulation.bounds.updateDisplay(x, y, z);
                }
                voxel.setLevel(newLevel);
                return;
            }
        }
    },
});


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/LiquidVoxelBehavior.js"
/*!**********************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/LiquidVoxelBehavior.js ***!
  \**********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../VoxelBehaviorsRegister */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister.js");



_VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelBehaviorsRegister.register({
    type: "dve_liquid",
    needUpdate(simulation, voxel, x, y, z) {
        if (!_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__.EngineSettings.doFlow)
            return false;
        let scheduleUpdate = false;
        for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors2D.length; i++) {
            const nx = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors2D[i][0] + x;
            const nz = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors2D[i][1] + z;
            const nVoxel = simulation.nDataCursor.getVoxel(nx, y, nz);
            if (nVoxel && !nVoxel.isSameVoxel(voxel) && nVoxel.isAir()) {
                scheduleUpdate = true;
                break;
            }
        }
        const downVoxel = simulation.nDataCursor.getVoxel(x, y - 1, z);
        if (downVoxel && !downVoxel.isSameVoxel(voxel) && downVoxel.isAir()) {
            scheduleUpdate = true;
        }
        if (scheduleUpdate) {
            simulation.scheduleUpdate("dve_liquid", x, y, z, 0);
        }
        return scheduleUpdate;
    },
    onPaint(simulation, voxel, x, y, z) {
        if (!_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__.EngineSettings.doFlow)
            return;
        simulation.scheduleUpdate("dve_liquid", x, y, z, 0);
    },
    onErase(simulation, voxel, x, y, z) {
        if (!_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__.EngineSettings.doFlow)
            return;
        voxel.setLevelState(2);
        for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D.length; i++) {
            const nx = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][0] + x;
            const ny = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][1] + y;
            const nz = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][2] + z;
            const nVoxel = simulation.sDataCursor.getVoxel(nx, ny, nz);
            if (!nVoxel || !nVoxel.substanceTags["dve_is_liquid"])
                continue;
            simulation.scheduleUpdate("dve_liquid", nx, ny, nz, 0);
        }
        simulation.scheduleUpdate("dve_liquid", x, y, z, 10);
    },
});


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/index.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/index.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _DefaultVoxelBehavior__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DefaultVoxelBehavior */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/DefaultVoxelBehavior.js");
/* harmony import */ var _LiquidVoxelBehavior__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./LiquidVoxelBehavior */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/LiquidVoxelBehavior.js");
/* harmony import */ var _FarmlandVoxelBehavior__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./FarmlandVoxelBehavior */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/FarmlandVoxelBehavior.js");
/* harmony import */ var _CropVoxelBehavior__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./CropVoxelBehavior */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/CropVoxelBehavior.js");






/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviors.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviors.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelBehavior: () => (/* binding */ VoxelBehavior)
/* harmony export */ });
class VoxelBehavior {
    data;
    constructor(data) {
        this.data = data;
    }
    needUpdate(simulation, x, y, z) {
        if (!this.data.needUpdate)
            return;
        const voxel = simulation.getVoxelForUpdate(x, y, z);
        return this.data.needUpdate(simulation, voxel, x, y, z);
    }
    onInteract(simulation, x, y, z) {
        if (!this.data.onInteract)
            return;
        const voxel = simulation.getVoxelForUpdate(x, y, z);
        this.data.onInteract(simulation, voxel, x, y, z);
    }
    onPaint(simulation, x, y, z) {
        if (!this.data.onPaint)
            return;
        const voxel = simulation.getVoxelForUpdate(x, y, z);
        this.data.onPaint(simulation, voxel, x, y, z);
    }
    onErase(simulation, x, y, z) {
        if (!this.data.onErase)
            return;
        const voxel = simulation.getVoxelForUpdate(x, y, z);
        this.data.onErase(simulation, voxel, x, y, z);
    }
    onTick(simulation, x, y, z) {
        if (!this.data.onTick)
            return;
        const voxel = simulation.getVoxelForUpdate(x, y, z);
        this.data.onTick(simulation, voxel, x, y, z);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister.js"
/*!*******************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister.js ***!
  \*******************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelBehaviorsRegister: () => (/* binding */ VoxelBehaviorsRegister)
/* harmony export */ });
/* harmony import */ var _VoxelBehaviors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VoxelBehaviors */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviors.js");

class VoxelBehaviorsRegister {
    static behaviors = new Map();
    static register(data) {
        if (!data.inherits && data.type != "dve_default")
            data.inherits = "dve_default";
        if (data.inherits) {
            const otherType = this.get(data.inherits);
            for (const key in otherType) {
                if (key == "type" || key == "inherits")
                    continue;
                if (!data[key] && otherType[key]) {
                    data[key] = otherType[key];
                }
            }
        }
        this.behaviors.set(data.type, new _VoxelBehaviors__WEBPACK_IMPORTED_MODULE_0__.VoxelBehavior(data));
    }
    static get(type) {
        const behavior = this.behaviors.get(type);
        if (!behavior)
            throw new Error(`Voxel behavior ${type} does not exist`);
        return behavior;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelUpdate.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelUpdate.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/index.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/index.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelBehavior: () => (/* reexport safe */ _VoxelBehaviors__WEBPACK_IMPORTED_MODULE_2__.VoxelBehavior),
/* harmony export */   VoxelBehaviorsRegister: () => (/* reexport safe */ _VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_1__.VoxelBehaviorsRegister)
/* harmony export */ });
/* harmony import */ var _Types_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Types/index */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/Types/index.js");
/* harmony import */ var _VoxelBehaviorsRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelBehaviorsRegister */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister.js");
/* harmony import */ var _VoxelBehaviors__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./VoxelBehaviors */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelBehaviors.js");
/* harmony import */ var _VoxelUpdate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./VoxelUpdate */ "../../packages/vlox/dist/WorldSimulation/Voxels/Behaviors/VoxelUpdate.js");






/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/Types/LiquidVoxelUpdate.js"
/*!****************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/Types/LiquidVoxelUpdate.js ***!
  \****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _VoxelTickUpdateRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../VoxelTickUpdateRegister */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateRegister.js");
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Hydrology/HydrologyDebugMetrics */ "../../packages/vlox/dist/WorldSimulation/Hydrology/HydrologyDebugMetrics.js");




const floodOutChecks = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 0, 1],
    [0, 0, -1],
];
const determineLevelChecks = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 0, 1],
    [0, 0, -1],
    [0, 1, 0],
];
function determineLiquidLevel(simulation, sourceVoxel, x, y, z) {
    const originalLevel = sourceVoxel.getLevel();
    if (sourceVoxel.getLevelState() == 1) {
        const upVoxel = simulation.nDataCursor.getVoxel(x, y + 1, z);
        if (!upVoxel || !upVoxel.isSameVoxel(sourceVoxel))
            return Infinity;
        return 7;
    }
    if (originalLevel == 7)
        return 7;
    let highestNeighborLevel = -1;
    let foundHigherLevel = false;
    for (let i = 0; i < determineLevelChecks.length; i++) {
        const nx = x + determineLevelChecks[i][0];
        const ny = y + determineLevelChecks[i][1];
        const nz = z + determineLevelChecks[i][2];
        const voxel = simulation.nDataCursor.getVoxel(nx, ny, nz);
        if (!voxel || !voxel.isSameVoxel(sourceVoxel))
            continue;
        const neighborLevel = voxel.getLevel();
        if (neighborLevel > originalLevel) {
            foundHigherLevel = true;
        }
        if (neighborLevel > highestNeighborLevel) {
            highestNeighborLevel = neighborLevel;
        }
    }
    if (!foundHigherLevel) {
        return Infinity;
    }
    if (highestNeighborLevel <= originalLevel) {
        return originalLevel;
    }
    return Math.max(0, highestNeighborLevel - 1);
}
_VoxelTickUpdateRegister__WEBPACK_IMPORTED_MODULE_0__.VoxelTickUpdateRegister.registerType({
    type: "dve_liquid",
    run(simulation, voxel, update) {
        if (!_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.doFlow)
            return;
        (0,_Hydrology_HydrologyDebugMetrics__WEBPACK_IMPORTED_MODULE_3__.recordHydrologyLiquidRun)();
        const { x, y, z } = update;
        const liquidUpdateRate = 3;
        const currentLevel = voxel.getLevel();
        const levelState = voxel.getLevelState();
        if (levelState == 1 && currentLevel < 7) {
            voxel.setLevel(7);
            voxel.updateVoxel(0);
            simulation.scheduleUpdate("dve_liquid", x, y, z, liquidUpdateRate);
            simulation.bounds.updateDisplay(x, y, z);
            return;
        }
        if (levelState == 2) {
            voxel.setLevelState(0);
            voxel.updateVoxel(0);
            for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D.length; i++) {
                const nx = x + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D[i][0];
                const ny = y + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D[i][1];
                const nz = z + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D[i][2];
                const voxel = simulation.nDataCursor.getVoxel(nx, ny, nz);
                if (!voxel || !voxel.substanceTags["dve_is_liquid"])
                    continue;
                simulation.scheduleUpdate("dve_liquid", nx, ny, nz, 0);
            }
            return;
        }
        if (currentLevel == 0) {
            const downVoxel = simulation.nDataCursor.getVoxel(x, y - 1, z);
            if (downVoxel &&
                downVoxel.isSameVoxel(voxel) &&
                downVoxel.getLevelState() == 1) {
                simulation.scheduleUpdate("dve_liquid", x, y - 1, z, liquidUpdateRate);
            }
            simulation.brush.setXYZ(x, y, z).erase();
            simulation.bounds.updateDisplay(x, y, z);
            for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D.length; i++) {
                const nx = x + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D[i][0];
                const ny = y + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D[i][1];
                const nz = z + _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D[i][2];
                const voxel = simulation.nDataCursor.getVoxel(nx, ny, nz);
                voxel?.updateVoxel(2);
            }
            return;
        }
        const finalLevel = determineLiquidLevel(simulation, voxel, x, y, z);
        if (finalLevel == Infinity) {
            const newLevel = currentLevel - 1;
            voxel.setLevel(newLevel);
            voxel.updateVoxel(0);
            if (levelState == 1)
                voxel.setLevelState(0);
            simulation.scheduleUpdate("dve_liquid", x, y, z, liquidUpdateRate);
            simulation.bounds.updateDisplay(x, y, z);
            for (let i = 0; i < 4; i++) {
                const nx = floodOutChecks[i][0] + x;
                const ny = floodOutChecks[i][1] + y;
                const nz = floodOutChecks[i][2] + z;
                const nVoxel = simulation.nDataCursor.getVoxel(nx, ny, nz);
                if (!nVoxel || !nVoxel.isSameVoxel(voxel))
                    continue;
                const nState = nVoxel.getLevelState();
                if (nState == 2)
                    continue;
                if (nVoxel.getLevel() > newLevel) {
                    simulation.scheduleUpdate("dve_liquid", nx, ny, nz, liquidUpdateRate);
                }
            }
            return;
        }
        if (currentLevel < finalLevel) {
            voxel.setLevel(currentLevel + 1);
            voxel.updateVoxel(0);
            simulation.scheduleUpdate("dve_liquid", x, y, z, liquidUpdateRate);
            simulation.bounds.updateDisplay(x, y, z);
        }
        const downVoxel = simulation.nDataCursor.getVoxel(x, y - 1, z);
        const below = simulation.tickCursor[1 /* VoxelFaces.Down */].getVoxel(x, y - 2, z);
        const isSame = downVoxel && downVoxel.isSameVoxel(voxel);
        if (downVoxel && (downVoxel.isAir() || isSame)) {
            let addToTick = false;
            if (downVoxel.isAir()) {
                simulation.brush
                    .setXYZ(x, y - 1, z)
                    .setId(voxel.getStringId())
                    .setLevel((!below?.isAir() && !below?.isSameVoxel(voxel)) ? 7 : 0)
                    .setLevelState((below?.isAir() || below?.isSameVoxel(voxel)) ? 1 : 0)
                    .paint()
                    .clear();
                addToTick = true;
            }
            else {
                /*   if (
                    downVoxel.getLevelState() !== 1 &&
                    below &&
                    below.isSameVoxel(voxel)
                  ) {
                    downVoxel.setLevel(7);
                    downVoxel.setLevelState(1);
                    downVoxel.updateVoxel(0);
                    addToTick = true;
                  } */
            }
            if (addToTick) {
                simulation.bounds.updateDisplay(x, y - 1, z);
                simulation.scheduleUpdate("dve_liquid", x, y - 1, z, liquidUpdateRate);
            }
            return;
        }
        for (let i = 0; i < 4; i++) {
            const nx = floodOutChecks[i][0] + x;
            const ny = floodOutChecks[i][1] + y;
            const nz = floodOutChecks[i][2] + z;
            const nVoxel = simulation.nDataCursor.getVoxel(nx, ny, nz);
            if (!nVoxel || !(nVoxel.isSameVoxel(voxel) || nVoxel.isAir()))
                continue;
            const vLevel = nVoxel.getLevel();
            const nState = nVoxel.getLevelState();
            if (nState == 2)
                continue;
            if (vLevel + 1 < currentLevel) {
                simulation.brush
                    .setId(voxel.getStringId())
                    .setXYZ(nx, ny, nz)
                    .setLevel(vLevel + 1)
                    .setLevelState(1)
                    .paint();
                simulation.bounds.updateDisplay(nx, ny, nz);
                if (currentLevel - 1 > 0) {
                    simulation.scheduleUpdate("dve_liquid", nx, ny, nz, liquidUpdateRate);
                }
            }
        }
        simulation.brush.clear();
    },
});


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/Types/index.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/Types/index.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _LiquidVoxelUpdate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./LiquidVoxelUpdate */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/Types/LiquidVoxelUpdate.js");



/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdate.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdate.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTickUpdate: () => (/* binding */ VoxelTickUpdate)
/* harmony export */ });
class VoxelTickUpdate {
    type;
    x;
    y;
    z;
    data;
    constructor(type, x, y, z, data) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.z = z;
        this.data = data;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateRegister.js"
/*!****************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateRegister.js ***!
  \****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTickUpdateRegister: () => (/* binding */ VoxelTickUpdateRegister)
/* harmony export */ });
/* harmony import */ var _VoxelTickUpdateType__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VoxelTickUpdateType */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateType.js");

class VoxelTickUpdateRegister {
    static _types = new Map();
    static getUpdateType(id) {
        const type = this._types.get(id);
        if (!type)
            throw new Error(`Voxel update type ${id} does not exist`);
        return type;
    }
    static registerType(data) {
        this._types.set(data.type, new _VoxelTickUpdateType__WEBPACK_IMPORTED_MODULE_0__.VoxelTickUpdateType(data));
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateType.js"
/*!************************************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateType.js ***!
  \************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTickUpdateType: () => (/* binding */ VoxelTickUpdateType)
/* harmony export */ });
class VoxelTickUpdateType {
    data;
    constructor(data) {
        this.data = data;
    }
    run(runData, update) {
        const voxel = runData.getVoxelForUpdate(update.x, update.y, update.z);
        this.data.run(runData, voxel, update);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/index.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/index.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTickUpdate: () => (/* reexport safe */ _VoxelTickUpdate__WEBPACK_IMPORTED_MODULE_1__.VoxelTickUpdate),
/* harmony export */   VoxelTickUpdateRegister: () => (/* reexport safe */ _VoxelTickUpdateRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelTickUpdateRegister),
/* harmony export */   VoxelTickUpdateType: () => (/* reexport safe */ _VoxelTickUpdateType__WEBPACK_IMPORTED_MODULE_3__.VoxelTickUpdateType)
/* harmony export */ });
/* harmony import */ var _Types_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Types/index */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/Types/index.js");
/* harmony import */ var _VoxelTickUpdate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelTickUpdate */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdate.js");
/* harmony import */ var _VoxelTickUpdateRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./VoxelTickUpdateRegister */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateRegister.js");
/* harmony import */ var _VoxelTickUpdateType__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./VoxelTickUpdateType */ "../../packages/vlox/dist/WorldSimulation/Voxels/Ticks/VoxelTickUpdateType.js");






/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/WorldSimulation.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/WorldSimulation.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldSimulation: () => (/* binding */ WorldSimulation)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Tools_Tasks_TasksTool__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Tools/Tasks/TasksTool */ "../../packages/vlox/dist/Tools/Tasks/TasksTool.js");
/* harmony import */ var _Dimensions_Generator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Dimensions/Generator */ "../../packages/vlox/dist/WorldSimulation/Dimensions/Generator.js");
/* harmony import */ var _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Internal/WorldSimulationTasks */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTasks.js");
/* harmony import */ var _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Internal/WorldSimulationTools */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationTools.js");
/* harmony import */ var _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Internal/WorldSimulationDimensions */ "../../packages/vlox/dist/WorldSimulation/Internal/WorldSimulationDimensions.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Procedures_InitalLoad__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Procedures/InitalLoad */ "../../packages/vlox/dist/WorldSimulation/Procedures/InitalLoad.js");
/* harmony import */ var _Procedures_SaveAllSectors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Procedures/SaveAllSectors */ "../../packages/vlox/dist/WorldSimulation/Procedures/SaveAllSectors.js");
/* harmony import */ var _Internal_runActiveSectorUpdate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Internal/runActiveSectorUpdate */ "../../packages/vlox/dist/WorldSimulation/Internal/runActiveSectorUpdate.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");











let initalized = false;
/**# Infinite World Generation IWG
 * Object to handle the loading and generating the world around a created generator.
 */
class WorldSimulation {
    static _cullGenerators = [];
    static _generators = [];
    static addDimension(id) {
        _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationDimensions.addDimension(id);
    }
    static Procedures = {
        InitalLoad: _Procedures_InitalLoad__WEBPACK_IMPORTED_MODULE_7__.InitalLoad,
        SaveAllSectors: _Procedures_SaveAllSectors__WEBPACK_IMPORTED_MODULE_8__["default"],
    };
    static logTasks() {
        return {
            loading: [
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldLoadTasks.getTotal(0),
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldLoadTasks.getTotalWaitingFor(0),
            ],
            generating: [
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldGenTasks.getTotal(0),
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldGenTasks.getTotalWaitingFor(0),
            ],
            propagating: [
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldPropagationTasks.getTotal(0),
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldPropagationTasks.getTotalWaitingFor(0),
            ],
            sun: [
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldSunTasks.getTotal(0),
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldSunTasks.getTotalWaitingFor(0),
            ],
            building: [
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.buildTasks.getTotal(0),
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.buildTasks.getTotalWaitingFor(0),
            ],
            unbuilding: [
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.unbuildTasks.getTotal(0),
                _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.unbuildTasks.getTotalWaitingFor(0),
            ],
        };
    }
    static init(data) {
        initalized = true;
        _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTools.parent = data.parent;
        _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTools.taskTool = new _Tools_Tasks_TasksTool__WEBPACK_IMPORTED_MODULE_1__.TaskTool(data.meshers, data.generators);
        if (data.worldStorage)
            _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTools.worldStorage = data.worldStorage;
    }
    static createGenerator(data) {
        if (!initalized)
            throw new Error(`IWG must be initalized first before creating generator`);
        return new _Dimensions_Generator__WEBPACK_IMPORTED_MODULE_2__.Generator({
            dimension: data.dimension ? data.dimension : 0,
            position: data.position ? data.position : _amodx_math__WEBPACK_IMPORTED_MODULE_6__.Vector3Like.Create(),
            renderRadius: data.renderRadius ? data.renderRadius : 150,
            tickRadius: data.tickRadius ? data.tickRadius : 150,
            generationRadius: data.generationRadius ? data.generationRadius : 250,
            maxRadius: data.maxRadius ? data.maxRadius : 300,
            building: data.building ? data.building : undefined,
        });
    }
    static addGenerator(generator) {
        this._generators.push(generator);
        _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationDimensions.getDimension(generator._dimension).addGenerator(generator);
    }
    static getDimension(id) {
        return _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationDimensions.getDimension(id);
    }
    static removeGenerator(generator) {
        _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationDimensions.getDimension(generator._dimension).removeGenerator(generator);
        for (let i = 0; i < this._generators.length; i++) {
            if (this._generators[i] == generator) {
                this._generators.splice(i, 1);
                return true;
            }
        }
        return false;
    }
    static doTickUpdates = true;
    static clearAll() {
        for (const [, dimension] of _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationDimensions._dimensions) {
            dimension.clearAll();
        }
        _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTools.parent.runTask("clear-all", []);
        const meshers = _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTools.taskTool.meshers;
        if (meshers instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Thread) {
            meshers.runTask("clear-all", []);
        }
        else {
            meshers.runTaskForAll("clear-all", []);
        }
        const generators = _Internal_WorldSimulationTools__WEBPACK_IMPORTED_MODULE_4__.WorldSimulationTools.taskTool.generators;
        if (generators instanceof _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Thread) {
            generators.runTask("clear-all", []);
        }
        else {
            generators.runTaskForAll("clear-all", []);
        }
        _World_WorldRegister__WEBPACK_IMPORTED_MODULE_10__.WorldRegister.clearAll();
    }
    static tick(generationOnly = false, buildOnly = false) {
        let total = 0;
        for (const [, dimension] of _Internal_WorldSimulationDimensions__WEBPACK_IMPORTED_MODULE_5__.WorldSimulationDimensions._dimensions) {
            dimension.incrementTick();
            for (let i = 0; i < dimension.activeSectors._sectors.length; i++) {
                total += dimension.activeSectors._sectors[i].tickQueue.getTotalTicks();
                if (buildOnly) {
                    dimension.activeSectors._sectors[i].updateGenAllDone();
                }
                dimension.activeSectors._sectors[i].tickUpdate(this.doTickUpdates);
                if (!buildOnly) {
                    dimension.activeSectors._sectors[i].generateUpdate();
                }
            }
        }
        let needActiveSectorUpdate = false;
        for (const gen of this._generators) {
            gen.update();
            if (gen._dirty || gen._isNew) {
                gen._isNew = false;
                gen._dirty = false;
                needActiveSectorUpdate = true;
            }
        }
        if (needActiveSectorUpdate) {
            (0,_Internal_runActiveSectorUpdate__WEBPACK_IMPORTED_MODULE_9__.runActiveSectorUpdate)();
        }
        if (!buildOnly) {
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldLoadTasks.runTask();
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldGenTasks.runTask();
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldDecorateTasks.runTask();
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldSunTasks.runTask();
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.worldPropagationTasks.runTask();
        }
        if (generationOnly)
            return;
        _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.buildTasks.runTask(64);
        if (!buildOnly) {
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.saveTasks.runTask(50);
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.unloadTasks.runTask(50);
            _Internal_WorldSimulationTasks__WEBPACK_IMPORTED_MODULE_3__.WorldSimulationTasks.unbuildTasks.runTask();
        }
        return total;
    }
}
WorldSimulation.addDimension(0);


/***/ },

/***/ "../../packages/vlox/dist/WorldSimulation/index.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/WorldSimulation/index.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InitalLoad: () => (/* reexport safe */ _Procedures_InitalLoad__WEBPACK_IMPORTED_MODULE_1__.InitalLoad),
/* harmony export */   WorldSimulation: () => (/* reexport safe */ _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__.WorldSimulation)
/* harmony export */ });
/* harmony import */ var _WorldSimulation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./WorldSimulation */ "../../packages/vlox/dist/WorldSimulation/WorldSimulation.js");
/* harmony import */ var _Procedures_InitalLoad__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Procedures/InitalLoad */ "../../packages/vlox/dist/WorldSimulation/Procedures/InitalLoad.js");




/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/******/ 	// the startup function
/******/ 	__webpack_require__.x = () => {
/******/ 		// Load entry module and return exports
/******/ 		// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 		var __webpack_exports__ = __webpack_require__.O(undefined, ["vendors-node_modules_babylonjs_core_Cameras_arcRotateCamera_js-node_modules_babylonjs_core_En-1ceb75","libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Templates_VoxelTemplateRegister_js","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511"], () => (__webpack_require__("./src/Contexts/World/index.ts")))
/******/ 		__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 		return __webpack_exports__;
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/async module */
/******/ 	(() => {
/******/ 		var hasSymbol = typeof Symbol === "function";
/******/ 		var webpackQueues = hasSymbol ? Symbol("webpack queues") : "__webpack_queues__";
/******/ 		var webpackExports = hasSymbol ? Symbol("webpack exports") : "__webpack_exports__";
/******/ 		var webpackError = hasSymbol ? Symbol("webpack error") : "__webpack_error__";
/******/ 		
/******/ 		var resolveQueue = (queue) => {
/******/ 			if(queue && queue.d < 1) {
/******/ 				queue.d = 1;
/******/ 				queue.forEach((fn) => (fn.r--));
/******/ 				queue.forEach((fn) => (fn.r-- ? fn.r++ : fn()));
/******/ 			}
/******/ 		}
/******/ 		var wrapDeps = (deps) => (deps.map((dep) => {
/******/ 			if(dep !== null && typeof dep === "object") {
/******/ 		
/******/ 				if(dep[webpackQueues]) return dep;
/******/ 				if(dep.then) {
/******/ 					var queue = [];
/******/ 					queue.d = 0;
/******/ 					dep.then((r) => {
/******/ 						obj[webpackExports] = r;
/******/ 						resolveQueue(queue);
/******/ 					}, (e) => {
/******/ 						obj[webpackError] = e;
/******/ 						resolveQueue(queue);
/******/ 					});
/******/ 					var obj = {};
/******/ 		
/******/ 					obj[webpackQueues] = (fn) => (fn(queue));
/******/ 					return obj;
/******/ 				}
/******/ 			}
/******/ 			var ret = {};
/******/ 			ret[webpackQueues] = x => {};
/******/ 			ret[webpackExports] = dep;
/******/ 			return ret;
/******/ 		}));
/******/ 		__webpack_require__.a = (module, body, hasAwait) => {
/******/ 			var queue;
/******/ 			hasAwait && ((queue = []).d = -1);
/******/ 			var depQueues = new Set();
/******/ 			var exports = module.exports;
/******/ 			var currentDeps;
/******/ 			var outerResolve;
/******/ 			var reject;
/******/ 			var promise = new Promise((resolve, rej) => {
/******/ 				reject = rej;
/******/ 				outerResolve = resolve;
/******/ 			});
/******/ 			promise[webpackExports] = exports;
/******/ 			promise[webpackQueues] = (fn) => (queue && fn(queue), depQueues.forEach(fn), promise["catch"](x => {}));
/******/ 			module.exports = promise;
/******/ 			var handle = (deps) => {
/******/ 				currentDeps = wrapDeps(deps);
/******/ 				var fn;
/******/ 				var getResult = () => (currentDeps.map((d) => {
/******/ 		
/******/ 					if(d[webpackError]) throw d[webpackError];
/******/ 					return d[webpackExports];
/******/ 				}))
/******/ 				var promise = new Promise((resolve) => {
/******/ 					fn = () => (resolve(getResult));
/******/ 					fn.r = 0;
/******/ 					var fnQueue = (q) => (q !== queue && !depQueues.has(q) && (depQueues.add(q), q && !q.d && (fn.r++, q.push(fn))));
/******/ 					currentDeps.map((dep) => (dep[webpackQueues](fnQueue)));
/******/ 				});
/******/ 				return fn.r ? promise : getResult();
/******/ 			}
/******/ 			var done = (err) => ((err ? reject(promise[webpackError] = err) : outerResolve(exports)), resolveQueue(queue))
/******/ 			body(handle, done);
/******/ 			queue && queue.d < 0 && (queue.d = 0);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks and chunks that the entrypoint depends on
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + chunkId + ".bundle.js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		__webpack_require__.p = "/";
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/importScripts chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded chunks
/******/ 		// "1" means "already loaded"
/******/ 		var installedChunks = {
/******/ 			"src_Contexts_World_index_ts": 1
/******/ 		};
/******/ 		
/******/ 		// importScripts chunk loading
/******/ 		var installChunk = (data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			for(var moduleId in moreModules) {
/******/ 				if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 					__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 				}
/******/ 			}
/******/ 			if(runtime) runtime(__webpack_require__);
/******/ 			while(chunkIds.length)
/******/ 				installedChunks[chunkIds.pop()] = 1;
/******/ 			parentChunkLoadingFunction(data);
/******/ 		};
/******/ 		__webpack_require__.f.i = (chunkId, promises) => {
/******/ 			// "1" is the signal for "already loaded"
/******/ 			if(!installedChunks[chunkId]) {
/******/ 				if(true) { // all chunks have JS
/******/ 					importScripts(__webpack_require__.p + __webpack_require__.u(chunkId));
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || [];
/******/ 		var parentChunkLoadingFunction = chunkLoadingGlobal.push.bind(chunkLoadingGlobal);
/******/ 		chunkLoadingGlobal.push = installChunk;
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/startup chunk dependencies */
/******/ 	(() => {
/******/ 		var next = __webpack_require__.x;
/******/ 		__webpack_require__.x = () => {
/******/ 			return Promise.all(["vendors-node_modules_babylonjs_core_Cameras_arcRotateCamera_js-node_modules_babylonjs_core_En-1ceb75","libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Templates_VoxelTemplateRegister_js","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511"].map(__webpack_require__.e, __webpack_require__)).then(next);
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// run startup
/******/ 	var __webpack_exports__ = __webpack_require__.x();
/******/ 	
/******/ })()
;
//# sourceMappingURL=src_Contexts_World_index_ts.bundle.js.map