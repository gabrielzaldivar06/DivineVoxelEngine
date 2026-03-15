"use strict";
(self["webpackChunkvlox_test"] = self["webpackChunkvlox_test"] || []).push([["packages_vlox_dist_Templates_Full_FullVoxelTemplate_js-packages_vlox_dist_Voxels_index_js"],{

/***/ "../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FullVoxelTemplate: () => (/* binding */ FullVoxelTemplate)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Util/Binary/BinaryArrays */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");




const point = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
class FullVoxelTemplate {
    static CreateNew(bounds, baseLightValue = 0) {
        const voxelSize = bounds[0] * bounds[1] * bounds[2];
        const bufferSize = //ids
         voxelSize * 2 +
            //light
            voxelSize * 2 +
            //secondary
            voxelSize * 2 +
            //level
            voxelSize +
            //radiation
            voxelSize;
        const sectionBuffer = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_2__.EngineSettings.settings.memoryAndCPU.useSharedMemory
            ? new SharedArrayBuffer(bufferSize)
            : new ArrayBuffer(bufferSize);
        let bufferStart = 0;
        const ids = new Uint16Array(sectionBuffer, bufferStart, voxelSize);
        bufferStart += voxelSize * 2;
        const light = new Uint16Array(sectionBuffer, bufferStart, voxelSize);
        bufferStart += voxelSize * 2;
        if (baseLightValue)
            light.fill(baseLightValue);
        const secondary = new Uint16Array(sectionBuffer, bufferStart, voxelSize);
        bufferStart += voxelSize * 2;
        const level = new Uint8Array(sectionBuffer, bufferStart, voxelSize);
        bufferStart += voxelSize;
        const radiation = new Uint8Array(sectionBuffer, bufferStart, voxelSize);
        bufferStart += voxelSize;
        return {
            type: "full",
            bounds: _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(...bounds),
            ids,
            light,
            level,
            secondary,
            radiation,
        };
    }
    index = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Flat3DIndex.GetXZYOrder();
    bounds;
    ids;
    level;
    light;
    secondary;
    radiation;
    mask;
    constructor(data) {
        this.fromJSON(data);
    }
    inBounds(x, y, z) {
        point.x = x + 0.5;
        point.y = y + 0.5;
        point.z = z + 0.5;
        return this.bounds.intersectsPoint(point);
    }
    isAir(index) {
        return this.ids[index] === 0;
    }
    isIncluded(index) {
        if (index < 0 || index >= this.index.size)
            return false;
        if (this.mask) {
            return (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__.getBitArrayIndex)(this.mask, index) === 1;
        }
        return true;
    }
    getIndex(x, y, z) {
        return this.index.getIndexXYZ(x, y, z);
    }
    getId(index) {
        return this.ids[index];
    }
    getLight(index) {
        return this.light[index];
    }
    getLevel(index) {
        return this.level[index];
    }
    getSecondary(index) {
        return this.secondary[index];
    }
    getRaw(index, rawRef = [0, 0, 0, 0]) {
        rawRef[0] = this.getId(index);
        rawRef[1] = this.getLight(index);
        rawRef[2] = this.getLevel(index);
        rawRef[3] = this.getSecondary(index);
        return rawRef;
    }
    clone() {
        const newTemplate = new FullVoxelTemplate({
            type: "full",
            bounds: { ...this.bounds.size },
            ids: this.ids.slice(),
            light: this.light.slice(),
            level: this.level.slice(),
            secondary: this.secondary.slice(),
            radiation: this.radiation.slice(),
            ...(this.mask ? { mask: this.mask.slice() } : {}),
        });
        return newTemplate;
    }
    toJSON() {
        return {
            type: "full",
            bounds: this.bounds.size,
            ids: this.ids,
            light: this.light,
            level: this.level,
            secondary: this.secondary,
            radiation: this.radiation,
            ...(this.mask ? { mask: this.mask } : {}),
        };
    }
    fromJSON(data) {
        this.bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__.BoundingBox();
        this.bounds.setSize(data.bounds);
        this.index.setBounds(data.bounds.x, data.bounds.y, data.bounds.z);
        this.ids = data.ids;
        this.level = data.level;
        this.light = data.light;
        this.secondary = data.secondary;
        this.radiation = data.radiation;
        if (data.mask)
            this.mask = data.mask;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js"
/*!***************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PaintVoxelData: () => (/* binding */ PaintVoxelData)
/* harmony export */ });
/* harmony import */ var _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Cursor_VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Cursor/VoxelLevelReader */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLevelReader.js");
/* harmony import */ var _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Voxels/State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");



class PaintVoxelData {
    id;
    name;
    state;
    stateString;
    mod;
    modString;
    level;
    levelState;
    secondaryVoxelId;
    secondaryName;
    secondaryMod;
    secondaryModString;
    secondaryState;
    secondaryStateString;
    static Create(data = {}) {
        return new PaintVoxelData(data.id, data.name, data.state, data.stateString, data.mod, data.modString, data.level, data.levelState, data.secondaryVoxelId, data.secondaryName, data.secondaryMod, data.secondaryModString, data.secondaryState, data.secondaryModString);
    }
    /**Transforms numeric voxel data into a PaintVoxelData object */
    static FromRaw(data, paintData = PaintVoxelData.Create()) {
        const trueVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToTrueId[data[0]];
        const state = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToState[data[0]];
        const mod = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToMod[data[0]];
        paintData.id = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getStringId(trueVoxelId);
        paintData.state = state;
        paintData.mod = mod;
        paintData.name = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToNameMap.get(paintData.id) || "";
        if (data[3] !== 0) {
            const trueVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToTrueId[data[3]];
            const state = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToState[data[3]];
            const mod = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToMod[data[3]];
            paintData.secondaryVoxelId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getStringId(trueVoxelId);
            paintData.secondaryState = state;
            paintData.secondaryMod = mod;
            paintData.secondaryName =
                _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToNameMap.get(paintData.secondaryVoxelId) || "";
        }
        paintData.level = _Cursor_VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.getLevel(data[2]);
        paintData.levelState = _Cursor_VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.getLevel(data[2]);
        return paintData;
    }
    /**Transforms the voxel data into numeric voxel data */
    static ToRaw(data, light = 0) {
        let stringId = data.id
            ? data.id
            : data.name
                ? _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelNametoIdMap.get(data.name)
                : "dve_air";
        let secondaryStringId = data.secondaryName
            ? data.secondaryVoxelId
            : data.secondaryName
                ? _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelNametoIdMap.get(data.secondaryName)
                : "dve_air";
        let state = data.state || 0;
        let mod = data.mod || 0;
        let secondaryState = data.secondaryState || 0;
        let secondaryMod = data.secondaryMod || 0;
        const trueId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(stringId);
        const stateSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.state.get(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getStringId(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[trueId]));
        if (stateSchema && data.stateString && data.stateString !== "") {
            state = stateSchema.readString(data.stateString);
        }
        const modSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.mod.get(stringId);
        if (modSchema && data.modString && data.modString !== "") {
            mod = modSchema.readString(data.modString);
        }
        if (secondaryStringId) {
            const trueId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(secondaryStringId);
            const stateSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.state.get(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getStringId(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[trueId]));
            if (stateSchema &&
                data.secondaryStateString &&
                data.secondaryStateString !== "") {
                secondaryState = stateSchema.readString(data.secondaryStateString);
            }
            const modSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.mod.get(secondaryStringId);
            if (modSchema &&
                data.secondaryModString &&
                data.secondaryModString !== "") {
                secondaryMod = modSchema.readString(data.secondaryModString);
            }
        }
        const id = stringId !== "dve_air"
            ? _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getVoxelIdFromString(stringId, state || 0, mod || 0)
            : 0;
        const secondaryId = secondaryStringId !== "dve_air"
            ? secondaryStringId
                ? _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getVoxelIdFromString(secondaryStringId, secondaryState || 0, secondaryMod || 0)
                : 0
            : 0;
        let levleData = 0;
        if (data.level !== undefined)
            levleData = _Cursor_VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.setLevel(levleData, data.level);
        if (data.levelState !== undefined)
            levleData = _Cursor_VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.setLevelState(levleData, data.levelState);
        return [id, light, levleData, secondaryId];
    }
    /**Restores the data to the default state of being dve_air */
    static Clear(data) {
        data.id = "dve_air";
        data.name = "";
        data.state = 0;
        data.stateString = "";
        data.mod = 0;
        data.modString = "";
        data.level = 0;
        data.levelState = 0;
        data.secondaryVoxelId = "dve_air";
        data.secondaryName = "";
        data.secondaryMod = 0;
        data.secondaryModString = "";
        data.secondaryState = 0;
        data.secondaryStateString = "";
        return data;
    }
    /**Clears the target data and then copies properties from source to target. */
    static Set(target, source) {
        PaintVoxelData.Clear(target);
        if (source.id !== undefined)
            target.id = source.id;
        if (source.name !== undefined)
            target.name = source.name;
        if (source.state !== undefined)
            target.state = source.state;
        if (source.stateString !== undefined)
            target.stateString = source.stateString;
        if (source.mod !== undefined)
            target.mod = source.mod;
        if (source.modString !== undefined)
            target.modString = source.modString;
        if (source.level !== undefined)
            target.level = source.level;
        if (source.levelState !== undefined)
            target.levelState = source.levelState;
        if (source.secondaryVoxelId !== undefined)
            target.secondaryVoxelId = source.secondaryVoxelId;
        if (source.secondaryName !== undefined)
            target.secondaryName = source.secondaryName;
        if (source.secondaryMod !== undefined)
            target.secondaryMod = source.secondaryMod;
        if (source.secondaryModString !== undefined)
            target.secondaryModString = source.secondaryModString;
        if (source.secondaryState !== undefined)
            target.secondaryState = source.secondaryState;
        if (source.secondaryStateString !== undefined)
            target.secondaryStateString = source.secondaryStateString;
        return target;
    }
    /**Takes PaintVoxelData and convert mod and state strings to numbers and then */
    static Populate(data) {
        let stringId = data.id
            ? data.id
            : data.name
                ? _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelNametoIdMap.get(data.name)
                : "dve_air";
        let secondaryStringId = data.secondaryName
            ? data.secondaryVoxelId
            : data.secondaryName
                ? _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelNametoIdMap.get(data.secondaryName)
                : "dve_air";
        if (data.name && !data.id) {
            data.id = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelNametoIdMap.get(data.name);
        }
        if (!data.name && !data.id) {
            data.id = "dve_air";
        }
        delete data.name;
        let state = data.state || 0;
        let mod = data.mod || 0;
        const trueId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(stringId);
        const stateSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.state.get(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getStringId(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[trueId]));
        if (stateSchema && data.stateString && data.stateString !== "") {
            state = stateSchema.readString(data.stateString);
        }
        const modSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.mod.get(stringId);
        if (modSchema && data.modString && data.modString !== "") {
            mod = modSchema.readString(data.modString);
        }
        data.state = state;
        data.mod = mod;
        delete data.stateString;
        delete data.modString;
        let secondaryState = data.secondaryState || 0;
        let secondaryMod = data.secondaryMod || 0;
        if (secondaryStringId) {
            const trueId = _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIds.getNumberId(secondaryStringId);
            const stateSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.state.get(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.models.getStringId(_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[trueId]));
            if (stateSchema &&
                data.secondaryStateString &&
                data.secondaryStateString !== "") {
                secondaryState = stateSchema.readString(data.secondaryStateString);
            }
            const modSchema = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.mod.get(secondaryStringId);
            if (modSchema &&
                data.secondaryModString &&
                data.secondaryModString !== "") {
                secondaryMod = modSchema.readString(data.secondaryModString);
            }
        }
        data.secondaryState = secondaryState;
        data.secondaryMod = secondaryMod;
        delete data.secondaryModString;
        delete data.secondaryStateString;
        return data;
    }
    constructor(id = "dve_air", name = "", state = 0, stateString = "", mod = 0, modString = "", level = 0, levelState = 0, secondaryVoxelId = "dve_air", secondaryName = "", secondaryMod = 0, secondaryModString = "", secondaryState = 0, secondaryStateString = "") {
        this.id = id;
        this.name = name;
        this.state = state;
        this.stateString = stateString;
        this.mod = mod;
        this.modString = modString;
        this.level = level;
        this.levelState = levelState;
        this.secondaryVoxelId = secondaryVoxelId;
        this.secondaryName = secondaryName;
        this.secondaryMod = secondaryMod;
        this.secondaryModString = secondaryModString;
        this.secondaryState = secondaryState;
        this.secondaryStateString = secondaryStateString;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Types/Voxel.types.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Types/Voxel.types.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../packages/vlox/dist/Voxels/Types/VoxelMaterial.types.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Types/VoxelMaterial.types.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../packages/vlox/dist/Voxels/Types/VoxelSubstances.types.js"
/*!**********************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Types/VoxelSubstances.types.js ***!
  \**********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../packages/vlox/dist/Voxels/index.js"
/*!************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/index.js ***!
  \************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PaintVoxelData: () => (/* reexport safe */ _Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_3__.PaintVoxelData)
/* harmony export */ });
/* harmony import */ var _Types_Voxel_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Types/Voxel.types */ "../../packages/vlox/dist/Voxels/Types/Voxel.types.js");
/* harmony import */ var _Types_VoxelMaterial_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Types/VoxelMaterial.types */ "../../packages/vlox/dist/Voxels/Types/VoxelMaterial.types.js");
/* harmony import */ var _Types_VoxelSubstances_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Types/VoxelSubstances.types */ "../../packages/vlox/dist/Voxels/Types/VoxelSubstances.types.js");
/* harmony import */ var _Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Types/PaintVoxelData */ "../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js");






/***/ }

}]);
//# sourceMappingURL=packages_vlox_dist_Templates_Full_FullVoxelTemplate_js-packages_vlox_dist_Voxels_index_js.bundle.js.map