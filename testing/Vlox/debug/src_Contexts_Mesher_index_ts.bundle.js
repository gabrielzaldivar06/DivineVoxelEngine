/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Contexts/Mesher/index.ts"
/*!**************************************!*\
  !*** ./src/Contexts/Mesher/index.ts ***!
  \**************************************/
(module, __webpack_exports__, __webpack_require__) {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _divinevoxel_vlox_Init_StartMesher__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Init/StartMesher */ "../../packages/vlox/dist/Init/StartMesher.js");

await (0,_divinevoxel_vlox_Init_StartMesher__WEBPACK_IMPORTED_MODULE_0__.StartMesher)({});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ "../../packages/vlox/dist/Contexts/Mesher/DivineVoxelEngineMesher.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Mesher/DivineVoxelEngineMesher.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DivineVoxelEngineMesher: () => (/* binding */ DivineVoxelEngineMesher)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _MesherTheads_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./MesherTheads.js */ "../../packages/vlox/dist/Contexts/Mesher/MesherTheads.js");
//threadcomm


class DivineVoxelEngineMesher {
    static environment = "browser";
    static instance;
    TC = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads;
    threads = new _MesherTheads_js__WEBPACK_IMPORTED_MODULE_1__.MesherThreadsManager();
    constructor() {
        if (DivineVoxelEngineMesher.instance)
            return DivineVoxelEngineMesher.instance;
        DivineVoxelEngineMesher.instance = this;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Mesher/MesherTheads.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Mesher/MesherTheads.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MesherThreadsManager: () => (/* binding */ MesherThreadsManager)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Base_ThreadManager__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Base/ThreadManager */ "../../packages/vlox/dist/Contexts/Base/ThreadManager.js");


const world = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.createThread("world");
class MesherThreadsManager extends _Base_ThreadManager__WEBPACK_IMPORTED_MODULE_1__.ThreadManager {
    static instnace;
    parent = _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.parent;
    world = world;
    constructor() {
        super();
        MesherThreadsManager.instnace = this;
        this.addThread(this.world);
        this.addThread(this.parent);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Contexts/Mesher/index.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Mesher/index.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DivineVoxelEngineMesher: () => (/* reexport safe */ _DivineVoxelEngineMesher_js__WEBPACK_IMPORTED_MODULE_0__.DivineVoxelEngineMesher)
/* harmony export */ });
/* harmony import */ var _DivineVoxelEngineMesher_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./DivineVoxelEngineMesher.js */ "../../packages/vlox/dist/Contexts/Mesher/DivineVoxelEngineMesher.js");



/***/ },

/***/ "../../packages/vlox/dist/Init/StartMesher.js"
/*!****************************************************!*\
  !*** ../../packages/vlox/dist/Init/StartMesher.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StartMesher: () => (/* binding */ StartMesher)
/* harmony export */ });
/* harmony import */ var _Contexts_Base_Remote_InitDataSync__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Contexts/Base/Remote/InitDataSync */ "../../packages/vlox/dist/Contexts/Base/Remote/InitDataSync.js");
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Util_Environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Util/Environment */ "../../packages/vlox/dist/Util/Environment.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Mesher_InitTask__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Mesher/InitTask */ "../../packages/vlox/dist/Mesher/InitTask.js");
/* harmony import */ var _Contexts_Base_Remote_InitWorldDataSync__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Contexts/Base/Remote/InitWorldDataSync */ "../../packages/vlox/dist/Contexts/Base/Remote/InitWorldDataSync.js");
/* harmony import */ var _Mesher_InitMesher__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Mesher/InitMesher */ "../../packages/vlox/dist/Mesher/InitMesher.js");
/* harmony import */ var _Contexts_Mesher__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../Contexts/Mesher */ "../../packages/vlox/dist/Contexts/Mesher/index.js");








async function StartMesher(data = {}) {
    _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__.WorldRegister.proxy = true;
    const DVEM = new _Contexts_Mesher__WEBPACK_IMPORTED_MODULE_7__.DivineVoxelEngineMesher();
    _Contexts_Mesher__WEBPACK_IMPORTED_MODULE_7__.DivineVoxelEngineMesher.environment = _Util_Environment__WEBPACK_IMPORTED_MODULE_2__.Environment.isNode()
        ? "node"
        : "browser";
    let parent = "render";
    if (_Contexts_Mesher__WEBPACK_IMPORTED_MODULE_7__.DivineVoxelEngineMesher.environment == "node") {
        parent = "server";
    }
    await _amodx_threads__WEBPACK_IMPORTED_MODULE_1__.Threads.init("mesher", self, parent);
    let ready = false;
    (0,_Contexts_Base_Remote_InitDataSync__WEBPACK_IMPORTED_MODULE_0__["default"])({
        onSync(data) {
            // InitMesher(data.voxels.materials.palette, data.voxels.models);
            (0,_Mesher_InitMesher__WEBPACK_IMPORTED_MODULE_6__["default"])();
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
    (0,_Contexts_Base_Remote_InitWorldDataSync__WEBPACK_IMPORTED_MODULE_5__["default"])(DVEM.threads.world);
    (0,_Mesher_InitTask__WEBPACK_IMPORTED_MODULE_4__["default"])(DVEM.threads.parent);
    return DVEM;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/InitTask.js"
/*!***************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/InitTask.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Voxels_MeshSection__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Voxels/MeshSection */ "../../packages/vlox/dist/Mesher/Voxels/MeshSection.js");
/* harmony import */ var _Tasks_TasksIds__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Tasks/TasksIds */ "../../packages/vlox/dist/Tasks/TasksIds.js");
/* harmony import */ var _Util_LocationData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Util/LocationData */ "../../packages/vlox/dist/Util/LocationData.js");
/* harmony import */ var _Voxels_MeshSectionSnapShot__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Voxels/MeshSectionSnapShot */ "../../packages/vlox/dist/Mesher/Voxels/MeshSectionSnapShot.js");
/* harmony import */ var _World_SnapShot_SectionSnapShot__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../World/SnapShot/SectionSnapShot */ "../../packages/vlox/dist/World/SnapShot/SectionSnapShot.js");







/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__(rendererThread) {
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerBinaryTask(_Tasks_TasksIds__WEBPACK_IMPORTED_MODULE_3__.TasksIds.BuildSection, (view) => {
        const transfers = [];
        const section = (0,_Voxels_MeshSection__WEBPACK_IMPORTED_MODULE_2__.MeshSection)((0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_4__.getLocationData)(view), transfers);
        if (!section)
            return;
        rendererThread.runTask("set-section", section, transfers);
    });
    const snapShot = new _World_SnapShot_SectionSnapShot__WEBPACK_IMPORTED_MODULE_6__.SectionSnapShot();
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask(_Tasks_TasksIds__WEBPACK_IMPORTED_MODULE_3__.TasksIds.BuildSectionSnapShot, (data, origin) => {
        snapShot.restore(data);
        const transfers = [];
        const section = (0,_Voxels_MeshSectionSnapShot__WEBPACK_IMPORTED_MODULE_5__.MeshSectionSnapShot)(snapShot, transfers);
        origin.runTask("cache-snap-shot", ...snapShot.transfer());
        if (!section)
            return;
        rendererThread.runTask("set-section", section, transfers);
    });
    _amodx_threads__WEBPACK_IMPORTED_MODULE_0__.Threads.registerBinaryTask(_Tasks_TasksIds__WEBPACK_IMPORTED_MODULE_3__.TasksIds.BuildSector, (view, origin) => {
        const location = (0,_Util_LocationData__WEBPACK_IMPORTED_MODULE_4__.getLocationData)(view);
        const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_1__.WorldRegister.sectors.getAt(location);
        if (!sector) {
            console.warn("Tried building a sector that does not exists.", location);
            return;
        }
        for (let i = 0; i < sector.sections.length; i++) {
            const section = sector.sections[i];
            let [minY, maxY] = section.getMinMax();
            if (Math.abs(minY) == Infinity && Math.abs(maxY) == Infinity)
                continue;
            const t = performance.now();
            const transfers = [];
            const sectionMesh = (0,_Voxels_MeshSection__WEBPACK_IMPORTED_MODULE_2__.MeshSection)([location[0], ...section.getPosition()], transfers);
            if (!sectionMesh)
                continue;
            rendererThread.runTask("set-section", sectionMesh, transfers);
        }
    });
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Base/CompactVoxelSectionMesh.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Base/CompactVoxelSectionMesh.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompactVoxelSectionMesh: () => (/* binding */ CompactVoxelSectionMesh)
/* harmony export */ });
/* harmony import */ var _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Geometry/VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");
/* harmony import */ var _Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Geometry/CompactedSectionVoxelMesh */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh.js");


const meshData = new _Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_1__.CompactedMeshData();
const compactedMesh = new _Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_1__.CompactedSectionVoxelMesh();
/** Utility to ensure a value is aligned to 4 bytes. */
function align4(value) {
    return (value + 3) & ~3;
}
function CompactVoxelSectionMesh(location, tools, transfers = []) {
    // 1) First compute how large the final buffer needs to be (with 4-byte alignment).
    let headerSize = _Geometry_CompactedSectionVoxelMesh__WEBPACK_IMPORTED_MODULE_1__.CompactedSectionVoxelMesh.GetHeaderByteSize(tools.length);
    // Make the header itself 4-byte aligned
    headerSize = align4(headerSize);
    let totalByteCount = headerSize;
    for (let i = 0; i < tools.length; i++) {
        const tool = tools[i];
        // Add the vertex data
        const vertexByteSize = tool.mesh.vertexCount * _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_0__.VoxelMeshVertexStructCursor.VertexByteSize;
        totalByteCount += vertexByteSize;
        // Align after writing vertex data
        totalByteCount = align4(totalByteCount);
        // Add the index data
        const indexByteSize = tool.mesh.indicieCount * 4;
        totalByteCount += indexByteSize;
        // Align after writing index data
        totalByteCount = align4(totalByteCount);
    }
    // 2) Allocate the final buffer
    const buffer = new ArrayBuffer(totalByteCount);
    compactedMesh.setData(buffer);
    compactedMesh.setLocation(...location);
    compactedMesh.setTotalMeshes(tools.length);
    // We'll track our position in the buffer here
    let byteCount = headerSize;
    for (let i = 0; i < tools.length; i++) {
        const tool = tools[i];
        // Fill out the meshData structure
        meshData.materialId = tool.id;
        const minBounds = tool.mesh.minBounds;
        const maxBounds = tool.mesh.maxBounds;
        meshData.minBounds[0] = minBounds.x;
        meshData.minBounds[1] = minBounds.y;
        meshData.minBounds[2] = minBounds.z;
        meshData.maxBounds[0] = maxBounds.x;
        meshData.maxBounds[1] = maxBounds.y;
        meshData.maxBounds[2] = maxBounds.z;
        // Vertex info
        const totalVertFloats = tool.mesh.vertexCount * _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_0__.VoxelMeshVertexStructCursor.VertexFloatSize;
        const vertexByteCount = totalVertFloats * 4;
        meshData.vertexIndex[0] = byteCount;
        meshData.vertexIndex[1] = totalVertFloats;
        // Now move the pointer
        byteCount += vertexByteCount;
        // Align to 4 bytes again before writing indices
        byteCount = align4(byteCount);
        // Index info
        meshData.indiceIndex[0] = byteCount;
        meshData.indiceIndex[1] = tool.mesh.indicieCount;
        const indexByteCount = tool.mesh.indicieCount * 4;
        byteCount += indexByteCount;
        // Align to 4 bytes for the next iteration (or final)
        byteCount = align4(byteCount);
        // Store the meta info
        compactedMesh.setMeshData(i, meshData);
        // Write vertex data
        const vertexArray = new Float32Array(buffer, meshData.vertexIndex[0], totalVertFloats);
        const vertexBuffers = tool.mesh.buffer._buffers;
        let start = 0;
        let done = false;
        for (let b = 0; b < vertexBuffers.length; b++) {
            const buf = vertexBuffers[b];
            for (let j = 0; j < buf.length; j++) {
                vertexArray[start] = buf[j];
                start++;
                if (start >= totalVertFloats) {
                    done = true;
                    break;
                }
            }
            if (done)
                break;
        }
        // Write index data
        const indicesArray = new Uint32Array(buffer, meshData.indiceIndex[0], tool.mesh.indicieCount);
        const indiceBuffers = tool.mesh.indices._buffers;
        start = 0;
        done = false;
        for (let b = 0; b < indiceBuffers.length; b++) {
            const buf = indiceBuffers[b];
            for (let j = 0; j < buf.length; j++) {
                indicesArray[start] = buf[j];
                start++;
                if (start >= tool.mesh.indicieCount) {
                    done = true;
                    break;
                }
            }
            if (done)
                break;
        }
    }
    // Transfer the ArrayBuffer to your worker if needed
    transfers.push(buffer);
    // Return the buffer or the task object as needed
    return buffer;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionBase.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionBase.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeshSectionBase: () => (/* binding */ MeshSectionBase)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../World/WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Models_VoxelGeometryBuilderCacheSpace_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Models/VoxelGeometryBuilderCacheSpace.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryBuilderCacheSpace.js");
/* harmony import */ var _Geometry_VoxelMeshBVHBuilder__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Geometry/VoxelMeshBVHBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshBVHBuilder.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Models/RenderedMaterials */ "../../packages/vlox/dist/Mesher/Voxels/Models/RenderedMaterials.js");
/* harmony import */ var _CompactVoxelSectionMesh__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./CompactVoxelSectionMesh */ "../../packages/vlox/dist/Mesher/Voxels/Base/CompactVoxelSectionMesh.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _BuildVoxel__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./BuildVoxel */ "../../packages/vlox/dist/Mesher/Voxels/Base/BuildVoxel.js");
//data

//tools







let space;
const bvhTool = new _Geometry_VoxelMeshBVHBuilder__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshBVHBuilder();
function meshVoxel(x, y, z, voxel, worldCursor, sectionCursor) {
    let added = false;
    const builder = _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers[_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.materialMap[voxel.getVoxelId()]];
    const transitionBuilder = builder.transitionBuilder;
    builder.origin.x = sectionCursor._voxelPosition.x;
    builder.origin.y = sectionCursor._voxelPosition.y;
    builder.origin.z = sectionCursor._voxelPosition.z;
    builder.position.x = x;
    builder.position.y = y;
    builder.position.z = z;
    builder.voxel = voxel;
    builder.nVoxel = worldCursor;
    if (transitionBuilder) {
        transitionBuilder.origin.x = builder.origin.x;
        transitionBuilder.origin.y = builder.origin.y;
        transitionBuilder.origin.z = builder.origin.z;
        transitionBuilder.position.x = x;
        transitionBuilder.position.y = y;
        transitionBuilder.position.z = z;
        transitionBuilder.voxel = voxel;
        transitionBuilder.nVoxel = worldCursor;
        transitionBuilder.startConstruction();
    }
    builder.startConstruction();
    added = (0,_BuildVoxel__WEBPACK_IMPORTED_MODULE_7__.BuildVoxel)(builder);
    builder.endConstruction();
    transitionBuilder?.endConstruction();
    return added;
}
const padding = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(5, 5, 5);
function MeshSectionBase(worldCursor, sectionCursor, location, transfers = []) {
    if (!space)
        space = new _Models_VoxelGeometryBuilderCacheSpace_js__WEBPACK_IMPORTED_MODULE_1__.VoxelGeometryBuilderCacheSpace({
            x: _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x + padding.x,
            y: _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y + padding.y,
            z: _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z + padding.z,
        });
    const { x: cx, y: cy, z: cz } = sectionCursor._sectionPosition;
    const section = sectionCursor._section;
    let [minY, maxY] = section.getMinMax();
    if (minY == Infinity && maxY == -Infinity) {
        section.setInProgress(false);
        return null;
    }
    space.start(cx - (padding.x - 1), cy - (padding.y - 1), cz - (padding.z - 1));
    bvhTool.reset();
    const effects = {};
    for (let i = 0; i < _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers.length; i++) {
        const mesher = _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers[i];
        mesher.space = space;
        mesher.bvhTool = bvhTool;
        mesher.effects = effects;
    }
    const slice = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x * _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z;
    const startY = minY * slice;
    const endY = (maxY + 1) * slice;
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
        const voxel = sectionCursor.getVoxelAtIndex(i);
        const x = cx + sectionCursor._voxelPosition.x;
        const y = cy + sectionCursor._voxelPosition.y;
        const z = cz + sectionCursor._voxelPosition.z;
        let addedVoxel = false;
        if (meshVoxel(x, y, z, voxel, worldCursor, sectionCursor)) {
            addedVoxel = true;
        }
        if (voxel.hasSecondaryVoxel()) {
            voxel.setSecondary(true);
            if (meshVoxel(x, y, z, voxel, worldCursor, sectionCursor)) {
                addedVoxel = true;
            }
            voxel.setSecondary(false);
        }
        section.setBuried(i, !addedVoxel);
    }
    const meshed = [];
    for (let i = 0; i < _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers.length; i++) {
        const mesher = _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers[i];
        if (!mesher.mesh.vertexCount) {
            mesher.clear();
            mesher.bvhTool = null;
            continue;
        }
        const { min, max } = mesher.bvhTool.getMeshBounds();
        mesher.mesh.minBounds.x = min[0];
        mesher.mesh.minBounds.y = min[1];
        mesher.mesh.minBounds.z = min[2];
        mesher.mesh.maxBounds.x = max[0];
        mesher.mesh.maxBounds.y = max[1];
        mesher.mesh.maxBounds.z = max[2];
        meshed.push(mesher);
    }
    const compactMesh = (0,_CompactVoxelSectionMesh__WEBPACK_IMPORTED_MODULE_5__.CompactVoxelSectionMesh)(location, meshed, transfers);
    for (let i = 0; i < meshed.length; i++) {
        meshed[i].clear();
        meshed[i].bvhTool = null;
    }
    section.setInProgress(false);
    return compactMesh;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshBVHBuilder.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshBVHBuilder.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelMeshBVHBuilder: () => (/* binding */ VoxelMeshBVHBuilder)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _VoxelMeshBVHStructCursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelMeshBVHStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshBVHStructCursor.js");
/* harmony import */ var _Util_FlatBinaryTreeIndex__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Util/FlatBinaryTreeIndex */ "../../packages/vlox/dist/Util/FlatBinaryTreeIndex.js");



const MAX_FLOAT32 = new Float32Array([Infinity])[0];
class VoxelMeshBVHBuilder {
    static AABBStructByteSize = (4 + 4) * 4;
    treeIndex = new _Util_FlatBinaryTreeIndex__WEBPACK_IMPORTED_MODULE_2__.FlatBinaryTreeIndex(13);
    tree = new Float32Array(new ArrayBuffer(this.treeIndex.getTotalSize() * VoxelMeshBVHBuilder.AABBStructByteSize));
    structCursor = new _VoxelMeshBVHStructCursor__WEBPACK_IMPORTED_MODULE_1__.VoxelMeshBVHStructCursor(this.tree);
    indices = new Uint32Array(this.treeIndex.getLevelSize(12) * 2);
    reset() {
        this.tree.fill(-MAX_FLOAT32);
        this.indices.fill(0);
    }
    getMeshBounds() {
        const leafIndex = this.treeIndex.getIndexAtLevel(0, 0);
        return {
            min: [
                this.tree[leafIndex],
                this.tree[leafIndex + 1],
                this.tree[leafIndex + 2],
            ],
            max: [
                this.tree[leafIndex + 4],
                this.tree[leafIndex + 5],
                this.tree[leafIndex + 6],
            ],
        };
    }
    updateVoxel(voxelX, voxelY, voxelZ, meshIndex, indicesStart, indicesEnd, minX, minY, minZ, maxX, maxY, maxZ) {
        const voxelIndex = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.voxel.getIndex(voxelX, voxelY, voxelZ);
        const leafIndex = this.treeIndex.getIndexAtLevel(12, voxelIndex);
        this.indices[voxelIndex * 2] = indicesStart;
        this.indices[voxelIndex * 2 + 1] = indicesEnd;
        this.structCursor.setIndex(leafIndex);
        this.structCursor.updateMin(minX, minY, minZ);
        this.structCursor.updateMax(maxX, maxY, maxZ);
        this.structCursor.setVoxelIndex(voxelIndex);
        this.structCursor.setGeometryNode();
        let current = leafIndex;
        for (let level = 1; level < 13; level++) {
            let parentNode = this.treeIndex.getParent(current);
            this.structCursor.setIndex(parentNode);
            this.structCursor.updateMin(minX, minY, minZ);
            this.structCursor.updateMax(maxX, maxY, maxZ);
            this.structCursor.setActive();
            this.structCursor.setInnerNode();
            current = parentNode;
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshBVHStructCursor.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshBVHStructCursor.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelMeshBVHStructCursor: () => (/* binding */ VoxelMeshBVHStructCursor)
/* harmony export */ });
class VoxelMeshBVHStructCursor {
    data;
    get minX() {
        return this.data[this.trueIndex];
    }
    get minY() {
        return this.data[this.trueIndex + 1];
    }
    get minZ() {
        return this.data[this.trueIndex + 2];
    }
    get maxX() {
        return this.data[this.trueIndex + 4];
    }
    get maxY() {
        return this.data[this.trueIndex + 5];
    }
    get maxZ() {
        return this.data[this.trueIndex + 6];
    }
    get voxelIndex() {
        return this.data[this.trueIndex + 3];
    }
    get active() {
        return this.data[this.trueIndex + 3];
    }
    get nodeType() {
        return this.data[this.trueIndex + 7];
    }
    trueIndex = 0;
    index = 0;
    setIndex(index) {
        this.trueIndex = index * 8;
    }
    constructor(data) {
        this.data = data;
    }
    setActive() {
        this.data[this.trueIndex + 3] = 1;
    }
    setVoxelIndex(value) {
        this.data[this.trueIndex + 3] = value;
    }
    setInnerNode() {
        this.data[this.trueIndex + 7] = 1;
    }
    setGeometryNode() {
        this.data[this.trueIndex + 7] = 2;
    }
    updateMin(x, y, z) {
        const ix = this.trueIndex;
        const iy = this.trueIndex + 1;
        const iz = this.trueIndex + 2;
        if (x < this.data[ix] || this.data[ix] == -Infinity) {
            this.data[ix] = x;
        }
        if (y < this.data[iy] || this.data[iy] == -Infinity) {
            this.data[iy] = y;
        }
        if (z < this.data[iz] || this.data[iz] == -Infinity) {
            this.data[iz] = z;
        }
    }
    updateMax(x, y, z) {
        const ix = this.trueIndex + 4;
        const iy = this.trueIndex + 5;
        const iz = this.trueIndex + 6;
        if (x > this.data[ix] || this.data[ix] == -Infinity) {
            this.data[ix] = x;
        }
        if (y > this.data[iy] || this.data[iy] == -Infinity) {
            this.data[iy] = y;
        }
        if (z > this.data[iz] || this.data[iz] == -Infinity) {
            this.data[iz] = z;
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/MeshSection.js"
/*!*************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/MeshSection.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeshSection: () => (/* binding */ MeshSection)
/* harmony export */ });
/* harmony import */ var _World_Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/Cursor/WorldCursor.js */ "../../packages/vlox/dist/World/Cursor/WorldCursor.js");
/* harmony import */ var _World_Cursor_SectionCursor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../World/Cursor/SectionCursor.js */ "../../packages/vlox/dist/World/Cursor/SectionCursor.js");
/* harmony import */ var _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Base_MeshSectionBase__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Base/MeshSectionBase */ "../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionBase.js");
//tools




const sectionCursor = new _World_Cursor_SectionCursor_js__WEBPACK_IMPORTED_MODULE_1__.SectionCursor();
const worldCursor = new _World_Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_0__.WorldCursor();
function MeshSection(location, transfers = []) {
    const sector = _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.getAt(location);
    if (!sector)
        return null;
    worldCursor.setFocalPoint(...location);
    sectionCursor.loadSection(...location);
    return (0,_Base_MeshSectionBase__WEBPACK_IMPORTED_MODULE_3__.MeshSectionBase)(worldCursor, sectionCursor, location, transfers);
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/MeshSectionSnapShot.js"
/*!*********************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/MeshSectionSnapShot.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeshSectionSnapShot: () => (/* binding */ MeshSectionSnapShot)
/* harmony export */ });
/* harmony import */ var _Base_MeshSectionBase__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Base/MeshSectionBase */ "../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionBase.js");
/* harmony import */ var _World_SnapShot_SectionSnapShotCursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../World/SnapShot/SectionSnapShotCursor */ "../../packages/vlox/dist/World/SnapShot/SectionSnapShotCursor.js");
//tools


let snapShotCursor;
function MeshSectionSnapShot(snapShot, transfers = []) {
    if (!snapShotCursor)
        snapShotCursor = new _World_SnapShot_SectionSnapShotCursor__WEBPACK_IMPORTED_MODULE_1__.SectionSnapshotCursor();
    const location = snapShot.location;
    snapShotCursor.setSectionSnapShot(snapShot);
    const sectionCursor = snapShotCursor.getCenteralCursor();
    if (!sectionCursor)
        return null;
    return (0,_Base_MeshSectionBase__WEBPACK_IMPORTED_MODULE_0__.MeshSectionBase)(snapShotCursor, sectionCursor, location, transfers);
}


/***/ },

/***/ "../../packages/vlox/dist/Util/FlatBinaryTreeIndex.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/Util/FlatBinaryTreeIndex.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FlatBinaryTreeIndex: () => (/* binding */ FlatBinaryTreeIndex)
/* harmony export */ });
/**
 * A class to help with indexing a full flat binary tree defined by the number of levels it has.
 */
class FlatBinaryTreeIndex {
    levels;
    constructor(levels) {
        this.levels = levels;
    }
    /** Gets the number of nodes at a level of the tree */
    getLevelSize(level) {
        if (level < 0 || level >= this.levels) {
            throw new Error("Invalid level");
        }
        return 1 << level; // Equivalent to 2^level
    }
    /**
     * Gets the flat index of a node indexed by the level it's on and its relative index in that level.
     */
    getIndexAtLevel(level, node) {
        if (level < 0 || level >= this.levels) {
            throw new Error("Invalid level");
        }
        const levelSize = this.getLevelSize(level);
        if (node < 0 || node >= levelSize) {
            throw new Error("Invalid node index at the given level");
        }
        return (1 << level) - 1 + node;
    }
    /**
     * Gets the level and relative index of a node's flat index.
     */
    getLevelAndIndex(index) {
        const totalNodes = (1 << this.levels) - 1;
        if (index < 0 || index >= totalNodes) {
            throw new Error("Invalid node index");
        }
        const level = Math.floor(Math.log2(index + 1));
        const firstIndexAtLevel = (1 << level) - 1;
        const relativeIndex = index - firstIndexAtLevel;
        return [level, relativeIndex];
    }
    /**
     * Gets the flat left child of a node, where the node is indexed by its level and its relative index at that level.
     * @returns -1 if no child exist
     */
    getLeftChildAtLevel(level, node) {
        if (level + 1 >= this.levels) {
            return -1;
        }
        const nodeIndex = this.getIndexAtLevel(level, node);
        return this.getLeftChild(nodeIndex);
    }
    /**
     * Gets the flat right child of a node, where the node is indexed by its level and its relative index at that level.
     * @returns -1 if no child exist
     */
    getRightChildAtLevel(level, node) {
        if (level + 1 >= this.levels) {
            return -1;
        }
        const nodeIndex = this.getIndexAtLevel(level, node);
        return this.getRightChild(nodeIndex);
    }
    /**
     * Gets the flat index of the parent of a node, where the node is indexed by its level and its relative index at that level.
     * @returns -1 if level has no parent
     */
    getParentAtLevel(level, node) {
        if (level === 0) {
            return -1;
        }
        const nodeIndex = this.getIndexAtLevel(level, node);
        return this.getParent(nodeIndex);
    }
    /** Gets the flat index of the left child of the node.
     * @returns -1 if no child exist
     */
    getLeftChild(node) {
        const leftChildIndex = 2 * node + 1;
        const totalNodes = (1 << this.levels) - 1;
        return leftChildIndex < totalNodes ? leftChildIndex : -1;
    }
    /** Gets the flat index of the right child of the node.
     * @returns -1 if no child exist
     */
    getRightChild(node) {
        const rightChildIndex = 2 * node + 2;
        const totalNodes = (1 << this.levels) - 1;
        return rightChildIndex < totalNodes ? rightChildIndex : -1;
    }
    /** Gets the flat index of the parent of the node.
     * @returns -1 if no parent exist
     */
    getParent(node) {
        if (node === 0) {
            return -1; // Root node has no parent
        }
        return Math.floor((node - 1) / 2);
    }
    /** Gets the total number of nodes in the tree */
    getTotalSize() {
        return (1 << this.levels) - 1; // Equivalent to 2^levels - 1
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
                    snapShotSection.set(sector.getSection(wx, wy, wz).view);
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

/***/ "../../packages/vlox/dist/World/SnapShot/SectionSnapShotCursor.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/World/SnapShot/SectionSnapShotCursor.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionSnapshotCursor: () => (/* binding */ SectionSnapshotCursor)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Sector__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Sector */ "../../packages/vlox/dist/World/Sector/index.js");
/* harmony import */ var _Cursor_SectorCursor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Cursor/SectorCursor */ "../../packages/vlox/dist/World/Cursor/SectorCursor.js");
/* harmony import */ var _Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Cursor/SectionCursor */ "../../packages/vlox/dist/World/Cursor/SectionCursor.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");






const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
class SectionSnapshotCursor {
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    sectorOrigin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    dimension = 0;
    volumeBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_5__.BoundingBox();
    sectors = [];
    cursors = [];
    invSectorSizeX = 0;
    invSectorSizeY = 0;
    invSectorSizeZ = 0;
    constructor() {
        // Initialize inverse sizes FIRST
        this.invSectorSizeX = 1 / _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.x;
        this.invSectorSizeY = 1 / _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y;
        this.invSectorSizeZ = 1 / _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.z;
        const { x: sizeX, y: sizeY, z: sizeZ } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds;
        for (let x = 0; x < 3; x++) {
            for (let y = 0; y < 3; y++) {
                for (let z = 0; z < 3; z++) {
                    if (!_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.inBounds((x - 1) * sizeX, (y - 1) * sizeY, (z - 1) * sizeZ))
                        continue;
                    // Use direct index calculation here — we're iterating grid positions, not world coords
                    const sectorIndex = x + y * 3 + z * 9;
                    const sector = new _Sector__WEBPACK_IMPORTED_MODULE_2__.Sector();
                    sector.setBuffer(_Sector__WEBPACK_IMPORTED_MODULE_2__.Sector.CreateNewBuffer());
                    const cursor = new _Cursor_SectorCursor__WEBPACK_IMPORTED_MODULE_3__.SectorCursor();
                    cursor.setSector(sector);
                    this.sectors[sectorIndex] = sector;
                    this.cursors[sectorIndex] = cursor;
                }
            }
        }
        this.updateBounds();
    }
    updateBounds() {
        this.volumeBounds.setMinMax(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.bounds.MinX, _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.bounds.MinY, _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.bounds.MinZ), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.bounds.MaxX, _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.bounds.MaxY, _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.bounds.MaxZ));
        this.invSectorSizeX = 1 / _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.x;
        this.invSectorSizeY = 1 / _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y;
        this.invSectorSizeZ = 1 / _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.z;
    }
    _snapShot;
    _centeralCursor = new _Cursor_SectionCursor__WEBPACK_IMPORTED_MODULE_4__.SectionCursor();
    getCenteralCursor() {
        const [dim, x, y, z] = this._snapShot.location;
        const sector = this.sectors[this.getSectorIndex(x, y, z)];
        if (!sector)
            return null;
        const section = sector.getSection(x, y, z);
        if (!section)
            return null;
        this._centeralCursor.setSection(section);
        return this._centeralCursor;
    }
    setSectionSnapShot(snapShot) {
        this._snapShot = snapShot;
        const { x: sectorSizeX, y: sectorSizeY, z: sectorSizeZ, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds;
        this.origin.x = snapShot.location[1];
        this.origin.y = snapShot.location[2];
        this.origin.z = snapShot.location[3];
        this.sectorOrigin.x = this.origin.x;
        this.sectorOrigin.y = this.origin.y;
        this.sectorOrigin.z = this.origin.z;
        _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.transformPosition(this.sectorOrigin);
        for (let x = 0; x < 3; x++) {
            for (let y = 0; y < 3; y++) {
                for (let z = 0; z < 3; z++) {
                    // Direct index — these are grid positions, not world coords
                    const sectorIndex = x + y * 3 + z * 9;
                    const sector = this.sectors[sectorIndex];
                    if (!sector)
                        continue;
                    const secotrPosition = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.getPosition(this.sectorOrigin.x + (x - 1) * sectorSizeX, this.sectorOrigin.y + (y - 1) * sectorSizeY, this.sectorOrigin.z + (z - 1) * sectorSizeZ, tempPosition);
                    sector.position[0] = secotrPosition.x;
                    sector.position[1] = secotrPosition.y;
                    sector.position[2] = secotrPosition.z;
                    this.cursors[sectorIndex].setSector(sector);
                }
            }
        }
        const { x: sectionSizeX, y: sectionSizeY, z: sectionSizeZ, } = _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.bounds;
        for (let x = 0; x < 3; x++) {
            for (let y = 0; y < 3; y++) {
                for (let z = 0; z < 3; z++) {
                    const sectionX = this.origin.x + (x - 1) * sectionSizeX;
                    const sectionY = this.origin.y + (y - 1) * sectionSizeY;
                    const sectionZ = this.origin.z + (z - 1) * sectionSizeZ;
                    if (!_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.inBounds(sectionX, sectionY, sectionZ))
                        continue;
                    const sectorIndex = this.getSectorIndex(sectionX, sectionY, sectionZ);
                    const sector = this.sectors[sectorIndex];
                    if (!sector)
                        continue;
                    const section = sector.getSection(sectionX, sectionY, sectionZ);
                    section.updatePosition();
                    section.view.set(snapShot.sections[x + y * 3 + z * 9]);
                }
            }
        }
    }
    getSectorIndex(x, y, z) {
        const ix = ((x - this.sectorOrigin.x) * this.invSectorSizeX + 1) | 0;
        const iy = ((y - this.sectorOrigin.y) * this.invSectorSizeY + 1) | 0;
        const iz = ((z - this.sectorOrigin.z) * this.invSectorSizeZ + 1) | 0;
        return ix + iy * 3 + iz * 9;
    }
    inBounds(x, y, z) {
        return _WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.world.inBounds(x, y, z);
    }
    getVoxel(x, y, z) {
        const cursor = this.cursors[this.getSectorIndex(x, y, z)];
        if (!cursor)
            return null;
        return cursor.getVoxel(x, y, z);
    }
    clone() {
        return new SectionSnapshotCursor();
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
/******/ 		var __webpack_exports__ = __webpack_require__.O(undefined, ["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Mesher_InitMe-38da6a"], () => (__webpack_require__("./src/Contexts/Mesher/index.ts")))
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
/******/ 			"src_Contexts_Mesher_index_ts": 1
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
/******/ 			return Promise.all(["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Mesher_InitMe-38da6a"].map(__webpack_require__.e, __webpack_require__)).then(next);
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
//# sourceMappingURL=src_Contexts_Mesher_index_ts.bundle.js.map