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
/* harmony export */   MeshSectionBase: () => (/* binding */ MeshSectionBase),
/* harmony export */   meshVoxel: () => (/* binding */ meshVoxel)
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

/***/ "../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionSurfaceNets.js"
/*!*****************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionSurfaceNets.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MeshSectionSurfaceNets: () => (/* binding */ MeshSectionSurfaceNets)
/* harmony export */ });
/* harmony import */ var _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../World/WorldSpaces.js */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Models_VoxelGeometryBuilderCacheSpace_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Models/VoxelGeometryBuilderCacheSpace.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryBuilderCacheSpace.js");
/* harmony import */ var _Geometry_VoxelMeshBVHBuilder__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Geometry/VoxelMeshBVHBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshBVHBuilder.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Models/RenderedMaterials */ "../../packages/vlox/dist/Mesher/Voxels/Models/RenderedMaterials.js");
/* harmony import */ var _CompactVoxelSectionMesh__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./CompactVoxelSectionMesh */ "../../packages/vlox/dist/Mesher/Voxels/Base/CompactVoxelSectionMesh.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");
/* harmony import */ var _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../Geometry/Primitives/Quad */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js");
/* harmony import */ var _Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../Geometry/VoxelGeometryBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../Math/UtilFunctions */ "../../packages/vlox/dist/Math/UtilFunctions.js");
/* harmony import */ var _Models_Common_Faces_ShadeSurfaceNetsFace__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../Models/Common/Faces/ShadeSurfaceNetsFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeSurfaceNetsFace.js");
/* harmony import */ var _Models_Common_GetTexture__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../Models/Common/GetTexture */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js");
/* harmony import */ var _Models_Nodes_Types_QuadVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../Models/Nodes/Types/QuadVoxelGometryNodeTypes */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/QuadVoxelGometryNodeTypes.js");















let space;
const bvhTool = new _Geometry_VoxelMeshBVHBuilder__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshBVHBuilder();
const ArgIndexes = _Models_Nodes_Types_QuadVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_14__.QuadVoxelGometryInputs.ArgIndexes;
function getIsoThreshold() {
    return _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__.EngineSettings.settings.terrain.surfaceNetsIsoLevel / 15;
}
/**
 * Fluid iso threshold.
 * Water is painted with level=7 → density 7/15 ≈ 0.467.
 * Threshold of 4/15 ≈ 0.267 ensures any voxel with level >= 4 counts as
 * "inside" the fluid volume while still allowing the top fluid cell to
 * terminate cleanly against real air above sea level.
 */
const FLUID_ISO_THRESHOLD = 4 / 15;
// 8 corners of a 2x2x2 cube, starting from (0,0,0)
const CORNER_OFFSETS = [
    [0, 0, 0], // 0
    [1, 0, 0], // 1
    [0, 1, 0], // 2
    [1, 1, 0], // 3
    [0, 0, 1], // 4
    [1, 0, 1], // 5
    [0, 1, 1], // 6
    [1, 1, 1], // 7
];
// Each of the 12 edges of the cube, defined as pairs of corner indices.
// Grouped by axis: edges 0-3 along X, 4-7 along Y, 8-11 along Z.
const EDGE_TABLE = [
    [0, 1], [2, 3], [4, 5], [6, 7], // X-axis
    [0, 2], [1, 3], [4, 6], [5, 7], // Y-axis
    [0, 4], [1, 5], [2, 6], [3, 7], // Z-axis
];
// For each of the 3 axes, the 4 cells that share that axis-aligned edge.
const AXIS_QUADS = [
    // axis 0 = X: cells sharing edge at (x, y, z) along X
    [[0, 0, 0], [0, -1, 0], [0, -1, -1], [0, 0, -1]],
    // axis 1 = Y: cells sharing edge at (x, y, z) along Y
    [[0, 0, 0], [-1, 0, 0], [-1, 0, -1], [0, 0, -1]],
    // axis 2 = Z: cells sharing edge at (x, y, z) along Z
    [[0, 0, 0], [-1, 0, 0], [-1, -1, 0], [0, -1, 0]],
];
const padding = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(5, 5, 5);
const emitQuad = _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_8__.Quad.Create();
// Reusable quad corner positions (Fix: avoid 4 array allocations per quad)
const _qPos = [
    [0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0],
];
// ─── Module-level typed buffers ───────────────────────────────────────────────
// All reused across calls to avoid GC pressure.
// Terrain solid density field
let _densityGrid = null;
let _lastDensitySize = 0;
// Fluid density field (separate from terrain — different threshold, different material)
let _fluidGrid = null;
// Terrain surface vertices
let _vertX = null;
let _vertY = null;
let _vertZ = null;
let _vertMat = null;
let _vertExists = null;
let _lastVertSize = 0;
// Fluid surface vertices (flat layer with wave displacement)
let _fluidVertY = null;
let _fluidVertMat = null;
let _fluidVertExists = null;
// Per-cell corner density scratch buffer
const _cornerDensities = new Float64Array(8);
function ensureBuffers(densitySize, vertSize) {
    if (densitySize > _lastDensitySize) {
        _densityGrid = new Float32Array(densitySize);
        _fluidGrid = new Float32Array(densitySize);
        _lastDensitySize = densitySize;
    }
    if (vertSize > _lastVertSize) {
        _vertX = new Float32Array(vertSize);
        _vertY = new Float32Array(vertSize);
        _vertZ = new Float32Array(vertSize);
        _vertMat = new Int16Array(vertSize);
        _vertExists = new Uint8Array(vertSize);
        _fluidVertY = new Float32Array(vertSize);
        _fluidVertMat = new Int16Array(vertSize);
        _fluidVertExists = new Uint8Array(vertSize);
        _lastVertSize = vertSize;
    }
}
// Module-level index functions (Fix #2: no closure re-creation)
// Density grid: points from -1 to gridN → (gridN+2) per axis, stored at offset +1
// Cell vertex grid: cells from -1 to gridN-1 → (gridN+1) per axis, stored at offset +1
let _dpX = 0, _dpZ = 0; // density point strides
let _cvX = 0, _cvZ = 0; // cell vertex strides
function densityPointIndex(lx, ly, lz) {
    return (ly + 1) * _dpX * _dpZ + (lx + 1) * _dpZ + (lz + 1);
}
function cellVertIndex(lx, ly, lz) {
    return (ly + 1) * _cvX * _cvZ + (lx + 1) * _cvZ + (lz + 1);
}
/**
 * Terrain solid density — reads opaque voxels only (foundHash == 2).
 * Transparent/fluid voxels return 0 so they don't affect the terrain surface.
 */
function getSolidDensity(nVoxel, x, y, z) {
    const hashed = space.getHash(nVoxel, x, y, z);
    if (space.foundHash[hashed] !== 2)
        return 0;
    return space.levelCache[hashed] / 15;
}
/**
 * Fluid density — reads transparent voxels only (foundHash == 3).
 * Solid terrain returns 0 so the fluid surface doesn't bleed into rock.
 */
function getFluidDensity(nVoxel, x, y, z) {
    const hashed = space.getHash(nVoxel, x, y, z);
    if (space.foundHash[hashed] !== 3)
        return 0;
    return space.levelCache[hashed] / 15;
}
/**
 * Procedural wave displacement applied to fluid surface vertices.
 *
 * Uses two overlapping sine waves at different frequencies to produce
 * natural-looking water surface variation without simulation.
 * Displacement is purely Y so the fluid mesh stays flat in XZ.
 */
function waveDisplacement(wx, wz) {
    const s1 = Math.sin(wx * 0.31 + wz * 0.17) * 0.11;
    const s2 = Math.sin(wx * 0.19 - wz * 0.23) * 0.07;
    return s1 + s2;
}
/**
 * Get the material index for a solid voxel at the given world position.
 */
function getMaterialIndex(nVoxel, x, y, z) {
    const hashed = space.getHash(nVoxel, x, y, z);
    if (space.foundHash[hashed] < 2)
        return -1;
    return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.materialMap[space.trueVoxelCache[hashed]];
}
/**
 * Get the material index for a fluid voxel (foundHash == 3) at the given
 * position, or search the 6 face-neighbors for the nearest fluid voxel.
 * Used for fluid quads at injected terrain cells where the cell itself
 * is solid but the water surface extends over it.
 */
function getFluidMaterialNearby(nVoxel, x, y, z) {
    // Direct lookup
    let h = space.getHash(nVoxel, x, y, z);
    if (space.foundHash[h] === 3)
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.materialMap[space.trueVoxelCache[h]];
    // Búsqueda extendida hacia el interior de la isla (para garantizar que el quad se emite)
    for (let dy = 0; dy >= -1; dy--) {
        for (let dx = -2; dx <= 2; dx++) {
            for (let dz = -2; dz <= 2; dz++) {
                h = space.getHash(nVoxel, x + dx, y + dy, z + dz);
                if (space.foundHash[h] === 3)
                    return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.materialMap[space.trueVoxelCache[h]];
            }
        }
    }
    return -1;
}
/**
 * Find the world position of the nearest fluid voxel (foundHash == 3)
 * for texture/shader lookup on coast-transition quads.
 */
function findNearbyFluidVoxel(nVoxel, x, y, z) {
    let h = space.getHash(nVoxel, x, y, z);
    if (space.foundHash[h] === 3)
        return [x, y, z];
    for (let dy = 0; dy >= -1; dy--) {
        for (let dx = -2; dx <= 2; dx++) {
            for (let dz = -2; dz <= 2; dz++) {
                h = space.getHash(nVoxel, x + dx, y + dy, z + dz);
                if (space.foundHash[h] === 3)
                    return [x + dx, y + dy, z + dz];
            }
        }
    }
    return [x, y, z]; // fallback to self
}
/**
 * Resolve the texture index for a solid voxel via its geometry model.
 * Finds the compiled geometry node whose closestFace matches the given face,
 * then calls GetTexture with that node's texture arg.
 */
function resolveTexture(builder, nVoxel, solidX, solidY, solidZ, closestFace, quad) {
    const trySetTexture = (textureArg) => {
        if (typeof textureArg === "number") {
            builder.vars.textureIndex = textureArg;
            return true;
        }
        if (!textureArg || typeof textureArg !== "object") {
            return false;
        }
        const procedureData = textureArg;
        if (typeof procedureData.type === "string") {
            (0,_Models_Common_GetTexture__WEBPACK_IMPORTED_MODULE_13__.GetTexture)(builder, procedureData, closestFace, quad);
            return true;
        }
        if (typeof procedureData.texture === "number") {
            builder.vars.textureIndex = procedureData.texture;
            return true;
        }
        return false;
    };
    const hashed = space.getHash(nVoxel, solidX, solidY, solidZ);
    const trueVoxelId = space.trueVoxelCache[hashed];
    const voxelId = space.voxelCache[hashed];
    const relVoxelId = space.reltionalVoxelCache[hashed];
    if (!voxelId) {
        builder.vars.textureIndex = 0;
        return;
    }
    const tryGeometrySet = (geometryPaletteId, geometryInputPaletteId) => {
        const compiledNodes = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.compiledGeometry[geometryPaletteId];
        const nodeInputs = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.geometryInputs[geometryInputPaletteId];
        if (!compiledNodes || !nodeInputs)
            return false;
        for (let nodeIndex = 0; nodeIndex < compiledNodes.length; nodeIndex++) {
            const node = compiledNodes[nodeIndex];
            if (node.type !== "quad")
                continue;
            const args = nodeInputs[nodeIndex];
            if (!args)
                continue;
            if (node.closestFace === closestFace &&
                trySetTexture(args[ArgIndexes.Texture])) {
                return true;
            }
        }
        for (let nodeIndex = 0; nodeIndex < compiledNodes.length; nodeIndex++) {
            const node = compiledNodes[nodeIndex];
            if (node.type !== "quad")
                continue;
            const args = nodeInputs[nodeIndex];
            if (!args)
                continue;
            if (trySetTexture(args[ArgIndexes.Texture])) {
                return true;
            }
        }
        return false;
    };
    const geometryStateIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.getGeometryIndex(voxelId, relVoxelId);
    const geometryPaletteIds = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.geometryIndex[geometryStateIndex];
    const inputStateIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.getGeometryInputIndex(voxelId, relVoxelId);
    const geometryInputPaletteIds = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.geometryInputsIndex[inputStateIndex];
    if (geometryPaletteIds && geometryInputPaletteIds) {
        for (let geometrySlot = 0; geometrySlot < geometryPaletteIds.length; geometrySlot++) {
            if (tryGeometrySet(geometryPaletteIds[geometrySlot], geometryInputPaletteIds[geometrySlot])) {
                return;
            }
        }
    }
    const conditionalNodes = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.getConditionalGeometryNodes(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.modelsIndex[trueVoxelId]);
    if (conditionalNodes) {
        const modelState = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.voxelIdToState[voxelId];
        const relationalState = space.reltionalStateCache[hashed];
        for (let i = 0; i < conditionalNodes.length; i++) {
            const [geometryPaletteId, requiredModelState, requiredRelationalState] = conditionalNodes[i];
            if (requiredModelState !== modelState ||
                !requiredRelationalState[relationalState]) {
                continue;
            }
            const conditionalInputStateIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_6__.VoxelLUT.getConditionalGeometryInputIndex(geometryPaletteId, voxelId, relVoxelId);
            const conditionalGeometryPaletteIds = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.geometryIndex[geometryPaletteId];
            const conditionalGeometryInputPaletteIds = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.geometryInputsIndex[conditionalInputStateIndex];
            if (!conditionalGeometryPaletteIds ||
                !conditionalGeometryInputPaletteIds) {
                continue;
            }
            for (let geometrySlot = 0; geometrySlot < conditionalGeometryPaletteIds.length; geometrySlot++) {
                if (tryGeometrySet(conditionalGeometryPaletteIds[geometrySlot], conditionalGeometryInputPaletteIds[geometrySlot])) {
                    return;
                }
            }
        }
    }
    // Surface Nets produces quads at arbitrary orientations that may not match
    // any face in the voxel's geometry definition. Try ALL faces as fallback
    // before giving up — the visual difference between face textures is minimal
    // on smooth isosurfaces.
    const allFaces = [0 /* VoxelFaces.Up */, 1 /* VoxelFaces.Down */, 2 /* VoxelFaces.North */, 3 /* VoxelFaces.South */, 4 /* VoxelFaces.East */, 5 /* VoxelFaces.West */];
    for (const fallbackFace of allFaces) {
        if (fallbackFace === closestFace)
            continue;
        if (geometryPaletteIds && geometryInputPaletteIds) {
            for (let gs = 0; gs < geometryPaletteIds.length; gs++) {
                const compiled = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.compiledGeometry[geometryPaletteIds[gs]];
                const inputs = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_7__.GeometryLUT.geometryInputs[geometryInputPaletteIds[gs]];
                if (!compiled || !inputs)
                    continue;
                for (let ni = 0; ni < compiled.length; ni++) {
                    const nd = compiled[ni];
                    if (nd.type !== "quad")
                        continue;
                    const args = inputs[ni];
                    if (!args)
                        continue;
                    if (nd.closestFace === fallbackFace && trySetTexture(args[ArgIndexes.Texture]))
                        return;
                }
            }
        }
    }
    builder.vars.textureIndex = 0;
}
// ─── Quad emitter helpers ──────────────────────────────────────────────────────
function emitSolidQuad(builder, worldCursor, positions, inside0, axis, wx, wy, wz, solidX, solidY, solidZ) {
    if (!inside0) {
        const t0 = positions[1][0], t1 = positions[1][1], t2 = positions[1][2];
        positions[1][0] = positions[3][0];
        positions[1][1] = positions[3][1];
        positions[1][2] = positions[3][2];
        positions[3][0] = t0;
        positions[3][1] = t1;
        positions[3][2] = t2;
    }
    emitQuad.setPositions(positions);
    emitQuad.setUVs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_8__.Quad.FullUVs);
    emitQuad.doubleSided = false;
    const dominantFace = (0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_11__.closestVoxelFace)(emitQuad.normals.vertices[0]);
    builder.origin.x = 0;
    builder.origin.y = 0;
    builder.origin.z = 0;
    builder.position.x = wx;
    builder.position.y = wy;
    builder.position.z = wz;
    builder.nVoxel = worldCursor;
    const solidVoxel = worldCursor.getVoxel(solidX, solidY, solidZ);
    if (!solidVoxel)
        return;
    builder.voxel = solidVoxel;
    builder.vars.light.setAll(0);
    builder.vars.ao.setAll(0);
    (0,_Models_Common_Faces_ShadeSurfaceNetsFace__WEBPACK_IMPORTED_MODULE_12__.ShadeSurfaceNetsFace)(builder, dominantFace, positions);
    resolveTexture(builder, worldCursor, solidX, solidY, solidZ, dominantFace, emitQuad);
    builder.startConstruction();
    (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_9__.addVoxelQuad)(builder, emitQuad);
    builder.updateBounds(emitQuad.bounds);
    builder.endConstruction();
}
/**
 * Emit a fluid surface quad (Y-axis only — water top face).
 *
 * Fluid quads are always horizontal (VoxelFaces.Up). AO is skipped —
 * the PBR liquid shader handles its own shading.
 */
function emitFluidQuad(builder, worldCursor, positions, wx, wy, wz, fluidX, fluidY, fluidZ) {
    emitQuad.setPositions(positions);
    emitQuad.setUVs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_8__.Quad.FullUVs);
    emitQuad.doubleSided = false;
    const dominantFace = (0,_Math_UtilFunctions__WEBPACK_IMPORTED_MODULE_11__.closestVoxelFace)(emitQuad.normals.vertices[0]);
    builder.origin.x = 0;
    builder.origin.y = 0;
    builder.origin.z = 0;
    builder.position.x = wx;
    builder.position.y = wy;
    builder.position.z = wz;
    builder.nVoxel = worldCursor;
    const fluidVoxel = worldCursor.getVoxel(fluidX, fluidY, fluidZ);
    if (!fluidVoxel)
        return;
    builder.voxel = fluidVoxel;
    builder.vars.light.setAll(15);
    builder.vars.ao.setAll(0);
    (0,_Models_Common_Faces_ShadeSurfaceNetsFace__WEBPACK_IMPORTED_MODULE_12__.ShadeSurfaceNetsFace)(builder, dominantFace, positions);
    resolveTexture(builder, worldCursor, fluidX, fluidY, fluidZ, dominantFace, emitQuad);
    builder.startConstruction();
    (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_9__.addVoxelQuad)(builder, emitQuad);
    builder.updateBounds(emitQuad.bounds);
    builder.endConstruction();
}
// ─── Main mesher ──────────────────────────────────────────────────────────────
function MeshSectionSurfaceNets(worldCursor, sectionCursor, location, transfers = []) {
    if (!space) {
        space = new _Models_VoxelGeometryBuilderCacheSpace_js__WEBPACK_IMPORTED_MODULE_1__.VoxelGeometryBuilderCacheSpace({
            x: _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x + padding.x,
            y: _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y + padding.y,
            z: _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z + padding.z,
        });
    }
    const { x: cx, y: cy, z: cz } = sectionCursor._sectionPosition;
    const section = sectionCursor._section;
    let [minY, maxY] = section.getMinMax();
    if (minY === Infinity && maxY === -Infinity) {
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
    const isoThreshold = getIsoThreshold();
    const gridX = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.x;
    const gridY = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.y;
    const gridZ = _World_WorldSpaces_js__WEBPACK_IMPORTED_MODULE_0__.WorldSpaces.section.bounds.z;
    // Padded dimensions (Fix #4+#8: extend 1 cell into negative padding to
    // avoid discarding border quads whose AXIS_QUADS offsets reach cell -1).
    //
    // Density grid points: from -1 to gridN → (gridN + 2) per axis
    // Cell vertices:       from -1 to gridN-1 → (gridN + 1) per axis
    _dpX = gridX + 2;
    _dpZ = gridZ + 2;
    _cvX = gridX + 1;
    _cvZ = gridZ + 1;
    const densitySize = (gridX + 2) * (gridY + 2) * (gridZ + 2);
    const vertSize = (gridX + 1) * (gridY + 1) * (gridZ + 1);
    ensureBuffers(densitySize, vertSize);
    // Reset only the used portion of each buffer
    _densityGrid.fill(0, 0, densitySize);
    _fluidGrid.fill(0, 0, densitySize);
    _vertExists.fill(0, 0, vertSize);
    _vertMat.fill(-1, 0, vertSize);
    _fluidVertExists.fill(0, 0, vertSize);
    _fluidVertMat.fill(-1, 0, vertSize);
    const seaLevel = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_10__.EngineSettings.settings.terrain.seaLevel ?? 32;
    // ── Phase 0: Pre-compute both density grids ──────────────────────────────
    // Terrain solid and fluid are sampled separately so their fields don't
    // interfere. A single world position contributes to at most one field.
    for (let ly = -1; ly <= gridY; ly++) {
        for (let lx = -1; lx <= gridX; lx++) {
            for (let lz = -1; lz <= gridZ; lz++) {
                const wx = cx + lx, wy = cy + ly, wz = cz + lz;
                const di = densityPointIndex(lx, ly, lz);
                _densityGrid[di] = getSolidDensity(worldCursor, wx, wy, wz);
                _fluidGrid[di] = getFluidDensity(worldCursor, wx, wy, wz);
            }
        }
    }
    // ── Phase 0.5: Inject fluid density for coastal water surface ───────────
    // Only inject fluid in columns where terrain stays BELOW seaLevel.
    // Columns where terrain emerges above seaLevel get NO injection so the
    // shoreline is still determined by the real terrain silhouette.
    for (let lx = -1; lx <= gridX; lx++) {
        for (let lz = -1; lz <= gridZ; lz++) {
            // Find the topmost solid point in this cached section column.
            // Phase 0 already populated _densityGrid for the current section plus
            // padding, so scanning that grid is the farthest we can go without
            // querying uncached world Y values and falsely reading all zeros.
            let topSolidWy = -Infinity;
            for (let ly = gridY; ly >= -1; ly--) {
                const di = densityPointIndex(lx, ly, lz);
                if (_densityGrid[di] >= isoThreshold) {
                    topSolidWy = cy + ly;
                    break;
                }
            }
            // Skip injection only if terrain emerges above seaLevel in this column.
            // Columns whose top solid point sits exactly at sea level are part of
            // the shoreline and should still receive coastal fluid so the water can
            // meet the terrain instead of leaving a one-voxel moat.
            if (topSolidWy > seaLevel)
                continue;
            // Skip empty columns with no solid terrain anywhere in the world column.
            if (topSolidWy === -Infinity)
                continue;
            // Fill fluid through seaLevel. Phase 1b will place the water vertex on
            // the top face of the highest inside cell, so no artificial shell is
            // needed above the water volume.
            for (let ly = -1; ly <= gridY; ly++) {
                const wy = cy + ly;
                if (wy > seaLevel)
                    continue;
                const di = densityPointIndex(lx, ly, lz);
                if (_fluidGrid[di] < FLUID_ISO_THRESHOLD) {
                    _fluidGrid[di] = 1;
                }
            }
        }
    }
    // --- Phase 1: Compute surface vertices for each cell ---
    // Cells span lx ∈ [-1, gridX-1] (padded grid, Fix #4+#8).
    // Each cell queries 2×2×2 corners from the density grid.
    for (let ly = -1; ly < gridY; ly++) {
        for (let lx = -1; lx < gridX; lx++) {
            for (let lz = -1; lz < gridZ; lz++) {
                // Read 8 corner densities from the pre-computed grid
                for (let c = 0; c < 8; c++) {
                    _cornerDensities[c] = _densityGrid[densityPointIndex(lx + CORNER_OFFSETS[c][0], ly + CORNER_OFFSETS[c][1], lz + CORNER_OFFSETS[c][2])];
                }
                // Corner mask: bit set if density >= threshold
                let mask = 0;
                for (let c = 0; c < 8; c++) {
                    if (_cornerDensities[c] >= isoThreshold)
                        mask |= 1 << c;
                }
                // Skip uniform cells (entirely inside or entirely outside)
                if (mask === 0 || mask === 0xff)
                    continue;
                // Average edge-crossing positions to find the surface vertex
                let sx = 0, sy = 0, sz = 0;
                let edgeCount = 0;
                for (let e = 0; e < 12; e++) {
                    const [a, b] = EDGE_TABLE[e];
                    const da = _cornerDensities[a];
                    const db = _cornerDensities[b];
                    if ((da >= isoThreshold) === (db >= isoThreshold))
                        continue;
                    const t = (isoThreshold - da) / (db - da);
                    const ca = CORNER_OFFSETS[a];
                    const cb = CORNER_OFFSETS[b];
                    sx += ca[0] + t * (cb[0] - ca[0]);
                    sy += ca[1] + t * (cb[1] - ca[1]);
                    sz += ca[2] + t * (cb[2] - ca[2]);
                    edgeCount++;
                }
                if (edgeCount === 0)
                    continue;
                const wx = cx + lx;
                const wy = cy + ly;
                const wz = cz + lz;
                const idx = cellVertIndex(lx, ly, lz);
                _vertX[idx] = wx + sx / edgeCount;
                _vertY[idx] = wy + sy / edgeCount;
                _vertZ[idx] = wz + sz / edgeCount;
                _vertExists[idx] = 1;
                // Material: pick from the densest solid corner
                let bestMat = -1;
                let bestDensity = 0;
                for (let c = 0; c < 8; c++) {
                    if (_cornerDensities[c] > bestDensity) {
                        bestDensity = _cornerDensities[c];
                        const mat = getMaterialIndex(worldCursor, wx + CORNER_OFFSETS[c][0], wy + CORNER_OFFSETS[c][1], wz + CORNER_OFFSETS[c][2]);
                        if (mat >= 0)
                            bestMat = mat;
                    }
                }
                _vertMat[idx] = bestMat;
            }
        }
    }
    // ── Phase 1b: Compute fluid surface vertices ─────────────────────────────
    //
    // Fluid vertices are only placed for Y-axis sign changes (horizontal surface).
    // The Y position includes wave displacement for natural undulation.
    // Vertical/lateral fluid faces are intentionally omitted — the underwater
    // interior is never visible.
    for (let ly = -1; ly < gridY; ly++) {
        for (let lx = -1; lx < gridX; lx++) {
            for (let lz = -1; lz < gridZ; lz++) {
                const dBot = _fluidGrid[densityPointIndex(lx, ly, lz)];
                const dTop = _fluidGrid[densityPointIndex(lx, ly + 1, lz)];
                const botInside = dBot >= FLUID_ISO_THRESHOLD;
                const topInside = dTop >= FLUID_ISO_THRESHOLD;
                // We want the top surface: fluid below, air/terrain above
                if (!botInside || topInside)
                    continue;
                // Water is authored as filled voxels capped by air, so place the
                // surface on the top face of the highest inside cell instead of using
                // a synthetic sub-threshold shell above sea level.
                const surfaceY = cy + ly + 1;
                const wx = cx + lx, wz = cz + lz;
                const idx = cellVertIndex(lx, ly, lz);
                // Apply wave displacement — subtle sinusoidal undulation in Y only
                _fluidVertY[idx] = surfaceY + waveDisplacement(wx, wz);
                _fluidVertExists[idx] = 1;
                // Material: prefer nearby fluid voxel (water) over terrain
                const mat = getFluidMaterialNearby(worldCursor, wx, cy + ly, wz);
                _fluidVertMat[idx] = mat;
            }
        }
    }
    // ── Phase 2a: Emit terrain quads ─────────────────────────────────────────
    for (let ly = 0; ly < gridY; ly++) {
        for (let lx = 0; lx < gridX; lx++) {
            for (let lz = 0; lz < gridZ; lz++) {
                const d0 = _densityGrid[densityPointIndex(lx, ly, lz)];
                for (let axis = 0; axis < 3; axis++) {
                    // Density at the +axis neighbor point
                    const d1 = _densityGrid[densityPointIndex(lx + (axis === 0 ? 1 : 0), ly + (axis === 1 ? 1 : 0), lz + (axis === 2 ? 1 : 0))];
                    const inside0 = d0 >= isoThreshold;
                    const inside1 = d1 >= isoThreshold;
                    if (inside0 === inside1)
                        continue;
                    // Gather the 4 cell vertices sharing this edge
                    const quadCells = AXIS_QUADS[axis];
                    let allExist = true;
                    for (let q = 0; q < 4; q++) {
                        const qi = cellVertIndex(lx + quadCells[q][0], ly + quadCells[q][1], lz + quadCells[q][2]);
                        if (!_vertExists[qi]) {
                            allExist = false;
                            break;
                        }
                    }
                    if (!allExist)
                        continue;
                    const wx = cx + lx;
                    const wy = cy + ly;
                    const wz = cz + lz;
                    // Determine material from the solid side
                    const solidX = inside0 ? wx : wx + (axis === 0 ? 1 : 0);
                    const solidY = inside0 ? wy : wy + (axis === 1 ? 1 : 0);
                    const solidZ = inside0 ? wz : wz + (axis === 2 ? 1 : 0);
                    const matIndex = getMaterialIndex(worldCursor, solidX, solidY, solidZ);
                    if (matIndex < 0)
                        continue;
                    const builder = _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers[matIndex];
                    if (!builder)
                        continue;
                    for (let q = 0; q < 4; q++) {
                        const qi = cellVertIndex(lx + quadCells[q][0], ly + quadCells[q][1], lz + quadCells[q][2]);
                        _qPos[q][0] = _vertX[qi] - cx;
                        _qPos[q][1] = _vertY[qi] - cy;
                        _qPos[q][2] = _vertZ[qi] - cz;
                    }
                    emitSolidQuad(builder, worldCursor, _qPos, inside0, axis, wx, wy, wz, solidX, solidY, solidZ);
                }
            }
        }
    }
    // ── Phase 2b: Emit fluid surface quads ───────────────────────────────────
    //
    // Fluid quads connect 4 neighboring fluid-vertex cells around each Y-axis
    // sign change in the fluid field. Uses AXIS_QUADS[1] (Y axis) offsets.
    // Coastline quads come from the injected top-of-column fluid cap plus real
    // fluid voxels, both expressed as proper Y-axis transitions in the field.
    for (let ly = 0; ly < gridY; ly++) {
        for (let lx = 0; lx < gridX; lx++) {
            for (let lz = 0; lz < gridZ; lz++) {
                const d0 = _fluidGrid[densityPointIndex(lx, ly, lz)];
                const d1 = _fluidGrid[densityPointIndex(lx, ly + 1, lz)];
                // Only emit where fluid transitions from inside → outside going up
                if (!(d0 >= FLUID_ISO_THRESHOLD) || d1 >= FLUID_ISO_THRESHOLD)
                    continue;
                // Gather 4 neighboring vertices (Y-axis quad ring).
                // On the coastline, some corners are dry terrain cells and therefore
                // don't have a fluid vertex. Use the terrain surface vertex as a
                // fallback instead of discarding the whole quad.
                const quadCells = AXIS_QUADS[1]; // Y axis
                let allExist = true;
                let fluidCornerCount = 0;
                let avgFluidY = 0;
                for (let q = 0; q < 4; q++) {
                    const qi = cellVertIndex(lx + quadCells[q][0], ly + quadCells[q][1], lz + quadCells[q][2]);
                    if (_fluidVertExists[qi]) {
                        fluidCornerCount++;
                        avgFluidY += _fluidVertY[qi] - cy;
                        continue;
                    }
                    if (!_vertExists[qi]) {
                        allExist = false;
                        break;
                    }
                }
                if (!allExist)
                    continue;
                if (fluidCornerCount < 2)
                    continue;
                avgFluidY /= fluidCornerCount;
                const wx = cx + lx, wy = cy + ly, wz = cz + lz;
                // Material: prefer nearby fluid voxel (water) over terrain at injected cells
                const matIndex = getFluidMaterialNearby(worldCursor, wx, wy, wz);
                if (matIndex < 0)
                    continue;
                const builder = _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers[matIndex];
                if (!builder)
                    continue;
                // Find actual fluid voxel for texture/shader (may differ from cell position if injected)
                const [fvx, fvy, fvz] = findNearbyFluidVoxel(worldCursor, wx, wy, wz);
                for (let q = 0; q < 4; q++) {
                    const qlx = lx + quadCells[q][0];
                    const qly = ly + quadCells[q][1];
                    const qlz = lz + quadCells[q][2];
                    const qi = cellVertIndex(qlx, qly, qlz);
                    if (_fluidVertExists[qi]) {
                        _qPos[q][0] = qlx;
                        _qPos[q][1] = _fluidVertY[qi] - cy;
                        _qPos[q][2] = qlz;
                    }
                    else {
                        const terrainX = _vertX[qi] - cx;
                        const terrainZ = _vertZ[qi] - cz;
                        _qPos[q][0] = terrainX;
                        _qPos[q][1] = avgFluidY;
                        _qPos[q][2] = terrainZ;
                    }
                }
                // Reverse winding to face upward correctly
                const t0 = _qPos[1][0], t1 = _qPos[1][1], t2 = _qPos[1][2];
                _qPos[1][0] = _qPos[3][0];
                _qPos[1][1] = _qPos[3][1];
                _qPos[1][2] = _qPos[3][2];
                _qPos[3][0] = t0;
                _qPos[3][1] = t1;
                _qPos[3][2] = t2;
                emitFluidQuad(builder, worldCursor, _qPos, wx, wy, wz, fvx, fvy, fvz);
            }
        }
    }
    // ── Phase 3: Collect, cull degenerate micro-meshes, and compact ───────────
    const meshed = [];
    for (let i = 0; i < _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers.length; i++) {
        const mesher = _Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_4__.RenderedMaterials.meshers[i];
        if (!mesher.mesh.vertexCount) {
            mesher.clear();
            mesher.bvhTool = null;
            continue;
        }
        const { min, max } = mesher.bvhTool.getMeshBounds();
        // Cull only genuine zero-volume fragments. Flat slabs and water sheets are
        // valid visible geometry even when one bound axis is close to zero.
        const bw = max[0] - min[0], bh = max[1] - min[1], bd = max[2] - min[2];
        const isDegenerate = mesher.mesh.vertexCount < 4 || (bw < 0.05 && bh < 0.05 && bd < 0.05);
        if (isDegenerate) {
            mesher.clear();
            mesher.bvhTool = null;
            continue;
        }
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
/* harmony export */   MeshSection: () => (/* binding */ MeshSection),
/* harmony export */   MeshSectionWithCursors: () => (/* binding */ MeshSectionWithCursors)
/* harmony export */ });
/* harmony import */ var _World_Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/Cursor/WorldCursor.js */ "../../packages/vlox/dist/World/Cursor/WorldCursor.js");
/* harmony import */ var _World_Cursor_SectionCursor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../World/Cursor/SectionCursor.js */ "../../packages/vlox/dist/World/Cursor/SectionCursor.js");
/* harmony import */ var _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Base_MeshSectionBase__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Base/MeshSectionBase */ "../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionBase.js");
/* harmony import */ var _Base_MeshSectionSurfaceNets__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Base/MeshSectionSurfaceNets */ "../../packages/vlox/dist/Mesher/Voxels/Base/MeshSectionSurfaceNets.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
//tools






const sectionCursor = new _World_Cursor_SectionCursor_js__WEBPACK_IMPORTED_MODULE_1__.SectionCursor();
const worldCursor = new _World_Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_0__.WorldCursor();
function MeshSectionWithCursors(worldCursor, sectionCursor, location, transfers = []) {
    const useSurfaceNets = !!_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.settings.terrain.surfaceNets;
    if (useSurfaceNets) {
        return (0,_Base_MeshSectionSurfaceNets__WEBPACK_IMPORTED_MODULE_4__.MeshSectionSurfaceNets)(worldCursor, sectionCursor, location, transfers);
    }
    return (0,_Base_MeshSectionBase__WEBPACK_IMPORTED_MODULE_3__.MeshSectionBase)(worldCursor, sectionCursor, location, transfers);
}
function MeshSection(location, transfers = []) {
    const sector = _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.getAt(location);
    if (!sector)
        return null;
    worldCursor.setFocalPoint(...location);
    sectionCursor.loadSection(...location);
    return MeshSectionWithCursors(worldCursor, sectionCursor, location, transfers);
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
/* harmony import */ var _World_SnapShot_SectionSnapShotCursor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/SnapShot/SectionSnapShotCursor */ "../../packages/vlox/dist/World/SnapShot/SectionSnapShotCursor.js");
/* harmony import */ var _MeshSection__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./MeshSection */ "../../packages/vlox/dist/Mesher/Voxels/MeshSection.js");


let snapShotCursor;
function MeshSectionSnapShot(snapShot, transfers = []) {
    if (!snapShotCursor)
        snapShotCursor = new _World_SnapShot_SectionSnapShotCursor__WEBPACK_IMPORTED_MODULE_0__.SectionSnapshotCursor();
    const location = snapShot.location;
    snapShotCursor.setSectionSnapShot(snapShot);
    const sectionCursor = snapShotCursor.getCenteralCursor();
    if (!sectionCursor)
        return null;
    return (0,_MeshSection__WEBPACK_IMPORTED_MODULE_1__.MeshSectionWithCursors)(snapShotCursor, sectionCursor, location, transfers);
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeSurfaceNetsFace.js"
/*!******************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeSurfaceNetsFace.js ***!
  \******************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShadeSurfaceNetsFace: () => (/* binding */ ShadeSurfaceNetsFace)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../Math */ "../../packages/vlox/dist/Math/index.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../Voxels/Cursor/VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Voxels/Geometry/VoxelRelativeCubeIndex */ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js");



const lightData = new _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_1__.VoxelLightData();
/**
 * The 26 neighbor offsets (all combinations of {-1,0,1}^3 excluding (0,0,0)).
 * Precomputed indices into VoxelRelativeCubeIndexPositionMap.
 */
const NEIGHBOR_OFFSETS = [];
const NEIGHBOR_POSITION_INDICES = [];
for (let i = 0; i < 27; i++) {
    const p = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_2__.VoxelRelativeCubeIndexPositionMap[i];
    if (p[0] === 0 && p[1] === 0 && p[2] === 0)
        continue;
    NEIGHBOR_OFFSETS.push(p);
    NEIGHBOR_POSITION_INDICES.push(i);
}
/**
 * Compute AO and lighting for a Surface Nets quad.
 *
 * Unlike ShadeRulledFace which uses pre-built LUTs for axis-aligned faces,
 * this function works with arbitrary normals by sampling the hemisphere
 * around each vertex's face normal direction.
 *
 * For each of the 4 vertices:
 *  - Light: sample the light cache at the face-direction neighbor and
 *    up to 3 gradient neighbors, take maximum per channel.
 *  - AO: count how many solid neighbors lie in the hemisphere of the quad normal.
 *    Cap at 3 to match the axis-aligned AO system.
 *
 * @param builder  The model builder with position/cache/nVoxel set up
 * @param closestFace  The dominant axis-aligned face for this quad
 * @param positions  The 4 vertex positions (local to section)
 */
function ShadeSurfaceNetsFace(builder, closestFace, positions) {
    const space = builder.space;
    const foundHash = space.foundHash;
    const noCastAO = space.noCastAO;
    const nVoxel = builder.nVoxel;
    const posX = builder.position.x;
    const posY = builder.position.y;
    const posZ = builder.position.z;
    const worldLight = builder.vars.light;
    const worldAO = builder.vars.ao;
    // Compute the flat normal of the quad (cross product of two edges)
    const e1x = positions[1][0] - positions[0][0];
    const e1y = positions[1][1] - positions[0][1];
    const e1z = positions[1][2] - positions[0][2];
    const e2x = positions[2][0] - positions[0][0];
    const e2y = positions[2][1] - positions[0][1];
    const e2z = positions[2][2] - positions[0][2];
    let nx = e1y * e2z - e1z * e2y;
    let ny = e1z * e2x - e1x * e2z;
    let nz = e1x * e2y - e1y * e2x;
    const nLen = Math.sqrt(nx * nx + ny * ny + nz * nz);
    if (nLen > 0) {
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;
    }
    else {
        // Fallback to axis-aligned face direction
        const fd = _Math__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceDirections[closestFace];
        nx = fd[0];
        ny = fd[1];
        nz = fd[2];
    }
    // Get the base light from the face direction neighbor
    const fd = _Math__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceDirections[closestFace];
    let startLight = 0;
    const hFace = space.getHash(nVoxel, posX + fd[0], posY + fd[1], posZ + fd[2]);
    startLight = space.lightCache[hFace];
    if (startLight <= 0) {
        const hSelf = space.getHash(nVoxel, posX, posY, posZ);
        startLight = space.lightCache[hSelf];
    }
    if (startLight < 0)
        startLight = 0;
    // For each vertex, compute light + AO
    for (let v = 0; v < 4; v++) {
        // Light: start with base light, then check gradient neighbors
        // to get max per channel (same approach as FaceDataCalc)
        let s = lightData.getS(startLight);
        let r = lightData.getR(startLight);
        let g = lightData.getG(startLight);
        let b = lightData.getB(startLight);
        // Sample 3 neighbors closest to this vertex's direction for light gradient
        // Use the vertex position relative to quad center to bias neighbor selection
        const vx = positions[v][0];
        const vy = positions[v][1];
        const vz = positions[v][2];
        // Center of the quad
        const ccx = (positions[0][0] + positions[1][0] + positions[2][0] + positions[3][0]) /
            4;
        const ccy = (positions[0][1] + positions[1][1] + positions[2][1] + positions[3][1]) /
            4;
        const ccz = (positions[0][2] + positions[1][2] + positions[2][2] + positions[3][2]) /
            4;
        // Bias direction = from center to vertex, projected along normal hemisphere
        const bx = vx - ccx + nx;
        const by = vy - ccy + ny;
        const bz = vz - ccz + nz;
        // Quantize bias to neighbor offsets
        const sx = bx > 0.01 ? 1 : bx < -0.01 ? -1 : 0;
        const sy = by > 0.01 ? 1 : by < -0.01 ? -1 : 0;
        const sz = bz > 0.01 ? 1 : bz < -0.01 ? -1 : 0;
        // Sample light at 3 gradient directions
        const gradientDirs = [
            [sx, 0, 0],
            [0, sy, 0],
            [0, 0, sz],
        ];
        for (let gi = 0; gi < 3; gi++) {
            const gd = gradientDirs[gi];
            if (gd[0] === 0 && gd[1] === 0 && gd[2] === 0)
                continue;
            const hg = space.getHash(nVoxel, posX + gd[0], posY + gd[1], posZ + gd[2]);
            const nl = space.lightCache[hg];
            if (nl <= 0)
                continue;
            const ns = lightData.getS(nl);
            const nr = lightData.getR(nl);
            const ng = lightData.getG(nl);
            const nb = lightData.getB(nl);
            if (s < ns)
                s = ns;
            if (r < nr)
                r = nr;
            if (g < ng)
                g = ng;
            if (b < nb)
                b = nb;
        }
        worldLight.vertices[v] = lightData.createLightValue(s, r, g, b);
        // AO: count solid, full-block neighbors in the hemisphere of the normal,
        // biased toward this vertex's direction
        let aoCount = 0;
        for (let ni = 0; ni < NEIGHBOR_OFFSETS.length; ni++) {
            const np = NEIGHBOR_OFFSETS[ni];
            // Dot product with quad normal — only sample the hemisphere
            const dot = np[0] * nx + np[1] * ny + np[2] * nz;
            if (dot < 0.25)
                continue;
            // Further bias toward this vertex's outward direction
            const vertexDot = np[0] * bx + np[1] * by + np[2] * bz;
            if (vertexDot < 0)
                continue;
            const hashed = space.getHash(nVoxel, posX + np[0], posY + np[1], posZ + np[2]);
            if (foundHash[hashed] < 2 || noCastAO[hashed] === 1)
                continue;
            if (!space.fullBlock[hashed])
                continue;
            if (++aoCount >= 3)
                break;
        }
        worldAO.vertices[v] = aoCount;
    }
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
/******/ 		var __webpack_exports__ = __webpack_require__.O(undefined, ["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Math_UtilFunc-9b8692"], () => (__webpack_require__("./src/Contexts/Mesher/index.ts")))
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
/******/ 			return Promise.all(["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Math_UtilFunc-9b8692"].map(__webpack_require__.e, __webpack_require__)).then(next);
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