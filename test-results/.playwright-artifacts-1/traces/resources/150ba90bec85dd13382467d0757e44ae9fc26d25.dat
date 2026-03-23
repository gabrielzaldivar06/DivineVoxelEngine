"use strict";
(self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || []).push([["packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33"],{

/***/ "../../packages/vlox/dist/Contexts/Base/Remote/InitDataSync.js"
/*!*********************************************************************!*\
  !*** ../../packages/vlox/dist/Contexts/Base/Remote/InitDataSync.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InitDataSync)
/* harmony export */ });
/* harmony import */ var _amodx_threads___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/threads/ */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Voxels_Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../Voxels/Logic/VoxelLogicRegister */ "../../packages/vlox/dist/Voxels/Logic/VoxelLogicRegister.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");
/* harmony import */ var _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../Voxels/State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");


//objects





function InitDataSync(props) {
    _amodx_threads___WEBPACK_IMPORTED_MODULE_0__.Threads.registerTask("sync-data", (data) => {
        _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_1__.EngineSettings.syncSettings(data.settings);
        _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.import(data.luts.voxel);
        _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_5__.GeometryLUT.import(data.luts.geometry);
        _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_6__.VoxelSchemas.import(data.schemas);
        _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.VoxelTags = data.tags.tags;
        _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.SubstanceTags = data.tags.substanceTags;
        for (const id in data.tags.logic) {
            _Voxels_Logic_VoxelLogicRegister__WEBPACK_IMPORTED_MODULE_4__.VoxelLogicRegister.register(id, data.tags.logic[id]);
        }
        props.onSync(data);
    });
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/TasksIds.js"
/*!**************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/TasksIds.js ***!
  \**************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TasksIds: () => (/* binding */ TasksIds)
/* harmony export */ });
var TasksIds;
(function (TasksIds) {
    TasksIds["BuildSection"] = "BuildSection";
    TasksIds["BuildSectionSnapShot"] = "BuildSectionSnapShot";
    TasksIds["BuildSector"] = "BuildSector";
    TasksIds["Generate"] = "Generate";
    TasksIds["Decorate"] = "Decorate";
    TasksIds["WorldSun"] = "WorldSun";
    TasksIds["WorldPropagation"] = "Propagation";
    TasksIds["PaintVoxel"] = "PaintVoxel";
    TasksIds["PaintVoxelTemplate"] = "PaintVoxelTemplate";
    TasksIds["PaintVoxelPath"] = "PaintVoxelPath";
    TasksIds["EraseVoxel"] = "EraseVoxel";
    TasksIds["EraseVoxelTemplate"] = "EraseVoxelTemplate";
    TasksIds["EraseVoxelSelection"] = "EraseVoxelSelection";
    TasksIds["EraseVoxelPath"] = "EraseVoxelPath";
})(TasksIds || (TasksIds = {}));


/***/ },

/***/ "../../packages/vlox/dist/World/Cursor/SectionCursor.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox/dist/World/Cursor/SectionCursor.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectionCursor: () => (/* binding */ SectionCursor)
/* harmony export */ });
/* harmony import */ var _WorldRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _WorldVoxelCursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WorldVoxelCursor */ "../../packages/vlox/dist/World/Cursor/WorldVoxelCursor.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");





const point = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
class SectionCursor {
    _section;
    voxel = new _WorldVoxelCursor__WEBPACK_IMPORTED_MODULE_1__.WorldVoxelCursor(this);
    _voxelIndex = 0;
    _voxelPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
    _sectionPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
    volumeBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_4__.BoundingBox();
    get volumePosition() {
        return this._sectionPosition;
    }
    constructor() {
        this.volumeBounds.setMinMax(_amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(0, 0, 0), _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.x, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.y, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.z));
    }
    inBounds(x, y, z) {
        point.x = x - this._sectionPosition.x + 0.5;
        point.y = y - this._sectionPosition.y + 0.5;
        point.z = z - this._sectionPosition.z + 0.5;
        return this.volumeBounds.intersectsPoint(point);
    }
    setSection(section) {
        this._section = section;
        const sectionPos = this._section.getPosition();
        this._sectionPosition.x = sectionPos[0];
        this._sectionPosition.y = sectionPos[1];
        this._sectionPosition.z = sectionPos[2];
    }
    loadSection(dimension, x, y, z) {
        const sector = _WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(dimension, x, y, z);
        if (!sector)
            return false;
        this._section = sector.getSection(x, y, z);
        const sectionPos = this._section.getPosition();
        this._sectionPosition.x = sectionPos[0];
        this._sectionPosition.y = sectionPos[1];
        this._sectionPosition.z = sectionPos[2];
        return true;
    }
    getVoxelAtIndex(index) {
        this._voxelIndex = index;
        _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.getPositionFromIndex(index, this._voxelPosition);
        this.voxel.loadIn();
        return this.voxel;
    }
    getVoxel(x, y, z) {
        if (!this._section)
            return null;
        _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.getPosition(x, y, z, this._voxelPosition);
        this._voxelIndex = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.getIndexFromPosition(this._voxelPosition.x, this._voxelPosition.y, this._voxelPosition.z);
        this.voxel.loadIn();
        return this.voxel;
    }
    clone() {
        return new SectionCursor();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Cursor/SectorCursor.js"
/*!*************************************************************!*\
  !*** ../../packages/vlox/dist/World/Cursor/SectorCursor.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SectorCursor: () => (/* binding */ SectorCursor)
/* harmony export */ });
/* harmony import */ var _WorldRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _WorldVoxelCursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./WorldVoxelCursor */ "../../packages/vlox/dist/World/Cursor/WorldVoxelCursor.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");





const point = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
class SectorCursor {
    _current = null;
    _section;
    voxel = new _WorldVoxelCursor__WEBPACK_IMPORTED_MODULE_1__.WorldVoxelCursor(this);
    _voxelIndex = 0;
    _voxelPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
    _sectorPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create();
    volumeBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_4__.BoundingBox();
    get volumePosition() {
        return this._sectorPosition;
    }
    constructor() {
        this.volumeBounds.setMinMax(_amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(0, 0, 0), _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector3Like.Create(_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z));
    }
    inBounds(x, y, z) {
        point.x = x - this._sectorPosition.x + 0.5;
        point.y = y - this._sectorPosition.y + 0.5;
        point.z = z - this._sectorPosition.z + 0.5;
        return this.volumeBounds.intersectsPoint(point);
    }
    setSector(sector) {
        this._current = sector;
        this._sectorPosition.x = sector.position[0];
        this._sectorPosition.y = sector.position[1];
        this._sectorPosition.z = sector.position[2];
        return true;
    }
    loadSector(dimension, x, y, z) {
        const sector = _WorldRegister__WEBPACK_IMPORTED_MODULE_0__.WorldRegister.sectors.get(dimension, x, y, z);
        if (!sector)
            return false;
        this._current = sector;
        this._sectorPosition.x = sector.position[0];
        this._sectorPosition.y = sector.position[1];
        this._sectorPosition.z = sector.position[2];
        return true;
    }
    getSection(x, y, z) {
        if (!this._current)
            return null;
        const section = this._current.sections[_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getIndex(x, y, z)];
        if (!section) {
            throw new Error(`Could not load section at ${x}-${y}-${z} | ${_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getIndex(x, y, z)}`);
        }
        return section;
    }
    getVoxel(x, y, z) {
        if (!this._current)
            return null;
        const section = this.getSection(x, y, z);
        this._section = section;
        _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.getPosition(x, y, z, this._voxelPosition);
        this._voxelIndex = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.getIndexFromPosition(this._voxelPosition.x, this._voxelPosition.y, this._voxelPosition.z);
        this.voxel.loadIn();
        return this.voxel;
    }
    getVoxelAtIndex(index) {
        this._voxelIndex = index;
    }
    clone() {
        return new SectorCursor();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Cursor/WorldCursor.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/World/Cursor/WorldCursor.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldCursor: () => (/* binding */ WorldCursor)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _SectorCursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./SectorCursor */ "../../packages/vlox/dist/World/Cursor/SectorCursor.js");
/* harmony import */ var _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");




let cursorCache = [];
const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
class WorldCursor {
    sectorCursors = new Map();
    activeCursors = [];
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    dimension = 0;
    _sectorPowerX = 0;
    _sectorPowerY = 0;
    _sectorPowerZ = 0;
    _minX = 0;
    _minY = 0;
    _minZ = 0;
    _maxX = 0;
    _maxY = 0;
    _maxZ = 0;
    volumeBounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__.BoundingBox();
    constructor() {
        this.updateBounds();
    }
    updateBounds() {
        const world = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds;
        this._minX = world.MinX;
        this._minY = world.MinY;
        this._minZ = world.MinZ;
        this._maxX = world.MaxX;
        this._maxY = world.MaxY;
        this._maxZ = world.MaxZ;
        this._sectorPowerX = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.power2Axes.x;
        this._sectorPowerY = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.power2Axes.y;
        this._sectorPowerZ = _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.power2Axes.z;
        this.volumeBounds.setMinMax(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MinX, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MinY, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MinZ), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MaxX, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MaxY, _WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.bounds.MaxZ));
    }
    setFocalPoint(dimension, x, y, z) {
        const sectorPosX = (x >> this._sectorPowerX) << this._sectorPowerX;
        const sectorPosY = (y >> this._sectorPowerY) << this._sectorPowerY;
        const sectorPosZ = (z >> this._sectorPowerZ) << this._sectorPowerZ;
        this.sectorCursors.forEach((row) => {
            row.forEach((cursor) => {
                cursorCache.push(cursor);
            });
            row.clear();
        });
        this.sectorCursors.clear();
        this.dimension = dimension;
        this.origin.x = sectorPosX >> this._sectorPowerX;
        this.origin.y = sectorPosY >> this._sectorPowerY;
        this.origin.z = sectorPosZ >> this._sectorPowerZ;
        this.getSector(x, y, z);
    }
    inBounds(x, y, z) {
        return (x >= this._minX &&
            x <= this._maxX &&
            y >= this._minY &&
            y <= this._maxY &&
            z >= this._minZ &&
            z <= this._maxZ);
    }
    getSector(x, y, z) {
        if (!this.inBounds(x, y, z))
            return null;
        const sectorPosX = (x >> this._sectorPowerX) << this._sectorPowerX;
        const sectorPosY = (y >> this._sectorPowerY) << this._sectorPowerY;
        const sectorPosZ = (z >> this._sectorPowerZ) << this._sectorPowerZ;
        const cx = (sectorPosX >> this._sectorPowerX) - this.origin.x;
        const cz = (sectorPosZ >> this._sectorPowerZ) - this.origin.z;
        let row = this.sectorCursors.get(cx);
        if (row) {
            const cursor = row.get(cz);
            if (cursor)
                return cursor;
        }
        else {
            row = new Map();
            this.sectorCursors.set(cx, row);
        }
        const cursor = cursorCache.length ? cursorCache.pop() : new _SectorCursor__WEBPACK_IMPORTED_MODULE_1__.SectorCursor();
        if (!cursor.loadSector(this.dimension, sectorPosX, sectorPosY, sectorPosZ)) {
            cursorCache.push(cursor);
            return null;
        }
        row.set(cz, cursor);
        return cursor;
    }
    getVoxel(x, y, z) {
        const sector = this.getSector(x, y, z);
        if (!sector)
            return null;
        return sector.getVoxel(x, y, z);
    }
    clone() {
        return new WorldCursor();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/World/Cursor/WorldVoxelCursor.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox/dist/World/Cursor/WorldVoxelCursor.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldVoxelCursor: () => (/* binding */ WorldVoxelCursor)
/* harmony export */ });
/* harmony import */ var _Voxels_Cursor_VoxelCursor_interface__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Voxels/Cursor/VoxelCursor.interface */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.interface.js");

class WorldVoxelCursor extends _Voxels_Cursor_VoxelCursor_interface__WEBPACK_IMPORTED_MODULE_0__.VoxelCursorInterface {
    dataCursor;
    _section = null;
    ids;
    light;
    level;
    secondary;
    radiation;
    constructor(dataCursor) {
        super();
        this.dataCursor = dataCursor;
    }
    loadIn() {
        if (!this.dataCursor._section)
            return;
        this._section = this.dataCursor._section;
        this.ids = this._section.ids;
        this.light = this._section.light;
        this.level = this._section.level;
        this.secondary = this._section.secondary;
        this.radiation = this._section.radiation;
        this._index = this.dataCursor._voxelIndex;
        this.process();
    }
    updateVoxel(mode) {
        const voxelPos = this.dataCursor._voxelPosition;
        this.dataCursor._section?.setBuried(this.dataCursor._voxelIndex, false);
        if (mode == 0) {
            this.dataCursor._section?.sector.setStored(false);
            this.dataCursor._section?.setHasVoxel(voxelPos.y, true);
            return true;
        }
        if (mode == 1) {
            this.dataCursor._section?.sector.setStored(false);
            this.dataCursor._section?.setHasVoxelDirty(voxelPos.y, true);
            this.dataCursor._section?.setHasVoxel(voxelPos.y, false);
            return true;
        }
        return false;
    }
}


/***/ }

}]);
//# sourceMappingURL=packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33.bundle.js.map