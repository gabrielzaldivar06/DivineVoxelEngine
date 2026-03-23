"use strict";
(self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || []).push([["packages_vlox_dist_Templates_VoxelTemplateRegister_js"],{

/***/ "../../packages/vlox/dist/Math/CardinalNeighbors.js"
/*!**********************************************************!*\
  !*** ../../packages/vlox/dist/Math/CardinalNeighbors.js ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CardinalNeighbors2D: () => (/* binding */ CardinalNeighbors2D),
/* harmony export */   CardinalNeighbors3D: () => (/* binding */ CardinalNeighbors3D),
/* harmony export */   MooreNeighborhood2D: () => (/* binding */ MooreNeighborhood2D),
/* harmony export */   MooreNeighborhood3D: () => (/* binding */ MooreNeighborhood3D)
/* harmony export */ });
/**
 * A read-only array of 2D coordinates (x, y) representing
 * the Moore neighborhood in 2D. This neighborhood includes
 * the cell itself (0,0) as well as the eight surrounding cells.
 *
 * Each tuple `[dx, dy]` is an offset from the center cell.
 *
 * Example offsets include:
 * - (0, 0)   - the cell itself
 * - (1, 0)   - one step to the right
 * - (0, 1)   - one step down
 * - (1, 1)   - diagonal down-right
 * - (-1, 0)  - one step to the left
 * - etc.
 */
const MooreNeighborhood2D = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
    [-1, 0],
    [0, -1],
    [-1, -1],
    [1, -1],
    [-1, 1],
];
const array3d = [];
for (let y = -1; y < 2; y++) {
    for (const n of MooreNeighborhood2D) {
        array3d.push([n[0], y, n[1]]);
    }
}
/**
 * A read-only array of 3D coordinates (x, y, z) representing
 * the Moore neighborhood in 3D. This includes the cell itself
 * plus all adjacent cells within a 1-unit Chebyshev distance
 * in a 3D grid.
 *
 * Each tuple `[dx, dy, dz]` is an offset from the center cell.
 */
const MooreNeighborhood3D = array3d;
/**
 * A read-only array of 3D coordinates (x, y, z) representing
 * the six cardinal (orthogonal) directions in a 3D grid. These
 * do not include the center cell. Typically used for direct
 * neighbors up/down, left/right, forward/backward.
 *
 * Each tuple `[dx, dy, dz]` is an offset from the center cell.
 */
const CardinalNeighbors3D = [
    [0, 1, 0],
    [0, -1, 0],
    [1, 0, 0],
    [-1, 0, 0],
    [0, 0, -1],
    [0, 0, 1],
];
/**
* A read-only array of 2D coordinates (x, y) representing
* the six cardinal (orthogonal) directions in a 2D grid. These
* do not include the center cell. Typically used for direct
* neighbors up/down, left/right
*
* Each tuple `[dx, dy]` is an offset from the center cell.
*/
const CardinalNeighbors2D = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
];


/***/ },

/***/ "../../packages/vlox/dist/Templates/Archive/ArchivedVoxelTemplate.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Archive/ArchivedVoxelTemplate.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ArchivedVoxelTemplate: () => (/* binding */ ArchivedVoxelTemplate)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Util/NumberPalette */ "../../packages/vlox/dist/Util/NumberPalette.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/BinaryBuffer/index */ "../../packages/vlox/dist/Util/BinaryBuffer/index.js");
/* harmony import */ var _Voxels_Archive_VoxelPaletteArchiveReader__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Voxels/Archive/VoxelPaletteArchiveReader */ "../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArchiveReader.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");







const point = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
class ArchivedVoxelTemplate {
    index = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Flat3DIndex.GetXZYOrder();
    bounds;
    ids;
    level;
    secondary;
    voxelPalette;
    levelPalette;
    secondaryPalette;
    data;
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
        return this.getId(index) === 0;
    }
    isIncluded(index) {
        return true;
    }
    getIndex(x, y, z) {
        return this.index.getIndexXYZ(x, y, z);
    }
    getId(index) {
        return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.voxelPalette.getVoxelData(this.ids.getValue(index)));
    }
    getLevel(index) {
        return this.levelPalette.getValue(this.level.getValue(index));
    }
    getLight(index) {
        return 0;
    }
    getSecondary(index) {
        const id = this.getId(index);
        const trueId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.voxelIdToTrueId[id];
        if (_Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_3__.VoxelTagsRegister.VoxelTags[trueId]["dve_can_have_secondary"]) {
            return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_2__.VoxelLUT.getVoxelIdFromString(...this.voxelPalette.getVoxelData(this.secondaryPalette.getValue(this.secondary.getValue(index))));
        }
        return 0;
    }
    *traverse(curosr = {
        position: [0, 0, 0],
        raw: [0, 0, 0, 0],
    }) {
        for (let x = 0; x < this.bounds.size.x; x++) {
            for (let y = 0; y < this.bounds.size.y; y++) {
                for (let z = 0; z < this.bounds.size.z; z++) {
                    curosr.position[0] = x;
                    curosr.position[1] = y;
                    curosr.position[2] = z;
                    const vindex = this.index.getIndexXYZ(x, y, z);
                    curosr.raw[0] = this.getId(vindex);
                    curosr.raw[1] = 0;
                    curosr.raw[2] = this.getLevel(vindex);
                    curosr.raw[3] = this.getSecondary(vindex);
                    if (curosr.raw[0] < 1 && curosr.raw[3] < 1)
                        continue;
                    yield curosr;
                }
            }
        }
    }
    clone() {
        const newTemplate = new ArchivedVoxelTemplate(structuredClone(this.toJSON()));
        return newTemplate;
    }
    getRaw(index, rawRef = [0, 0, 0, 0]) {
        rawRef[0] = this.getId(index);
        rawRef[1] = this.getLight(index);
        rawRef[2] = this.getLevel(index);
        rawRef[3] = this.getSecondary(index);
        return rawRef;
    }
    toJSON() {
        return this.data;
    }
    fromJSON(data) {
        this.data = data;
        this.bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_6__.BoundingBox();
        this.bounds.setSize(data.bounds);
        this.index.setBounds(data.bounds.x, data.bounds.y, data.bounds.z);
        this.voxelPalette = new _Voxels_Archive_VoxelPaletteArchiveReader__WEBPACK_IMPORTED_MODULE_5__.VoxelPaletteArchiveReader(data.palettes);
        if (data.palettes.level) {
            this.levelPalette = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_1__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer.ToTypedArray(data.palettes.level));
        }
        else {
            this.levelPalette = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_1__.NumberPalette([0]);
        }
        if (data.palettes.secondary) {
            this.secondaryPalette = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_1__.NumberPalette(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer.ToTypedArray(data.palettes.secondary));
        }
        else {
            this.secondaryPalette = new _Util_NumberPalette__WEBPACK_IMPORTED_MODULE_1__.NumberPalette([0]);
        }
        const volume = this.index.size;
        this.ids = data.buffers.ids
            ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer(data.buffers.ids)
            : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBufferFormat.Uint16,
                byteLength: volume,
                buffer: 0,
            }));
        this.level = data.buffers.level
            ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer(data.buffers.level)
            : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBufferFormat.Uint8,
                byteLength: volume,
                buffer: 0,
            }));
        this.secondary = data.buffers.secondary
            ? new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer(data.buffers.secondary)
            : new _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer(_Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBuffer.Create({
                format: _Util_BinaryBuffer_index__WEBPACK_IMPORTED_MODULE_4__.BinaryBufferFormat.Uint16,
                byteLength: volume,
                buffer: 0,
            }));
    }
}


/***/ },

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

/***/ "../../packages/vlox/dist/Templates/Selection/VoxelBFSSelection.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Selection/VoxelBFSSelection.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelBFSSelection: () => (/* binding */ VoxelBFSSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/Binary/BinaryArrays */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Full/FullVoxelTemplate */ "../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");





class VoxelBFSSelection {
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bitIndex;
    index = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Flat3DIndex.GetXZYOrder();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_4__.BoundingBox();
    isSelected(x, y, z) {
        if (!this.bounds.intersectsXYZ(x + 0.5, y + 0.5, z + 0.5))
            return false;
        return ((0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_2__.getBitArrayIndex)(this.bitIndex, this.index.getIndexXYZ(x - this.origin.x, y - this.origin.y, z - this.origin.z)) === 1);
    }
    reConstruct(cursor, position, maxSize = 1000) {
        const min = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(Infinity, Infinity, Infinity);
        const max = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(-Infinity, -Infinity, -Infinity);
        const voxelId = cursor.getVoxel(position.x, position.y, position.z)?.getVoxelId() || 0;
        if (!voxelId)
            return false;
        const queue = [position.x, position.y, position.z];
        let size = 0;
        const visited = new Set();
        while (queue.length) {
            if (size > maxSize)
                break;
            const x = queue.shift();
            const y = queue.shift();
            const z = queue.shift();
            const key = `${x}-${y}-${z}`;
            if (visited.has(key))
                continue;
            visited.add(key);
            if (x < min.x)
                min.x = x;
            if (y < min.y)
                min.y = y;
            if (z < min.z)
                min.z = z;
            if (x > max.x)
                max.x = x;
            if (y > max.y)
                max.y = y;
            if (z > max.z)
                max.z = z;
            for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D.length; i++) {
                const n = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors3D[i];
                let nx = x + n[0];
                let ny = y + n[1];
                let nz = z + n[2];
                const voxel = cursor.getVoxel(nx, ny, nz);
                if (!voxel || voxel.getVoxelId() != voxelId)
                    continue;
                queue.push(nx, ny, nz);
            }
            size++;
        }
        if (min.x == Infinity || min.y == Infinity || min.z == Infinity)
            return false;
        if (max.x == -Infinity || max.y == -Infinity || max.z == -Infinity)
            return false;
        const sizeX = max.x - min.x + 1;
        const sizeY = max.y - min.y + 1;
        const sizeZ = max.z - min.z + 1;
        this.index.setBounds(sizeX, sizeY, sizeZ);
        this.bitIndex = new Uint8Array(Math.ceil((sizeX * sizeY * sizeZ) / 8));
        for (let x = min.x; x < min.x + sizeX; x++) {
            for (let y = min.y; y < min.y + sizeY; y++) {
                for (let z = min.z; z < min.z + sizeZ; z++) {
                    const key = `${x}-${y}-${z}`;
                    if (!visited.has(key))
                        continue;
                    (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_2__.setBitArrayIndex)(this.bitIndex, this.index.getIndexXYZ(x - min.x, y - min.y, z - min.z), 1);
                }
            }
        }
        this.origin.x = min.x;
        this.origin.y = min.y;
        this.origin.z = min.z;
        this.bounds.setMinMax(this.origin, {
            x: this.origin.x + sizeX,
            y: this.origin.y + sizeY,
            z: this.origin.z + sizeZ,
        });
    }
    toTemplate(cursor) {
        const size = this.bounds.size;
        const templateData = _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_3__.FullVoxelTemplate.CreateNew([size.x, size.y, size.z]);
        templateData.mask = this.bitIndex.slice();
        const template = new _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_3__.FullVoxelTemplate(templateData);
        for (let x = this.origin.x; x < this.origin.x + size.x; x++) {
            for (let y = this.origin.y; y < this.origin.y + size.y; y++) {
                for (let z = this.origin.z; z < this.origin.z + size.z; z++) {
                    if (!this.isSelected(x, y, z))
                        continue;
                    const voxel = cursor.getVoxel(x, y, z);
                    if (!voxel || voxel.isAir())
                        continue;
                    const index = template.getIndex(x - this.origin.x, y - this.origin.y, z - this.origin.z);
                    template.ids[index] = voxel.ids[voxel._index];
                    template.level[index] = voxel.level[voxel._index];
                    template.secondary[index] = voxel.secondary[voxel._index];
                }
            }
        }
        return template;
    }
    clone() {
        const newSelection = new VoxelBFSSelection();
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(newSelection.origin, this.origin);
        newSelection.bounds.setMinMax(this.bounds.min, this.bounds.max);
        newSelection.bitIndex = this.bitIndex.slice();
        newSelection.index.setBounds(...this.index.getBounds());
        return newSelection;
    }
    toJSON() {
        return {
            type: "bfs",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            bitIndex: this.bitIndex.slice(),
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this.bitIndex = data.bitIndex;
        this.bounds.setMinMax(this.origin, {
            x: this.origin.x + data.bounds.x,
            y: this.origin.y + data.bounds.y,
            z: this.origin.z + data.bounds.z,
        });
        this.index.setBounds(data.bounds.x, data.bounds.y, data.bounds.z);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Selection/VoxelBoundsSelection.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Selection/VoxelBoundsSelection.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelBoundsSelection: () => (/* binding */ VoxelBoundsSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Shapes/VoxelShapeTemplate */ "../../packages/vlox/dist/Templates/Shapes/VoxelShapeTemplate.js");
/* harmony import */ var _Shapes_Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Shapes/Selections/BoxVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/BoxVoxelShapeSelection.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");




const getMinMax = (...points) => {
    if (points.length === 0) {
        throw new Error("At least one point is required to calculate min/max.");
    }
    let min = [...points[0]];
    let max = [...points[0]];
    for (const point of points) {
        for (let i = 0; i < 3; i++) {
            if (point[i] < min[i]) {
                min[i] = point[i];
            }
            if (point[i] > max[i]) {
                max[i] = point[i];
            }
        }
    }
    return [min, max];
};
const getSize = (start, end) => {
    return _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(end.x - start.x, end.y - start.y, end.z - start.z);
};
class VoxelBoundsSelection {
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    end = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__.BoundingBox();
    isSelected(x, y, z) {
        if (!this.bounds.intersectsXYZ(x + 0.5, y + 0.5, z + 0.5))
            return false;
        return true;
    }
    reConstruct(startPosition, startNormal, endPosition, endNormal, offset = 0) {
        const size = getSize(startPosition, endPosition);
        const point1 = [
            startPosition.x,
            startPosition.y,
            startPosition.z,
        ];
        const point2 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Add(point1, [
            size.x || 1,
            size.y || 1,
            size.z || 1,
        ]);
        const minPoint = [
            Math.min(point1[0], point2[0]),
            Math.min(point1[1], point2[1]),
            Math.min(point1[2], point2[2]),
        ];
        const maxPoint = [
            Math.max(point1[0], point2[0]),
            Math.max(point1[1], point2[1]),
            Math.max(point1[2], point2[2]),
        ];
        if (size.x < 0)
            maxPoint[0] += 1;
        if (size.y < 0)
            maxPoint[1] += 1;
        if (size.z < 0)
            maxPoint[2] += 1;
        const normalOffset = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Add([startPosition.x, startPosition.y, startPosition.z], _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.MultiplyScalar([startNormal.x, startNormal.y, startNormal.z], offset));
        const [finalMin, finalMax] = getMinMax(minPoint, maxPoint, normalOffset);
        const finalSize = [
            Math.abs(finalMax[0] - finalMin[0]),
            Math.abs(finalMax[1] - finalMin[1]),
            Math.abs(finalMax[2] - finalMin[2]),
        ];
        if (finalSize[0] == 0 && finalSize[1] == 0 && finalSize[2] == 0) {
            this.origin.x = startPosition.x;
            this.origin.y = startPosition.y;
            this.origin.z = startPosition.z;
            this.end.x = startPosition.x + startNormal.x;
            this.end.y = startPosition.y + startNormal.y;
            this.end.z = startPosition.z + startNormal.z;
        }
        else {
            this.origin.x = finalMin[0];
            this.origin.y = finalMin[1];
            this.origin.z = finalMin[2];
            this.end.x = finalMax[0];
            this.end.y = finalMax[1];
            this.end.z = finalMax[2];
        }
        this.bounds.setMinMax(this.origin, this.end);
    }
    clone() {
        const newSelection = new VoxelBoundsSelection();
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(newSelection.origin, this.origin);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(newSelection.end, this.end);
        newSelection.bounds.setMinMax(this.bounds.min, this.bounds.max);
        return newSelection;
    }
    toTemplate(data) {
        return new _Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_1__.VoxelShapeTemplate(_Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_1__.VoxelShapeTemplate.CreateNew({
            shapeSelection: _Shapes_Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_2__.BoxVoxelShapeSelection.CreateNew({
                width: this.bounds.size.x,
                height: this.bounds.size.y,
                depth: this.bounds.size.z,
            }),
            ...(data ? data : {}),
        }));
    }
    toExtrudedTemplate(cursor, normal) { }
    toJSON() {
        return {
            type: "bounds",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this.bounds.setMinMax(this.origin, {
            x: this.origin.x + data.bounds.x,
            y: this.origin.y + data.bounds.y,
            z: this.origin.z + data.bounds.z,
        });
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Selection/VoxelPointSelection.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Selection/VoxelPointSelection.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelPointSelection: () => (/* binding */ VoxelPointSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Shapes/VoxelShapeTemplate */ "../../packages/vlox/dist/Templates/Shapes/VoxelShapeTemplate.js");
/* harmony import */ var _Shapes_Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Shapes/Selections/BoxVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/BoxVoxelShapeSelection.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");




class VoxelPointSelection {
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_3__.BoundingBox();
    isSelected(x, y, z) {
        if (!this.bounds.intersectsXYZ(x + 0.5, y + 0.5, z + 0.5))
            return false;
        return true;
    }
    reConstruct(position) {
        this.origin.x = position.x;
        this.origin.y = position.y;
        this.origin.z = position.z;
        this.bounds.setMinMax(this.origin, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.AddScalar(this.origin, 1));
    }
    clone() {
        const newSelection = new VoxelPointSelection();
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(newSelection.origin, this.origin);
        newSelection.bounds.setMinMax(this.bounds.min, this.bounds.max);
        return newSelection;
    }
    toTemplate(data) {
        return new _Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_1__.VoxelShapeTemplate(_Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_1__.VoxelShapeTemplate.CreateNew({
            shapeSelection: _Shapes_Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_2__.BoxVoxelShapeSelection.CreateNew({}),
            ...data,
        }));
    }
    toExtrudedTemplate(cursor, normal) { }
    toJSON() {
        return {
            type: "point",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this.bounds.setMinMax(this.origin, {
            x: this.origin.x + data.bounds.x,
            y: this.origin.y + data.bounds.y,
            z: this.origin.z + data.bounds.z,
        });
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Selection/VoxelSurfaceSelection.js"
/*!*****************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Selection/VoxelSurfaceSelection.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelSurfaceSelection: () => (/* binding */ VoxelSurfaceSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/Binary/BinaryArrays */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");
/* harmony import */ var _Voxels_Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Voxels/Types/PaintVoxelData */ "../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js");
/* harmony import */ var _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Full/FullVoxelTemplate */ "../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");






class VoxelSurfaceSelection {
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    normal = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bitIndex;
    index = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Flat3DIndex.GetXZYOrder();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_5__.BoundingBox();
    isSelected(x, y, z) {
        if (!this.bounds.intersectsXYZ(x + 0.5, y + 0.5, z + 0.5))
            return false;
        return ((0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_2__.getBitArrayIndex)(this.bitIndex, this.index.getIndexXYZ(x - this.origin.x, y - this.origin.y, z - this.origin.z)) === 1);
    }
    reConstruct(cursor, position, normal, extrusion, maxSize = 1000) {
        this.normal.x = normal.x;
        this.normal.y = normal.y;
        this.normal.z = normal.z;
        let axis = "x";
        if (normal.x)
            axis = "x";
        if (normal.y)
            axis = "y";
        if (normal.z)
            axis = "z";
        const min = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(Infinity, Infinity, Infinity);
        const max = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(-Infinity, -Infinity, -Infinity);
        // 1) BFS to collect the *surface-adjacent* air layer (offset 1 in +normal)
        const queue = [
            position.x + normal.x,
            position.y + normal.y,
            position.z + normal.z,
        ];
        let size = 0;
        const visited = new Set();
        while (queue.length) {
            if (size > maxSize)
                break;
            const x = queue.shift();
            const y = queue.shift();
            const z = queue.shift();
            const key = `${x} ${y} ${z}`;
            if (visited.has(key))
                continue;
            visited.add(key);
            if (x < min.x)
                min.x = x;
            if (y < min.y)
                min.y = y;
            if (z < min.z)
                min.z = z;
            if (x > max.x)
                max.x = x;
            if (y > max.y)
                max.y = y;
            if (z > max.z)
                max.z = z;
            // Expand only in the 2D tangent plane to the face normal.
            for (let i = 0; i < _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors2D.length; i++) {
                const n = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_1__.CardinalNeighbors2D[i];
                let nx = x, ny = y, nz = z;
                if (axis == "x") {
                    ny += n[0];
                    nz += n[1];
                }
                if (axis == "y") {
                    nx += n[0];
                    nz += n[1];
                }
                if (axis == "z") {
                    nx += n[0];
                    ny += n[1];
                }
                const voxel = cursor.getVoxel(nx, ny, nz);
                if (!voxel || !voxel.isAir())
                    continue;
                // Must be "resting" on a solid (the face we clicked)
                const bottomVoxel = cursor.getVoxel(nx - normal.x, ny - normal.y, nz - normal.z);
                if (!bottomVoxel || bottomVoxel.isAir())
                    continue;
                queue.push(nx, ny, nz);
            }
            size++;
        }
        if (min.x == Infinity || min.y == Infinity || min.z == Infinity)
            return false;
        if (max.x == -Infinity || max.y == -Infinity || max.z == -Infinity)
            return false;
        // 2) Extrude outward along +normal for 'extrusion' layers.
        //    We grow layer-by-layer; each new layer must be air and contiguous to the previous layer stack.
        if (extrusion > 0) {
            // Collect the initial (surface-adjacent) layer as our starting front.
            let front = [];
            for (const key of visited) {
                const [sx, sy, sz] = key.split(" ").map(Number);
                front.push({ x: sx, y: sy, z: sz });
            }
            for (let d = 1; d <= extrusion; d++) {
                const nextFront = [];
                for (const p of front) {
                    const tx = p.x + normal.x;
                    const ty = p.y + normal.y;
                    const tz = p.z + normal.z;
                    const tKey = `${tx} ${ty} ${tz}`;
                    if (visited.has(tKey))
                        continue; // already added by another path
                    const world = cursor.getVoxel(tx, ty, tz);
                    if (!world || !world.isAir())
                        continue; // stop extrusion if we hit solid
                    visited.add(tKey);
                    nextFront.push({ x: tx, y: ty, z: tz });
                    if (tx < min.x)
                        min.x = tx;
                    if (ty < min.y)
                        min.y = ty;
                    if (tz < min.z)
                        min.z = tz;
                    if (tx > max.x)
                        max.x = tx;
                    if (ty > max.y)
                        max.y = ty;
                    if (tz > max.z)
                        max.z = tz;
                }
                if (nextFront.length === 0)
                    break; // nothing more to grow
                front = nextFront;
            }
        }
        // 3) Build compact bit mask over the final bounds.
        const sizeX = max.x - min.x + 1;
        const sizeY = max.y - min.y + 1;
        const sizeZ = max.z - min.z + 1;
        this.index.setBounds(sizeX, sizeY, sizeZ);
        this.bitIndex = new Uint8Array(Math.ceil((sizeX * sizeY * sizeZ) / 8));
        for (let x = min.x; x < min.x + sizeX; x++) {
            for (let y = min.y; y < min.y + sizeY; y++) {
                for (let z = min.z; z < min.z + sizeZ; z++) {
                    const key = `${x} ${y} ${z}`;
                    if (!visited.has(key))
                        continue;
                    (0,_Util_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_2__.setBitArrayIndex)(this.bitIndex, this.index.getIndexXYZ(x - min.x, y - min.y, z - min.z), 1);
                }
            }
        }
        this.origin.x = min.x;
        this.origin.y = min.y;
        this.origin.z = min.z;
        this.bounds.setMinMax(this.origin, {
            x: this.origin.x + sizeX,
            y: this.origin.y + sizeY,
            z: this.origin.z + sizeZ,
        });
        return true;
    }
    clone() {
        const newSelection = new VoxelSurfaceSelection();
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(newSelection.origin, this.origin);
        newSelection.bounds.setMinMax(this.bounds.min, this.bounds.max);
        newSelection.bitIndex = this.bitIndex.slice();
        newSelection.index.setBounds(...this.index.getBounds());
        newSelection.bounds.setMinMax(this.bounds.min, this.bounds.max);
        return newSelection;
    }
    toTemplate(voxel) {
        const size = this.bounds.size;
        const template = new _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_4__.FullVoxelTemplate(_Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_4__.FullVoxelTemplate.CreateNew([size.x, size.y, size.z]));
        const raw = _Voxels_Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_3__.PaintVoxelData.ToRaw(voxel);
        for (let x = this.origin.x; x < this.origin.x + size.x; x++) {
            for (let y = this.origin.y; y < this.origin.y + size.y; y++) {
                for (let z = this.origin.z; z < this.origin.z + size.z; z++) {
                    if (this.isSelected(x, y, z)) {
                        const index = template.getIndex(x - this.origin.x, y - this.origin.y, z - this.origin.z);
                        template.ids[index] = raw[0];
                        template.level[index] = raw[2];
                        template.secondary[index] = raw[3];
                    }
                }
            }
        }
        return template;
    }
    toJSON() {
        return {
            type: "surface",
            origin: { ...this.origin },
            normal: { ...this.normal },
            bitIndex: this.bitIndex.slice(),
            bounds: { ...this.bounds.size },
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this.normal.x = data.normal.x;
        this.normal.y = data.normal.y;
        this.normal.z = data.normal.z;
        this.bitIndex = data.bitIndex;
        this.bounds.setMinMax(this.origin, {
            x: this.origin.x + data.bounds.x,
            y: this.origin.y + data.bounds.y,
            z: this.origin.z + data.bounds.z,
        });
        this.index.setBounds(data.bounds.x, data.bounds.y, data.bounds.z);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Selection/VoxelTemplateSelection.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Selection/VoxelTemplateSelection.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTemplateSelection: () => (/* binding */ VoxelTemplateSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class VoxelTemplateSelection {
    static Register;
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    template;
    isSelected(x, y, z) {
        if (!this.bounds.intersectsXYZ(x + 0.5, y + 0.5, z + 0.5))
            return false;
        const rx = x - this.origin.x;
        const ry = y - this.origin.y;
        const rz = z - this.origin.z;
        if (!this.template.isIncluded(this.template.getIndex(rx, ry, rz)))
            return false;
        return true;
    }
    clone() {
        const newSelection = new VoxelTemplateSelection();
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(newSelection.origin, this.origin);
        newSelection.bounds.setMinMax(this.bounds.min, this.bounds.max);
        newSelection.template = this.template.clone();
        return newSelection;
    }
    setTemplate(template) {
        this.template = template;
        this.bounds.setMinMax(this.origin, _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Add(this.origin, template.bounds.size));
    }
    toJSON() {
        return {
            type: "template",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            template: this.template.toJSON(),
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        const template = VoxelTemplateSelection.Register.create(data.template);
        this.setTemplate(template);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/BoxVoxelShapeSelection.js"
/*!**************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/BoxVoxelShapeSelection.js ***!
  \**************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BoxVoxelShapeSelection: () => (/* binding */ BoxVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class BoxVoxelShapeSelection {
    static Type = "box-shape";
    static CreateNew(data) {
        return {
            type: BoxVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds ||
                _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(data.width || 5, data.height || 5, data.depth || 5),
            width: data.width || 5,
            height: data.height || 5,
            depth: data.depth || 5,
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _width = 1;
    get width() {
        return this._width;
    }
    set width(width) {
        this._width = width;
        this._updateBounds();
    }
    _height = 1;
    get height() {
        return this._height;
    }
    set height(height) {
        this._height = height;
        this._updateBounds();
    }
    _depth = 1;
    get depth() {
        return this._depth;
    }
    set depth(depth) {
        this._depth = depth;
        this._updateBounds();
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._width, this._height, this._depth));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        return true;
    }
    clone() {
        const newTemplate = new BoxVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: BoxVoxelShapeSelection.Type,
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            width: this._width,
            height: this._height,
            depth: this._depth,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this._width = data.width;
        this._height = data.height;
        this._depth = data.depth;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/ConeVoxelShapeSelection.js"
/*!***************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/ConeVoxelShapeSelection.js ***!
  \***************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConeVoxelShapeSelection: () => (/* binding */ ConeVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class ConeVoxelShapeSelection {
    static Type = "cone-shape";
    static CreateNew(data) {
        return {
            type: ConeVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds ||
                _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(data.width || 1, data.height || 1, data.depth || 1),
            width: data.width || 1,
            height: data.height || 1,
            depth: data.depth || 1,
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _width = 1;
    get width() {
        return this._width;
    }
    set width(width) {
        this._width = width;
        this._updateBounds();
    }
    _height = 1;
    get height() {
        return this._height;
    }
    set height(height) {
        this._height = height;
        this._updateBounds();
    }
    _depth = 1;
    get depth() {
        return this._depth;
    }
    set depth(depth) {
        this._depth = depth;
        this._updateBounds();
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._width, this._height, this._depth));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        return true;
    }
    clone() {
        const newTemplate = new ConeVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: ConeVoxelShapeSelection.Type,
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            width: this._width,
            height: this._height,
            depth: this._depth,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this._width = data.width;
        this._height = data.height;
        this._depth = data.depth;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/CylinderVoxelShapeSelection.js"
/*!*******************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/CylinderVoxelShapeSelection.js ***!
  \*******************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CylinderVoxelShapeSelection: () => (/* binding */ CylinderVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class CylinderVoxelShapeSelection {
    static Type = "cylinder-shape";
    static CreateNew(data) {
        return {
            type: CylinderVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds ||
                _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(data.width || 1, data.height || 1, data.depth || 1),
            width: data.width || 1,
            height: data.height || 1,
            depth: data.depth || 1,
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _width = 1;
    get width() {
        return this._width;
    }
    set width(width) {
        this._width = width;
        this._updateBounds();
    }
    _height = 1;
    get height() {
        return this._height;
    }
    set height(height) {
        this._height = height;
        this._updateBounds();
    }
    _depth = 1;
    get depth() {
        return this._depth;
    }
    set depth(depth) {
        this._depth = depth;
        this._updateBounds();
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._width, this._height, this._depth));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        return true;
    }
    clone() {
        const newTemplate = new CylinderVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: CylinderVoxelShapeSelection.Type,
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            width: this._width,
            height: this._height,
            depth: this._depth,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this._width = data.width;
        this._height = data.height;
        this._depth = data.depth;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/EllipsoidVoxelShapeSelection.js"
/*!********************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/EllipsoidVoxelShapeSelection.js ***!
  \********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EllipsoidVoxelShapeSelection: () => (/* binding */ EllipsoidVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class EllipsoidVoxelShapeSelection {
    static Type = "ellipsoid-shape";
    static CreateNew(data) {
        return {
            type: EllipsoidVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            radiusX: data.radiusX || 5,
            radiusY: data.radiusY || 5,
            radiusZ: data.radiusZ || 5,
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _radiusX = 0;
    get radiusX() {
        return this._radiusX;
    }
    set radiusX(radius) {
        const oldRadius = this._radiusX;
        this._radiusX = radius;
        if (oldRadius != radius) {
            this._updateBounds();
        }
    }
    _radiusY = 0;
    get radiusY() {
        return this._radiusY;
    }
    set radiusY(radius) {
        const oldRadius = this._radiusY;
        this._radiusY = radius;
        if (oldRadius != radius) {
            this._updateBounds();
        }
    }
    _radiusZ = 0;
    get radiusZ() {
        return this._radiusZ;
    }
    set radiusZ(radius) {
        const oldRadius = this._radiusZ;
        this._radiusZ = radius;
        if (oldRadius != radius) {
            this._updateBounds();
        }
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._radiusX * 2 + 1, this._radiusY * 2 + 1, this._radiusZ * 2 + 1));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        const cx = Math.floor(this.bounds.size.x / 2);
        const cy = Math.floor(this.bounds.size.y / 2);
        const cz = Math.floor(this.bounds.size.z / 2);
        const normX = (rx - cx) / this.radiusX;
        const normY = (ry - cy) / this.radiusY;
        const normZ = (rz - cz) / this.radiusZ;
        const distance = Math.sqrt(normX * normX + normY * normY + normZ * normZ);
        return distance <= 1;
    }
    clone() {
        const newTemplate = new EllipsoidVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: "ellipsoid-shape",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            radiusX: this._radiusX,
            radiusY: this._radiusY,
            radiusZ: this._radiusZ,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this._radiusX = data.radiusX;
        this._radiusY = data.radiusY;
        this._radiusZ = data.radiusZ;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/OctahedronVoxelShapeSelection.js"
/*!*********************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/OctahedronVoxelShapeSelection.js ***!
  \*********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OctahedronVoxelShapeSelection: () => (/* binding */ OctahedronVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class OctahedronVoxelShapeSelection {
    static Type = "octahedron-shape";
    static CreateNew(data) {
        return {
            type: OctahedronVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            width: data.width || 1,
            height: data.height || 1,
            depth: data.depth || 1,
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _width = 1;
    get width() {
        return this._width;
    }
    set width(width) {
        this._width = width;
        this._updateBounds();
    }
    _height = 1;
    get height() {
        return this._height;
    }
    set height(height) {
        this._height = height;
        this._updateBounds();
    }
    _depth = 1;
    get depth() {
        return this._depth;
    }
    set depth(depth) {
        this._depth = depth;
        this._updateBounds();
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._width, this._height, this._depth));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        return true;
    }
    clone() {
        const newTemplate = new OctahedronVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: "octahedron-shape",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            width: this._width,
            height: this._height,
            depth: this._depth,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this._width = data.width;
        this._height = data.height;
        this._depth = data.depth;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/PyramidVoxelShapeSelection.js"
/*!******************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/PyramidVoxelShapeSelection.js ***!
  \******************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PyramidVoxelShapeSelection: () => (/* binding */ PyramidVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class PyramidVoxelShapeSelection {
    static Type = "pyramid-shape";
    static CreateNew(data) {
        return {
            type: PyramidVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            width: data.width || 6,
            height: data.height || 6,
            depth: data.depth || 6,
            fallOff: data.fallOff || 1,
            direction: data.direction || "+y",
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _fallOff = 0;
    get fallOff() {
        return this._fallOff;
    }
    set fallOff(fallOFf) {
        this._fallOff = fallOFf;
    }
    _direction = "+y";
    get direction() {
        return this._direction;
    }
    set direction(direction) {
        this._direction = direction;
    }
    _width = 1;
    get width() {
        return this._width;
    }
    set width(width) {
        this._width = width;
        this._updateBounds();
    }
    _height = 1;
    get height() {
        return this._height;
    }
    set height(height) {
        this._height = height;
        this._updateBounds();
    }
    _depth = 1;
    get depth() {
        return this._depth;
    }
    set depth(depth) {
        this._depth = depth;
        this._updateBounds();
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._width, this._height, this._depth));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        switch (this.direction) {
            case "+y": {
                // Pyramid pointing up
                const normalizedFallOff = ry * this.fallOff;
                const minX = normalizedFallOff;
                const minZ = normalizedFallOff;
                const maxX = this.width - normalizedFallOff;
                const maxZ = this.depth - normalizedFallOff;
                if (rx >= minX && rz >= minZ && rx < maxX && rz < maxZ)
                    return true;
                return false;
            }
            case "-y": {
                // Pyramid pointing down
                const normalizedFallOff = (this.height - 1 - ry) * this.fallOff;
                const minX = normalizedFallOff;
                const minZ = normalizedFallOff;
                const maxX = this.width - normalizedFallOff;
                const maxZ = this.depth - normalizedFallOff;
                if (rx >= minX && rz >= minZ && rx < maxX && rz < maxZ)
                    return true;
                return false;
            }
            case "+x": {
                // Pyramid pointing right
                return true;
            }
            case "-x": {
                // Pyramid pointing left
                return true;
            }
            case "+z": {
                // Pyramid pointing forward
                return true;
            }
            case "-z": {
                // Pyramid pointing backward
                return true;
            }
            default:
                return false;
        }
    }
    clone() {
        const newTemplate = new PyramidVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: "pyramid-shape",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            fallOff: this._fallOff,
            direction: this._direction,
            width: this._width,
            height: this._height,
            depth: this._depth,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this._width = data.width;
        this._height = data.height;
        this._depth = data.depth;
        this._direction = data.direction;
        this._fallOff = data.fallOff;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/SphereVoxelShapeSelection.js"
/*!*****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/SphereVoxelShapeSelection.js ***!
  \*****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SphereVoxelShapeSelection: () => (/* binding */ SphereVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class SphereVoxelShapeSelection {
    static Type = "sphere-shape";
    static CreateNew(data) {
        return {
            type: SphereVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            radius: data.radius || 2,
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _radius = 1;
    get radius() {
        return this._radius;
    }
    set radius(radius) {
        this._radius = radius;
        this._updateBounds();
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._radius * 2 + 1, this._radius * 2 + 1, this._radius * 2 + 1));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        const cx = Math.floor(this.bounds.size.x / 2);
        const cy = Math.floor(this.bounds.size.y / 2);
        const cz = Math.floor(this.bounds.size.z / 2);
        const normX = (rx - cx) / this.radius;
        const normY = (ry - cy) / this.radius;
        const normZ = (rz - cz) / this.radius;
        const distance = Math.sqrt(normX * normX + normY * normY + normZ * normZ);
        return distance <= 1;
    }
    clone() {
        const newTemplate = new SphereVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: "sphere-shape",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            radius: this._radius,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this.radius = data.radius;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/Selections/TorusVoxelShapeSelection.js"
/*!****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/Selections/TorusVoxelShapeSelection.js ***!
  \****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TorusVoxelShapeSelection: () => (/* binding */ TorusVoxelShapeSelection)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");


class TorusVoxelShapeSelection {
    static Type = "torus-shape";
    static CreateNew(data) {
        return {
            type: TorusVoxelShapeSelection.Type,
            origin: data.origin || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            bounds: data.bounds || _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
            width: data.width || 1,
            height: data.height || 1,
            depth: data.depth || 1,
        };
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
    bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_1__.BoundingBox();
    _width = 1;
    get width() {
        return this._width;
    }
    set width(width) {
        this._width = width;
        this._updateBounds();
    }
    _height = 1;
    get height() {
        return this._height;
    }
    set height(height) {
        this._height = height;
        this._updateBounds();
    }
    _depth = 1;
    get depth() {
        return this._depth;
    }
    set depth(depth) {
        this._depth = depth;
        this._updateBounds();
    }
    _updateBounds() {
        this.bounds.setSize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(this._width, this._height, this._depth));
    }
    isSelected(x, y, z) {
        let rx = x - this.origin.x;
        let ry = y - this.origin.y;
        let rz = z - this.origin.z;
        if (!this.bounds.intersectsXYZ(rx + 0.5, ry + 0.5, rz + 0.5))
            return false;
        return true;
    }
    clone() {
        const newTemplate = new TorusVoxelShapeSelection();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: "torus-shape",
            origin: { ...this.origin },
            bounds: { ...this.bounds.size },
            width: this._width,
            height: this._height,
            depth: this._depth,
        };
    }
    fromJSON(data) {
        this.origin.x = data.origin.x;
        this.origin.y = data.origin.y;
        this.origin.z = data.origin.z;
        this._width = data.width;
        this._height = data.height;
        this._depth = data.depth;
        this._updateBounds();
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/Shapes/VoxelShapeTemplate.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Shapes/VoxelShapeTemplate.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelShapeTemplate: () => (/* binding */ VoxelShapeTemplate)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Voxels__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/math/Geometry/Bounds/BoundingBox */ "../../libs/amodx/math/dist/Geometry/Bounds/BoundingBox.js");
/* harmony import */ var _Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Selections/BoxVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/BoxVoxelShapeSelection.js");




class VoxelShapeTemplate {
    static Register;
    static CreateNew(data) {
        return {
            type: "shape",
            bounds: data.bounds ||
                data.shapeSelection?.bounds || { x: 1, y: 1, z: 1 },
            fillMode: data.fillMode || "full",
            fillVoxel: data.fillVoxel || _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create(),
            faceVoxel: data.faceVoxel || _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create(),
            edgeVoxel: data.edgeVoxel || _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create(),
            pointVoxel: data.pointVoxel || _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create(),
            shapeSelection: data.shapeSelection || _Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_3__.BoxVoxelShapeSelection.CreateNew({}),
        };
    }
    index = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Flat3DIndex.GetXZYOrder();
    bounds;
    fillMode;
    fillVoxel;
    faceVoxel;
    edgeVoxel;
    pointVoxel;
    _fillVoxel;
    _faceVoxel;
    _edgeVoxel;
    _pointVoxel;
    shapeSelection;
    constructor(data) {
        if (data)
            this.fromJSON(data);
    }
    inBounds(x, y, z) {
        return this.bounds.intersectsXYZ(x + 0.5, y + 0.5, z + 0.5);
    }
    setVoxels(fill, face, edge, point) {
        this.fillVoxel = fill;
        this.faceVoxel = face || fill;
        this.edgeVoxel = edge || fill;
        this.pointVoxel = point || fill;
        this._fillVoxel = _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(this.fillVoxel);
        this._faceVoxel = _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(this.faceVoxel);
        this._edgeVoxel = _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(this.edgeVoxel);
        this._pointVoxel = _Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(this.pointVoxel);
    }
    getIndex(x, y, z) {
        return this.index.getIndexXYZ(x, y, z);
    }
    isIncluded(index) {
        const [x, y, z] = this.index.getXYZ(index);
        return this.shapeSelection.isSelected(x + this.shapeSelection.origin.x, y + this.shapeSelection.origin.y, z + this.shapeSelection.origin.z);
    }
    isAir(index) {
        if (!this.isIncluded(index))
            return true;
        return this.getId(index) === 0;
    }
    getId(index) {
        if (!this.isIncluded(index))
            return 0;
        const id = this._fillVoxel[0];
        if (this.fillMode == "full")
            return id;
        return id;
    }
    getLight(index) {
        if (!this.isIncluded(index))
            return 0;
        const light = this._fillVoxel[1];
        if (this.fillMode == "full")
            return light;
        return light;
    }
    getLevel(index) {
        if (!this.isIncluded(index))
            return 0;
        const level = this._fillVoxel[2];
        if (this.fillMode == "full")
            return level;
        return level;
    }
    getSecondary(index) {
        if (!this.isIncluded(index))
            return 0;
        const secondary = this._fillVoxel[3];
        if (this.fillMode == "full")
            return secondary;
        return secondary;
    }
    getRaw(index, rawRef = [0, 0, 0, 0]) {
        if (!this.isIncluded(index)) {
            rawRef[0] = 0;
            rawRef[1] = 0;
            rawRef[2] = 0;
            rawRef[3] = 0;
            return rawRef;
        }
        rawRef[0] = this.getId(index);
        rawRef[1] = this.getLight(index);
        rawRef[2] = this.getLevel(index);
        rawRef[3] = this.getSecondary(index);
        return rawRef;
    }
    clone() {
        const newTemplate = new VoxelShapeTemplate();
        newTemplate.fromJSON(this.toJSON());
        return newTemplate;
    }
    toJSON() {
        return {
            type: "shape",
            bounds: { ...this.bounds.size },
            fillMode: this.fillMode,
            fillVoxel: { ...this.fillVoxel },
            faceVoxel: { ...this.faceVoxel },
            edgeVoxel: { ...this.edgeVoxel },
            pointVoxel: { ...this.pointVoxel },
            shapeSelection: this.shapeSelection.toJSON(),
        };
    }
    fromJSON(data) {
        this.fillMode = data.fillMode;
        this.bounds = new _amodx_math_Geometry_Bounds_BoundingBox__WEBPACK_IMPORTED_MODULE_2__.BoundingBox();
        this.shapeSelection = VoxelShapeTemplate.Register.createSelection(data.shapeSelection);
        this.bounds.setSize(this.shapeSelection.bounds.size);
        this.index.setBounds(this.bounds.size.x, this.bounds.size.y, this.bounds.size.z);
        this.setVoxels(data.fillVoxel, data.faceVoxel, data.edgeVoxel, data.pointVoxel);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Templates/VoxelTemplateRegister.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/VoxelTemplateRegister.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelTemplateRegister: () => (/* binding */ VoxelTemplateRegister)
/* harmony export */ });
/* harmony import */ var _Archive_ArchivedVoxelTemplate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Archive/ArchivedVoxelTemplate */ "../../packages/vlox/dist/Templates/Archive/ArchivedVoxelTemplate.js");
/* harmony import */ var _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Full/FullVoxelTemplate */ "../../packages/vlox/dist/Templates/Full/FullVoxelTemplate.js");
/* harmony import */ var _Selection_VoxelBFSSelection__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Selection/VoxelBFSSelection */ "../../packages/vlox/dist/Templates/Selection/VoxelBFSSelection.js");
/* harmony import */ var _Selection_VoxelBoundsSelection__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Selection/VoxelBoundsSelection */ "../../packages/vlox/dist/Templates/Selection/VoxelBoundsSelection.js");
/* harmony import */ var _Selection_VoxelPointSelection__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Selection/VoxelPointSelection */ "../../packages/vlox/dist/Templates/Selection/VoxelPointSelection.js");
/* harmony import */ var _Selection_VoxelSurfaceSelection__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Selection/VoxelSurfaceSelection */ "../../packages/vlox/dist/Templates/Selection/VoxelSurfaceSelection.js");
/* harmony import */ var _Selection_VoxelTemplateSelection__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Selection/VoxelTemplateSelection */ "../../packages/vlox/dist/Templates/Selection/VoxelTemplateSelection.js");
/* harmony import */ var _Shapes_Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Shapes/Selections/BoxVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/BoxVoxelShapeSelection.js");
/* harmony import */ var _Shapes_Selections_ConeVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Shapes/Selections/ConeVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/ConeVoxelShapeSelection.js");
/* harmony import */ var _Shapes_Selections_CylinderVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Shapes/Selections/CylinderVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/CylinderVoxelShapeSelection.js");
/* harmony import */ var _Shapes_Selections_OctahedronVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Shapes/Selections/OctahedronVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/OctahedronVoxelShapeSelection.js");
/* harmony import */ var _Shapes_Selections_PyramidVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./Shapes/Selections/PyramidVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/PyramidVoxelShapeSelection.js");
/* harmony import */ var _Shapes_Selections_SphereVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./Shapes/Selections/SphereVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/SphereVoxelShapeSelection.js");
/* harmony import */ var _Shapes_Selections_EllipsoidVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./Shapes/Selections/EllipsoidVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/EllipsoidVoxelShapeSelection.js");
/* harmony import */ var _Shapes_Selections_TorusVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./Shapes/Selections/TorusVoxelShapeSelection */ "../../packages/vlox/dist/Templates/Shapes/Selections/TorusVoxelShapeSelection.js");
/* harmony import */ var _Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./Shapes/VoxelShapeTemplate */ "../../packages/vlox/dist/Templates/Shapes/VoxelShapeTemplate.js");
















class VoxelTemplateRegister {
    static _templates = new Map();
    static _selections = new Map();
    static register(id, constructor) {
        this._templates.set(id, constructor);
    }
    static create(data) {
        const TemplateClass = this._templates.get(data.type);
        if (!TemplateClass)
            throw new Error(`Voxel template with type id [${data.type}] does not exist`);
        return new TemplateClass(data);
    }
    static registerSelection(id, constructor) {
        this._selections.set(id, constructor);
    }
    static createSelection(data) {
        const SelectionClass = this._selections.get(data.type);
        if (!SelectionClass)
            throw new Error(`Voxel template with type id [${data.type}] does not exist`);
        const selection = new SelectionClass();
        selection.fromJSON(data);
        return selection;
    }
}
//templates
VoxelTemplateRegister.register("full", _Full_FullVoxelTemplate__WEBPACK_IMPORTED_MODULE_1__.FullVoxelTemplate);
VoxelTemplateRegister.register("archived", _Archive_ArchivedVoxelTemplate__WEBPACK_IMPORTED_MODULE_0__.ArchivedVoxelTemplate);
VoxelTemplateRegister.register("shape", _Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_15__.VoxelShapeTemplate);
_Shapes_VoxelShapeTemplate__WEBPACK_IMPORTED_MODULE_15__.VoxelShapeTemplate.Register = VoxelTemplateRegister;
//selections
VoxelTemplateRegister.registerSelection("point", _Selection_VoxelPointSelection__WEBPACK_IMPORTED_MODULE_4__.VoxelPointSelection);
VoxelTemplateRegister.registerSelection("bounds", _Selection_VoxelBoundsSelection__WEBPACK_IMPORTED_MODULE_3__.VoxelBoundsSelection);
VoxelTemplateRegister.registerSelection("bfs", _Selection_VoxelBFSSelection__WEBPACK_IMPORTED_MODULE_2__.VoxelBFSSelection);
VoxelTemplateRegister.registerSelection("surface", _Selection_VoxelSurfaceSelection__WEBPACK_IMPORTED_MODULE_5__.VoxelSurfaceSelection);
VoxelTemplateRegister.registerSelection("template", _Selection_VoxelTemplateSelection__WEBPACK_IMPORTED_MODULE_6__.VoxelTemplateSelection);
_Selection_VoxelTemplateSelection__WEBPACK_IMPORTED_MODULE_6__.VoxelTemplateSelection.Register = VoxelTemplateRegister;
VoxelTemplateRegister.registerSelection("box-shape", _Shapes_Selections_BoxVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_7__.BoxVoxelShapeSelection);
VoxelTemplateRegister.registerSelection("sphere-shape", _Shapes_Selections_SphereVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_12__.SphereVoxelShapeSelection);
VoxelTemplateRegister.registerSelection("ellipsoid-shape", _Shapes_Selections_EllipsoidVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_13__.EllipsoidVoxelShapeSelection);
VoxelTemplateRegister.registerSelection("pyramid-shape", _Shapes_Selections_PyramidVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_11__.PyramidVoxelShapeSelection);
VoxelTemplateRegister.registerSelection("cylinder-shape", _Shapes_Selections_CylinderVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_9__.CylinderVoxelShapeSelection);
VoxelTemplateRegister.registerSelection("cone-shape", _Shapes_Selections_ConeVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_8__.ConeVoxelShapeSelection);
VoxelTemplateRegister.registerSelection("octahedron-shape", _Shapes_Selections_OctahedronVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_10__.OctahedronVoxelShapeSelection);
VoxelTemplateRegister.registerSelection("torus-shape", _Shapes_Selections_TorusVoxelShapeSelection__WEBPACK_IMPORTED_MODULE_14__.TorusVoxelShapeSelection);


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.js"
/*!******************************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.js ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryBuffer: () => (/* binding */ BinaryBuffer)
/* harmony export */ });
/* harmony import */ var _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryBuffer.types */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js");
/* harmony import */ var _Functions_BinaryBufferConvert__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Functions/BinaryBufferConvert */ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferConvert.js");
/* harmony import */ var _Functions_BinaryBufferJSON__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Functions/BinaryBufferJSON */ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferJSON.js");
/* harmony import */ var _Functions_BinaryBufferRead__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Functions/BinaryBufferRead */ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferRead.js");
/* harmony import */ var _Functions_BinaryBufferToTypedArray__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Functions/BinaryBufferToTypedArray */ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferToTypedArray.js");





class BinaryBuffer {
    static Constants = _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants;
    static Compare(buffer1, buffer2) {
        if (buffer1.format != buffer2.format)
            return false;
        if (buffer1.byteLength != buffer2.byteLength)
            return false;
        if (typeof buffer1.buffer == "number" && buffer1.buffer == buffer2.buffer)
            return true;
        if (typeof buffer1.buffer == "number" || typeof buffer2.buffer == "number")
            return false;
        if (buffer1.buffer.byteLength != buffer2.buffer.byteLength)
            return false;
        const view1 = new Uint8Array(buffer1.buffer);
        const view2 = new Uint8Array(buffer2.buffer);
        let i = view1.length;
        while (i--) {
            if (view1[i] != view2[i])
                return false;
        }
        return true;
    }
    static ToJSON = _Functions_BinaryBufferJSON__WEBPACK_IMPORTED_MODULE_2__.BinaryBufferToJSON;
    static FromJSON = _Functions_BinaryBufferJSON__WEBPACK_IMPORTED_MODULE_2__.BinaryBufferFromJSON;
    static ToTypedArray = _Functions_BinaryBufferToTypedArray__WEBPACK_IMPORTED_MODULE_4__["default"];
    static ReadBufferAtIndex = _Functions_BinaryBufferRead__WEBPACK_IMPORTED_MODULE_3__.ReadBufferAtIndex;
    static SetBufferAtIndex = _Functions_BinaryBufferRead__WEBPACK_IMPORTED_MODULE_3__.SetBufferAtIndex;
    static DetermineSubByteArray = _Functions_BinaryBufferConvert__WEBPACK_IMPORTED_MODULE_1__.DetermineSubByteArrayForBinaryBuffer;
    static GetConvertedBufferSize = _Functions_BinaryBufferConvert__WEBPACK_IMPORTED_MODULE_1__.GetConvertedBinaryBufferSize;
    static GetIndexLength = _Functions_BinaryBufferConvert__WEBPACK_IMPORTED_MODULE_1__.GetBinaryBufferIndexLength;
    static Convert = _Functions_BinaryBufferConvert__WEBPACK_IMPORTED_MODULE_1__.ConvertBinaryBuffer;
    static Create(data) {
        const bufferData = {
            buffer: 0,
            byteLength: 0,
            format: _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8,
            ...data,
        };
        if (!bufferData.byteLength && typeof bufferData.buffer !== "number") {
            bufferData.byteLength = bufferData.buffer.byteLength;
        }
        return bufferData;
    }
    bufferView;
    constructor(data) {
        this.buffer = data.buffer;
        this.format = data.format;
        if (typeof this.buffer !== "number") {
            if (this.format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16) {
                this.bufferView = new Uint16Array(this.buffer);
            }
            else {
                this.bufferView = new Uint8Array(this.buffer);
            }
        }
        else {
            this.isValue = true;
        }
    }
    isValue = false;
    getValue(index) {
        if (this.isValue)
            return this.buffer;
        return (0,_Functions_BinaryBufferRead__WEBPACK_IMPORTED_MODULE_3__.ReadBufferAtIndex)(this.bufferView, this.format, index);
    }
    toJSON() {
        return {
            buffer: this.buffer,
            length: this.byteLength,
            type: this.format,
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryBufferCompresedTypes: () => (/* binding */ BinaryBufferCompresedTypes),
/* harmony export */   BinaryBufferConstants: () => (/* binding */ BinaryBufferConstants),
/* harmony export */   BinaryBufferFormat: () => (/* binding */ BinaryBufferFormat)
/* harmony export */ });
var BinaryBufferFormat;
(function (BinaryBufferFormat) {
    BinaryBufferFormat["BitArray"] = "bit";
    BinaryBufferFormat["HalfNibbleArray"] = "half-nibble";
    BinaryBufferFormat["NibbleArray"] = "nibble";
    BinaryBufferFormat["Buffer"] = "buffer";
    BinaryBufferFormat["Uint8"] = "uint8";
    BinaryBufferFormat["Uint16"] = "uint16";
    BinaryBufferFormat["Uint32"] = "uint32";
    BinaryBufferFormat["Int8"] = "int8";
    BinaryBufferFormat["Int16"] = "int16";
    BinaryBufferFormat["Int32"] = "int32";
    BinaryBufferFormat["Float32"] = "float32";
    BinaryBufferFormat["Float64"] = "float64";
})(BinaryBufferFormat || (BinaryBufferFormat = {}));
var BinaryBufferCompresedTypes;
(function (BinaryBufferCompresedTypes) {
    BinaryBufferCompresedTypes["Gzip"] = "gzip";
    BinaryBufferCompresedTypes["Deflate"] = "deflate";
    BinaryBufferCompresedTypes["DeflateRaw"] = "deflate-raw";
})(BinaryBufferCompresedTypes || (BinaryBufferCompresedTypes = {}));
var BinaryBufferConstants;
(function (BinaryBufferConstants) {
    BinaryBufferConstants[BinaryBufferConstants["ByteArrayMax"] = 256] = "ByteArrayMax";
    BinaryBufferConstants[BinaryBufferConstants["NibbleArrayMax"] = 16] = "NibbleArrayMax";
    BinaryBufferConstants[BinaryBufferConstants["HalfNibbleArrayMax"] = 4] = "HalfNibbleArrayMax";
    BinaryBufferConstants[BinaryBufferConstants["BitArrayMax"] = 2] = "BitArrayMax";
})(BinaryBufferConstants || (BinaryBufferConstants = {}));


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferConvert.js"
/*!***********************************************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferConvert.js ***!
  \***********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConvertBinaryBuffer: () => (/* binding */ ConvertBinaryBuffer),
/* harmony export */   DetermineSubByteArrayForBinaryBuffer: () => (/* binding */ DetermineSubByteArrayForBinaryBuffer),
/* harmony export */   GetBinaryBufferIndexLength: () => (/* binding */ GetBinaryBufferIndexLength),
/* harmony export */   GetConvertedBinaryBufferSize: () => (/* binding */ GetConvertedBinaryBufferSize)
/* harmony export */ });
/* harmony import */ var _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../BinaryBuffer.types */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js");
/* harmony import */ var _BinaryBufferRead__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BinaryBufferRead */ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferRead.js");


function DetermineSubByteArrayForBinaryBuffer(paletteSize) {
    if (paletteSize == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants.BitArrayMax)
        return _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.BitArray;
    if (paletteSize > _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants.BitArrayMax &&
        paletteSize <= _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants.HalfNibbleArrayMax)
        return _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.HalfNibbleArray;
    if (paletteSize > _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants.HalfNibbleArrayMax &&
        paletteSize <= _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants.NibbleArrayMax)
        return _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray;
    if (paletteSize > _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants.NibbleArrayMax &&
        paletteSize <= _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferConstants.ByteArrayMax)
        return _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8;
    return null;
}
function CreateBufferForType(type, length) {
    if (type == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16)
        return new Uint16Array(length);
    return new Uint8Array(length);
}
function GetConvertedBinaryBufferSize(source, format) {
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16 || format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8)
        return source.length;
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.BitArray)
        return source.length / 8;
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.HalfNibbleArray)
        return source.length / 4;
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray)
        return source.length / 2;
    return source.length;
}
function GetBinaryBufferIndexLength(source, format) {
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16 || format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8)
        return source.length;
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.BitArray)
        return source.length * 8;
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.HalfNibbleArray)
        return source.length * 4;
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray)
        return source.length * 2;
    return source.length;
}
function ConvertBinaryBuffer(source, sourceType, destinationType) {
    if (sourceType == destinationType ||
        (sourceType == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16 &&
            destinationType == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8) ||
        (sourceType == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8 &&
            destinationType == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16)) {
        const destination = CreateBufferForType(destinationType, GetConvertedBinaryBufferSize(source, destinationType));
        destination.set(source);
        return destination;
    }
    const length = GetBinaryBufferIndexLength(source, sourceType);
    const destination = CreateBufferForType(destinationType, GetConvertedBinaryBufferSize(source, destinationType));
    for (let i = 0; i < length; i++) {
        (0,_BinaryBufferRead__WEBPACK_IMPORTED_MODULE_1__.SetBufferAtIndex)(destination, destinationType, i, (0,_BinaryBufferRead__WEBPACK_IMPORTED_MODULE_1__.ReadBufferAtIndex)(source, sourceType, i));
    }
    return destination;
}


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferJSON.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferJSON.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryBufferFromJSON: () => (/* binding */ BinaryBufferFromJSON),
/* harmony export */   BinaryBufferToJSON: () => (/* binding */ BinaryBufferToJSON)
/* harmony export */ });
/* harmony import */ var _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../BinaryBuffer.types */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js");

async function BinaryBufferFromJSON(data) {
    let raw;
    if (data.base64) {
        let binary = atob(data.base64);
        raw = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            raw[i] = binary.charCodeAt(i);
        }
        if (data.compression) {
            const ds = new DecompressionStream(data.compression);
            const writer = ds.writable.getWriter();
            writer.write(raw);
            writer.close();
            const decompressed = await new Response(ds.readable).arrayBuffer();
            raw = new Uint8Array(decompressed);
        }
    }
    else if (typeof data.value == "number") {
        raw = data.value;
    }
    else {
        throw new Error(`Error converting binary buffer json. `);
    }
    return {
        format: data.format,
        byteLength: data.byteLength,
        buffer: typeof raw === "number" ? raw : raw.buffer,
    };
}
async function BinaryBufferToJSON(data, compression) {
    if (typeof data.buffer === "number") {
        return {
            format: data.format,
            byteLength: data.byteLength,
            value: data.buffer,
        };
    }
    const input = new Uint8Array(data.buffer);
    let bufferToEncode = input;
    if (compression) {
        compression =
            typeof compression == "boolean"
                ? _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferCompresedTypes.Gzip
                : compression;
        const cs = new CompressionStream(compression);
        const writer = cs.writable.getWriter();
        writer.write(input);
        writer.close();
        const compressedBuffer = await new Response(cs.readable).arrayBuffer();
        bufferToEncode = new Uint8Array(compressedBuffer);
    }
    let binary = "";
    for (let i = 0; i < bufferToEncode.length; i++) {
        binary += String.fromCharCode(bufferToEncode[i]);
    }
    const base64 = btoa(binary);
    return {
        format: data.format,
        byteLength: data.byteLength,
        base64: base64,
        ...(compression ? { compression } : {}),
    };
}


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferRead.js"
/*!********************************************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferRead.js ***!
  \********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReadBufferAtIndex: () => (/* binding */ ReadBufferAtIndex),
/* harmony export */   SetBufferAtIndex: () => (/* binding */ SetBufferAtIndex)
/* harmony export */ });
/* harmony import */ var _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../BinaryBuffer.types */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js");
/* harmony import */ var _Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Binary/BinaryArrays */ "../../packages/vlox/dist/Util/Binary/BinaryArrays.js");


function ReadBufferAtIndex(source, format, index) {
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16 || format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8)
        return source[index];
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.BitArray)
        return (0,_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__.getBitArrayIndex)(source, index);
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray)
        return (0,_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__.getNibbleArrayIndex)(source, index);
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.HalfNibbleArray)
        return (0,_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__.getHalfNibbleArrayIndex)(source, index);
    return source[index];
}
function SetBufferAtIndex(source, format, index, value) {
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16 ||
        format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8) {
        return (source[index] = value);
    }
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.BitArray)
        return (0,_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__.setBitArrayIndex)(source, index, value);
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray)
        return (0,_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__.setNibbleArrayIndex)(source, index, value);
    if (format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.HalfNibbleArray)
        return (0,_Binary_BinaryArrays__WEBPACK_IMPORTED_MODULE_1__.setHalfNibbleArrayIndex)(source, index, value);
    return source[index];
}


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferToTypedArray.js"
/*!****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryBuffer/Functions/BinaryBufferToTypedArray.js ***!
  \****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ BinaryBufferToTypedArray)
/* harmony export */ });
/* harmony import */ var _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../BinaryBuffer.types */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js");

function BinaryBufferToTypedArray(buffer) {
    if (buffer.format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint16) {
        if (typeof buffer.buffer == "number") {
            const array = new Uint16Array(buffer.byteLength);
            array.fill(buffer.buffer);
            return array;
        }
        return new Uint16Array(buffer.buffer);
    }
    if (buffer.format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.Uint8) {
        if (typeof buffer.buffer == "number") {
            const array = new Uint8Array(buffer.byteLength);
            array.fill(buffer.buffer);
            return array;
        }
        return new Uint8Array(buffer.buffer);
    }
    if (buffer.format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.NibbleArray) {
        if (typeof buffer.buffer == "number") {
            const array = new Uint8Array(buffer.byteLength / 2);
            array.fill(buffer.buffer);
            return array;
        }
        return new Uint8Array(buffer.buffer);
    }
    if (buffer.format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.HalfNibbleArray) {
        if (typeof buffer.buffer == "number") {
            const array = new Uint8Array(buffer.byteLength / 4);
            array.fill(buffer.buffer);
            return array;
        }
        return new Uint8Array(buffer.buffer);
    }
    if (buffer.format == _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_0__.BinaryBufferFormat.BitArray) {
        if (typeof buffer.buffer == "number") {
            const array = new Uint8Array(buffer.byteLength / 8);
            array.fill(buffer.buffer);
            return array;
        }
        return new Uint8Array(buffer.buffer);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Util/BinaryBuffer/index.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/Util/BinaryBuffer/index.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryBuffer: () => (/* reexport safe */ _BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__.BinaryBuffer),
/* harmony export */   BinaryBufferCompresedTypes: () => (/* reexport safe */ _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferCompresedTypes),
/* harmony export */   BinaryBufferConstants: () => (/* reexport safe */ _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferConstants),
/* harmony export */   BinaryBufferFormat: () => (/* reexport safe */ _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_1__.BinaryBufferFormat)
/* harmony export */ });
/* harmony import */ var _BinaryBuffer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryBuffer */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.js");
/* harmony import */ var _BinaryBuffer_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BinaryBuffer.types */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.types.js");




/***/ },

/***/ "../../packages/vlox/dist/Util/NumberPalette.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Util/NumberPalette.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NumberPalette: () => (/* binding */ NumberPalette)
/* harmony export */ });
class NumberPalette {
    _count = 0;
    //map id to value
    _palette = [];
    //map value to id
    _map = {};
    get size() {
        return this._count;
    }
    constructor(inital) {
        if (inital) {
            let length = inital.length;
            for (let i = 0; i < length; i++) {
                this.register(inital[i]);
            }
        }
    }
    register(value) {
        const id = this._count;
        this._palette[id] = value;
        this._map[value] = id;
        this._count++;
        return id;
    }
    get() {
        return this._palette;
    }
    getMap() {
        return this._map;
    }
    isRegistered(id) {
        return this._map[id] !== undefined;
    }
    getId(value) {
        return this._map[value];
    }
    getValue(id) {
        return this._palette[id];
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArchiveReader.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/Voxels/Archive/VoxelPaletteArchiveReader.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelPaletteArchiveReader: () => (/* binding */ VoxelPaletteArchiveReader)
/* harmony export */ });
/* harmony import */ var _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");
/* harmony import */ var _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../State/Schema/BinarySchema */ "../../packages/vlox/dist/Voxels/State/Schema/BinarySchema.js");
/* harmony import */ var _Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/BinaryBuffer/BinaryBuffer */ "../../packages/vlox/dist/Util/BinaryBuffer/BinaryBuffer.js");



class VoxelPaletteArchiveReader {
    temp = ["", 0, 0];
    voxelPalette;
    _voxels = [];
    _voxelStateSchema = new Map();
    _stateSchemas = new Map();
    _modSchema = new Map();
    constructor(palettes) {
        this._voxels = palettes.voxels;
        for (const key in palettes.stateSchemas) {
            const nodes = palettes.stateSchemas[key];
            this._stateSchemas.set(key, new _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__.BinarySchema(nodes));
        }
        for (let i = 0; i < this._voxels.length; i++) {
            const voxel = this._voxels[i];
            if (voxel.modSchema) {
                const binarySchema = new _State_Schema_BinarySchema__WEBPACK_IMPORTED_MODULE_1__.BinarySchema(voxel.modSchema);
                this._modSchema.set(voxel.id, binarySchema);
            }
            if (voxel.stateSchemaId && this._stateSchemas.has(voxel.stateSchemaId)) {
                this._voxelStateSchema.set(voxel.id, this._stateSchemas.get(voxel.stateSchemaId));
            }
        }
        this.voxelPalette = _Util_BinaryBuffer_BinaryBuffer__WEBPACK_IMPORTED_MODULE_2__.BinaryBuffer.ToTypedArray(palettes.voxelPalette);
    }
    getVoxelData(id) {
        const temp = this.temp;
        const index = id * 3;
        const voxelId = this._voxels[this.voxelPalette[index]]?.id;
        temp[0] = voxelId;
        temp[1] = 0;
        temp[2] = 0;
        if (temp[0] == "dve_air") {
            return temp;
        }
        const currentStateSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_0__.VoxelSchemas.getStateSchema(voxelId);
        if (this._voxelStateSchema.has(voxelId)) {
            const stateSchema = this._voxelStateSchema.get(voxelId);
            const stateValue = this.voxelPalette[index + 1];
            stateSchema.startEncoding(stateValue);
            currentStateSchema.startEncoding(0);
            for (const node of stateSchema.nodes) {
                if (node.valuePalette) {
                    currentStateSchema.setValue(node.name, stateSchema.getValue(node.name));
                }
                else {
                    currentStateSchema.setNumber(node.name, stateSchema.getNumber(node.name));
                }
            }
            temp[1] = currentStateSchema.getEncoded();
        }
        const currentModSchema = _State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_0__.VoxelSchemas.mod.get(voxelId);
        if (this._modSchema.has(voxelId)) {
            const modSchema = this._modSchema.get(voxelId);
            const modValue = this.voxelPalette[index + 2];
            modSchema.startEncoding(modValue);
            currentModSchema.startEncoding(0);
            for (const node of modSchema.nodes) {
                if (node.valuePalette) {
                    currentModSchema.setValue(node.name, modSchema.getValue(node.name));
                }
                else {
                    currentModSchema.setNumber(node.name, modSchema.getNumber(node.name));
                }
            }
            temp[2] = currentModSchema.getEncoded();
        }
        return temp;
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
        return new PaintVoxelData(data.id, data.name, data.state, data.stateString, data.mod, data.modString, data.level, data.levelState, data.secondaryVoxelId, data.secondaryName, data.secondaryMod, data.secondaryModString, data.secondaryState, data.secondaryStateString);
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
        paintData.levelState = _Cursor_VoxelLevelReader__WEBPACK_IMPORTED_MODULE_1__.VoxelLevelReader.getLevelState(data[2]);
        return paintData;
    }
    /**Transforms the voxel data into numeric voxel data */
    static ToRaw(data, light = 0) {
        let stringId = data.id
            ? data.id
            : data.name
                ? _Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelNametoIdMap.get(data.name)
                : "dve_air";
        let secondaryStringId = data.secondaryVoxelId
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
        let secondaryStringId = data.secondaryVoxelId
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
//# sourceMappingURL=packages_vlox_dist_Templates_VoxelTemplateRegister_js.bundle.js.map