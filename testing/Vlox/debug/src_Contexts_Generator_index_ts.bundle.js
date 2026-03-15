/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Contexts/Generator/WorldGen.ts"
/*!********************************************!*\
  !*** ./src/Contexts/Generator/WorldGen.ts ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldGen: () => (/* binding */ WorldGen)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_Tasks_WorldGeneration_WorldGeneration__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Tasks/WorldGeneration/WorldGeneration */ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGeneration.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");


class WorldGen {
    static instance;
    brush;
    constructor() {
        if (WorldGen.instance)
            return WorldGen.instance;
        WorldGen.instance = this;
    }
    init() {
        this.brush = _divinevoxel_vlox_Tasks_WorldGeneration_WorldGeneration__WEBPACK_IMPORTED_MODULE_0__.WorldGeneration.getBrush();
        _divinevoxel_vlox_Tasks_WorldGeneration_WorldGeneration__WEBPACK_IMPORTED_MODULE_0__.WorldGeneration.setWorldGen(this);
    }
    async generate(dimension, cx, y, cz) {
        const brush = this.brush;
        brush.start(dimension, cx, y, cz);
        const chunkWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.bounds.x;
        const chunkDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.bounds.z;
        let minus = 0;
        const startY = 60;
        if (cx == 0 && cz == 0) {
            for (let x = cx; x < chunkWidth + cx; x++) {
                for (let z = cz; z < chunkDepth + cz; z++) {
                    brush.setId("dve_dread_stone").setXYZ(x, startY, z).paint();
                    if (x - cx == 7 && z - cz == 7) {
                        brush
                            .setId("dve_dream_fence")
                            .setXYZ(x, startY + 1, z)
                            .paint();
                        brush.setXYZ(x + 1, startY + 1, z).paint();
                        brush.setXYZ(x - 1, startY + 1, z).paint();
                        brush.setXYZ(x, startY + 1, z + 1).paint();
                        brush.setXYZ(x, startY + 1, z - 1).paint();
                    }
                    /*
          
                    if (x - cx == 7 && z - cz == 7) {
                      brush
                        .setId("dve_liquid_dream_ether")
                        .setLevel(7)
                        .setXYZ(x, startY + 1, z)!
                        .paint();
                      brush.clear();
                    } else {
                      brush
                        .setId("dve_farmland")
                        .setXYZ(x, startY + 1, z)
                        .paint();
                      if (Math.random() > 0.1) {
                        brush
                          .setId("dve_wheat")
                          .setXYZ(x, startY + 2, z)
                          .paint();
                      }
                    } */
                }
            }
        }
        else {
            brush.setId("dve_dread_stone");
            for (let x = cx + minus; x < chunkWidth + cx - minus; x++) {
                for (let z = cz + minus; z < chunkDepth + cz - minus; z++) {
                    brush.setXYZ(x, startY + y, z).paint();
                }
            }
        }
        /*
           const height = 10;
          for (let y = 0; y < 1 + height; y++) {
            //   if (y % 2 == 0) continue;
            for (let x = cx + minus; x < chunkWidth + cx - minus; x++) {
              for (let z = cz + minus; z < chunkDepth + cz - minus; z++) {
                brush.setXYZ(x, y, z)!.paint();
              }
            }
            minus++;
          }
         */
        brush.stop();
    }
    async decorate(dimension, cx, y, cz) { }
}


/***/ },

/***/ "./src/Contexts/Generator/index.ts"
/*!*****************************************!*\
  !*** ./src/Contexts/Generator/index.ts ***!
  \*****************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _divinevoxel_vlox_Init_StartGenerator__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Init/StartGenerator */ "../../packages/vlox/dist/Init/StartGenerator.js");
/* harmony import */ var _WorldGen__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WorldGen */ "./src/Contexts/Generator/WorldGen.ts");


const gen = new _WorldGen__WEBPACK_IMPORTED_MODULE_1__.WorldGen();
gen.init();
await (0,_divinevoxel_vlox_Init_StartGenerator__WEBPACK_IMPORTED_MODULE_0__.StartGenerator)({});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ "../../packages/vlox/dist/Contexts/Base/Remote/InitWorldDataSync.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Base/Remote/InitWorldDataSync.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../World/Types/WorldDataSyncIds.js */ "../../packages/vlox/dist/World/Types/WorldDataSyncIds.js");
/* harmony import */ var _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../World/WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");



/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(worldThread) {
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__.WorldDataSyncIds.SyncDimension, (data) => {
        _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.dimensions.add(data.index, data.id);
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__.WorldDataSyncIds.UnSyncDimension, (data) => {
        //  register.dimensions.re(data.id);
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__.WorldDataSyncIds.SyncSector, (data) => {
        _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.add(data[0][0], data[0][1], data[0][2], data[0][3], data[1]);
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__.WorldDataSyncIds.UnSyncSector, (data) => {
        _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.remove(...data);
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__.WorldDataSyncIds.CheckInSector, (data) => {
        _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.add(data[0][0], data[0][1], data[0][2], data[0][3], data[1]);
    });
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__.WorldDataSyncIds.CheckOutSector, (location) => {
        const buffer = _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.remove(...location);
        if (!buffer) {
            console.warn("Not buffer returned when checking out sector", location);
            return;
        }
        worldThread.runTask(_World_Types_WorldDataSyncIds_js__WEBPACK_IMPORTED_MODULE_1__.WorldDataSyncIds.CheckInSector, [location, buffer], [buffer]);
    });
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Generator/DivineVoxelEngineGenerator.js"
/*!*********************************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Generator/DivineVoxelEngineGenerator.js ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DivineVoxelEngineGenerator: () => (/* binding */ DivineVoxelEngineGenerator)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _GeneratorThreads_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./GeneratorThreads.js */ "../../packages/vlox/dist/Contexts/Generator/GeneratorThreads.js");
//threadcomm


class DivineVoxelEngineGenerator {
    static environment = "browser";
    static instance;
    TC = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads;
    threads = new _GeneratorThreads_js__WEBPACK_IMPORTED_MODULE_1__.GeneratorThreadsManager();
    constructor() {
        if (DivineVoxelEngineGenerator.instance)
            return DivineVoxelEngineGenerator.instance;
        DivineVoxelEngineGenerator.instance = this;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Generator/GeneratorThreads.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Generator/GeneratorThreads.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GeneratorThreadsManager: () => (/* binding */ GeneratorThreadsManager)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Base_ThreadManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Base/ThreadManager */ "../../packages/vlox/dist/Contexts/Base/ThreadManager.js");


const world = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.createThread("world");
class GeneratorThreadsManager extends _Base_ThreadManager__WEBPACK_IMPORTED_MODULE_1__.ThreadManager {
    static instnace;
    parent = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.parent;
    world = world;
    constructor() {
        super();
        GeneratorThreadsManager.instnace = this;
        this.addThread(this.world);
        this.addThread(this.parent);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Generator/index.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Generator/index.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DivineVoxelEngineGenerator: () => (/* reexport safe */ _DivineVoxelEngineGenerator_js__WEBPACK_IMPORTED_MODULE_0__.DivineVoxelEngineGenerator)
/* harmony export */ });
/* harmony import */ var _DivineVoxelEngineGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DivineVoxelEngineGenerator.js */ "../../packages/vlox/dist/Contexts/Generator/DivineVoxelEngineGenerator.js");



/***/ },

/***/ "../../packages/vlox/dist/Init/StartGenerator.js"
/*!*******************************************************!*\
  !*** ../../packages/vlox/dist/Init/StartGenerator.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StartGenerator: () => (/* binding */ StartGenerator)
/* harmony export */ });
/* harmony import */ var _Contexts_Base_Remote_InitDataSync__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Contexts/Base/Remote/InitDataSync */ "../../packages/vlox/dist/Contexts/Base/Remote/InitDataSync.js");
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Util_Environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Util/Environment */ "../../packages/vlox/dist/Util/Environment.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Tasks_Paint_InitTasks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Tasks/Paint/InitTasks */ "../../packages/vlox/dist/Tasks/Paint/InitTasks.js");
/* harmony import */ var _Tasks_Propagation_InitTasks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Tasks/Propagation/InitTasks */ "../../packages/vlox/dist/Tasks/Propagation/InitTasks.js");
/* harmony import */ var _Tasks_WorldGeneration_InitTasks__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Tasks/WorldGeneration/InitTasks */ "../../packages/vlox/dist/Tasks/WorldGeneration/InitTasks.js");
/* harmony import */ var _Contexts_Base_Remote_InitWorldDataSync__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Contexts/Base/Remote/InitWorldDataSync */ "../../packages/vlox/dist/Contexts/Base/Remote/InitWorldDataSync.js");
/* harmony import */ var _World_Archive_InitTasks__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../World/Archive/InitTasks */ "../../packages/vlox/dist/World/Archive/InitTasks.js");
/* harmony import */ var _Contexts_Generator__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../Contexts/Generator */ "../../packages/vlox/dist/Contexts/Generator/index.js");










async function StartGenerator(data = {}) {
    _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__.WorldRegister.proxy = true;
    const DVEG = new _Contexts_Generator__WEBPACK_IMPORTED_MODULE_9__.DivineVoxelEngineGenerator();
    _Contexts_Generator__WEBPACK_IMPORTED_MODULE_9__.DivineVoxelEngineGenerator.environment = _Util_Environment__WEBPACK_IMPORTED_MODULE_2__.Environment.isNode()
        ? "node"
        : "browser";
    let parent = "render";
    if (_Contexts_Generator__WEBPACK_IMPORTED_MODULE_9__.DivineVoxelEngineGenerator.environment == "node") {
        parent = "server";
    }
    await _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.init("generator", self, parent);
    let ready = false;
    (0,_Contexts_Base_Remote_InitDataSync__WEBPACK_IMPORTED_MODULE_0__["default"])({
        onSync(data) {
            ready = true;
        },
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.registerTask("clear-all", () => {
        _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__.WorldRegister.clearAll();
    });
    await new Promise((resolve) => {
        const readyCheck = () => {
            if (ready)
                return resolve(true);
            setTimeout(readyCheck, 10);
        };
        readyCheck();
    });
    (0,_World_Archive_InitTasks__WEBPACK_IMPORTED_MODULE_8__["default"])({ worldThread: DVEG.threads.world });
    (0,_Contexts_Base_Remote_InitWorldDataSync__WEBPACK_IMPORTED_MODULE_7__["default"])(DVEG.threads.world);
    (0,_Tasks_Propagation_InitTasks__WEBPACK_IMPORTED_MODULE_5__["default"])();
    (0,_Tasks_Paint_InitTasks__WEBPACK_IMPORTED_MODULE_4__["default"])();
    (0,_Tasks_WorldGeneration_InitTasks__WEBPACK_IMPORTED_MODULE_6__["default"])({ worldThread: DVEG.threads.world });
    return DVEG;
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/InitTasks.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/InitTasks.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _TasksIds__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../TasksIds */ "../../packages/vlox/dist/Tasks/TasksIds.js");
/* harmony import */ var _Erase_EraseVoxel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Erase/EraseVoxel */ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxel.js");
/* harmony import */ var _Paint_PaintVoxel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Paint/PaintVoxel */ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxel.js");
/* harmony import */ var _Paint_PaintVoxelTemplate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Paint/PaintVoxelTemplate */ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelTemplate.js");
/* harmony import */ var _Erase_EraseVoxelTemplate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Erase/EraseVoxelTemplate */ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelTemplate.js");
/* harmony import */ var _Paint_PaintVoxelPath__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Paint/PaintVoxelPath */ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelPath.js");
/* harmony import */ var _Erase_EraseVoxelPath__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Erase/EraseVoxelPath */ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelPath.js");








/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.PaintVoxel, (data) => (0,_Paint_PaintVoxel__WEBPACK_IMPORTED_MODULE_3__.PaintVoxel)(...data));
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.PaintVoxelTemplate, (data) => (0,_Paint_PaintVoxelTemplate__WEBPACK_IMPORTED_MODULE_4__["default"])(...data));
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.PaintVoxelPath, (data) => (0,_Paint_PaintVoxelPath__WEBPACK_IMPORTED_MODULE_6__["default"])(...data));
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.EraseVoxel, (data) => {
        return [(0,_Erase_EraseVoxel__WEBPACK_IMPORTED_MODULE_2__.EraseVoxel)(...data)];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.EraseVoxelTemplate, (data) => (0,_Erase_EraseVoxelTemplate__WEBPACK_IMPORTED_MODULE_5__["default"])(...data));
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.EraseVoxelPath, (data) => (0,_Erase_EraseVoxelPath__WEBPACK_IMPORTED_MODULE_7__["default"])(...data));
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/WorldRGB.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Illumanation/WorldRGB.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldRGB: () => (/* binding */ WorldRGB)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _World_Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../World/Cursor/SectionCursor */ "../../packages/vlox/dist/World/Cursor/SectionCursor.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _RGBUpdate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./RGBUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/RGBUpdate.js");





const sectionCursor = new _World_Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_2__.SectionCursor();
function WorldRGB(task) {
    if (!_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.doLight)
        return false;
    const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.get(task.origin[0], task.origin[1], task.origin[2], task.origin[3]);
    if (!sector) {
        console.error(`Tried running world rgb on a sector that does not exist ${task.origin.toString()}`);
        return false;
    }
    let maxX = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x + sector.position[0];
    let maxZ = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z + sector.position[2];
    for (let i = 0; i < sector.sections.length; i++) {
        const section = sector.sections[i];
        if (!section)
            continue;
        sectionCursor.setSection(section);
        let [minY, maxY] = section.getMinMax();
        const cx = sector.position[0];
        const cy = sector.position[1] + i * _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y;
        const cz = sector.position[2];
        if (Math.abs(minY) == Infinity && Math.abs(maxY) == Infinity)
            continue;
        for (let y = cy + minY; y <= cy + maxY; y++) {
            for (let x = cx; x < maxX; x++) {
                for (let z = cz; z < maxZ; z++) {
                    const voxel = sectionCursor.getVoxel(x, y, z);
                    if (!voxel || voxel.isAir())
                        continue;
                    if (voxel.isLightSource()) {
                        task.rgb.update.push(x, y, z);
                    }
                }
            }
        }
    }
    (0,_RGBUpdate__WEBPACK_IMPORTED_MODULE_4__.RGBUpdate)(task);
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/WorldSun.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Illumanation/WorldSun.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RunWorldSun: () => (/* binding */ RunWorldSun)
/* harmony export */ });
/* harmony import */ var _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Math/CardinalNeighbors.js */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../World/WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _World_Sector_SectorHeightMap_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../World/Sector/SectorHeightMap.js */ "../../packages/vlox/dist/World/Sector/SectorHeightMap.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Voxels/Cursor/VoxelLightData.js */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./CommonFunctions.js */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/CommonFunctions.js");





const queue = [];
const lightData = new _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_3__.VoxelLightData();
function RunWorldSun(tasks) {
    const origin = tasks.origin;
    const cx = origin[1];
    const cy = origin[2];
    const cz = origin[3];
    const sectorBoundsX = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.x;
    const sectorBoundsY = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y;
    const sectorBoundsZ = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.z;
    const sectionBoundsY = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.bounds.y;
    const RmaxY = _World_Sector_SectorHeightMap_js__WEBPACK_IMPORTED_MODULE_2__.SectorHeightMap.getRelative(origin);
    const AmaxY = _World_Sector_SectorHeightMap_js__WEBPACK_IMPORTED_MODULE_2__.SectorHeightMap.getAbsolute(origin[0], origin[1], origin[2], origin[3]);
    const maxX = cx + sectorBoundsX;
    const maxY = cy + sectorBoundsY;
    const maxZ = cz + sectorBoundsZ;
    const sectorCursor = tasks.nDataCursor.getSector(origin[1], origin[2], origin[3]);
    if (!sectorCursor) {
        console.warn("Could not load sector when running world sun at ", origin.toString());
        return;
    }
    const t = performance.now();
    const minY = AmaxY - 1 < 0 ? 0 : AmaxY;
    const section = sectorCursor.getSection(cx, minY, cz);
    const sectionY = section.getPosition()[1] + sectionBoundsY;
    const sunFallOff = _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_3__.VoxelLightData.SunFallOffValue;
    const nDataCursor = tasks.nDataCursor;
    const sDataCursor = tasks.sDataCursor;
    for (let iy = minY; iy < sectionY; iy++) {
        for (let ix = cx; ix < maxX; ix++) {
            for (let iz = cz; iz < maxZ; iz++) {
                const voxel = sectorCursor.getVoxel(ix, iy, iz);
                if (!voxel)
                    continue;
                const l = voxel.getLight();
                if (l < 0)
                    continue;
                voxel.setLight(lightData.setS(0xf, l));
            }
        }
    }
    for (let iy = sectionY; iy < maxY; iy += sectionBoundsY) {
        const sec = sectorCursor.getSection(cx, iy, cz);
        const light = sec.light;
        const length = light.length;
        for (let i = 0; i < length; i++) {
            light[i] = lightData.setS(0xf, light[i]);
        }
    }
    const maxAcculamteY = AmaxY == RmaxY ? RmaxY + 1 : RmaxY;
    let queueIndex = 0;
    queue.length = 0;
    for (let iy = minY; iy <= maxAcculamteY; iy++) {
        for (let ix = cx; ix < maxX; ix++) {
            for (let iz = cz; iz < maxZ; iz++) {
                const voxel = sectorCursor.getVoxel(ix, iy, iz);
                if (!voxel)
                    continue;
                const l = voxel.getLight();
                if (l < 0 || lightData.getS(l) != 0xf)
                    continue;
                for (let i = 0; i < _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D.length; i++) {
                    const n = _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i];
                    const nx = ix + n[0];
                    const ny = iy + n[1];
                    const nz = iz + n[2];
                    const nVoxel = nDataCursor.getVoxel(nx, ny, nz);
                    if (!nVoxel)
                        continue;
                    const nl = nVoxel.getLight();
                    if (nl > -1 && lightData.getS(nl) < 0xf) {
                        queue.push(ix, iy, iz);
                        break;
                    }
                }
            }
        }
    }
    while (queueIndex < queue.length) {
        const x = queue[queueIndex++];
        const y = queue[queueIndex++];
        const z = queue[queueIndex++];
        const voxel = sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.getLight();
        if (sl < 0)
            continue;
        let nx, ny, nz, nVoxel, nl;
        nx = x + 1;
        nVoxel = nDataCursor.getVoxel(nx, y, z);
        if (nVoxel) {
            nl = nVoxel.getLight();
            if (nl > -1 && (0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                queue.push(nx, y, z);
                nVoxel.setLight((0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.getMinusOneForSun)(sl, nl, sunFallOff));
            }
        }
        nx = x - 1;
        nVoxel = nDataCursor.getVoxel(nx, y, z);
        if (nVoxel) {
            nl = nVoxel.getLight();
            if (nl > -1 && (0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                queue.push(nx, y, z);
                nVoxel.setLight((0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.getMinusOneForSun)(sl, nl, sunFallOff));
            }
        }
        nz = z + 1;
        nVoxel = nDataCursor.getVoxel(x, y, nz);
        if (nVoxel) {
            nl = nVoxel.getLight();
            if (nl > -1 && (0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                queue.push(x, y, nz);
                nVoxel.setLight((0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.getMinusOneForSun)(sl, nl, sunFallOff));
            }
        }
        nz = z - 1;
        nVoxel = nDataCursor.getVoxel(x, y, nz);
        if (nVoxel) {
            nl = nVoxel.getLight();
            if (nl > -1 && (0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                queue.push(x, y, nz);
                nVoxel.setLight((0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.getMinusOneForSun)(sl, nl, sunFallOff));
            }
        }
        ny = y + 1;
        nVoxel = nDataCursor.getVoxel(x, ny, z);
        if (nVoxel) {
            nl = nVoxel.getLight();
            if (nl > -1 && (0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                queue.push(x, ny, z);
                nVoxel.setLight((0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.getMinusOneForSun)(sl, nl, sunFallOff));
            }
        }
        ny = y - 1;
        nVoxel = nDataCursor.getVoxel(x, ny, z);
        if (nVoxel) {
            nl = nVoxel.getLight();
            if (nl > -1 && (0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.isLessThanForSunAddDown)(nl, sl, sunFallOff)) {
                if (nVoxel.isAir()) {
                    queue.push(x, ny, z);
                    nVoxel.setLight((0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.getSunLightForUnderVoxel)(sl, nl, sunFallOff));
                }
                else if (!nVoxel.isOpaque()) {
                    queue.push(x, ny, z);
                    nVoxel.setLight((0,_CommonFunctions_js__WEBPACK_IMPORTED_MODULE_4__.getMinusOneForSun)(sl, nl, sunFallOff));
                }
            }
        }
    }
    queue.length = 0;
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/InitTasks.js"
/*!***************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/InitTasks.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InitTasks)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _TasksIds__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../TasksIds */ "../../packages/vlox/dist/Tasks/TasksIds.js");
/* harmony import */ var _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../VoxelUpdateTask */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Illumanation_WorldSun__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Illumanation/WorldSun */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/WorldSun.js");
/* harmony import */ var _Illumanation_WorldRGB__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Illumanation/WorldRGB */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/WorldRGB.js");
/* harmony import */ var _Radiation_WorldRadiation__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Radiation/WorldRadiation */ "../../packages/vlox/dist/Tasks/Propagation/Radiation/WorldRadiation.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _World__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../World */ "../../packages/vlox/dist/World/index.js");
/* harmony import */ var _Util_LocationData__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../Util/LocationData */ "../../packages/vlox/dist/Util/LocationData.js");









function InitTasks() {
    const task = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_2__.VoxelUpdateTask();
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerBinaryTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.WorldPropagation, (view) => {
        const location = (0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_8__.getLocationData)(view);
        task.setOrigin(...location);
        (0,_Illumanation_WorldRGB__WEBPACK_IMPORTED_MODULE_4__.WorldRGB)(task);
        (0,_Radiation_WorldRadiation__WEBPACK_IMPORTED_MODULE_5__.WorldRadiation)(task);
        _World_WorldRegister__WEBPACK_IMPORTED_MODULE_6__.WorldRegister.sectors
            .get(...location)
            .setBitFlag(_World__WEBPACK_IMPORTED_MODULE_7__.Sector.FlagIds.isWorldPropagationDone, true);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerBinaryTask(_TasksIds__WEBPACK_IMPORTED_MODULE_1__.TasksIds.WorldSun, (view) => {
        const location = (0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_8__.getLocationData)(view);
        task.setOrigin(...location);
        (0,_Illumanation_WorldSun__WEBPACK_IMPORTED_MODULE_3__.RunWorldSun)(task);
        _World_WorldRegister__WEBPACK_IMPORTED_MODULE_6__.WorldRegister.sectors
            .get(...location)
            .setBitFlag(_World__WEBPACK_IMPORTED_MODULE_7__.Sector.FlagIds.isWorldSunDone, true);
    });
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Radiation/WorldRadiation.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Radiation/WorldRadiation.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldRadiation: () => (/* binding */ WorldRadiation)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _World_Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../World/Cursor/SectionCursor */ "../../packages/vlox/dist/World/Cursor/SectionCursor.js");
/* harmony import */ var _RadiationUpdate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./RadiationUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Radiation/RadiationUpdate.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");





const sectionCursor = new _World_Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_2__.SectionCursor();
/**
 * World-level radiation propagation.
 * Scans all sections in a sector for radiation sources and queues them for flood-fill.
 * Follows the same pattern as WorldRGB.
 */
function WorldRadiation(task) {
    const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.get(task.origin[0], task.origin[1], task.origin[2], task.origin[3]);
    if (!sector) {
        console.error(`Tried running world radiation on a sector that does not exist ${task.origin.toString()}`);
        return false;
    }
    // Skip the entire sector scan if no voxel type is a radiation source
    if (_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_4__.VoxelTagsRegister.RadiationSourceIds.size === 0)
        return;
    const radiationIds = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_4__.VoxelTagsRegister.RadiationSourceIds;
    for (let i = 0; i < sector.sections.length; i++) {
        const section = sector.sections[i];
        if (!section)
            continue;
        sectionCursor.setSection(section);
        let [minY, maxY] = section.getMinMax();
        const cx = sector.position[0];
        const cy = sector.position[1] + i * _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y;
        const cz = sector.position[2];
        const maxX = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x + cx;
        const maxZ = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z + cz;
        if (Math.abs(minY) == Infinity && Math.abs(maxY) == Infinity)
            continue;
        for (let y = cy + minY; y <= cy + maxY; y++) {
            for (let x = cx; x < maxX; x++) {
                for (let z = cz; z < maxZ; z++) {
                    const voxel = sectionCursor.getVoxel(x, y, z);
                    if (!voxel || voxel.isAir())
                        continue;
                    // Fast ID check instead of per-voxel tag lookup
                    if (!radiationIds.has(voxel.getVoxelId()))
                        continue;
                    const sourceVal = voxel.getRadiationSourceValue();
                    if (sourceVal > 0) {
                        voxel.setRadiation(sourceVal);
                        task.radiation.update.push(x, y, z);
                    }
                }
            }
        }
    }
    (0,_RadiationUpdate__WEBPACK_IMPORTED_MODULE_3__.RadiationUpdate)(task);
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/WorldGeneration/InitTasks.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/WorldGeneration/InitTasks.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _WorldGeneration__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WorldGeneration */ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGeneration.js");
/* harmony import */ var _Tasks_TasksIds__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Tasks/TasksIds */ "../../packages/vlox/dist/Tasks/TasksIds.js");
/* harmony import */ var _Util_LocationData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Util/LocationData */ "../../packages/vlox/dist/Util/LocationData.js");
/* harmony import */ var _WorldGenRegister__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./WorldGenRegister */ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenRegister.js");





/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(props) {
    _WorldGenRegister__WEBPACK_IMPORTED_MODULE_4__.WorldGenRegister._worldThread = props.worldThread;
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerBinaryTask(_Tasks_TasksIds__WEBPACK_IMPORTED_MODULE_2__.TasksIds.Generate, (data) => new Promise((resolve) => _WorldGeneration__WEBPACK_IMPORTED_MODULE_1__.WorldGeneration.generate((0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_3__.getLocationData)(data), "generate", resolve)));
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerBinaryTask(_Tasks_TasksIds__WEBPACK_IMPORTED_MODULE_2__.TasksIds.Decorate, (data) => new Promise((resolve) => {
        _WorldGeneration__WEBPACK_IMPORTED_MODULE_1__.WorldGeneration.generate((0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_3__.getLocationData)(data), "decorate", resolve);
    }));
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenBrush.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenBrush.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldGenBrush: () => (/* binding */ WorldGenBrush)
/* harmony export */ });
/* harmony import */ var _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./WorldGenRegister.js */ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenRegister.js");
/* harmony import */ var _Tools_Brush_Brush_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Tools/Brush/Brush.js */ "../../packages/vlox/dist/Tools/Brush/Brush.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Voxels/Cursor/VoxelLightData.js */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _WorldGeneration_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./WorldGeneration.js */ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGeneration.js");
/* harmony import */ var _VoxelUpdateTask_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../VoxelUpdateTask.js */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Propagation_Illumanation_RGBUpdate_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Propagation/Illumanation/RGBUpdate.js */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/RGBUpdate.js");
/* harmony import */ var _Propagation_Illumanation_SunUpdate_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Propagation/Illumanation/SunUpdate.js */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/SunUpdate.js");







const lightData = new _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_2__.VoxelLightData();
class WorldGenBrush extends _Tools_Brush_Brush_js__WEBPACK_IMPORTED_MODULE_1__.BrushTool {
    constructor() {
        super();
        _WorldGeneration_js__WEBPACK_IMPORTED_MODULE_3__.WorldGeneration._brushes.push(this);
    }
    requestsId;
    tasks = new _VoxelUpdateTask_js__WEBPACK_IMPORTED_MODULE_4__.VoxelUpdateTask();
    start(dimension, x, y, z) {
        this.dataCursor.setFocalPoint(dimension, x, y, z);
        this.tasks.setOriginAt([dimension, x, y, z]);
        this.dimension = dimension;
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
    }
    paintRaw(raw) {
        let voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        if (!voxel) {
            if (this.requestsId != "") {
                _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister.addToRequest(this.requestsId, [this.dimension, this.x, this.y, this.z], this.voxelCursor.getRaw());
                return this;
            }
            throw new Error(`Tried painting in an unloaded location ${[
                this.dimension,
                this.x,
                this.y,
                this.z,
            ].toString()}`);
        }
        const sl = voxel.getLight();
        if (sl > 0 || !voxel.isAir()) {
            this._erase();
            voxel.setLight(sl < 0 ? 0 : sl);
            if (lightData.hasRGBLight(sl)) {
                this.tasks.rgb.remove.push(this.x, this.y, this.z);
                (0,_Propagation_Illumanation_RGBUpdate_js__WEBPACK_IMPORTED_MODULE_5__.RGBRemove)(this.tasks);
            }
            if (lightData.hasSunLight(sl)) {
                this.tasks.sun.remove.push(this.x, this.y, this.z);
                (0,_Propagation_Illumanation_SunUpdate_js__WEBPACK_IMPORTED_MODULE_6__.SunRemove)(this.tasks);
            }
        }
        this._paintRaw(raw);
        this.tasks.bounds.updateDisplay(this.x, this.y, this.z);
        return this;
    }
    paint() {
        let voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        if (!voxel) {
            if (this.requestsId != "") {
                _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister.addToRequest(this.requestsId, [this.dimension, this.x, this.y, this.z], this.voxelCursor.getRaw());
                return this;
            }
            throw new Error(`Tried painting in an unloaded location ${[
                this.dimension,
                this.x,
                this.y,
                this.z,
            ].toString()}`);
        }
        const sl = voxel.getLight();
        if (sl > 0 || !voxel.isAir()) {
            this._erase();
            voxel.setLight(sl < 0 ? 0 : sl);
            if (lightData.hasRGBLight(sl)) {
                this.tasks.rgb.remove.push(this.x, this.y, this.z);
                (0,_Propagation_Illumanation_RGBUpdate_js__WEBPACK_IMPORTED_MODULE_5__.RGBRemove)(this.tasks);
            }
            if (lightData.hasSunLight(sl)) {
                this.tasks.sun.remove.push(this.x, this.y, this.z);
                (0,_Propagation_Illumanation_SunUpdate_js__WEBPACK_IMPORTED_MODULE_6__.SunRemove)(this.tasks);
            }
        }
        this._paint();
        this.tasks.bounds.updateDisplay(this.x, this.y, this.z);
        return this;
    }
    getUpdatedSections() {
        const queue = this.tasks.bounds.getSections();
        this.tasks.bounds.start();
        return queue;
    }
    update() {
        let voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        if (!voxel)
            return false;
        const sl = voxel.getLight();
        voxel.updateVoxel(2);
        if (lightData.hasRGBLight(sl)) {
            this.tasks.rgb.update.push(this.x, this.y, this.z);
            //    Propagation.instance.rgbUpdate(this.tasks);
        }
        if (lightData.hasSunLight(sl)) {
            this.tasks.sun.update.push(this.x, this.y, this.z);
            //  Propagation.instance.sunUpdate(this.tasks);
        }
        this.tasks.bounds.updateDisplay(this.x, this.y, this.z);
    }
    erase() {
        let voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        if (!voxel)
            return this;
        const sl = voxel.getLight();
        this._erase();
        voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        voxel.setLight(sl > 0 ? sl : 0);
        if (lightData.hasRGBLight(sl)) {
            this.tasks.rgb.remove.push(this.x, this.y, this.z);
            (0,_Propagation_Illumanation_RGBUpdate_js__WEBPACK_IMPORTED_MODULE_5__.RGBRemove)(this.tasks);
        }
        if (lightData.hasSunLight(sl)) {
            this.tasks.sun.remove.push(this.x, this.y, this.z);
            (0,_Propagation_Illumanation_SunUpdate_js__WEBPACK_IMPORTED_MODULE_6__.SunRemove)(this.tasks);
        }
        this.tasks.bounds.updateDisplay(this.x, this.y, this.z);
        return this;
    }
    runUpdates() {
        (0,_Propagation_Illumanation_RGBUpdate_js__WEBPACK_IMPORTED_MODULE_5__.RGBUpdate)(this.tasks);
        (0,_Propagation_Illumanation_SunUpdate_js__WEBPACK_IMPORTED_MODULE_6__.SunUpdate)(this.tasks);
        this.tasks.rgb.removeMap.clear();
        this.tasks.sun.removeMap.clear();
    }
    worldAlloc(start, end) {
        return _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister._worldThread.runTaskAsync("world-alloc", [this.dimension, start, end]);
    }
    worldDealloc(start, end) {
        return _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister._worldThread.runTaskAsync("world-dealloc", [this.dimension, start, end]);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenRegister.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenRegister.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldGenRegister: () => (/* binding */ WorldGenRegister)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Tools_Brush_Brush__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Tools/Brush/Brush */ "../../packages/vlox/dist/Tools/Brush/Brush.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");



const brush = new _Tools_Brush_Brush__WEBPACK_IMPORTED_MODULE_1__.BrushTool();
const dataTool = brush.voxelCursor;
class WorldGenRegister {
    static _worldThread;
    static MAX_ATTEMPTS = 1000;
    static _requests = new Map();
    static registerRequest(location) {
        const id = location.toString();
        this._requests.set(id, {
            attempts: 0,
            sections: new Map(),
            dimension: location[0],
            voxels: [],
        });
        return id;
    }
    static addToRequest(registerId, location, rawData) {
        if (location[2] < _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.world.bounds.MinY ||
            location[2] >= _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.world.bounds.MaxY)
            return false;
        const requests = this._requests.get(registerId);
        if (!requests)
            return;
        const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.get(location[0], location[1], location[2], location[3]);
        if (!sector) {
            const sectorPos = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.sector.getPosition(location[1], location[2], location[3]);
            const sectorKey = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.hash.hashVec3(sectorPos);
            if (!requests.sections.has(sectorKey)) {
                this._worldThread.runTask("add-sector", [
                    requests.dimension,
                    sectorPos.x,
                    sectorPos.y,
                    sectorPos.z,
                ]);
                requests.sections.set(sectorKey, [
                    sectorPos.x,
                    sectorPos.y,
                    sectorPos.z,
                ]);
            }
        }
        const [dim, x, y, z] = location;
        requests.voxels.push([x, y, z, rawData]);
    }
    static attemptRequestFullFill(registerId) {
        const requests = this._requests.get(registerId);
        if (!requests || !requests.voxels.length)
            return true;
        let done = true;
        for (const [key, pos] of requests.sections) {
            if (!_World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.world.inBounds(pos[0], pos[1], pos[2]))
                continue;
            const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.get(requests.dimension, pos[0], pos[1], pos[2]);
            if (!sector) {
                done = false;
                this._worldThread.runTask("add-sector", [
                    requests.dimension,
                    pos[0],
                    pos[1],
                    pos[2],
                ]);
            }
        }
        if (!done) {
            requests.attempts++;
            if (requests.attempts >= this.MAX_ATTEMPTS) {
                console.error(`World gen requests cancled after max attempts`, requests);
                this._requests.delete(registerId);
                return true;
            }
            return false;
        }
        /*     brush.setDimension(requests.dimension);
        dataTool.setDimension(requests.dimension);
        const voxels = requests.voxels;
        brush.start();
        while (voxels.length) {
          const data = voxels.shift();
          if (!data) break;
          dataTool.loadInAt(data[0], data[1], data[2]);
          brush.setXYZ(data[0], data[1], data[2]).setRaw(data[3]).paint();
        } */
        brush.stop();
        this._requests.delete(registerId);
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGeneration.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/WorldGeneration/WorldGeneration.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldGeneration: () => (/* binding */ WorldGeneration)
/* harmony export */ });
/* harmony import */ var _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./WorldGenRegister.js */ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenRegister.js");
/* harmony import */ var _WorldGenBrush_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WorldGenBrush.js */ "../../packages/vlox/dist/Tasks/WorldGeneration/WorldGenBrush.js");
/* harmony import */ var _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _World_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../World/index.js */ "../../packages/vlox/dist/World/index.js");
//types
//objects

//tools



class WorldGeneration {
    static worldGen = null;
    static register = _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister;
    static _brushes = [];
    static setWorldGen(worldGen) {
        this.worldGen = worldGen;
    }
    static async generate(data, mode, onDone) {
        if (!this.worldGen) {
            throw new Error(`A World Generator must be set.`);
        }
        const requestsId = _WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister.registerRequest(data);
        for (const brush of this._brushes) {
            brush.requestsId = requestsId;
        }
        const sector = _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.get(...data);
        if (!sector) {
            console.error(`Error when attempting wolrd gen at [${data.join(",")}] Sector does not exist`);
            return;
        }
        if (mode == "generate") {
            await this.worldGen.generate(...data);
        }
        if (mode == "decorate") {
            await this.worldGen.decorate(...data);
        }
        if (!_WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister.attemptRequestFullFill(requestsId)) {
            const readyCheck = () => {
                if (_WorldGenRegister_js__WEBPACK_IMPORTED_MODULE_0__.WorldGenRegister.attemptRequestFullFill(requestsId)) {
                    if (mode == "generate") {
                        sector.setBitFlag(_World_index_js__WEBPACK_IMPORTED_MODULE_3__.Sector.FlagIds.isWorldGenDone, true);
                    }
                    if (mode == "decorate") {
                        sector.setBitFlag(_World_index_js__WEBPACK_IMPORTED_MODULE_3__.Sector.FlagIds.isWorldDecorDone, true);
                    }
                    onDone();
                    return;
                }
                setTimeout(readyCheck, 10);
            };
            readyCheck();
        }
        else {
            if (mode == "generate") {
                sector.setBitFlag(_World_index_js__WEBPACK_IMPORTED_MODULE_3__.Sector.FlagIds.isWorldGenDone, true);
            }
            if (mode == "decorate") {
                sector.setBitFlag(_World_index_js__WEBPACK_IMPORTED_MODULE_3__.Sector.FlagIds.isWorldDecorDone, true);
            }
            onDone();
        }
    }
    static getBrush() {
        return new _WorldGenBrush_js__WEBPACK_IMPORTED_MODULE_1__.WorldGenBrush();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryObject.js"
/*!*****************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryObject.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   compressBinaryObject: () => (/* binding */ compressBinaryObject),
/* harmony export */   expandBinaryObject: () => (/* binding */ expandBinaryObject)
/* harmony export */ });
/* harmony import */ var _amodx_binary__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/binary */ "../../libs/amodx/binary/dist/index.js");

async function compressBinaryObject(object) {
    const compressedArrayBuffer = await new Response(new Blob([_amodx_binary__WEBPACK_IMPORTED_MODULE_0__.BinaryObject.objectToBuffer(object)])
        .stream()
        .pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
    return compressedArrayBuffer;
}
async function expandBinaryObject(buffer, useSharedMemory = false) {
    const decompressedBuffer = await new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    _amodx_binary__WEBPACK_IMPORTED_MODULE_0__.BinaryObject.setUseSharedMemory(useSharedMemory);
    const object = _amodx_binary__WEBPACK_IMPORTED_MODULE_0__.BinaryObject.bufferToObject(decompressedBuffer);
    _amodx_binary__WEBPACK_IMPORTED_MODULE_0__.BinaryObject.setUseSharedMemory(false);
    return object;
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Archive/VoxelArchive.types.js"
/*!*********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Archive/VoxelArchive.types.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelPaletteCompents: () => (/* binding */ VoxelPaletteCompents)
/* harmony export */ });
var VoxelPaletteCompents;
(function (VoxelPaletteCompents) {
    VoxelPaletteCompents["VoxelId"] = "voxelId";
    VoxelPaletteCompents["ModValue"] = "modValue";
    VoxelPaletteCompents["StateValue"] = "stateValue";
})(VoxelPaletteCompents || (VoxelPaletteCompents = {}));


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArechive.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArechive.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelArchivePalette: () => (/* binding */ VoxelArchivePalette)
/* harmony export */ });
/* harmony import */ var _Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/BinaryBuffer */ "../../packages/vlox/dist/Util/BinaryBuffer/index.js");
/* harmony import */ var _Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Util/BinaryBuffer/BinaryBuffer */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.js");
/* harmony import */ var _Util_StringPalette__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/StringPalette */ "../../packages/vlox/dist/Util/StringPalette.js");
/* harmony import */ var _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");
/* harmony import */ var _VoxelArchive_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./VoxelArchive.types */ "../../packages/vlox/dist/Voxels/Archive/VoxelArchive.types.js");






class VoxelArchivePalette {
    static GetVoxelPaletteDataKey() {
        return {
            stride: 3,
            components: [
                {
                    type: _VoxelArchive_types__WEBPACK_IMPORTED_MODULE_5__.VoxelPaletteCompents.VoxelId,
                    index: 0,
                },
                {
                    type: _VoxelArchive_types__WEBPACK_IMPORTED_MODULE_5__.VoxelPaletteCompents.StateValue,
                    index: 1,
                },
                {
                    type: _VoxelArchive_types__WEBPACK_IMPORTED_MODULE_5__.VoxelPaletteCompents.ModValue,
                    index: 2,
                },
            ],
        };
    }
    get size() {
        return this._voxelCount;
    }
    _voxelsRegistered = new Map();
    _ids = new _Util_StringPalette__WEBPACK_IMPORTED_MODULE_2__.StringPalette();
    _voxels = [];
    _stateShemas = {};
    _voxelPalette = [];
    _voxelCount = 0;
    register(id) {
        if (this._voxelsRegistered.has(id))
            return this._voxelsRegistered.get(id);
        const stringId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIds.getStringId(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIdToTrueId[id]);
        let voxelId = 0;
        if (!this._ids.isRegistered(stringId)) {
            voxelId = this._ids.register(stringId);
            const modelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.models.getStringId(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.modelsIndex[_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIds.getNumberId(stringId)]);
            const stateData = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_4__.VoxelSchemas.getStateSchema(stringId)?.getSchema();
            const modData = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_4__.VoxelSchemas.mod.get(stringId)?.getSchema();
            if (stateData && stateData?.length) {
                this._stateShemas[modelId] = stateData;
            }
            const voxelData = {
                id: stringId,
                ...(modData && modData.length ? { modSchema: modData } : {}),
                ...(this._stateShemas[modelId] ? { stateSchemaId: modelId } : {}),
            };
            const name = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelNametoIdMap.get(stringId);
            if (name !== undefined && name !== stringId) {
                voxelData.name = name;
            }
            this._voxels[voxelId] = voxelData;
        }
        else {
            voxelId = this._ids.getNumberId(stringId);
        }
        const state = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIdToState[id];
        const mod = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIdToMod[id];
        this._voxelPalette.push(voxelId, state, mod);
        const paletteId = this._voxelCount;
        this._voxelsRegistered.set(id, paletteId);
        this._voxelCount++;
        return paletteId;
    }
    toJSON() {
        return {
            voxels: this._voxels,
            voxelPalette: _Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16,
                byteLength: this._voxelPalette.length,
                buffer: new Uint16Array(this._voxelPalette).buffer,
            }),
            stateSchemas: this._stateShemas,
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Classes/ArchiveClasses.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Classes/ArchiveClasses.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProcessedSection: () => (/* binding */ ProcessedSection),
/* harmony export */   SectorPalette: () => (/* binding */ SectorPalette),
/* harmony export */   VoxelStateObjectMap: () => (/* binding */ VoxelStateObjectMap)
/* harmony export */ });
/* harmony import */ var _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Util/NumberPalette */ "../../packages/vlox/dist/Util/NumberPalette.js");
/* harmony import */ var _Voxels_Archive_VoxelPaletteArechive__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Voxels/Archive/VoxelPaletteArechive */ "../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArechive.js");


class ProcessedData {
    buffer;
    constructor(buffer) {
        this.buffer = buffer;
    }
    allTheSame = true;
    isPaletted = false;
    remapped = false;
    value = 0;
}
class SectionPalette {
    voxels = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
    level = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
    light = new LightPalette();
    secondaryVoxels = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
}
class ProcessedSection {
    original;
    palettes = new SectionPalette();
    light;
    level;
    voxels;
    secondaryVoxels;
    constructor(original) {
        this.original = original;
        this.voxels = new ProcessedData(new Uint16Array(original.ids.length));
        this.level = new ProcessedData(new Uint8Array(original.level.length));
        this.light = {
            sun: new ProcessedData(new Uint8Array(original.light.length)),
            red: new ProcessedData(new Uint8Array(original.light.length)),
            green: new ProcessedData(new Uint8Array(original.light.length)),
            blue: new ProcessedData(new Uint8Array(original.light.length)),
        };
        this.secondaryVoxels = new ProcessedData(new Uint16Array(original.secondary.length));
    }
}
class LightPalette {
    sun = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
    red = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
    green = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
    blue = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
}
class VoxelStateObjectMap {
    palette = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
    states = [];
}
class SectorPalette {
    voxels = new _Voxels_Archive_VoxelPaletteArechive__WEBPACK_IMPORTED_MODULE_1__.VoxelArchivePalette();
    level = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette();
    light = new LightPalette();
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Classes/ImportedSection.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Classes/ImportedSection.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImportedSection: () => (/* binding */ ImportedSection)
/* harmony export */ });
/* harmony import */ var _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Util/NumberPalette */ "../../packages/vlox/dist/Util/NumberPalette.js");
/* harmony import */ var _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Util/BinaryBuffer/index */ "../../packages/vlox/dist/Util/BinaryBuffer/index.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Functions/Shared/LightSegments */ "../../packages/vlox/dist/World/Archive/Functions/Shared/LightSegments.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");






class ImportedSectionBuffers {
    ids;
    level;
    light;
    secondary;
    constructor(section) {
        this.ids = section.buffers.id
            ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(section.buffers.id)
            : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                byteLength: _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.section.volumne,
                buffer: 0,
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.Uint16,
            }));
        this.secondary = section.buffers.secondary
            ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(section.buffers.secondary)
            : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                byteLength: _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.section.volumne,
                buffer: 0,
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.Uint16,
            }));
        this.level = section.buffers.level
            ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(section.buffers.level)
            : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                byteLength: _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.section.volumne,
                buffer: 0,
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.Uint8,
            }));
        this.light = {
            sun: section.buffers.light?.sun
                ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(section.buffers.light.sun)
                : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                    byteLength: _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.section.volumne,
                    buffer: 0,
                    format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.NibbleArray,
                })),
            red: section.buffers.light?.red
                ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(section.buffers.light.red)
                : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                    byteLength: _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.section.volumne,
                    buffer: 0,
                    format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.NibbleArray,
                })),
            green: section.buffers.light?.green
                ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(section.buffers.light.green)
                : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                    byteLength: _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.section.volumne,
                    buffer: 0,
                    format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.NibbleArray,
                })),
            blue: section.buffers.light?.blue
                ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(section.buffers.light.blue)
                : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.Create({
                    byteLength: _WorldSpaces__WEBPACK_IMPORTED_MODULE_5__.WorldSpaces.section.volumne,
                    buffer: 0,
                    format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.NibbleArray,
                })),
        };
    }
}
class ImportedSectionPalettes {
    voxels;
    level;
    light;
    secondaryVoxels;
    constructor(section) {
        this.voxels = section.palettes?.id
            ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.ToTypedArray(section.palettes?.id))
            : undefined;
        this.light = {
            sun: section.palettes?.light?.sun
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.ToTypedArray(section.palettes?.light?.sun))
                : null,
            red: section.palettes?.light?.red
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.ToTypedArray(section.palettes?.light?.red))
                : null,
            green: section.palettes?.light?.green
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.ToTypedArray(section.palettes?.light?.green))
                : null,
            blue: section.palettes?.light?.blue
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.ToTypedArray(section.palettes?.light?.blue))
                : null,
        };
        this.level = section.palettes?.level
            ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.ToTypedArray(section.palettes?.level))
            : undefined;
        this.secondaryVoxels = section.palettes?.secondary
            ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBuffer.ToTypedArray(section.palettes?.secondary))
            : undefined;
    }
}
class ImportedSection {
    sectionIndex;
    sector;
    section;
    buffers;
    palettes;
    constructor(sectionIndex, sector, section) {
        this.sectionIndex = sectionIndex;
        this.sector = sector;
        this.section = section;
        this.buffers = new ImportedSectionBuffers(section);
        this.palettes = new ImportedSectionPalettes(section);
    }
    getId(index) {
        const value = this.buffers.ids.getValue(index);
        if (this.buffers.ids.isValue) {
            return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.sector.voxels.getVoxelData(value));
        }
        if (this.palettes.voxels) {
            return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.sector.voxels.getVoxelData(this.palettes.voxels.getValue(value)));
        }
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.sector.voxels.getVoxelData(value));
    }
    getLight(index) {
        let finalLight = 0;
        for (let l = 0; l < _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_3__.lightSegments.length; l++) {
            const segment = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_3__.lightSegments[l];
            let value = 0;
            if (this.buffers.light[segment].isValue) {
                value = this.buffers.light[segment].getValue(index);
            }
            else {
                if (this.buffers.light[segment].format == _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat.NibbleArray) {
                    value = this.buffers.light[segment].getValue(index);
                }
                else {
                    if (this.palettes.light[segment]) {
                        value = this.palettes.light[segment].getValue(this.buffers.light[segment].getValue(index));
                    }
                    else if (this.sector.palettes.light[segment]) {
                        value = this.sector.palettes.light[segment].getValue(this.buffers.light[segment].getValue(index));
                    }
                }
            }
            finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_3__.lightSemgnetSet[segment](value, finalLight);
        }
        return finalLight;
    }
    getLevel(index) {
        const value = this.buffers.level.getValue(index);
        if (this.palettes.level) {
            return this.palettes.level.getValue(value);
        }
        if (this.sector.palettes.level) {
            return this.sector.palettes.level.getValue(value);
        }
        return value;
    }
    getSecondary(index) {
        const trueVoxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.voxelIdToTrueId[this.getId(index)];
        const value = this.buffers.secondary.getValue(index);
        if (_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_4__.VoxelTagsRegister.VoxelTags[trueVoxelId]["dve_can_have_secondary"]) {
            if (this.buffers.ids.isValue) {
                return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.sector.voxels.getVoxelData(value));
            }
            if (this.palettes.secondaryVoxels) {
                return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.sector.voxels.getVoxelData(this.palettes.secondaryVoxels.getValue(value)));
            }
            return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.sector.voxels.getVoxelData(value));
        }
        return value;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Classes/ImportedSector.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Classes/ImportedSector.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ImportedSector: () => (/* binding */ ImportedSector)
/* harmony export */ });
/* harmony import */ var _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Util/NumberPalette */ "../../packages/vlox/dist/Util/NumberPalette.js");
/* harmony import */ var _ImportedSection__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ImportedSection */ "../../packages/vlox/dist/World/Archive/Classes/ImportedSection.js");
/* harmony import */ var _Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Util/BinaryBuffer/BinaryBuffer */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.js");
/* harmony import */ var _Voxels_Archive_VoxelPaletteArchiveReader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Voxels/Archive/VoxelPaletteArchiveReader */ "../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArchiveReader.js");




class ImportedSectorPalettes {
    voxelPalette;
    stateSchemas = new Map();
    modSchema = new Map();
    level;
    light;
    constructor(sector) {
        this.voxelPalette = _Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__.BinaryBuffer.ToTypedArray(sector.palettes.voxelPalette);
        this.level = sector.palettes.level
            ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__.BinaryBuffer.ToTypedArray(sector.palettes.level))
            : undefined;
        this.light = {
            sun: sector.palettes.light?.sun
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__.BinaryBuffer.ToTypedArray(sector.palettes.light.sun))
                : null,
            red: sector.palettes.light?.red
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__.BinaryBuffer.ToTypedArray(sector.palettes.light.red))
                : null,
            green: sector.palettes.light?.green
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__.BinaryBuffer.ToTypedArray(sector.palettes.light.green))
                : null,
            blue: sector.palettes.light?.blue
                ? new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_0__.NumberPalette(_Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__.BinaryBuffer.ToTypedArray(sector.palettes.light.blue))
                : null,
        };
    }
}
class ImportedSector {
    sector;
    sections = [];
    palettes;
    voxels;
    constructor(sector) {
        this.sector = sector;
        this.palettes = new ImportedSectorPalettes(sector);
        this.voxels = new _Voxels_Archive_VoxelPaletteArchiveReader__WEBPACK_IMPORTED_MODULE_3__.VoxelPaletteArchiveReader(sector.palettes);
        for (let sectionIndex = 0; sectionIndex < sector.sections.length; sectionIndex++) {
            const archivedSectionValue = sector.sections[sectionIndex];
            const archivedSection = typeof archivedSectionValue == "string"
                ? sector.duplicates?.sections?.[archivedSectionValue]
                : archivedSectionValue;
            this.sections[sectionIndex] = new _ImportedSection__WEBPACK_IMPORTED_MODULE_1__.ImportedSection(sectionIndex, this, archivedSection);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Sector/ArchiveSector.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Sector/ArchiveSector.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ArchiveSector)
/* harmony export */ });
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../Voxels/Cursor/VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../Util/BinaryBuffer/index */ "../../packages/vlox/dist/Util/BinaryBuffer/index.js");
/* harmony import */ var _Shared_index__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Shared/index */ "../../packages/vlox/dist/World/Archive/Functions/Shared/index.js");
/* harmony import */ var _Classes_ArchiveClasses__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Classes/ArchiveClasses */ "../../packages/vlox/dist/World/Archive/Classes/ArchiveClasses.js");
/* harmony import */ var _CreateArchivedSection__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./CreateArchivedSection */ "../../packages/vlox/dist/World/Archive/Functions/Sector/CreateArchivedSection.js");
/* harmony import */ var _RemoveDuplicateSections__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./RemoveDuplicateSections */ "../../packages/vlox/dist/World/Archive/Functions/Sector/RemoveDuplicateSections.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");









const lightData = new _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_2__.VoxelLightData();
function ArchiveSector(archiveData) {
    const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(archiveData.location[0], archiveData.location[1], archiveData.location[2], archiveData.location[3]);
    if (!sector)
        throw new Error(`Sector at location ${location} does not exist when trying to arhicve it.`);
    const sectorPalettes = new _Classes_ArchiveClasses__WEBPACK_IMPORTED_MODULE_5__.SectorPalette();
    const processedSections = [];
    for (let sectionIndex = 0; sectionIndex < sector.sections.length; sectionIndex++) {
        const section = sector.sections[sectionIndex];
        const processedSection = new _Classes_ArchiveClasses__WEBPACK_IMPORTED_MODULE_5__.ProcessedSection(section);
        const firstId = section.ids[0];
        const firstLight = section.light[0];
        const firstLevel = section.level[0];
        const firstSecondary = section.secondary[0];
        const firstLightLevels = {
            sun: lightData.getS(firstLight),
            red: lightData.getR(firstLight),
            green: lightData.getG(firstLight),
            blue: lightData.getB(firstLight),
        };
        const length = section.ids.length;
        for (let i = 0; i < length; i++) {
            const voxelId = sectorPalettes.voxels.register(section.ids[i]);
            processedSection.voxels.value = voxelId;
            if (!processedSection.palettes.voxels.isRegistered(voxelId))
                processedSection.palettes.voxels.register(voxelId);
            let voxelSecondary = 0;
            if (_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_1__.VoxelTagsRegister.VoxelTags[_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_8__.VoxelLUT.voxelIdToTrueId[section.ids[i]]]["dve_can_have_secondary"]) {
                voxelSecondary = sectorPalettes.voxels.register(section.secondary[i]);
                if (!processedSection.palettes.secondaryVoxels.isRegistered(voxelSecondary))
                    processedSection.palettes.secondaryVoxels.register(voxelSecondary);
            }
            const voxelLevel = !sectorPalettes.level.isRegistered(section.level[i])
                ? sectorPalettes.level.register(section.level[i])
                : sectorPalettes.level.getId(section.level[i]);
            if (!processedSection.palettes.level.isRegistered(section.level[i]))
                processedSection.palettes.level.register(section.level[i]);
            for (let l = 0; l < _Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSegments.length; l++) {
                const segment = _Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSegments[l];
                const light = _Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSemgnetGet[segment](section.light[i]);
                if (light != firstLightLevels[segment])
                    processedSection.light[segment].allTheSame = false;
                processedSection.light[segment].value = light;
                const voxelLight = !sectorPalettes.light[segment].isRegistered(light)
                    ? sectorPalettes.light[segment].register(light)
                    : sectorPalettes.light[segment].getId(light);
                if (!processedSection.palettes.light[segment].isRegistered(light))
                    processedSection.palettes.light[segment].register(light);
                processedSection.light[segment].buffer[i] = voxelLight;
            }
            if (section.ids[i] != firstId)
                processedSection.voxels.allTheSame = false;
            if (section.level[i] != firstLevel)
                processedSection.level.allTheSame = false;
            if (section.secondary[i] != firstSecondary)
                processedSection.secondaryVoxels.allTheSame = false;
            processedSection.voxels.buffer[i] = voxelId;
            processedSection.level.buffer[i] = voxelLevel;
            processedSection.secondaryVoxels.buffer[i] = voxelSecondary;
        }
        processedSections[sectionIndex] = processedSection;
    }
    let neededPalettes = {
        level: false,
        light: {
            sun: false,
            red: false,
            green: false,
            blue: false,
        },
    };
    for (const archivedSection of processedSections) {
        //ids
        archivedSection.voxels.isPaletted =
            sectorPalettes.voxels.size <= _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax ||
                archivedSection.palettes.voxels.size <=
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax;
        archivedSection.voxels.remapped =
            sectorPalettes.voxels.size > _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax &&
                archivedSection.palettes.voxels.size <=
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax &&
                !archivedSection.voxels.allTheSame;
        //level
        archivedSection.level.isPaletted =
            sectorPalettes.level.size <= _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.NibbleArrayMax &&
                archivedSection.palettes.level.size <=
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.NibbleArrayMax;
        archivedSection.level.remapped =
            sectorPalettes.level.size > _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.NibbleArrayMax &&
                archivedSection.palettes.level.size <=
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.NibbleArrayMax &&
                !archivedSection.level.allTheSame;
        if (archivedSection.level.isPaletted && !archivedSection.level.remapped) {
            neededPalettes.level = true;
        }
        for (const semgnet of _Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSegments) {
            archivedSection.light[semgnet].isPaletted =
                sectorPalettes.light[semgnet].size <=
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.HalfNibbleArrayMax ||
                    archivedSection.palettes.light[semgnet].size <=
                        _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.HalfNibbleArrayMax;
            archivedSection.light[semgnet].remapped =
                sectorPalettes.light[semgnet].size >
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.HalfNibbleArrayMax &&
                    archivedSection.palettes.light[semgnet].size <=
                        _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.HalfNibbleArrayMax &&
                    !archivedSection.light[semgnet].allTheSame;
            if (archivedSection.light[semgnet].isPaletted &&
                !archivedSection.light[semgnet].remapped) {
                neededPalettes.light[semgnet] = true;
            }
        }
        //secondary
        archivedSection.secondaryVoxels.isPaletted =
            sectorPalettes.voxels.size <= _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax ||
                archivedSection.palettes.secondaryVoxels.size <=
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax;
        archivedSection.secondaryVoxels.remapped =
            sectorPalettes.voxels.size > _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax &&
                archivedSection.palettes.secondaryVoxels.size <=
                    _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferConstants.ByteArrayMax &&
                !archivedSection.secondaryVoxels.allTheSame;
        if (!archivedSection.voxels.remapped &&
            !archivedSection.light.sun.remapped &&
            !archivedSection.light.red.remapped &&
            !archivedSection.light.green.remapped &&
            !archivedSection.light.blue.remapped &&
            !archivedSection.secondaryVoxels.remapped &&
            !archivedSection.level.remapped)
            continue;
        const length = archivedSection.original.ids.length;
        for (let i = 0; i < length; i++) {
            let secondary = false;
            if (_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_1__.VoxelTagsRegister.VoxelTags[_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_8__.VoxelLUT.voxelIdToTrueId[archivedSection.original.ids[i]]]["dve_can_have_secondary"] &&
                archivedSection.original.secondary[i] !== 0) {
                secondary = true;
            }
            let voxelId = archivedSection.voxels.buffer[i];
            if (archivedSection.voxels.remapped)
                archivedSection.voxels.buffer[i] =
                    archivedSection.palettes.voxels.getId(voxelId);
            for (let l = 0; l < _Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSegments.length; l++) {
                const segment = _Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSegments[l];
                if (archivedSection.light[segment].remapped) {
                    archivedSection.light[segment].buffer[i] =
                        archivedSection.palettes.light[segment].getId(_Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSemgnetGet[segment](archivedSection.original.light[i]));
                }
            }
            if (archivedSection.level.remapped)
                archivedSection.level.buffer[i] = archivedSection.palettes.level.getId(archivedSection.original.level[i]);
            if (archivedSection.secondaryVoxels.remapped) {
                if (secondary) {
                    archivedSection.secondaryVoxels.buffer[i] =
                        archivedSection.palettes.secondaryVoxels.getId(voxelId);
                }
            }
        }
    }
    const palettes = {
        ...sectorPalettes.voxels.toJSON(),
    };
    const sections = [];
    for (let sectionIndex = 0; sectionIndex < processedSections.length; sectionIndex++) {
        sections[sectionIndex] = (0,_CreateArchivedSection__WEBPACK_IMPORTED_MODULE_6__.CreateArchivedSection)(processedSections[sectionIndex], sectorPalettes);
    }
    if (neededPalettes.level &&
        !(sectorPalettes.level.size == 1 && sectorPalettes.level._palette[0] == 0)) {
        palettes.level = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBuffer.Create({
            format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferFormat.Uint8,
            buffer: new Uint8Array(sectorPalettes.level._palette).buffer,
        });
    }
    for (const segment of _Shared_index__WEBPACK_IMPORTED_MODULE_4__.lightSegments) {
        if (neededPalettes.light[segment]) {
            if (sectorPalettes.light[segment].size == 1 &&
                sectorPalettes.light[segment]._palette[0] == 0)
                continue;
            palettes.light ??= {};
            palettes.light[segment] = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_3__.BinaryBufferFormat.Uint8,
                buffer: new Uint8Array(sectorPalettes.light[segment]._palette).buffer,
            });
        }
    }
    const archivedSector = {
        ...(0,_Shared_index__WEBPACK_IMPORTED_MODULE_4__.getBaseData)(_World_WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.dimensions.get(archiveData.location[0]).id || "main"),
        position: {
            x: archiveData.location[1],
            y: archiveData.location[2],
            z: archiveData.location[3],
        },
        flags: sector.storeFlags(),
        timestamps: sector.storeTimestamps(),
        palettes,
        duplicates: {},
        sections,
    };
    (0,_RemoveDuplicateSections__WEBPACK_IMPORTED_MODULE_7__.RemoveDuplicateSections)(archivedSector);
    return archivedSector;
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Sector/CreateArchivedSection.js"
/*!****************************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Sector/CreateArchivedSection.js ***!
  \****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateArchivedSection: () => (/* binding */ CreateArchivedSection)
/* harmony export */ });
/* harmony import */ var _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Util/BinaryBuffer/index */ "../../packages/vlox/dist/Util/BinaryBuffer/index.js");
/* harmony import */ var _Shared_LightSegments__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Shared/LightSegments */ "../../packages/vlox/dist/World/Archive/Functions/Shared/LightSegments.js");


function CreateArchivedSection(archiveSection, sectorPalettes) {
    const palettes = {};
    if (archiveSection.voxels.remapped) {
        palettes.id = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16,
            buffer: Uint16Array.from(archiveSection.palettes.voxels._palette).buffer,
        });
    }
    if (archiveSection.level.remapped) {
        palettes.level = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8,
            buffer: Uint8Array.from(archiveSection.palettes.level._palette).buffer,
        });
    }
    for (const segment of _Shared_LightSegments__WEBPACK_IMPORTED_MODULE_1__.lightSegments) {
        if (archiveSection.light[segment].remapped) {
            palettes.light ??= {};
            palettes.light[segment] = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8,
                buffer: Uint8Array.from(archiveSection.palettes.light[segment]._palette)
                    .buffer,
            });
        }
    }
    if (archiveSection.secondaryVoxels.remapped) {
        palettes.secondary = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16,
            buffer: Uint16Array.from(archiveSection.palettes.secondaryVoxels._palette)
                .buffer,
        });
    }
    const buffers = {};
    //id
    if (archiveSection.voxels.allTheSame) {
        if (archiveSection.voxels.buffer[0] !== 0) {
            buffers.id = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16,
                byteLength: archiveSection.original.ids.length,
                buffer: archiveSection.voxels.buffer[0],
            });
        }
    }
    else if (archiveSection.voxels.isPaletted) {
        const type = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.DetermineSubByteArray(archiveSection.voxels.remapped
            ? archiveSection.palettes.voxels.size
            : sectorPalettes.voxels.size);
        buffers.id = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            buffer: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Convert(archiveSection.voxels.buffer, _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16, type).buffer,
            format: type,
        });
    }
    else {
        buffers.id = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            buffer: archiveSection.voxels.buffer.buffer,
            format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16,
        });
    }
    //level
    if (archiveSection.level.allTheSame) {
        if (archiveSection.level.buffer[0] !== 0) {
            buffers.level = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8,
                byteLength: archiveSection.original.level.length,
                buffer: archiveSection.voxels.buffer[0],
            });
        }
    }
    else if (archiveSection.level.isPaletted) {
        const type = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.DetermineSubByteArray(archiveSection.level.remapped
            ? archiveSection.palettes.level.size
            : sectorPalettes.level.size);
        buffers.level = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            buffer: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Convert(archiveSection.level.buffer, _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8, type).buffer,
            format: type,
        });
    }
    else {
        buffers.level = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            buffer: archiveSection.original.level.slice().buffer,
            byteLength: archiveSection.original.level.length,
            format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8,
        });
    }
    for (const semgnet of _Shared_LightSegments__WEBPACK_IMPORTED_MODULE_1__.lightSegments) {
        if (archiveSection.light[semgnet].allTheSame) {
            if (archiveSection.light[semgnet].value !== 0) {
                buffers.light ??= {};
                buffers.light[semgnet] = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
                    format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray,
                    buffer: archiveSection.light[semgnet].value,
                    byteLength: archiveSection.original.light.length,
                });
            }
        }
        else if (archiveSection.light[semgnet].isPaletted) {
            const type = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.DetermineSubByteArray(archiveSection.light[semgnet].remapped
                ? archiveSection.palettes.light[semgnet].size
                : sectorPalettes.light[semgnet].size);
            buffers.light ??= {};
            buffers.light[semgnet] = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
                buffer: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Convert(archiveSection.light[semgnet].buffer, _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8, type).buffer,
                format: type,
            });
        }
        else {
            buffers.light ??= {};
            buffers.light[semgnet] = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
                buffer: (0,_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_1__.getLightBuffer)(semgnet, archiveSection.original.light).buffer,
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray,
                byteLength: archiveSection.original.light.length,
            });
        }
    }
    if (archiveSection.secondaryVoxels.allTheSame) {
        if (archiveSection.secondaryVoxels.buffer[0] !== 0) {
            buffers.secondary = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16,
                byteLength: archiveSection.original.level.length,
                buffer: archiveSection.secondaryVoxels.buffer[0],
            });
        }
    }
    else if (archiveSection.secondaryVoxels.isPaletted) {
        const type = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.DetermineSubByteArray(archiveSection.secondaryVoxels.remapped
            ? archiveSection.palettes.secondaryVoxels.size
            : sectorPalettes.voxels.size);
        buffers.secondary = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            buffer: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Convert(archiveSection.secondaryVoxels.buffer, _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16, type).buffer,
            format: type,
        });
    }
    else {
        buffers.secondary = _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Create({
            buffer: archiveSection.secondaryVoxels.buffer.buffer,
            format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16,
            byteLength: archiveSection.original.secondary.length,
        });
    }
    const flags = archiveSection.original.storeFlags();
    return {
        ...(Object.keys(flags).length ? { flags } : {}),
        ...(Object.keys(palettes).length ? { palettes } : {}),
        buffers,
    };
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Sector/ImportSector.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Sector/ImportSector.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ImportSector)
/* harmony export */ });
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../index */ "../../packages/vlox/dist/World/index.js");
/* harmony import */ var _Classes_ImportedSector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Classes/ImportedSector */ "../../packages/vlox/dist/World/Archive/Classes/ImportedSector.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../Util/BinaryBuffer/index */ "../../packages/vlox/dist/Util/BinaryBuffer/index.js");
/* harmony import */ var _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../Functions/Shared/LightSegments */ "../../packages/vlox/dist/World/Archive/Functions/Shared/LightSegments.js");








function ImportSector(archivedSector, archiveData) {
    const sector = new _index__WEBPACK_IMPORTED_MODULE_1__.Sector();
    sector.setBuffer(_index__WEBPACK_IMPORTED_MODULE_1__.Sector.CreateNewBuffer());
    sector.position[0] = archivedSector.position.x;
    sector.position[1] = archivedSector.position.y;
    sector.position[2] = archivedSector.position.z;
    sector.loadFlags(archivedSector.flags);
    sector.loadTimestamps(archivedSector.timestamps);
    const importedSector = new _Classes_ImportedSector__WEBPACK_IMPORTED_MODULE_2__.ImportedSector(archivedSector);
    const position = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
    const sectionVolume = _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.volumne;
    for (const importedSection of importedSector.sections) {
        const archivedSection = importedSection.section;
        const section = sector.sections[importedSection.sectionIndex];
        archivedSection.flags && section.loadFlags(archivedSection.flags);
        section.dirtyMap.fill(0xff);
        const idsBuffer = importedSection.buffers.ids;
        const levelBuffer = importedSection.buffers.level;
        const secondaryBuffer = importedSection.buffers.secondary;
        const lightBuffers = importedSection.buffers.light;
        const sectionPalettes = importedSection.palettes;
        const sectorPalettes = importedSection.sector.palettes;
        const voxelReader = importedSection.sector.voxels;
        let voxelIdLUT = null;
        if (!idsBuffer.isValue && sectionPalettes.voxels) {
            const paletteSize = sectionPalettes.voxels.size;
            voxelIdLUT = new Uint16Array(paletteSize);
            for (let p = 0; p < paletteSize; p++) {
                const paletteValue = sectionPalettes.voxels.getValue(p);
                voxelIdLUT[p] = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelIdFromString(...voxelReader.getVoxelData(paletteValue));
            }
        }
        let secondaryIdLUT = null;
        if (!secondaryBuffer.isValue && sectionPalettes.secondaryVoxels) {
            const paletteSize = sectionPalettes.secondaryVoxels.size;
            secondaryIdLUT = new Uint16Array(paletteSize);
            for (let p = 0; p < paletteSize; p++) {
                const paletteValue = sectionPalettes.secondaryVoxels.getValue(p);
                secondaryIdLUT[p] = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelIdFromString(...voxelReader.getVoxelData(paletteValue));
            }
        }
        if (idsBuffer.isValue) {
            const voxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelIdFromString(...voxelReader.getVoxelData(idsBuffer.getValue(0)));
            section.ids.fill(voxelId);
        }
        if (levelBuffer.isValue) {
            let levelValue = levelBuffer.getValue(0);
            if (sectionPalettes.level) {
                levelValue = sectionPalettes.level.getValue(levelValue);
            }
            else if (sectorPalettes.level) {
                levelValue = sectorPalettes.level.getValue(levelValue);
            }
            section.level.fill(levelValue);
        }
        const sunIsValue = lightBuffers.sun.isValue;
        const redIsValue = lightBuffers.red.isValue;
        const greenIsValue = lightBuffers.green.isValue;
        const blueIsValue = lightBuffers.blue.isValue;
        if (sunIsValue && redIsValue && greenIsValue && blueIsValue) {
            let finalLight = 0;
            finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.sun(lightBuffers.sun.getValue(0), finalLight);
            finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.red(lightBuffers.red.getValue(0), finalLight);
            finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.green(lightBuffers.green.getValue(0), finalLight);
            finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.blue(lightBuffers.blue.getValue(0), finalLight);
            section.light.fill(finalLight);
        }
        const needsPerVoxelIds = !idsBuffer.isValue;
        const needsPerVoxelLevel = !levelBuffer.isValue;
        const needsPerVoxelSecondary = !secondaryBuffer.isValue;
        const needsPerVoxelLight = !(sunIsValue &&
            redIsValue &&
            greenIsValue &&
            blueIsValue);
        if (!needsPerVoxelIds &&
            !needsPerVoxelLevel &&
            !needsPerVoxelSecondary &&
            !needsPerVoxelLight) {
            const staticId = section.ids[0];
            const trueVoxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToTrueId[staticId];
            if (_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_5__.VoxelTagsRegister.VoxelTags[trueVoxelId]?.["dve_can_have_secondary"]) {
                const secondaryValue = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelIdFromString(...voxelReader.getVoxelData(secondaryBuffer.getValue(0)));
                section.secondary.fill(secondaryValue);
            }
            const staticSecondary = section.secondary[0];
            if (staticId !== 0 || staticSecondary !== 0) {
                for (let i = 0; i < sectionVolume; i++) {
                    section.setHasVoxel(_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.voxel.getPositionFromIndex(i, position).y - 1, true);
                }
            }
            continue;
        }
        const sunPalette = sectionPalettes.light.sun || sectorPalettes.light.sun;
        const redPalette = sectionPalettes.light.red || sectorPalettes.light.red;
        const greenPalette = sectionPalettes.light.green || sectorPalettes.light.green;
        const bluePalette = sectionPalettes.light.blue || sectorPalettes.light.blue;
        const sunIsNibble = lightBuffers.sun.format === _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_6__.BinaryBufferFormat.NibbleArray;
        const redIsNibble = lightBuffers.red.format === _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_6__.BinaryBufferFormat.NibbleArray;
        const greenIsNibble = lightBuffers.green.format === _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_6__.BinaryBufferFormat.NibbleArray;
        const blueIsNibble = lightBuffers.blue.format === _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_6__.BinaryBufferFormat.NibbleArray;
        for (let i = 0; i < sectionVolume; i++) {
            let voxelId;
            if (needsPerVoxelIds) {
                const rawValue = idsBuffer.getValue(i);
                if (voxelIdLUT) {
                    voxelId = voxelIdLUT[rawValue];
                }
                else {
                    voxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelIdFromString(...voxelReader.getVoxelData(rawValue));
                }
                section.ids[i] = voxelId;
            }
            else {
                voxelId = section.ids[i];
            }
            if (needsPerVoxelLevel) {
                let levelValue = levelBuffer.getValue(i);
                if (sectionPalettes.level) {
                    levelValue = sectionPalettes.level.getValue(levelValue);
                }
                else if (sectorPalettes.level) {
                    levelValue = sectorPalettes.level.getValue(levelValue);
                }
                section.level[i] = levelValue;
            }
            if (needsPerVoxelLight) {
                let finalLight = 0;
                if (!sunIsValue) {
                    let sunValue = lightBuffers.sun.getValue(i);
                    if (!sunIsNibble && sunPalette) {
                        sunValue = sunPalette.getValue(sunValue);
                    }
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.sun(sunValue, finalLight);
                }
                else {
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.sun(lightBuffers.sun.getValue(0), finalLight);
                }
                if (!redIsValue) {
                    let redValue = lightBuffers.red.getValue(i);
                    if (!redIsNibble && redPalette) {
                        redValue = redPalette.getValue(redValue);
                    }
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.red(redValue, finalLight);
                }
                else {
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.red(lightBuffers.red.getValue(0), finalLight);
                }
                if (!greenIsValue) {
                    let greenValue = lightBuffers.green.getValue(i);
                    if (!greenIsNibble && greenPalette) {
                        greenValue = greenPalette.getValue(greenValue);
                    }
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.green(greenValue, finalLight);
                }
                else {
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.green(lightBuffers.green.getValue(0), finalLight);
                }
                if (!blueIsValue) {
                    let blueValue = lightBuffers.blue.getValue(i);
                    if (!blueIsNibble && bluePalette) {
                        blueValue = bluePalette.getValue(blueValue);
                    }
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.blue(blueValue, finalLight);
                }
                else {
                    finalLight = _Functions_Shared_LightSegments__WEBPACK_IMPORTED_MODULE_7__.lightSemgnetSet.blue(lightBuffers.blue.getValue(0), finalLight);
                }
                section.light[i] = finalLight;
            }
            const trueVoxelId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.voxelIdToTrueId[voxelId];
            const rawSecondary = secondaryBuffer.getValue(i);
            if (_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_5__.VoxelTagsRegister.VoxelTags[trueVoxelId]?.["dve_can_have_secondary"]) {
                if (secondaryIdLUT) {
                    section.secondary[i] = secondaryIdLUT[rawSecondary];
                }
                else {
                    section.secondary[i] = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_4__.VoxelLUT.getVoxelIdFromString(...voxelReader.getVoxelData(rawSecondary));
                }
            }
            else {
                section.secondary[i] = 0;
            }
            if (section.ids[i] !== 0 || section.secondary[i] !== 0) {
                section.setHasVoxel(_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.voxel.getPositionFromIndex(i, position).y - 1, true);
            }
        }
    }
    sector.setBitFlag(_index__WEBPACK_IMPORTED_MODULE_1__.Sector.FlagIds.stored, true);
    return sector;
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Sector/RemoveDuplicateSections.js"
/*!******************************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Sector/RemoveDuplicateSections.js ***!
  \******************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RemoveDuplicateSections: () => (/* binding */ RemoveDuplicateSections)
/* harmony export */ });
/* harmony import */ var _Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Util/BinaryBuffer */ "../../packages/vlox/dist/Util/BinaryBuffer/index.js");
/* harmony import */ var _Shared_IntToString__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Shared/IntToString */ "../../packages/vlox/dist/World/Archive/Functions/Shared/IntToString.js");
/* harmony import */ var _Shared__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Shared */ "../../packages/vlox/dist/World/Archive/Functions/Shared/index.js");



function compareSection(section1, section2) {
    if (Object.keys(section1).length != Object.keys(section2).length)
        return false;
    if (Object.keys(section1.buffers).length != Object.keys(section2.buffers).length)
        return false;
    if (section1.palettes &&
        section2.palettes &&
        Object.keys(section1.palettes).length !=
            Object.keys(section2.palettes).length)
        return false;
    if (section1.palettes && !section2.palettes)
        return false;
    if (!section1.palettes && section2.palettes)
        return false;
    if (section1.palettes) {
        if (section1.palettes.id && section2.palettes?.id) {
            if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.palettes.id, section2.palettes.id))
                return false;
        }
        else if ((!section1.palettes.id && section2.palettes?.id) ||
            (section1.palettes.id && !section2.palettes?.id))
            return false;
        if (section1.palettes.secondary && section2.palettes?.secondary) {
            if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.palettes.secondary, section2.palettes.secondary))
                return false;
        }
        else if ((!section1.palettes.secondary && section2.palettes?.secondary) ||
            (section1.palettes.secondary && !section2.palettes?.secondary))
            return false;
        if (section1.palettes.level && section2.palettes?.level) {
            if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.palettes.level, section2.palettes.level))
                return false;
        }
        else if ((!section1.palettes.level && section2.palettes?.level) ||
            (section1.palettes.level && !section2.palettes?.level))
            return false;
        if (section1.palettes.light && section2.palettes?.light) {
            for (const segment of _Shared__WEBPACK_IMPORTED_MODULE_2__.lightSegments) {
                if (section1.palettes.light?.[segment] &&
                    section2.palettes.light?.[segment]) {
                    if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.palettes.light[segment], section2.palettes.light[segment]))
                        return false;
                }
                else if ((!section1.palettes.light[segment] &&
                    section2.palettes.light[segment]) ||
                    (section1.palettes.light[segment] &&
                        !section2.palettes.light[segment]))
                    return false;
            }
        }
        else if (!section1.palettes.light && section2.palettes?.light)
            return false;
    }
    if (section1.buffers.id && section2.buffers.id) {
        if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.buffers.id, section2.buffers.id))
            return false;
    }
    else if ((!section1.buffers.id && section2.buffers.id) ||
        (section1.buffers.id && !section2.buffers.id))
        return false;
    if (section1.buffers.secondary && section2.buffers.secondary) {
        if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.buffers.secondary, section2.buffers.secondary))
            return false;
    }
    else if ((!section1.buffers.secondary && section2.buffers.secondary) ||
        (section1.buffers.secondary && !section2.buffers.secondary))
        return false;
    if (section1.buffers.light && section2.buffers?.light) {
        for (const segment of _Shared__WEBPACK_IMPORTED_MODULE_2__.lightSegments) {
            if (section1.buffers.light?.[segment] &&
                section2.buffers.light?.[segment]) {
                if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.buffers.light[segment], section2.buffers.light[segment]))
                    return false;
            }
            else if ((!section1.buffers.light[segment] && section2.buffers.light[segment]) ||
                (section1.buffers.light[segment] && !section2.buffers.light[segment]))
                return false;
        }
    }
    else if ((!section1.buffers.light && section2.buffers?.light) ||
        (section1.buffers.light && !section2.buffers?.light))
        return false;
    if (section1.buffers.level && section2.buffers?.level) {
        if (!_Util_BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer.Compare(section1.buffers.level, section2.buffers.level))
            return false;
    }
    else if ((!section1.buffers.level && section2.buffers?.level) ||
        (section1.buffers.level && !section2.buffers?.level))
        return false;
    return true;
}
function RemoveDuplicateSections(sector) {
    const sectionsLength = sector.sections.length;
    const sections = (sector.sections);
    const newSections = [];
    const added = new Set();
    const duplicates = new Map();
    for (let i = 0; i < sectionsLength; i++) {
        const sectionA = sections[i];
        newSections[i] = sectionA;
        if (added.has(i))
            continue;
        for (let j = 0; j < sectionsLength; j++) {
            if (i == j)
                continue;
            if (added.has(j))
                continue;
            const sectionB = sections[j];
            if (compareSection(sectionA, sectionB)) {
                let array = duplicates.get(sectionA);
                if (!array) {
                    array = [i];
                    added.add(i);
                    duplicates.set(sectionA, array);
                }
                added.add(j);
                array.push(j);
            }
        }
    }
    const duplicateSections = {};
    let dupIndex = 0;
    for (const [section, indexes] of duplicates) {
        const key = (0,_Shared_IntToString__WEBPACK_IMPORTED_MODULE_1__.uint16To4CharString)(dupIndex);
        duplicateSections[key] = section;
        for (const index of indexes) {
            newSections[index] = key;
        }
        dupIndex++;
    }
    sector.sections = newSections;
    sector.duplicates ??= {};
    sector.duplicates.sections = duplicateSections;
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Shared/BaseData.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Shared/BaseData.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getBaseData: () => (/* binding */ getBaseData)
/* harmony export */ });
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Voxels_Archive_VoxelPaletteArechive__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../Voxels/Archive/VoxelPaletteArechive */ "../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArechive.js");



function getBaseData(dimension) {
    return {
        dimension,
        formatVersion: "",
        engineVersion: _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__.EngineSettings.version,
        dataKey: {
            voxelPalette: _Voxels_Archive_VoxelPaletteArechive__WEBPACK_IMPORTED_MODULE_2__.VoxelArchivePalette.GetVoxelPaletteDataKey(),
            ..._WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.getDataKey(),
        },
    };
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Shared/IntToString.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Shared/IntToString.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   uint16To4CharString: () => (/* binding */ uint16To4CharString)
/* harmony export */ });
const charset = "0123456789ABCDEF";
function uint16To4CharString(value) {
    if (value < 0 || value > 0xffff) {
        throw new RangeError("Value must be a 16-bit unsigned integer.");
    }
    const chars = [];
    for (let i = 0; i < 4; i++) {
        const charCode = (value >> (i * 4)) & 0x0f;
        chars.unshift(charset[charCode]);
    }
    const result = chars.join("").replace(/^0+(?!$)/, "");
    return result;
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Shared/LightSegments.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Shared/LightSegments.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getLightBuffer: () => (/* binding */ getLightBuffer),
/* harmony export */   lightSegments: () => (/* binding */ lightSegments),
/* harmony export */   lightSemgnetGet: () => (/* binding */ lightSemgnetGet),
/* harmony export */   lightSemgnetSet: () => (/* binding */ lightSemgnetSet)
/* harmony export */ });
/* harmony import */ var _Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Util/Binary/BinaryArrays */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Voxels/Cursor/VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");


const lightData = new _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_1__.VoxelLightData();
const lightSegments = [
    "sun",
    "red",
    "green",
    "blue",
];
const lightSemgnetGet = {
    sun: (value) => lightData.getS(value),
    red: (value) => lightData.getR(value),
    green: (value) => lightData.getG(value),
    blue: (value) => lightData.getB(value),
};
const lightSemgnetSet = {
    sun: (value, source) => lightData.setS(value, source),
    red: (value, source) => lightData.setR(value, source),
    green: (value, source) => lightData.setG(value, source),
    blue: (value, source) => lightData.setB(value, source),
};
function getLightBuffer(light, buffer) {
    const array = new Uint8Array(buffer.length / 2);
    for (let i = 0; i < buffer.length; i++) {
        let l = 0;
        if (light == "sun")
            l = lightData.getS(buffer[i]);
        if (light == "red")
            l = lightData.getR(buffer[i]);
        if (light == "green")
            l = lightData.getG(buffer[i]);
        if (light == "blue")
            l = lightData.getB(buffer[i]);
        (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_0__.setNibbleArrayIndex)(array, i, l);
    }
    return array;
}


/***/ },

/***/ "../../packages/vlox/dist/World/Archive/Functions/Shared/index.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/Functions/Shared/index.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getBaseData: () => (/* reexport safe */ _BaseData__WEBPACK_IMPORTED_MODULE_0__.getBaseData),
/* harmony export */   getLightBuffer: () => (/* reexport safe */ _LightSegments__WEBPACK_IMPORTED_MODULE_2__.getLightBuffer),
/* harmony export */   lightSegments: () => (/* reexport safe */ _LightSegments__WEBPACK_IMPORTED_MODULE_2__.lightSegments),
/* harmony export */   lightSemgnetGet: () => (/* reexport safe */ _LightSegments__WEBPACK_IMPORTED_MODULE_2__.lightSemgnetGet),
/* harmony export */   lightSemgnetSet: () => (/* reexport safe */ _LightSegments__WEBPACK_IMPORTED_MODULE_2__.lightSemgnetSet),
/* harmony export */   uint16To4CharString: () => (/* reexport safe */ _IntToString__WEBPACK_IMPORTED_MODULE_1__.uint16To4CharString)
/* harmony export */ });
/* harmony import */ var _BaseData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BaseData */ "../../packages/vlox/dist/World/Archive/Functions/Shared/BaseData.js");
/* harmony import */ var _IntToString__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./IntToString */ "../../packages/vlox/dist/World/Archive/Functions/Shared/IntToString.js");
/* harmony import */ var _LightSegments__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./LightSegments */ "../../packages/vlox/dist/World/Archive/Functions/Shared/LightSegments.js");





/***/ },

/***/ "../../packages/vlox/dist/World/Archive/InitTasks.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/World/Archive/InitTasks.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InitTasks)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Functions_Sector_ArchiveSector__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Functions/Sector/ArchiveSector */ "../../packages/vlox/dist/World/Archive/Functions/Sector/ArchiveSector.js");
/* harmony import */ var _WorldRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Functions_Sector_ImportSector__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Functions/Sector/ImportSector */ "../../packages/vlox/dist/World/Archive/Functions/Sector/ImportSector.js");
/* harmony import */ var _Util_BinaryObject__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/BinaryObject */ "../../packages/vlox/dist/Util/BinaryObject.js");





function runArchiveSector(location) {
    const sector = _WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.get(...location);
    if (!sector) {
        console.warn([...location], _WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister._dimensions.get(0).sectors, sector);
        throw new Error(`Sector at location ${location.toString()} does not exist`);
    }
    const archived = (0,_Functions_Sector_ArchiveSector__WEBPACK_IMPORTED_MODULE_1__["default"])({
        location,
    });
    const transfers = [];
    for (const section of archived.sections) {
        if (typeof section == "string")
            continue;
        if (ArrayBuffer.isView(section.buffers.id?.buffer))
            transfers.push(section.buffers.id.buffer);
        if (ArrayBuffer.isView(section.buffers.light?.sun?.buffer))
            transfers.push((section.buffers.light?.sun).buffer);
        if (ArrayBuffer.isView(section.buffers.light?.red?.buffer))
            transfers.push((section.buffers.light?.red).buffer);
        if (ArrayBuffer.isView(section.buffers.light?.green?.buffer))
            transfers.push((section.buffers.light?.green).buffer);
        if (ArrayBuffer.isView(section.buffers.light?.blue?.buffer))
            transfers.push((section.buffers.light?.blue).buffer);
        if (ArrayBuffer.isView(section.buffers.secondary?.buffer))
            transfers.push(section.buffers.secondary.buffer);
        if (!section.palettes)
            continue;
        if (section.palettes.id)
            transfers.push(section.palettes.id.buffer);
    }
    return [archived, transfers];
}
function InitTasks(props) {
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("archive-sector", async (location) => {
        return runArchiveSector(location);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("archive-sector-binary", async (location) => {
        const [archived] = runArchiveSector(location);
        try {
            const compressed = await (0,_Util_BinaryObject__WEBPACK_IMPORTED_MODULE_4__.compressBinaryObject)(archived);
            return [compressed, [compressed]];
        }
        catch (error) {
            console.log(archived);
            console.error(error);
        }
        return [null, []];
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("import-sector", async (archived) => {
        const importedSector = (0,_Functions_Sector_ImportSector__WEBPACK_IMPORTED_MODULE_3__["default"])(archived, {});
        props.worldThread.runTask("load-sector", [
            [
                _WorldRegister__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.dimensions._dimensionMap.get(archived.dimension) || 0,
                archived.position.x,
                archived.position.y,
                archived.position.z,
            ],
            importedSector.buffer,
        ], importedSector.buffer instanceof ArrayBuffer
            ? [importedSector.buffer]
            : []);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("import-sector-binary", async ([location, archived]) => {
        const archivedSector = await (0,_Util_BinaryObject__WEBPACK_IMPORTED_MODULE_4__.expandBinaryObject)(archived, true);
        const importedSector = (0,_Functions_Sector_ImportSector__WEBPACK_IMPORTED_MODULE_3__["default"])(archivedSector, {});
        props.worldThread.runTask("load-sector", [location, importedSector.buffer], importedSector.buffer instanceof ArrayBuffer
            ? [importedSector.buffer]
            : []);
    });
}


/***/ },

/***/ "../../packages/vlox/dist/World/Sector/SectorHeightMap.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox/dist/World/Sector/SectorHeightMap.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectorHeightMap: () => (/* binding */ SectorHeightMap)
/* harmony export */ });
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _WorldRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");



class SectorHeightMap {
    /**
     * Gets the relative height of the sector. Meaning will get the tallest sector in a square around it.
     */
    static getRelative(location) {
        location = [...location];
        const sectionWidth = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.x;
        const sectionDepth = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.z;
        let maxHeight = -Infinity;
        const [dimension, x, y, z] = location;
        for (const check of _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.MooreNeighborhood2D) {
            location[1] = check[0] * sectionWidth + x;
            location[3] = check[1] * sectionDepth + z;
            const height = this.getAbsolute(...location);
            if (height > maxHeight) {
                maxHeight = height;
            }
        }
        return maxHeight;
    }
    /**
     * Gets the exact heigh of the single sector.
     */
    static getAbsolute(dimension, x, sy, z) {
        const sector = _WorldRegister__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.get(dimension, x, sy, z);
        if (!sector)
            return _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MinY;
        if (sector.sections.length == 0)
            return _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MinY;
        let maxHeight = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MinY;
        const positon = [x, sy, z];
        let y = positon[1];
        for (let i = 0; i < sector.sections.length; i++) {
            const section = sector.sections[i];
            if (!section)
                continue;
            const sectionPOS = section.getPosition();
            let [sectionMin, sectionMax] = section.getMinMax();
            if (Math.abs(sectionMax) == Infinity)
                continue;
            sectionMax = sectionPOS[1] + sectionMax;
            if (maxHeight < sectionMax) {
                maxHeight = sectionMax;
            }
        }
        return maxHeight + 1;
    }
}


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
/******/ 		var __webpack_exports__ = __webpack_require__.O(undefined, ["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Templates_Full_FullVoxelTemplate_js-packages_vlox_dist_Voxels_index_js","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511","libs_amodx_binary_dist_index_js"], () => (__webpack_require__("./src/Contexts/Generator/index.ts")))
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
/******/ 			"src_Contexts_Generator_index_ts": 1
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
/******/ 		var chunkLoadingGlobal = self["webpackChunkvlox_test"] = self["webpackChunkvlox_test"] || [];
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
/******/ 			return Promise.all(["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Templates_Full_FullVoxelTemplate_js-packages_vlox_dist_Voxels_index_js","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511","libs_amodx_binary_dist_index_js"].map(__webpack_require__.e, __webpack_require__)).then(next);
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
//# sourceMappingURL=src_Contexts_Generator_index_ts.bundle.js.map