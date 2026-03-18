"use strict";
(self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || []).push([["packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Math_UtilFunc-9b8692"],{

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

/***/ "../../packages/vlox/dist/Math/Indexing.js"
/*!*************************************************!*\
  !*** ../../packages/vlox/dist/Math/Indexing.js ***!
  \*************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CubeHashVec3: () => (/* binding */ CubeHashVec3),
/* harmony export */   CubeHashVec3Array: () => (/* binding */ CubeHashVec3Array),
/* harmony export */   GetXYZOrderArrayIndex: () => (/* binding */ GetXYZOrderArrayIndex),
/* harmony export */   GetXYZOrderArrayPositionVec3: () => (/* binding */ GetXYZOrderArrayPositionVec3),
/* harmony export */   GetXYZOrderArrayPositionVec3Array: () => (/* binding */ GetXYZOrderArrayPositionVec3Array),
/* harmony export */   GetXZYOrderArrayIndex: () => (/* binding */ GetXZYOrderArrayIndex),
/* harmony export */   GetXZYOrderArrayPositionVec3: () => (/* binding */ GetXZYOrderArrayPositionVec3),
/* harmony export */   GetXZYOrderArrayPositionVec3Array: () => (/* binding */ GetXZYOrderArrayPositionVec3Array),
/* harmony export */   GetYXZOrderArrayIndex: () => (/* binding */ GetYXZOrderArrayIndex),
/* harmony export */   GetYXZOrderArrayPositionVec3: () => (/* binding */ GetYXZOrderArrayPositionVec3),
/* harmony export */   GetYXZOrderArrayPositionVec3Array: () => (/* binding */ GetYXZOrderArrayPositionVec3Array)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

function CubeHashVec3Array(positionX, positionY, positionZ, xPower2, yPower2, zPower2, positionRef = [0, 0, 0]) {
    positionRef[0] = (positionX >> xPower2) << xPower2;
    positionRef[1] = (positionY >> yPower2) << yPower2;
    positionRef[2] = (positionZ >> zPower2) << zPower2;
    return positionRef;
}
function CubeHashVec3(positionX, positionY, positionZ, xPower2, yPower2, zPower2, positionRef = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create()) {
    positionRef.x = (positionX >> xPower2) << xPower2;
    positionRef.y = (positionY >> yPower2) << yPower2;
    positionRef.z = (positionZ >> zPower2) << zPower2;
    return positionRef;
}
/**
 * YXZ order
 */
function GetYXZOrderArrayPositionVec3Array(index, boundsX, boundsY, boundsZ, positionRef = [0, 0, 0]) {
    positionRef[1] = Math.floor(index / (boundsX * boundsZ));
    positionRef[0] = Math.floor((index % (boundsX * boundsZ)) / boundsZ);
    positionRef[2] = index % boundsZ;
    return positionRef;
}
function GetYXZOrderArrayPositionVec3(index, boundsX, boundsY, boundsZ, positionRef = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create()) {
    positionRef.y = Math.floor(index / (boundsX * boundsZ));
    positionRef.x = Math.floor((index % (boundsX * boundsZ)) / boundsZ);
    positionRef.z = index % boundsZ;
    return positionRef;
}
function GetYXZOrderArrayIndex(positionX, positionY, positionZ, boundsX, boundsY, boundsZ) {
    return Math.floor(positionZ + boundsZ * (positionX + boundsX * positionY));
}
/**
 * XYZ order
 */
function GetXYZOrderArrayPositionVec3Array(index, boundsX, boundsY, boundsZ, positionRef = [0, 0, 0]) {
    positionRef[2] = index / (boundsX * boundsY);
    positionRef[1] = (index % (boundsX * boundsY)) / boundsX;
    positionRef[0] = index % boundsX;
    return positionRef;
}
function GetXYZOrderArrayPositionVec3(index, boundsX, boundsY, boundsZ, positionRef = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create()) {
    positionRef.z = index / (boundsX * boundsY);
    positionRef.y = (index % (boundsX * boundsY)) / boundsX;
    positionRef.x = index % boundsX;
    return positionRef;
}
function GetXYZOrderArrayIndex(positionX, positionY, positionZ, boundsX, boundsY, boundsZ) {
    return positionX + positionY * boundsX + positionZ * boundsX * boundsY;
}
function GetXZYOrderArrayPositionVec3Array(index, boundsX, boundsY, boundsZ, positionRef = [0, 0, 0]) {
    positionRef[1] = index / (boundsX * boundsY);
    positionRef[2] = (index % (boundsX * boundsY)) / boundsX;
    positionRef[0] = index % boundsX;
    return positionRef;
}
/**
 * XZY order
 */
function GetXZYOrderArrayPositionVec3(index, boundsX, boundsY, boundsZ, positionRef = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create()) {
    positionRef.y = index / (boundsX * boundsY);
    positionRef.z = (index % (boundsX * boundsY)) / boundsX;
    positionRef.x = index % boundsX;
    return positionRef;
}
function GetXZYOrderArrayIndex(positionX, positionY, positionZ, boundsX, boundsY, boundsZ) {
    return positionX + positionY * boundsX + positionZ * boundsX * boundsZ;
}


/***/ },

/***/ "../../packages/vlox/dist/Math/Location.js"
/*!*************************************************!*\
  !*** ../../packages/vlox/dist/Math/Location.js ***!
  \*************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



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

/***/ "../../packages/vlox/dist/Math/VoxelFaces.js"
/*!***************************************************!*\
  !*** ../../packages/vlox/dist/Math/VoxelFaces.js ***!
  \***************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompassDirectionVoxelFaceMap: () => (/* binding */ CompassDirectionVoxelFaceMap),
/* harmony export */   VoxelFaceCompassDirectionMap: () => (/* binding */ VoxelFaceCompassDirectionMap),
/* harmony export */   VoxelFaceDirections: () => (/* binding */ VoxelFaceDirections),
/* harmony export */   VoxelFaceNameArray: () => (/* binding */ VoxelFaceNameArray),
/* harmony export */   VoxelFaceNameDirectionsRecord: () => (/* binding */ VoxelFaceNameDirectionsRecord),
/* harmony export */   VoxelFaceNameMap: () => (/* binding */ VoxelFaceNameMap),
/* harmony export */   VoxelFaceNameOppoisteRecord: () => (/* binding */ VoxelFaceNameOppoisteRecord),
/* harmony export */   VoxelFaceNameRecord: () => (/* binding */ VoxelFaceNameRecord),
/* harmony export */   VoxelFaceOpositeDirectionMap: () => (/* binding */ VoxelFaceOpositeDirectionMap),
/* harmony export */   VoxelFacesArray: () => (/* binding */ VoxelFacesArray)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

const VoxelFaceNameArray = [
    "up",
    "down",
    "north",
    "south",
    "east",
    "west",
];
const VoxelFaceNameOppoisteRecord = {
    up: "down",
    down: "up",
    north: "south",
    south: "north",
    east: "west",
    west: "east",
};
const VoxelFaceNameDirectionsRecord = {
    up: [0, 1, 0],
    down: [0, -1, 0],
    north: [0, 0, 1],
    south: [0, 0, -1],
    east: [1, 0, 0],
    west: [-1, 0, 0],
};
const VoxelFacesArray = Object.freeze([
    0 /* VoxelFaces.Up */,
    1 /* VoxelFaces.Down */,
    2 /* VoxelFaces.North */,
    3 /* VoxelFaces.South */,
    4 /* VoxelFaces.East */,
    5 /* VoxelFaces.West */,
]);
const VoxelFaceDirections = Object.freeze([
    [0, 1, 0], // 0 = Up
    [0, -1, 0], // 1 = Down
    [0, 0, 1], // 2 = North
    [0, 0, -1], // 3 = South
    [1, 0, 0], // 4 = East
    [-1, 0, 0], // 5 = West
]);
const VoxelFaceOpositeDirectionMap = {
    [0 /* VoxelFaces.Up */]: 1 /* VoxelFaces.Down */,
    [1 /* VoxelFaces.Down */]: 0 /* VoxelFaces.Up */,
    [2 /* VoxelFaces.North */]: 3 /* VoxelFaces.South */,
    [3 /* VoxelFaces.South */]: 2 /* VoxelFaces.North */,
    [4 /* VoxelFaces.East */]: 5 /* VoxelFaces.West */,
    [5 /* VoxelFaces.West */]: 4 /* VoxelFaces.East */,
};
const VoxelFaceCompassDirectionMap = {
    [0 /* VoxelFaces.Up */]: _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.North,
    [1 /* VoxelFaces.Down */]: _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.South,
    [2 /* VoxelFaces.North */]: _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.North,
    [3 /* VoxelFaces.South */]: _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.South,
    [4 /* VoxelFaces.East */]: _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.East,
    [5 /* VoxelFaces.West */]: _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.West,
};
const CompassDirectionVoxelFaceMap = {
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.North]: 2 /* VoxelFaces.North */,
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.South]: 3 /* VoxelFaces.South */,
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.West]: 5 /* VoxelFaces.West */,
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.East]: 4 /* VoxelFaces.East */,
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.NorthEast]: 0 /* VoxelFaces.Up */,
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.NorthWest]: 0 /* VoxelFaces.Up */,
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.SouthEast]: 0 /* VoxelFaces.Up */,
    [_amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassDirections.SouthWest]: 0 /* VoxelFaces.Up */,
};
const VoxelFaceNameRecord = {
    up: 0 /* VoxelFaces.Up */,
    down: 1 /* VoxelFaces.Down */,
    north: 2 /* VoxelFaces.North */,
    south: 3 /* VoxelFaces.South */,
    east: 4 /* VoxelFaces.East */,
    west: 5 /* VoxelFaces.West */,
};
const VoxelFaceNameMap = {
    [0 /* VoxelFaces.Up */]: "up",
    [1 /* VoxelFaces.Down */]: "down",
    [2 /* VoxelFaces.North */]: "north",
    [3 /* VoxelFaces.South */]: "south",
    [4 /* VoxelFaces.East */]: "east",
    [5 /* VoxelFaces.West */]: "west",
};


/***/ },

/***/ "../../packages/vlox/dist/Math/index.js"
/*!**********************************************!*\
  !*** ../../packages/vlox/dist/Math/index.js ***!
  \**********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompassDirectionVoxelFaceMap: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.CompassDirectionVoxelFaceMap),
/* harmony export */   VoxelFaceCompassDirectionMap: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceCompassDirectionMap),
/* harmony export */   VoxelFaceDirections: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceDirections),
/* harmony export */   VoxelFaceNameArray: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceNameArray),
/* harmony export */   VoxelFaceNameDirectionsRecord: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceNameDirectionsRecord),
/* harmony export */   VoxelFaceNameMap: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceNameMap),
/* harmony export */   VoxelFaceNameOppoisteRecord: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceNameOppoisteRecord),
/* harmony export */   VoxelFaceNameRecord: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceNameRecord),
/* harmony export */   VoxelFaceOpositeDirectionMap: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceOpositeDirectionMap),
/* harmony export */   VoxelFacesArray: () => (/* reexport safe */ _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFacesArray)
/* harmony export */ });
/* harmony import */ var _VoxelFaces_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./VoxelFaces.js */ "../../packages/vlox/dist/Math/VoxelFaces.js");
/* harmony import */ var _Location_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Location.js */ "../../packages/vlox/dist/Math/Location.js");





/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Functions/GetBounds.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Functions/GetBounds.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GetBounds: () => (/* binding */ GetBounds)
/* harmony export */ });
function GetBounds(...vectors) {
    let minX = Infinity;
    let minY = Infinity;
    let minZ = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let maxZ = -Infinity;
    const EPSILON = 1e-4;
    for (let i = 0; i < vectors.length; i++) {
        const { x, y, z } = vectors[i];
        if (x < minX)
            minX = x;
        if (y < minY)
            minY = y;
        if (z < minZ)
            minZ = z;
        if (x > maxX)
            maxX = x;
        if (y > maxY)
            maxY = y;
        if (z > maxZ)
            maxZ = z;
    }
    if (maxX - minX < EPSILON) {
        minX -= EPSILON / 2;
        maxX += EPSILON / 2;
    }
    if (maxY - minY < EPSILON) {
        minY -= EPSILON / 2;
        maxY += EPSILON / 2;
    }
    if (maxZ - minZ < EPSILON) {
        minZ -= EPSILON / 2;
        maxZ += EPSILON / 2;
    }
    return [
        [minX, minY, minZ],
        [maxX, maxY, maxZ],
    ];
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Quad: () => (/* binding */ Quad)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./QuadVertexData */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/QuadVertexData.js");
/* harmony import */ var _Functions_GetBounds__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Functions/GetBounds */ "../../packages/vlox/dist/Mesher/Geometry/Functions/GetBounds.js");



class Quad {
    static FullUVs = Object.freeze([
        [1, 1],
        [0, 1],
        [0, 0],
        [1, 0],
    ]);
    static RotateUvs(uvs, rotation) {
        const rotationMatrix = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Matrix2x2Like.Rotation(rotation);
        const pivot = [0.5, 0.5];
        const rotatedUVs = [
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike.RotateAroundPivot(rotationMatrix, uvs[0], pivot),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike.RotateAroundPivot(rotationMatrix, uvs[1], pivot),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike.RotateAroundPivot(rotationMatrix, uvs[2], pivot),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike.RotateAroundPivot(rotationMatrix, uvs[3], pivot),
        ];
        return rotatedUVs;
    }
    static Create(positions, uvs, doubleSided) {
        return new Quad({ positions, uvs, doubleSided });
    }
    static RotateVertices90Degrees(vertices, times = 1) {
        while (times--) {
            vertices = [vertices[1], vertices[2], vertices[3], vertices[0]];
        }
        return vertices;
    }
    static GetNormalRightHanded(p1, p2, p3, p4) {
        const vectorA1 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
        const vectorA2 = [p3[0] - p1[0], p3[1] - p1[1], p3[2] - p1[2]];
        const normalA = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Cross(vectorA1, vectorA2));
        const vectorB1 = [p3[0] - p1[0], p3[1] - p1[1], p3[2] - p1[2]];
        const vectorB2 = [p4[0] - p1[0], p4[1] - p1[1], p4[2] - p1[2]];
        const normalB = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Cross(vectorB1, vectorB2));
        const n1 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize([
            (normalA[0] + normalB[0]) / 2,
            (normalA[1] + normalB[1]) / 2,
            (normalA[2] + normalB[2]) / 2,
        ]);
        const n2 = normalA;
        const n3 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize([
            (normalA[0] + normalB[0]) / 2,
            (normalA[1] + normalB[1]) / 2,
            (normalA[2] + normalB[2]) / 2,
        ]);
        const n4 = normalB;
        const normals = [n1, n2, n3, n4];
        for (let i = 0; i < normals.length; i++) {
            const n = normals[i];
            for (let j = 0; j < 3; j++) {
                if (Math.abs(n[j]) === 0)
                    n[j] = 0;
            }
        }
        return normals;
    }
    static GetNormalLeftHanded(p1, p2, p3, p4) {
        const vectorA1 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
        const vectorA2 = [p3[0] - p1[0], p3[1] - p1[1], p3[2] - p1[2]];
        // Reverse the cross product direction for left-handed system
        const normalA = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.MultiplyScalar(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Cross(vectorA1, vectorA2)), -1);
        const vectorB1 = [p3[0] - p1[0], p3[1] - p1[1], p3[2] - p1[2]];
        const vectorB2 = [p4[0] - p1[0], p4[1] - p1[1], p4[2] - p1[2]];
        // Reverse the cross product direction for left-handed system
        const normalB = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.MultiplyScalar(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Cross(vectorB1, vectorB2)), -1);
        const n1 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize([
            (normalA[0] + normalB[0]) / 2,
            (normalA[1] + normalB[1]) / 2,
            (normalA[2] + normalB[2]) / 2,
        ]);
        const n2 = normalA;
        const n3 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize([
            (normalA[0] + normalB[0]) / 2,
            (normalA[1] + normalB[1]) / 2,
            (normalA[2] + normalB[2]) / 2,
        ]);
        const n4 = normalB;
        const normals = [n1, n2, n3, n4];
        for (let i = 0; i < normals.length; i++) {
            const n = normals[i];
            for (let j = 0; j < 3; j++) {
                if (Math.abs(n[j]) === 0)
                    n[j] = 0;
            }
        }
        return normals;
    }
    static OrderQuadVertices(vertices, direction) {
        const projections = {
            north: (v) => [v[0], v[1]],
            south: (v) => [v[0], v[1]],
            east: (v) => [v[2], v[1]],
            west: (v) => [v[2], v[1]],
            up: (v) => [v[0], v[2]],
            down: (v) => [v[0], v[2]],
        };
        // Project vertices onto the 2D plane
        const projectedVertices = vertices.map((v) => projections[direction](v));
        // Calculate the center of the quad
        const center = [
            (projectedVertices[0][0] +
                projectedVertices[1][0] +
                projectedVertices[2][0] +
                projectedVertices[3][0]) /
                4,
            (projectedVertices[0][1] +
                projectedVertices[1][1] +
                projectedVertices[2][1] +
                projectedVertices[3][1]) /
                4,
        ];
        // Function to calculate the angle relative to the center
        const angleFromCenter = (v) => Math.atan2(v[1] - center[1], v[0] - center[0]);
        // Map vertices to their angles
        const verticesWithAngles = vertices.map((v, i) => ({
            vertex: v,
            angle: angleFromCenter(projectedVertices[i]),
        }));
        // Sort vertices by angle
        verticesWithAngles.sort((a, b) => a.angle - b.angle);
        // Return sorted vertices in the order of Top Right, Top Left, Bottom Left, Bottom Right
        return [
            verticesWithAngles[2].vertex,
            verticesWithAngles[3].vertex,
            verticesWithAngles[0].vertex,
            verticesWithAngles[1].vertex,
        ];
    }
    positions = new _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__.QuadVector3VertexData();
    normals = new _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__.QuadVector3VertexData();
    uvs = new _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__.QuadVector2VertexData();
    bounds = [
        [0, 0, 0],
        [0, 0, 0],
    ];
    doubleSided = false;
    constructor(data) {
        if (data.positions)
            this.setPositions(data.positions);
        if (data.uvs)
            this.setUVs(data.uvs);
        if (data.doubleSided)
            this.doubleSided = data.doubleSided;
    }
    setUVs([v1, v2, v3, v4]) {
        this.uvs.vertices[0].x = v1[0];
        this.uvs.vertices[0].y = v1[1];
        this.uvs.vertices[1].x = v2[0];
        this.uvs.vertices[1].y = v2[1];
        this.uvs.vertices[2].x = v3[0];
        this.uvs.vertices[2].y = v3[1];
        this.uvs.vertices[3].x = v4[0];
        this.uvs.vertices[3].y = v4[1];
        return this;
    }
    setPositions(positions) {
        const [n1, n2, n3, n4] = Quad.GetNormalLeftHanded(...positions);
        this.positions.set(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(positions[0]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(positions[1]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(positions[2]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(positions[3]));
        this.normals.set(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(n1), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(n2), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(n3), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(n4));
        this.bounds = (0,_Functions_GetBounds__WEBPACK_IMPORTED_MODULE_2__.GetBounds)(...this.positions);
        return this;
    }
    clone() {
        return Quad.Create(this.positions.toVec3Array(), this.uvs.toVec2Array());
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Primitives/QuadVertexData.js"
/*!*****************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Primitives/QuadVertexData.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   QuadScalarVertexData: () => (/* binding */ QuadScalarVertexData),
/* harmony export */   QuadVector2VertexData: () => (/* binding */ QuadVector2VertexData),
/* harmony export */   QuadVector3VertexData: () => (/* binding */ QuadVector3VertexData),
/* harmony export */   QuadVertexData: () => (/* binding */ QuadVertexData)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

class QuadVertexData {
    vertices;
    constructor(vertices) {
        this.vertices = vertices;
    }
    toArray() {
        return [
            this.vertices[0 /* QuadVerticies.TopRight */],
            this.vertices[1 /* QuadVerticies.TopLeft */],
            this.vertices[2 /* QuadVerticies.BottomLeft */],
            this.vertices[3 /* QuadVerticies.BottomRight */],
        ];
    }
    setVertex(vertex, value) {
        this.vertices[vertex] = value;
    }
    getVertex(vertex) {
        return this.vertices[vertex];
    }
    setAll(value) {
        this.vertices[0 /* QuadVerticies.TopRight */] = value;
        this.vertices[1 /* QuadVerticies.TopLeft */] = value;
        this.vertices[2 /* QuadVerticies.BottomLeft */] = value;
        this.vertices[3 /* QuadVerticies.BottomRight */] = value;
    }
    set(v1, v2, v3, v4) {
        this.vertices[0 /* QuadVerticies.TopRight */] = v1;
        this.vertices[1 /* QuadVerticies.TopLeft */] = v2;
        this.vertices[2 /* QuadVerticies.BottomLeft */] = v3;
        this.vertices[3 /* QuadVerticies.BottomRight */] = v4;
    }
    isEqualTo(v1, v2, v3, v4) {
        if (this.vertices[0 /* QuadVerticies.TopRight */] != v1)
            return false;
        if (this.vertices[1 /* QuadVerticies.TopLeft */] != v2)
            return false;
        if (this.vertices[2 /* QuadVerticies.BottomLeft */] != v3)
            return false;
        if (this.vertices[3 /* QuadVerticies.BottomRight */] != v4)
            return false;
        return true;
    }
    isAllEqualTo(value) {
        if (this.vertices[0 /* QuadVerticies.TopRight */] != value)
            return false;
        if (this.vertices[1 /* QuadVerticies.TopLeft */] != value)
            return false;
        if (this.vertices[2 /* QuadVerticies.BottomLeft */] != value)
            return false;
        if (this.vertices[3 /* QuadVerticies.BottomRight */] != value)
            return false;
        return true;
    }
    [Symbol.iterator]() {
        let index = 0 /* QuadVerticies.TopRight */;
        const items = this.vertices;
        return {
            next() {
                if (index < 3 /* QuadVerticies.BottomRight */) {
                    return { value: items[index++], done: false };
                }
                else {
                    return { value: undefined, done: true };
                }
            },
        };
    }
    clone() {
        return new QuadVertexData([
            structuredClone(this.vertices[0 /* QuadVerticies.TopRight */]),
            structuredClone(this.vertices[1 /* QuadVerticies.TopLeft */]),
            structuredClone(this.vertices[2 /* QuadVerticies.BottomLeft */]),
            structuredClone(this.vertices[3 /* QuadVerticies.BottomRight */]),
        ]);
    }
}
class QuadVector3VertexData extends QuadVertexData {
    vertices;
    constructor(vertices = [
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
    ]) {
        super(vertices);
        this.vertices = vertices;
    }
    setFromQuadData(vertexData) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this.vertices[0 /* QuadVerticies.TopRight */], vertexData.vertices[0 /* QuadVerticies.TopRight */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this.vertices[1 /* QuadVerticies.TopLeft */], vertexData.vertices[1 /* QuadVerticies.TopLeft */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this.vertices[2 /* QuadVerticies.BottomLeft */], vertexData.vertices[2 /* QuadVerticies.BottomLeft */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this.vertices[3 /* QuadVerticies.BottomRight */], vertexData.vertices[3 /* QuadVerticies.BottomRight */]);
    }
    addToVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.AddInPlace(this.vertices[vertex], value);
    }
    subtractFromVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.SubtractInPlace(this.vertices[vertex], value);
    }
    addAll(value) {
        this.addToVertex(0 /* QuadVerticies.TopRight */, value);
        this.addToVertex(1 /* QuadVerticies.TopLeft */, value);
        this.addToVertex(2 /* QuadVerticies.BottomLeft */, value);
        this.addToVertex(3 /* QuadVerticies.BottomRight */, value);
    }
    subtractAll(value) {
        this.subtractFromVertex(0 /* QuadVerticies.TopRight */, value);
        this.subtractFromVertex(1 /* QuadVerticies.TopLeft */, value);
        this.subtractFromVertex(2 /* QuadVerticies.BottomLeft */, value);
        this.subtractFromVertex(3 /* QuadVerticies.BottomRight */, value);
    }
    isEqualTo(v1, v2, v3, v4) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[0 /* QuadVerticies.TopRight */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[1 /* QuadVerticies.TopLeft */], v2) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[2 /* QuadVerticies.BottomLeft */], v3) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[3 /* QuadVerticies.BottomRight */], v4));
    }
    isAllEqualTo(v1) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[0 /* QuadVerticies.TopRight */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[1 /* QuadVerticies.TopLeft */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[2 /* QuadVerticies.BottomLeft */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[3 /* QuadVerticies.BottomRight */], v1));
    }
    clone() {
        return new QuadVector3VertexData([
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(this.vertices[0 /* QuadVerticies.TopRight */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(this.vertices[1 /* QuadVerticies.TopLeft */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(this.vertices[2 /* QuadVerticies.BottomLeft */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(this.vertices[3 /* QuadVerticies.BottomRight */]),
        ]);
    }
    toVec3Array() {
        return [
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(this.vertices[0]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(this.vertices[1]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(this.vertices[2]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(this.vertices[3]),
        ];
    }
}
class QuadVector2VertexData extends QuadVertexData {
    vertices;
    constructor(vertices = [
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(),
    ]) {
        super(vertices);
        this.vertices = vertices;
    }
    setFromQuadData(vertexData) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Copy(this.vertices[0 /* QuadVerticies.TopRight */], vertexData.vertices[0 /* QuadVerticies.TopRight */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Copy(this.vertices[1 /* QuadVerticies.TopLeft */], vertexData.vertices[1 /* QuadVerticies.TopLeft */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Copy(this.vertices[2 /* QuadVerticies.BottomLeft */], vertexData.vertices[2 /* QuadVerticies.BottomLeft */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Copy(this.vertices[3 /* QuadVerticies.BottomRight */], vertexData.vertices[3 /* QuadVerticies.BottomRight */]);
    }
    addToVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.AddInPlace(this.vertices[vertex], value);
    }
    subtractFromVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.SubtractInPlace(this.vertices[vertex], value);
    }
    addAll(value) {
        this.addToVertex(0 /* QuadVerticies.TopRight */, value);
        this.addToVertex(1 /* QuadVerticies.TopLeft */, value);
        this.addToVertex(2 /* QuadVerticies.BottomLeft */, value);
        this.addToVertex(3 /* QuadVerticies.BottomRight */, value);
    }
    subtractAll(value) {
        this.subtractFromVertex(0 /* QuadVerticies.TopRight */, value);
        this.subtractFromVertex(1 /* QuadVerticies.TopLeft */, value);
        this.subtractFromVertex(2 /* QuadVerticies.BottomLeft */, value);
        this.subtractFromVertex(3 /* QuadVerticies.BottomRight */, value);
    }
    isEqualTo(v1, v2, v3, v4) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[0 /* QuadVerticies.TopRight */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[1 /* QuadVerticies.TopLeft */], v2) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[2 /* QuadVerticies.BottomLeft */], v3) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[3 /* QuadVerticies.BottomRight */], v4));
    }
    isAllEqualTo(v1) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[0 /* QuadVerticies.TopRight */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[1 /* QuadVerticies.TopLeft */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[2 /* QuadVerticies.BottomLeft */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[3 /* QuadVerticies.BottomRight */], v1));
    }
    toVec2Array() {
        return [
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.ToArray(this.vertices[0]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.ToArray(this.vertices[1]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.ToArray(this.vertices[2]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.ToArray(this.vertices[3]),
        ];
    }
    clone() {
        return new QuadVector2VertexData([
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Clone(this.vertices[0 /* QuadVerticies.TopRight */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Clone(this.vertices[1 /* QuadVerticies.TopLeft */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Clone(this.vertices[2 /* QuadVerticies.BottomLeft */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Clone(this.vertices[3 /* QuadVerticies.BottomRight */]),
        ]);
    }
}
class QuadScalarVertexData extends QuadVertexData {
    vertices;
    constructor(vertices = [0, 0, 0, 0]) {
        super(vertices);
        this.vertices = vertices;
    }
    setFromQuadData(vertexData) {
        this.vertices[0 /* QuadVerticies.TopRight */] =
            vertexData.vertices[0 /* QuadVerticies.TopRight */];
        this.vertices[1 /* QuadVerticies.TopLeft */] =
            vertexData.vertices[1 /* QuadVerticies.TopLeft */];
        this.vertices[2 /* QuadVerticies.BottomLeft */] =
            vertexData.vertices[2 /* QuadVerticies.BottomLeft */];
        this.vertices[3 /* QuadVerticies.BottomRight */] =
            vertexData.vertices[3 /* QuadVerticies.BottomRight */];
    }
    subtractFromVertex(vertex, value) {
        this.vertices[vertex] -= value;
    }
    addAll(value) {
        this.vertices[0 /* QuadVerticies.TopRight */] += value;
        this.vertices[1 /* QuadVerticies.TopLeft */] += value;
        this.vertices[2 /* QuadVerticies.BottomLeft */] += value;
        this.vertices[3 /* QuadVerticies.BottomRight */] += value;
    }
    add(v1, v2, v3, v4) {
        this.vertices[0 /* QuadVerticies.TopRight */] += v1;
        this.vertices[1 /* QuadVerticies.TopLeft */] += v2;
        this.vertices[2 /* QuadVerticies.BottomLeft */] += v3;
        this.vertices[3 /* QuadVerticies.BottomRight */] += v4;
    }
    subtractAll(value) {
        this.vertices[0 /* QuadVerticies.TopRight */] -= value;
        this.vertices[1 /* QuadVerticies.TopLeft */] -= value;
        this.vertices[2 /* QuadVerticies.BottomLeft */] -= value;
        this.vertices[3 /* QuadVerticies.BottomRight */] -= value;
    }
    subtract(v1, v2, v3, v4) {
        this.vertices[0 /* QuadVerticies.TopRight */] += v1;
        this.vertices[1 /* QuadVerticies.TopLeft */] += v2;
        this.vertices[2 /* QuadVerticies.BottomLeft */] += v3;
        this.vertices[3 /* QuadVerticies.BottomRight */] += v4;
    }
    isGreaterThan(v1, v2, v3, v4) {
        if (this.vertices[0 /* QuadVerticies.TopRight */] < v1)
            return false;
        if (this.vertices[1 /* QuadVerticies.TopLeft */] < v2)
            return false;
        if (this.vertices[2 /* QuadVerticies.BottomLeft */] < v3)
            return false;
        if (this.vertices[3 /* QuadVerticies.BottomRight */] < v4)
            return false;
        return true;
    }
    isAllGreaterThan(value) {
        if (this.vertices[0 /* QuadVerticies.TopRight */] < value)
            return false;
        if (this.vertices[1 /* QuadVerticies.TopLeft */] < value)
            return false;
        if (this.vertices[2 /* QuadVerticies.BottomLeft */] < value)
            return false;
        if (this.vertices[3 /* QuadVerticies.BottomRight */] < value)
            return false;
        return true;
    }
    isLessThan(v1, v2, v3, v4) {
        if (this.vertices[0 /* QuadVerticies.TopRight */] > v1)
            return false;
        if (this.vertices[1 /* QuadVerticies.TopLeft */] > v2)
            return false;
        if (this.vertices[2 /* QuadVerticies.BottomLeft */] > v3)
            return false;
        if (this.vertices[3 /* QuadVerticies.BottomRight */] > v4)
            return false;
        return true;
    }
    isAllLessThan(value) {
        if (this.vertices[0 /* QuadVerticies.TopRight */] > value)
            return false;
        if (this.vertices[1 /* QuadVerticies.TopLeft */] > value)
            return false;
        if (this.vertices[2 /* QuadVerticies.BottomLeft */] > value)
            return false;
        if (this.vertices[3 /* QuadVerticies.BottomRight */] > value)
            return false;
        return true;
    }
    clone() {
        return new QuadScalarVertexData([
            this.vertices[0 /* QuadVerticies.TopRight */],
            this.vertices[1 /* QuadVerticies.TopLeft */],
            this.vertices[2 /* QuadVerticies.BottomLeft */],
            this.vertices[3 /* QuadVerticies.BottomRight */],
        ]);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Triangle: () => (/* binding */ Triangle)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _TriangleVertexData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TriangleVertexData */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/TriangleVertexData.js");
/* harmony import */ var _Functions_GetBounds__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Functions/GetBounds */ "../../packages/vlox/dist/Mesher/Geometry/Functions/GetBounds.js");



// You would import the triangle-based vertex-data classes here, e.g.:
// import { TriVector3VertexData, TriVector2VertexData } from "./TriVertexData";
// or however you have named them and placed them in your codebase.
//
// For example:
// import { TriUVData, TriVertexVec3Data } from "../Geometry.types";
/**
 * Example "TriUVData" type for clarity:
 * export type TriUVData = [Vec2Array, Vec2Array, Vec2Array];
 *
 * Example "TriVertexVec3Data" type:
 * export type TriVertexVec3Data = [Vec3Array, Vec3Array, Vec3Array];
 */
class Triangle {
    /**
     * A simple set of "full" UVs for a triangle, in whichever ordering convention you prefer.
     * Adapt this to your own standard. Below is just a quick example:
     */
    static FullUVs = Object.freeze([
        [0, 0], // p1
        [1, 0], // p2
        [0, 1], // p3
    ]);
    /**
     * Rotate triangle UVs about a pivot, defaulting to [0.5, 0.5] if you wish (or you can adapt).
     * This example matches the style of the Quad rotation.
     */
    static RotateUvs(uvs, rotation) {
        const rotationMatrix = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Matrix2x2Like.Rotation(rotation);
        const pivot = [0.5, 0.5];
        return [
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike.RotateAroundPivot(rotationMatrix, uvs[0], pivot),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike.RotateAroundPivot(rotationMatrix, uvs[1], pivot),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec2ArrayLike.RotateAroundPivot(rotationMatrix, uvs[2], pivot),
        ];
    }
    /**
     * Factory method for creating a Tri instance.
     */
    static Create(positions, uvs, doubleSided) {
        return new Triangle({ positions, uvs, doubleSided });
    }
    /**
     * Computes a right-handed normal for a triangle given three points p1, p2, p3.
     * The cross product is (p2 - p1) x (p3 - p1).
     * This returns a single normal, but we place it in a triple for each vertex
     * in case you want distinct normal per vertex.
     */
    static GetNormalRightHanded(p1, p2, p3) {
        const v1 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Subtract(p2, p1);
        const v2 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Subtract(p3, p1);
        const normal = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Cross(v1, v2));
        // By default, each vertex gets the same face-normal (flat shading).
        return [normal, normal, normal];
    }
    /**
     * Computes a left-handed normal for a triangle. This is simply flipping the sign
     * of the right-handed normal (or reversing the cross).
     */
    static GetNormalLeftHanded(p1, p2, p3) {
        const v1 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Subtract(p2, p1);
        const v2 = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Subtract(p3, p1);
        // Multiply by -1 for a left-handed version
        const normal = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.MultiplyScalar(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Normalize(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vec3ArrayLike.Cross(v1, v2)), -1);
        return [normal, normal, normal];
    }
    // If you need an equivalent "OrderTriVertices" or any other specialized
    // re-ordering method, you can add it here. For many triangle uses, you
    // might not need a sorting or "direction" function as in the Quad.
    // Replace these with your own triangle-based vertex-data classes:
    // e.g. TriVector3VertexData, TriVector2VertexData, etc.
    positions /*: TriVector3VertexData*/;
    normals /*: TriVector3VertexData*/;
    uvs /*: TriVector2VertexData*/;
    doubleSided = false;
    bounds = [
        [0, 0, 0],
        [0, 0, 0],
    ];
    constructor(data) {
        // Replace these with your Tri* vertex data:
        // (The code below assumes you have classes like TriVector3VertexData, TriVector2VertexData
        //  that behave similarly to your Quad-based classes.)
        this.positions = new _TriangleVertexData__WEBPACK_IMPORTED_MODULE_1__.TriangleVector3VertexData();
        this.normals = new _TriangleVertexData__WEBPACK_IMPORTED_MODULE_1__.TriangleVector3VertexData();
        this.uvs = new _TriangleVertexData__WEBPACK_IMPORTED_MODULE_1__.TriangleVector2VertexData();
        if (data.positions)
            this.setPositions(data.positions);
        if (data.uvs)
            this.setUVs(data.uvs);
        if (data.doubleSided)
            this.doubleSided = data.doubleSided;
    }
    setUVs([uv1, uv2, uv3]) {
        this.uvs.vertices[0].x = uv1[0];
        this.uvs.vertices[0].y = uv1[1];
        this.uvs.vertices[1].x = uv2[0];
        this.uvs.vertices[1].y = uv2[1];
        this.uvs.vertices[2].x = uv3[0];
        this.uvs.vertices[2].y = uv3[1];
        return this;
    }
    /**
     * Scales all positions of the triangle by the given x, y, z factors.
     */
    scale(x, y, z) {
        const scale = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(x, y, z);
        for (const position of this.positions) {
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.MultiplyInPlace(position, scale);
        }
        return this;
    }
    /**
     * Translates all positions by (x, y, z).
     */
    transform(x, y, z) {
        const shift = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(x, y, z);
        for (const position of this.positions) {
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.AddInPlace(position, shift);
        }
        return this;
    }
    /**
     * Sets positions, computing a left-handed normal by default (matching your Quad).
     * Adapt if you need right-handed or detect it automatically.
     */
    setPositions(positions) {
        // Compute normals
        const [n1, n2, n3] = Triangle.GetNormalLeftHanded(...positions);
        this.positions.set(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(positions[0]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(positions[1]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(positions[2]));
        this.normals.set(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(n1), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(n2), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(n3));
        this.bounds = (0,_Functions_GetBounds__WEBPACK_IMPORTED_MODULE_2__.GetBounds)(...this.positions);
        return this;
    }
    /**
     * Clones the triangle, copying position and UV data.
     */
    clone() {
        const cloned = Triangle.Create(this.positions.toVec3Array(), this.uvs.toVec2Array(), this.doubleSided);
        // if needed, set those data explicitly:
        // cloned.positions.setFromTriData(this.positions);
        // cloned.uvs.setFromTriData(this.uvs);
        return cloned;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Primitives/TriangleVertexData.js"
/*!*********************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Primitives/TriangleVertexData.js ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TriangleScalarVertexData: () => (/* binding */ TriangleScalarVertexData),
/* harmony export */   TriangleVector2VertexData: () => (/* binding */ TriangleVector2VertexData),
/* harmony export */   TriangleVector3VertexData: () => (/* binding */ TriangleVector3VertexData),
/* harmony export */   TriangleVertexData: () => (/* binding */ TriangleVertexData)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

class TriangleVertexData {
    vertices;
    constructor(vertices) {
        this.vertices = vertices;
    }
    toArray() {
        return [
            this.vertices[0 /* TriangleVerticies.One */],
            this.vertices[1 /* TriangleVerticies.Two */],
            this.vertices[2 /* TriangleVerticies.Three */],
        ];
    }
    setVertex(vertex, value) {
        this.vertices[vertex] = value;
    }
    getVertex(vertex) {
        return this.vertices[vertex];
    }
    setAll(value) {
        this.vertices[0 /* TriangleVerticies.One */] = value;
        this.vertices[1 /* TriangleVerticies.Two */] = value;
        this.vertices[2 /* TriangleVerticies.Three */] = value;
    }
    set(v1, v2, v3) {
        this.vertices[0 /* TriangleVerticies.One */] = v1;
        this.vertices[1 /* TriangleVerticies.Two */] = v2;
        this.vertices[2 /* TriangleVerticies.Three */] = v3;
    }
    isEqualTo(v1, v2, v3) {
        if (this.vertices[0 /* TriangleVerticies.One */] != v1)
            return false;
        if (this.vertices[1 /* TriangleVerticies.Two */] != v2)
            return false;
        if (this.vertices[2 /* TriangleVerticies.Three */] != v3)
            return false;
        return true;
    }
    isAllEqualTo(value) {
        if (this.vertices[0 /* TriangleVerticies.One */] != value)
            return false;
        if (this.vertices[1 /* TriangleVerticies.Two */] != value)
            return false;
        if (this.vertices[2 /* TriangleVerticies.Three */] != value)
            return false;
        return true;
    }
    [Symbol.iterator]() {
        let index = 0 /* TriangleVerticies.One */;
        const items = this.vertices;
        return {
            next() {
                if (index < 2 /* TriangleVerticies.Three */) {
                    return { value: items[index++], done: false };
                }
                else {
                    return { value: undefined, done: true };
                }
            },
        };
    }
    clone() {
        return new TriangleVertexData([
            structuredClone(this.vertices[0 /* TriangleVerticies.One */]),
            structuredClone(this.vertices[1 /* TriangleVerticies.Two */]),
            structuredClone(this.vertices[2 /* TriangleVerticies.Three */]),
        ]);
    }
}
class TriangleVector3VertexData extends TriangleVertexData {
    vertices;
    constructor(vertices = [
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(),
    ]) {
        super(vertices);
        this.vertices = vertices;
    }
    setFromQuadData(vertexData) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this.vertices[0 /* TriangleVerticies.One */], vertexData.vertices[0 /* TriangleVerticies.One */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this.vertices[1 /* TriangleVerticies.Two */], vertexData.vertices[1 /* TriangleVerticies.Two */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Copy(this.vertices[2 /* TriangleVerticies.Three */], vertexData.vertices[2 /* TriangleVerticies.Three */]);
    }
    addToVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.AddInPlace(this.vertices[vertex], value);
    }
    subtractFromVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.SubtractInPlace(this.vertices[vertex], value);
    }
    addAll(value) {
        this.addToVertex(0 /* TriangleVerticies.One */, value);
        this.addToVertex(1 /* TriangleVerticies.Two */, value);
        this.addToVertex(2 /* TriangleVerticies.Three */, value);
    }
    subtractAll(value) {
        this.subtractFromVertex(0 /* TriangleVerticies.One */, value);
        this.subtractFromVertex(1 /* TriangleVerticies.Two */, value);
        this.subtractFromVertex(2 /* TriangleVerticies.Three */, value);
    }
    isEqualTo(v1, v2, v3) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[0 /* TriangleVerticies.One */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[1 /* TriangleVerticies.Two */], v2) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[2 /* TriangleVerticies.Three */], v3));
    }
    isAllEqualTo(v1) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[0 /* TriangleVerticies.One */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[1 /* TriangleVerticies.Two */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Equals(this.vertices[2 /* TriangleVerticies.Three */], v1));
    }
    clone() {
        return new TriangleVector3VertexData([
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(this.vertices[0 /* TriangleVerticies.One */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(this.vertices[1 /* TriangleVerticies.Two */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Clone(this.vertices[2 /* TriangleVerticies.Three */]),
        ]);
    }
    toVec3Array() {
        return [
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(this.vertices[0]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(this.vertices[1]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.ToArray(this.vertices[2]),
        ];
    }
}
class TriangleVector2VertexData extends TriangleVertexData {
    vertices;
    constructor(vertices = [
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(),
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Create(),
    ]) {
        super(vertices);
        this.vertices = vertices;
    }
    setFromQuadData(vertexData) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Copy(this.vertices[0 /* TriangleVerticies.One */], vertexData.vertices[0 /* TriangleVerticies.One */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Copy(this.vertices[1 /* TriangleVerticies.Two */], vertexData.vertices[1 /* TriangleVerticies.Two */]);
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Copy(this.vertices[2 /* TriangleVerticies.Three */], vertexData.vertices[2 /* TriangleVerticies.Three */]);
    }
    addToVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.AddInPlace(this.vertices[vertex], value);
    }
    subtractFromVertex(vertex, value) {
        _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.SubtractInPlace(this.vertices[vertex], value);
    }
    addAll(value) {
        this.addToVertex(0 /* TriangleVerticies.One */, value);
        this.addToVertex(1 /* TriangleVerticies.Two */, value);
        this.addToVertex(2 /* TriangleVerticies.Three */, value);
    }
    subtractAll(value) {
        this.subtractFromVertex(0 /* TriangleVerticies.One */, value);
        this.subtractFromVertex(1 /* TriangleVerticies.Two */, value);
        this.subtractFromVertex(2 /* TriangleVerticies.Three */, value);
    }
    isEqualTo(v1, v2, v3) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[0 /* TriangleVerticies.One */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[1 /* TriangleVerticies.Two */], v2) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[2 /* TriangleVerticies.Three */], v3));
    }
    isAllEqualTo(v1) {
        return (_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[0 /* TriangleVerticies.One */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[1 /* TriangleVerticies.Two */], v1) &&
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Equals(this.vertices[2 /* TriangleVerticies.Three */], v1));
    }
    toVec2Array() {
        return [
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.ToArray(this.vertices[0]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.ToArray(this.vertices[1]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.ToArray(this.vertices[2]),
        ];
    }
    clone() {
        return new TriangleVector2VertexData([
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Clone(this.vertices[0 /* TriangleVerticies.One */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Clone(this.vertices[1 /* TriangleVerticies.Two */]),
            _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector2Like.Clone(this.vertices[2 /* TriangleVerticies.Three */]),
        ]);
    }
}
class TriangleScalarVertexData extends TriangleVertexData {
    vertices;
    constructor(vertices = [0, 0, 0]) {
        super(vertices);
        this.vertices = vertices;
    }
    setFromQuadData(vertexData) {
        this.vertices[0 /* TriangleVerticies.One */] =
            vertexData.vertices[0 /* TriangleVerticies.One */];
        this.vertices[1 /* TriangleVerticies.Two */] =
            vertexData.vertices[1 /* TriangleVerticies.Two */];
        this.vertices[2 /* TriangleVerticies.Three */] =
            vertexData.vertices[2 /* TriangleVerticies.Three */];
    }
    subtractFromVertex(vertex, value) {
        this.vertices[vertex] -= value;
    }
    addAll(value) {
        this.vertices[0 /* TriangleVerticies.One */] += value;
        this.vertices[1 /* TriangleVerticies.Two */] += value;
        this.vertices[2 /* TriangleVerticies.Three */] += value;
    }
    add(v1, v2, v3, v4) {
        this.vertices[0 /* TriangleVerticies.One */] += v1;
        this.vertices[1 /* TriangleVerticies.Two */] += v2;
        this.vertices[2 /* TriangleVerticies.Three */] += v3;
    }
    subtractAll(value) {
        this.vertices[0 /* TriangleVerticies.One */] -= value;
        this.vertices[1 /* TriangleVerticies.Two */] -= value;
        this.vertices[2 /* TriangleVerticies.Three */] -= value;
    }
    subtract(v1, v2, v3, v4) {
        this.vertices[0 /* TriangleVerticies.One */] -= v1;
        this.vertices[1 /* TriangleVerticies.Two */] -= v2;
        this.vertices[2 /* TriangleVerticies.Three */] -= v3;
    }
    isGreaterThan(v1, v2, v3, v4) {
        if (this.vertices[0 /* TriangleVerticies.One */] < v1)
            return false;
        if (this.vertices[1 /* TriangleVerticies.Two */] < v2)
            return false;
        if (this.vertices[2 /* TriangleVerticies.Three */] < v3)
            return false;
        return true;
    }
    isAllGreaterThan(value) {
        if (this.vertices[0 /* TriangleVerticies.One */] < value)
            return false;
        if (this.vertices[1 /* TriangleVerticies.Two */] < value)
            return false;
        if (this.vertices[2 /* TriangleVerticies.Three */] < value)
            return false;
        return true;
    }
    isLessThan(v1, v2, v3, v4) {
        if (this.vertices[0 /* TriangleVerticies.One */] > v1)
            return false;
        if (this.vertices[1 /* TriangleVerticies.Two */] > v2)
            return false;
        if (this.vertices[2 /* TriangleVerticies.Three */] > v3)
            return false;
        return true;
    }
    isAllLessThan(value) {
        if (this.vertices[0 /* TriangleVerticies.One */] > value)
            return false;
        if (this.vertices[1 /* TriangleVerticies.Two */] > value)
            return false;
        if (this.vertices[2 /* TriangleVerticies.Three */] > value)
            return false;
        return true;
    }
    clone() {
        return new TriangleScalarVertexData([
            this.vertices[0 /* TriangleVerticies.One */],
            this.vertices[1 /* TriangleVerticies.Two */],
            this.vertices[2 /* TriangleVerticies.Three */],
        ]);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Primitives/index.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Primitives/index.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Quad: () => (/* reexport safe */ _Quad__WEBPACK_IMPORTED_MODULE_0__.Quad),
/* harmony export */   QuadScalarVertexData: () => (/* reexport safe */ _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__.QuadScalarVertexData),
/* harmony export */   QuadVector2VertexData: () => (/* reexport safe */ _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__.QuadVector2VertexData),
/* harmony export */   QuadVector3VertexData: () => (/* reexport safe */ _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__.QuadVector3VertexData),
/* harmony export */   QuadVertexData: () => (/* reexport safe */ _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__.QuadVertexData),
/* harmony export */   Triangle: () => (/* reexport safe */ _Triangle__WEBPACK_IMPORTED_MODULE_2__.Triangle),
/* harmony export */   TriangleScalarVertexData: () => (/* reexport safe */ _TriangleVertexData__WEBPACK_IMPORTED_MODULE_3__.TriangleScalarVertexData),
/* harmony export */   TriangleVector2VertexData: () => (/* reexport safe */ _TriangleVertexData__WEBPACK_IMPORTED_MODULE_3__.TriangleVector2VertexData),
/* harmony export */   TriangleVector3VertexData: () => (/* reexport safe */ _TriangleVertexData__WEBPACK_IMPORTED_MODULE_3__.TriangleVector3VertexData),
/* harmony export */   TriangleVertexData: () => (/* reexport safe */ _TriangleVertexData__WEBPACK_IMPORTED_MODULE_3__.TriangleVertexData)
/* harmony export */ });
/* harmony import */ var _Quad__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Quad */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js");
/* harmony import */ var _QuadVertexData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./QuadVertexData */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/QuadVertexData.js");
/* harmony import */ var _Triangle__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Triangle */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js");
/* harmony import */ var _TriangleVertexData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./TriangleVertexData */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/TriangleVertexData.js");






/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Proto/ProtoMesh.js"
/*!*******************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Proto/ProtoMesh.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProtoMesh: () => (/* binding */ ProtoMesh)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _ProtoMeshBuffer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ProtoMeshBuffer */ "../../packages/vlox/dist/Mesher/Geometry/Proto/ProtoMeshBuffer.js");


class ProtoMesh {
    vertexFloatSize;
    indicieCount = 0;
    vertexCount = 0;
    minBounds = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(Infinity, Infinity, Infinity);
    maxBounds = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create(-Infinity, -Infinity, -Infinity);
    buffer;
    indices;
    constructor(vertexFloatSize) {
        this.vertexFloatSize = vertexFloatSize;
        this.buffer = new _ProtoMeshBuffer__WEBPACK_IMPORTED_MODULE_1__.ProtoVertexBuffer(vertexFloatSize, 1024);
        this.indices = new _ProtoMeshBuffer__WEBPACK_IMPORTED_MODULE_1__.ProtoIndiceBuffer(1024);
    }
    create() {
        const totalVertices = this.vertexCount * this.vertexFloatSize;
        const vertexArray = new Float32Array(totalVertices);
        const vertexBuffers = this.buffer._buffers;
        let offset = 0;
        for (let i = 0; i < vertexBuffers.length && offset < totalVertices; i++) {
            const buffer = vertexBuffers[i];
            const remaining = totalVertices - offset;
            if (buffer.length <= remaining) {
                vertexArray.set(buffer, offset);
                offset += buffer.length;
            }
            else {
                vertexArray.set(buffer.subarray(0, remaining), offset);
                break;
            }
        }
        const indiciesArray = this.indicieCount > 65535
            ? new Uint32Array(this.indicieCount)
            : new Uint16Array(this.indicieCount);
        const indiceBuffers = this.indices._buffers;
        offset = 0;
        for (let i = 0; i < indiceBuffers.length && offset < this.indicieCount; i++) {
            const buffer = indiceBuffers[i];
            const remaining = this.indicieCount - offset;
            if (buffer.length <= remaining) {
                indiciesArray.set(buffer, offset);
                offset += buffer.length;
            }
            else {
                indiciesArray.set(buffer.subarray(0, remaining), offset);
                break;
            }
        }
        return { vertexArray, indiciesArray };
    }
    addVerticies(vertexCount, indicesCount) {
        this.vertexCount += vertexCount;
        this.indicieCount += indicesCount;
    }
    clear() {
        this.indicieCount = 0;
        this.vertexCount = 0;
        this.minBounds.x = Infinity;
        this.minBounds.y = Infinity;
        this.minBounds.z = Infinity;
        this.maxBounds.x = -Infinity;
        this.maxBounds.y = -Infinity;
        this.maxBounds.z = -Infinity;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Proto/ProtoMeshBuffer.js"
/*!*************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Proto/ProtoMeshBuffer.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProtoIndiceBuffer: () => (/* binding */ ProtoIndiceBuffer),
/* harmony export */   ProtoVertexBuffer: () => (/* binding */ ProtoVertexBuffer)
/* harmony export */ });
class ProtoVertexBuffer {
    vertexFloatSize;
    sectorVertexSize;
    _buffers = [];
    sectorSize = 0;
    constructor(vertexFloatSize, sectorVertexSize, startingSectorSize = 8) {
        this.vertexFloatSize = vertexFloatSize;
        this.sectorVertexSize = sectorVertexSize;
        this.sectorSize = vertexFloatSize * sectorVertexSize;
        for (let i = 0; i < startingSectorSize; i++) {
            this._buffers.push(new Float32Array(this.sectorSize));
        }
    }
    currentArray;
    curentIndex = 0;
    _index = 0;
    setIndex(index) {
        this._index = index;
        const bufferIndex = Math.floor((index * this.vertexFloatSize) / this.sectorSize);
        if (!this._buffers[bufferIndex])
            this._buffers[bufferIndex] = new Float32Array(this.sectorSize);
        this.curentIndex = Math.floor((index * this.vertexFloatSize - bufferIndex * this.sectorSize) /
            this.vertexFloatSize);
        this.currentArray = this._buffers[bufferIndex];
    }
}
class ProtoIndiceBuffer {
    sectorSize;
    _buffers = [];
    constructor(sectorSize, startingSectorSize = 8) {
        this.sectorSize = sectorSize;
        for (let i = 0; i < startingSectorSize; i++) {
            this._buffers.push(new Uint32Array(sectorSize));
        }
    }
    currentArray;
    curentIndex = 0;
    _index = 0;
    setIndex(index) {
        this._index = index;
        const bufferIndex = Math.floor(index / this.sectorSize);
        if (!this._buffers[bufferIndex])
            this._buffers[bufferIndex] = new Uint32Array(this.sectorSize);
        this.curentIndex = index - bufferIndex * this.sectorSize;
        this.currentArray = this._buffers[bufferIndex];
        return this;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Geometry/Shapes/Box.js"
/*!**************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Geometry/Shapes/Box.js ***!
  \**************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Box: () => (/* binding */ Box)
/* harmony export */ });
/* harmony import */ var _Primitives__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Primitives */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/index.js");

class Box {
    static Create(points = [
        [0, 0, 0],
        [1, 1, 1],
    ]) {
        return new Box({
            points,
        });
    }
    quads = [
        _Primitives__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(),
        _Primitives__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(),
        _Primitives__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(),
        _Primitives__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(),
        _Primitives__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(),
        _Primitives__WEBPACK_IMPORTED_MODULE_0__.Quad.Create(),
    ];
    constructor(data) {
        if (data.points)
            this.setPoints(data.points);
    }
    setPoints(points) {
        const [startX, startY, startZ] = points[0];
        const [endX, endY, endZ] = points[1];
        this.quads[0 /* VoxelFaces.Up */].setPositions([
            [endX, endY, endZ],
            [startX, endY, endZ],
            [startX, endY, startZ],
            [endX, endY, startZ],
        ]);
        this.quads[1 /* VoxelFaces.Down */].setPositions([
            [startX, startY, endZ],
            [endX, startY, endZ],
            [endX, startY, startZ],
            [startX, startY, startZ],
        ]);
        this.quads[2 /* VoxelFaces.North */].setPositions([
            [startX, endY, endZ],
            [endX, endY, endZ],
            [endX, startY, endZ],
            [startX, startY, endZ],
        ]);
        this.quads[3 /* VoxelFaces.South */].setPositions([
            [endX, endY, startZ],
            [startX, endY, startZ],
            [startX, startY, startZ],
            [endX, startY, startZ],
        ]);
        this.quads[4 /* VoxelFaces.East */].setPositions([
            [endX, endY, endZ],
            [endX, endY, startZ],
            [endX, startY, startZ],
            [endX, startY, endZ],
        ]);
        this.quads[5 /* VoxelFaces.West */].setPositions([
            [startX, endY, startZ],
            [startX, endY, endZ],
            [startX, startY, endZ],
            [startX, startY, startZ],
        ]);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/InitMesher.js"
/*!*****************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/InitMesher.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* export default binding */ __WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _Voxels_Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Voxels/Models/RenderedMaterials */ "../../packages/vlox/dist/Mesher/Voxels/Models/RenderedMaterials.js");
/* harmony import */ var _Voxels_Models_VoxelGeometryConstructorRegister_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Voxels/Models/VoxelGeometryConstructorRegister.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryConstructorRegister.js");
/* harmony import */ var _Voxels_Models_Nodes_Custom_BeachShade_BeachShadeGeometryNode_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Voxels/Models/Nodes/Custom/BeachShade/BeachShadeGeometryNode.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/BeachShade/BeachShadeGeometryNode.js");
/* harmony import */ var _Voxels_Models_Nodes_Custom_Liquid_LiquidGeometryNode_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Voxels/Models/Nodes/Custom/Liquid/LiquidGeometryNode.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Liquid/LiquidGeometryNode.js");




/* harmony default export */ function __WEBPACK_DEFAULT_EXPORT__() {
    _Voxels_Models_RenderedMaterials__WEBPACK_IMPORTED_MODULE_0__.RenderedMaterials.init();
    _Voxels_Models_VoxelGeometryConstructorRegister_js__WEBPACK_IMPORTED_MODULE_1__.VoxelGeometryConstructorRegister.registerCustomNode("liquid", _Voxels_Models_Nodes_Custom_Liquid_LiquidGeometryNode_js__WEBPACK_IMPORTED_MODULE_3__.LiquidGeometryNode);
    _Voxels_Models_VoxelGeometryConstructorRegister_js__WEBPACK_IMPORTED_MODULE_1__.VoxelGeometryConstructorRegister.registerCustomNode("beach_shade", _Voxels_Models_Nodes_Custom_BeachShade_BeachShadeGeometryNode_js__WEBPACK_IMPORTED_MODULE_2__.BeachShadeGeometryNode);
    _Voxels_Models_VoxelGeometryConstructorRegister_js__WEBPACK_IMPORTED_MODULE_1__.VoxelGeometryConstructorRegister.init();
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Base/BuildVoxel.js"
/*!*****************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Base/BuildVoxel.js ***!
  \*****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BuildVoxel: () => (/* binding */ BuildVoxel)
/* harmony export */ });
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");
/* harmony import */ var _Models_VoxelGeometryConstructorRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Models/VoxelGeometryConstructorRegister */ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryConstructorRegister.js");



function BuildVoxel(builder) {
    let added = false;
    const hashed = builder.space.getHash(builder.nVoxel, builder.position.x, builder.position.y, builder.position.z);
    const trueVoxelId = builder.voxel.getVoxelId();
    const voxelId = builder.space.voxelCache[hashed];
    const reltionalVoxelId = builder.space.reltionalVoxelCache[hashed];
    const geomtriesIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getGeometryIndex(voxelId, reltionalVoxelId);
    const geomtries = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryIndex[geomtriesIndex];
    const inputsIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getGeometryInputIndex(voxelId, reltionalVoxelId);
    const inputs = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryInputsIndex[inputsIndex];
    const geometriesLength = geomtries.length;
    for (let i = 0; i < geometriesLength; i++) {
        const nodeId = geomtries[i];
        const inputsIndex = inputs[i];
        const geoInputs = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryInputs[inputsIndex];
        const geometry = _Models_VoxelGeometryConstructorRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelGeometryConstructorRegister.geometry[nodeId];
        const nodesLength = geometry.nodes.length;
        for (let k = 0; k < nodesLength; k++) {
            const geo = geometry.nodes[k];
            geo.builder = builder;
            const addedGeo = geo.add(geoInputs[k]);
            if (addedGeo)
                added = true;
        }
    }
    const conditioanlNodes = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getConditionalGeometryNodes(_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.modelsIndex[trueVoxelId]);
    if (conditioanlNodes) {
        const modelState = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToState[voxelId];
        const reltionalState = builder.space.reltionalStateCache[hashed];
        const nodesLength = conditioanlNodes.length;
        for (let i = 0; i < nodesLength; i++) {
            const [geoId, requiredModelState, requiredModelReltionalState] = conditioanlNodes[i];
            if (requiredModelState !== modelState ||
                !requiredModelReltionalState[reltionalState])
                continue;
            const geomtries = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryIndex[geoId];
            const inputsIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getConditionalGeometryInputIndex(geoId, voxelId, reltionalVoxelId);
            const inputs = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryInputsIndex[inputsIndex];
            const geometriesLength = geomtries.length;
            for (let i = 0; i < geometriesLength; i++) {
                const nodeId = geomtries[i];
                const inputsIndex = inputs[i];
                const geoInputs = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryInputs[inputsIndex];
                const geometry = _Models_VoxelGeometryConstructorRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelGeometryConstructorRegister.geometry[nodeId];
                const nodesLength = geometry.nodes.length;
                for (let k = 0; k < nodesLength; k++) {
                    const geo = geometry.nodes[k];
                    geo.builder = builder;
                    const addedGeo = geo.add(geoInputs[k]);
                    if (addedGeo)
                        added = true;
                }
            }
        }
    }
    /*     this.effects.addEffects(
      builder.voxel.getState(),
      builder.origin,
      builder.effects
    ); */
    builder.clearCalculatedData();
    return added;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh.js"
/*!************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Geometry/CompactedSectionVoxelMesh.js ***!
  \************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompactedMeshData: () => (/* binding */ CompactedMeshData),
/* harmony export */   CompactedSectionVoxelMesh: () => (/* binding */ CompactedSectionVoxelMesh)
/* harmony export */ });
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");


class CompactedMeshData {
    material;
    materialId = "dve_solid";
    minBounds = [0, 0, 0];
    maxBounds = [0, 0, 0];
    vertexCount = 0;
    indexCount = 0;
    vertexIndex = [0, 0];
    indiceIndex = [0, 0];
    verticies;
    indices;
}
class CompactedSectionVoxelMesh {
    static GetHeaderByteSize(totalMeshes = 0) {
        return (
        //dimension index 2 bytes uint16
        2 +
            //position x 4 bytes int32
            4 +
            //position y 4 bytes int32
            4 +
            //position z 4 bytes int32
            4 +
            //total meshes
            1 +
            //other mehes
            totalMeshes * this.GetMeshHeaderByteSize());
    }
    static GetMeshHeaderByteSize() {
        return (
        //material index 1 byte
        1 +
            //min x 4 bytes Float32
            4 +
            //min y 4 bytes Float32
            4 +
            //min z 4 bytes Float32
            4 +
            //max x 4 bytes Float32
            4 +
            //max y 4 bytes Float32
            4 +
            //max z 4 bytes Float32
            4 +
            //Vertex Start Byte uint32
            4 +
            //Vertex Length
            4 +
            //Indice Start Byte uint32
            4 +
            //Indice Length
            4);
    }
    data;
    setData(data) {
        this.data = new DataView(data);
    }
    setTotalMeshes(amount) {
        this.data.setUint8(14, amount);
    }
    getTotalMeshes() {
        return this.data.getUint8(14);
    }
    setLocation(dimesion, x, y, z) {
        this.data.setInt16(0, dimesion);
        this.data.setInt32(2, x);
        this.data.setInt32(6, y);
        this.data.setInt32(10, z);
    }
    getLocation(location = [0, 0, 0, 0]) {
        location[0] = this.data.getInt16(0);
        location[1] = this.data.getInt32(2);
        location[2] = this.data.getInt32(6);
        location[3] = this.data.getInt32(10);
        return location;
    }
    setMeshData(index, mesh) {
        const { materialId: material, minBounds, maxBounds, vertexIndex, indiceIndex, } = mesh;
        let startByte = CompactedSectionVoxelMesh.GetHeaderByteSize(0) +
            CompactedSectionVoxelMesh.GetMeshHeaderByteSize() * index;
        //material index
        this.data.setUint8(startByte, _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.getNumberId(material));
        startByte++;
        //min bounds
        this.data.setFloat32(startByte, minBounds[0]);
        startByte += 4;
        this.data.setFloat32(startByte, minBounds[1]);
        startByte += 4;
        this.data.setFloat32(startByte, minBounds[2]);
        startByte += 4;
        //max bounds
        this.data.setFloat32(startByte, maxBounds[0]);
        startByte += 4;
        this.data.setFloat32(startByte, maxBounds[1]);
        startByte += 4;
        this.data.setFloat32(startByte, maxBounds[2]);
        startByte += 4;
        //vertex index
        this.data.setUint32(startByte, vertexIndex[0]);
        startByte += 4;
        this.data.setUint32(startByte, vertexIndex[1]);
        startByte += 4;
        //indice index
        this.data.setUint32(startByte, indiceIndex[0]);
        startByte += 4;
        this.data.setUint32(startByte, indiceIndex[1]);
        startByte += 4;
    }
    getMeshData(index, mesh) {
        let startByte = CompactedSectionVoxelMesh.GetHeaderByteSize(0) +
            CompactedSectionVoxelMesh.GetMeshHeaderByteSize() * index;
        // material index
        mesh.material = this.data.getUint8(startByte);
        mesh.materialId = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.getStringId(mesh.material);
        startByte++;
        // min bounds
        mesh.minBounds[0] = this.data.getFloat32(startByte);
        startByte += 4;
        mesh.minBounds[1] = this.data.getFloat32(startByte);
        startByte += 4;
        mesh.minBounds[2] = this.data.getFloat32(startByte);
        startByte += 4;
        // max bounds
        mesh.maxBounds[0] = this.data.getFloat32(startByte);
        startByte += 4;
        mesh.maxBounds[1] = this.data.getFloat32(startByte);
        startByte += 4;
        mesh.maxBounds[2] = this.data.getFloat32(startByte);
        startByte += 4;
        // vertex index
        mesh.vertexIndex[0] = this.data.getUint32(startByte);
        startByte += 4;
        mesh.vertexIndex[1] = this.data.getUint32(startByte);
        startByte += 4;
        // indice index
        mesh.indiceIndex[0] = this.data.getUint32(startByte);
        startByte += 4;
        mesh.indiceIndex[1] = this.data.getUint32(startByte);
        startByte += 4;
        mesh.verticies = new Float32Array(this.data.buffer, ...mesh.vertexIndex);
        mesh.indices = new Uint32Array(this.data.buffer, ...mesh.indiceIndex);
        mesh.vertexCount =
            mesh.vertexIndex[1] / _VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_1__.VoxelMeshVertexStructCursor.VertexFloatSize;
        mesh.indexCount = mesh.indiceIndex[1];
        return mesh;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addVoxelQuad: () => (/* binding */ addVoxelQuad),
/* harmony export */   addVoxelTriangle: () => (/* binding */ addVoxelTriangle)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelShaderData */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelShaderData.js");
/* harmony import */ var _VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");



const vector1ShaderData = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const vector2ShaderData = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const vector3ShaderData = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const vector4ShaderData = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const vector1Metadata = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const vector2Metadata = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const vector3Metadata = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const vector4Metadata = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create();
const worldContextCache = { x: 0, y: 0, z: 0 };
function clamp01(value) {
    return Math.min(1, Math.max(0, value));
}
function computeShelter(nVoxel, x, y, z) {
    let solidCount = 0;
    for (let dy = 1; dy <= 3; dy++) {
        const cursor = nVoxel.getVoxel(x, y + dy, z);
        if (cursor && cursor.isRenderable() && cursor.isOpaque())
            solidCount++;
    }
    return solidCount / 3;
}
const cardinalOffsets = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
];
function computeWorldContext(builder, x, y, z) {
    let opaqueCount = 0;
    let sameIdCount = 0;
    let maxSun = 0;
    const currentId = builder.voxel.getVoxelId();
    for (let i = 0; i < 6; i++) {
        const [dx, dy, dz] = cardinalOffsets[i];
        const neighbor = builder.nVoxel.getVoxel(x + dx, y + dy, z + dz);
        if (neighbor) {
            if (neighbor.isRenderable() && neighbor.isOpaque()) {
                opaqueCount++;
                if (neighbor.getVoxelId() === currentId)
                    sameIdCount++;
            }
            else {
                const light = neighbor.getLight();
                if (light >= 0) {
                    const sun = light & 0xf;
                    if (sun > maxSun)
                        maxSun = sun;
                }
            }
        }
    }
    worldContextCache.x = maxSun / 15;
    worldContextCache.y = opaqueCount / 6;
    worldContextCache.z = 1 - sameIdCount / 6;
    return worldContextCache;
}
function createSurfaceMetadata(normal, aoValue, positionY, shelter, target) {
    const topExposure = clamp01(normal.y);
    const slope = clamp01(1 - Math.abs(normal.y));
    const rawCavity = clamp01(aoValue / 3);
    const cavity = clamp01(rawCavity * 0.7 + shelter * 0.3);
    const heightNorm = clamp01((positionY - 16) / 112);
    target.x = topExposure;
    target.y = slope;
    target.z = cavity;
    target.w = heightNorm;
    return target;
}
function addVoxelTriangle(builder, tri) {
    if (!builder.mesh)
        return;
    const origin = builder.origin;
    const worldLight = builder.vars.light;
    const worldAO = builder.vars.ao;
    const animData = builder.vars.animation;
    const texture = builder.vars.textureIndex;
    const overlayTextures = builder.vars.overlayTextures;
    const posY = builder.position.y;
    const shelter = computeShelter(builder.nVoxel, builder.position.x, builder.position.y, builder.position.z);
    const wctx = computeWorldContext(builder, builder.position.x, builder.position.y, builder.position.z);
    const topRightPos = tri.positions.vertices[0];
    const topLeftPos = tri.positions.vertices[1];
    const bottomLeftPos = tri.positions.vertices[2];
    const topRightNor = tri.normals.vertices[0];
    const topLeftNor = tri.normals.vertices[1];
    const bottomLeftNor = tri.normals.vertices[2];
    const topRightVoxelData = _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.create(worldLight.vertices[0 /* QuadVerticies.TopRight */], worldLight.vertices[1 /* QuadVerticies.TopLeft */], worldLight.vertices[2 /* QuadVerticies.BottomLeft */], worldLight.vertices[3 /* QuadVerticies.BottomRight */], worldAO.vertices[0 /* QuadVerticies.TopRight */], worldAO.vertices[1 /* QuadVerticies.TopLeft */], worldAO.vertices[2 /* QuadVerticies.BottomLeft */], worldAO.vertices[3 /* QuadVerticies.BottomRight */], animData.vertices[0 /* QuadVerticies.TopRight */], 0 /* QuadVerticies.TopRight */, vector1ShaderData);
    const topRightMetadata = createSurfaceMetadata(topRightNor, worldAO.vertices[0 /* QuadVerticies.TopRight */], posY, shelter, vector1Metadata);
    const topLeftVoxelData = _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.create(worldLight.vertices[0 /* QuadVerticies.TopRight */], worldLight.vertices[1 /* QuadVerticies.TopLeft */], worldLight.vertices[2 /* QuadVerticies.BottomLeft */], worldLight.vertices[3 /* QuadVerticies.BottomRight */], worldAO.vertices[0 /* QuadVerticies.TopRight */], worldAO.vertices[1 /* QuadVerticies.TopLeft */], worldAO.vertices[2 /* QuadVerticies.BottomLeft */], worldAO.vertices[3 /* QuadVerticies.BottomRight */], animData.vertices[1 /* QuadVerticies.TopLeft */], 1 /* QuadVerticies.TopLeft */, vector2ShaderData);
    const topLeftMetadata = createSurfaceMetadata(topLeftNor, worldAO.vertices[1 /* QuadVerticies.TopLeft */], posY, shelter, vector2Metadata);
    const bottomLeftVoxelData = _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.create(worldLight.vertices[0 /* QuadVerticies.TopRight */], worldLight.vertices[1 /* QuadVerticies.TopLeft */], worldLight.vertices[2 /* QuadVerticies.BottomLeft */], worldLight.vertices[3 /* QuadVerticies.BottomRight */], worldAO.vertices[0 /* QuadVerticies.TopRight */], worldAO.vertices[1 /* QuadVerticies.TopLeft */], worldAO.vertices[2 /* QuadVerticies.BottomLeft */], worldAO.vertices[3 /* QuadVerticies.BottomRight */], animData.vertices[2 /* QuadVerticies.BottomLeft */], 2 /* QuadVerticies.BottomLeft */, vector3ShaderData);
    const bottomLeftMetadata = createSurfaceMetadata(bottomLeftNor, worldAO.vertices[2 /* QuadVerticies.BottomLeft */], posY, shelter, vector3Metadata);
    const indices = builder.mesh.indices;
    let indIndex = builder.mesh.indicieCount;
    let sides = tri.doubleSided ? 2 : 1;
    const baseIndex = builder.mesh.vertexCount;
    while (sides--) {
        const baseIndex = builder.mesh.vertexCount;
        builder.mesh.buffer.setIndex(baseIndex);
        addVertex(builder.mesh.buffer.curentIndex, builder.mesh.buffer.currentArray, origin, topRightPos, topRightNor, tri.uvs.vertices[0 /* QuadVerticies.TopRight */], topRightVoxelData, topRightMetadata, wctx, texture, overlayTextures);
        builder.mesh.buffer.setIndex(baseIndex + 1);
        addVertex(builder.mesh.buffer.curentIndex, builder.mesh.buffer.currentArray, origin, topLeftPos, topLeftNor, tri.uvs.vertices[1 /* QuadVerticies.TopLeft */], topLeftVoxelData, topLeftMetadata, wctx, texture, overlayTextures);
        builder.mesh.buffer.setIndex(baseIndex + 2);
        addVertex(builder.mesh.buffer.curentIndex, builder.mesh.buffer.currentArray, origin, bottomLeftPos, bottomLeftNor, tri.uvs.vertices[2 /* QuadVerticies.BottomLeft */], bottomLeftVoxelData, bottomLeftMetadata, wctx, texture, overlayTextures);
        builder.mesh.addVerticies(3, 3);
    }
    if (!tri.doubleSided) {
        let index = baseIndex;
        indices.setIndex(indIndex).currentArray[indices.curentIndex] = index;
        indices.setIndex(indIndex + 1).currentArray[indices.curentIndex] =
            index + 1;
        indices.setIndex(indIndex + 2).currentArray[indices.curentIndex] =
            index + 2;
    }
    else {
        let index = baseIndex;
        indices.setIndex(indIndex).currentArray[indices.curentIndex] = index;
        indices.setIndex(indIndex + 1).currentArray[indices.curentIndex] =
            index + 1;
        indices.setIndex(indIndex + 2).currentArray[indices.curentIndex] =
            index + 2;
        index += 3;
        indIndex += 3;
        indices.setIndex(indIndex).currentArray[indices.curentIndex] = index + 3;
        indices.setIndex(indIndex + 1).currentArray[indices.curentIndex] =
            index + 2;
        indices.setIndex(indIndex + 2).currentArray[indices.curentIndex] =
            index + 1;
    }
    builder.vars.reset();
}
function addVoxelQuad(builder, quad, targetBuilder = builder) {
    if (!targetBuilder.mesh)
        return;
    const origin = builder.origin;
    const worldLight = builder.vars.light;
    const worldAO = builder.vars.ao;
    const animData = builder.vars.animation;
    const texture = builder.vars.textureIndex;
    const overlayTextures = builder.vars.overlayTextures;
    const posY = builder.position.y;
    const shelter = computeShelter(builder.nVoxel, builder.position.x, builder.position.y, builder.position.z);
    const wctx = computeWorldContext(builder, builder.position.x, builder.position.y, builder.position.z);
    const topRightPos = quad.positions.vertices[0];
    const topLeftPos = quad.positions.vertices[1];
    const bottomLeftPos = quad.positions.vertices[2];
    const bottomRightPos = quad.positions.vertices[3];
    const topRightNor = quad.normals.vertices[0];
    const topLeftNor = quad.normals.vertices[1];
    const bottomLeftNor = quad.normals.vertices[2];
    const bottomRightNor = quad.normals.vertices[3];
    const topRightVoxelData = _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.create(worldLight.vertices[0 /* QuadVerticies.TopRight */], worldLight.vertices[1 /* QuadVerticies.TopLeft */], worldLight.vertices[2 /* QuadVerticies.BottomLeft */], worldLight.vertices[3 /* QuadVerticies.BottomRight */], worldAO.vertices[0 /* QuadVerticies.TopRight */], worldAO.vertices[1 /* QuadVerticies.TopLeft */], worldAO.vertices[2 /* QuadVerticies.BottomLeft */], worldAO.vertices[3 /* QuadVerticies.BottomRight */], animData.vertices[0 /* QuadVerticies.TopRight */], 0 /* QuadVerticies.TopRight */, vector1ShaderData);
    const topLeftVoxelData = _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.create(worldLight.vertices[0 /* QuadVerticies.TopRight */], worldLight.vertices[1 /* QuadVerticies.TopLeft */], worldLight.vertices[2 /* QuadVerticies.BottomLeft */], worldLight.vertices[3 /* QuadVerticies.BottomRight */], worldAO.vertices[0 /* QuadVerticies.TopRight */], worldAO.vertices[1 /* QuadVerticies.TopLeft */], worldAO.vertices[2 /* QuadVerticies.BottomLeft */], worldAO.vertices[3 /* QuadVerticies.BottomRight */], animData.vertices[1 /* QuadVerticies.TopLeft */], 1 /* QuadVerticies.TopLeft */, vector2ShaderData);
    const bottomLeftVoxelData = _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.create(worldLight.vertices[0 /* QuadVerticies.TopRight */], worldLight.vertices[1 /* QuadVerticies.TopLeft */], worldLight.vertices[2 /* QuadVerticies.BottomLeft */], worldLight.vertices[3 /* QuadVerticies.BottomRight */], worldAO.vertices[0 /* QuadVerticies.TopRight */], worldAO.vertices[1 /* QuadVerticies.TopLeft */], worldAO.vertices[2 /* QuadVerticies.BottomLeft */], worldAO.vertices[3 /* QuadVerticies.BottomRight */], animData.vertices[2 /* QuadVerticies.BottomLeft */], 2 /* QuadVerticies.BottomLeft */, vector3ShaderData);
    const bottomRightVoxelData = _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.create(worldLight.vertices[0 /* QuadVerticies.TopRight */], worldLight.vertices[1 /* QuadVerticies.TopLeft */], worldLight.vertices[2 /* QuadVerticies.BottomLeft */], worldLight.vertices[3 /* QuadVerticies.BottomRight */], worldAO.vertices[0 /* QuadVerticies.TopRight */], worldAO.vertices[1 /* QuadVerticies.TopLeft */], worldAO.vertices[2 /* QuadVerticies.BottomLeft */], worldAO.vertices[3 /* QuadVerticies.BottomRight */], animData.vertices[3 /* QuadVerticies.BottomRight */], 3 /* QuadVerticies.BottomRight */, vector4ShaderData);
    const topRightMetadata = createSurfaceMetadata(topRightNor, worldAO.vertices[0 /* QuadVerticies.TopRight */], posY, shelter, vector1Metadata);
    const topLeftMetadata = createSurfaceMetadata(topLeftNor, worldAO.vertices[1 /* QuadVerticies.TopLeft */], posY, shelter, vector2Metadata);
    const bottomLeftMetadata = createSurfaceMetadata(bottomLeftNor, worldAO.vertices[2 /* QuadVerticies.BottomLeft */], posY, shelter, vector3Metadata);
    const bottomRightMetadata = createSurfaceMetadata(bottomRightNor, worldAO.vertices[3 /* QuadVerticies.BottomRight */], posY, shelter, vector4Metadata);
    const indices = targetBuilder.mesh.indices;
    let indIndex = targetBuilder.mesh.indicieCount;
    const baseIndex = targetBuilder.mesh.vertexCount;
    targetBuilder.mesh.buffer.setIndex(baseIndex);
    addVertex(targetBuilder.mesh.buffer.curentIndex, targetBuilder.mesh.buffer.currentArray, origin, topRightPos, topRightNor, quad.uvs.vertices[0 /* QuadVerticies.TopRight */], topRightVoxelData, topRightMetadata, wctx, texture, overlayTextures);
    targetBuilder.mesh.buffer.setIndex(baseIndex + 1);
    addVertex(targetBuilder.mesh.buffer.curentIndex, targetBuilder.mesh.buffer.currentArray, origin, topLeftPos, topLeftNor, quad.uvs.vertices[1 /* QuadVerticies.TopLeft */], topLeftVoxelData, topLeftMetadata, wctx, texture, overlayTextures);
    targetBuilder.mesh.buffer.setIndex(baseIndex + 2);
    addVertex(targetBuilder.mesh.buffer.curentIndex, targetBuilder.mesh.buffer.currentArray, origin, bottomLeftPos, bottomLeftNor, quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */], bottomLeftVoxelData, bottomLeftMetadata, wctx, texture, overlayTextures);
    targetBuilder.mesh.buffer.setIndex(baseIndex + 3);
    addVertex(targetBuilder.mesh.buffer.curentIndex, targetBuilder.mesh.buffer.currentArray, origin, bottomRightPos, bottomRightNor, quad.uvs.vertices[3 /* QuadVerticies.BottomRight */], bottomRightVoxelData, bottomRightMetadata, wctx, texture, overlayTextures);
    indIndex = targetBuilder.mesh.indicieCount;
    if (!quad.doubleSided) {
        let index = baseIndex;
        indices.setIndex(indIndex).currentArray[indices.curentIndex] = index;
        indices.setIndex(indIndex + 1).currentArray[indices.curentIndex] =
            index + 1;
        indices.setIndex(indIndex + 2).currentArray[indices.curentIndex] =
            index + 2;
        indices.setIndex(indIndex + 3).currentArray[indices.curentIndex] =
            index + 2;
        indices.setIndex(indIndex + 4).currentArray[indices.curentIndex] =
            index + 3;
        indices.setIndex(indIndex + 5).currentArray[indices.curentIndex] = index;
        targetBuilder.mesh.addVerticies(4, 6);
    }
    else {
        let index = baseIndex;
        indices.setIndex(indIndex).currentArray[indices.curentIndex] = index;
        indices.setIndex(indIndex + 1).currentArray[indices.curentIndex] =
            index + 1;
        indices.setIndex(indIndex + 2).currentArray[indices.curentIndex] =
            index + 2;
        indices.setIndex(indIndex + 3).currentArray[indices.curentIndex] =
            index + 2;
        indices.setIndex(indIndex + 4).currentArray[indices.curentIndex] =
            index + 3;
        indices.setIndex(indIndex + 5).currentArray[indices.curentIndex] = index;
        indIndex += 6;
        indices.setIndex(indIndex).currentArray[indices.curentIndex] = index;
        indices.setIndex(indIndex + 1).currentArray[indices.curentIndex] =
            index + 3;
        indices.setIndex(indIndex + 2).currentArray[indices.curentIndex] =
            index + 2;
        indices.setIndex(indIndex + 3).currentArray[indices.curentIndex] =
            index + 2;
        indices.setIndex(indIndex + 4).currentArray[indices.curentIndex] =
            index + 1;
        indices.setIndex(indIndex + 5).currentArray[indices.curentIndex] = index;
        targetBuilder.mesh.addVerticies(4, 12);
    }
    builder.vars.reset();
}
function addVertex(index, array, origin, position, normal, uvs, voxelData, metadata, worldContext, texture, overlayTextures) {
    index *= _VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.VertexFloatSize;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.PositionOffset + index] =
        position.x + origin.x;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.PositionOffset + index + 1] =
        position.y + origin.y;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.PositionOffset + index + 2] =
        position.z + origin.z;
    // Dissolution padding slots — must be 0 so the dissolution discard guard
    // (vDissolutionProximity > 0.01) never fires for non-organic regular quads.
    // SubdivisionBuilder overwrites these with real values for organic vertices.
    array[index + 3] = 0.0; // dissolutionProximity
    array[index + 7] = 0.0; // pullStrength
    array[index + 11] = 0.0; // subdivLevel
    array[index + 17] = 0.0; // pullDirectionBias
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.UVOffset + index] = uvs.x;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.UVOffset + index + 1] = uvs.y;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.NormalOffset + index] = normal.x;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.NormalOffset + index + 1] = normal.y;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.NormalOffset + index + 2] = normal.z;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.TextureIndexOffset + index] =
        _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.createTextureIndex(texture, overlayTextures.x);
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.TextureIndexOffset + index + 1] =
        _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.createTextureIndex(overlayTextures.y, overlayTextures.z);
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.TextureIndexOffset + index + 2] =
        _VoxelShaderData__WEBPACK_IMPORTED_MODULE_1__.VoxelShaderData.createTextureIndex(overlayTextures.w, 0);
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.ColorOffset + index] = worldContext.x;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.ColorOffset + index + 1] = worldContext.y;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.ColorOffset + index + 2] = worldContext.z;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.VoxelDataOFfset + index] = voxelData.x;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.VoxelDataOFfset + index + 1] = voxelData.y;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.VoxelDataOFfset + index + 2] = voxelData.z;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.VoxelDataOFfset + index + 3] = voxelData.w;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.MetadataOffset + index] = metadata.x;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.MetadataOffset + index + 1] = metadata.y;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.MetadataOffset + index + 2] = metadata.z;
    array[_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_2__.VoxelMeshVertexConstants.MetadataOffset + index + 3] = metadata.w;
    // subdivAO neutral sentinel: 0.5 maps smoothstep(0.1,0.9,0.5)→0.5 → dveMicroAO=1.0
    // (unchanged from pre-dissolution default). Subdivision quads override this in SubdivisionBuilder.
    array[index + 26] = 0.5;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js"
/*!**************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js ***!
  \**************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelMeshVertexConstants: () => (/* binding */ VoxelMeshVertexConstants),
/* harmony export */   VoxelMeshVertexStructCursor: () => (/* binding */ VoxelMeshVertexStructCursor)
/* harmony export */ });
const VoxelMeshVertexConstants = {
    VertexFloatSize: 28,
    VertexByteSize: 28 * 4,
    PositionOffset: 0,
    NormalOffset: 4,
    TextureIndexOffset: 8,
    UVOffset: 12,
    ColorOffset: 14,
    VoxelDataOFfset: 18,
    MetadataOffset: 22,
    // Dissolution / subdivision data packed into the padding slots and tail floats
    DissolutionProximityOffset: 3, // padding[0] — after position xyz
    PullStrengthOffset: 7, // padding[1] — after normal xyz
    SubdivLevelOffset: 11, // padding[2] — after textureIndex xyz
    PullDirectionBiasOffset: 17, // padding[3] — after color rgb
    SubdivAOOffset: 26, // tail float 0 — vertex-baked AO
    PhNormalizedOffset: 27, // tail float 1 — phase-height normalized
};
class VoxelMeshVertexStructCursor {
    static VertexFloatSize = 28;
    static VertexByteSize = this.VertexFloatSize * 4;
    static PositionOffset = 0;
    static NormalOffset = 4;
    static TextureIndexOffset = 8;
    static UVOffset = 12;
    static ColorOffset = 14;
    static VoxelDataOFfset = 18;
    static MetadataOffset = 22;
    // Dissolution / subdivision data packed into the padding slots and tail floats
    static DissolutionProximityOffset = 3; // padding[0] — after position xyz
    static PullStrengthOffset = 7; // padding[1] — after normal xyz
    static SubdivLevelOffset = 11; // padding[2] — after textureIndex xyz
    static PullDirectionBiasOffset = 17; // padding[3] — after color rgb
    static SubdivAOOffset = 26; // tail float 0 — vertex-baked AO
    static PhNormalizedOffset = 27; // tail float 1 — phase-height normalized
    // position
    get positionX() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.PositionOffset];
    }
    set positionX(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.PositionOffset] =
            value;
    }
    get positionY() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.PositionOffset + 1];
    }
    set positionY(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.PositionOffset + 1] =
            value;
    }
    get positionZ() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.PositionOffset + 2];
    }
    set positionZ(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.PositionOffset + 2] =
            value;
    }
    // normal
    get normalX() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.NormalOffset];
    }
    set normalX(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.NormalOffset] =
            value;
    }
    get normalY() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.NormalOffset + 1];
    }
    set normalY(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.NormalOffset + 1] =
            value;
    }
    get normalZ() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.NormalOffset + 2];
    }
    set normalZ(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.NormalOffset + 2] =
            value;
    }
    // voxel data
    get voxelDataX() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset];
    }
    set voxelDataX(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset] =
            value;
    }
    get voxelDataY() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset + 1];
    }
    set voxelDataY(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset + 1] = value;
    }
    get voxelDataZ() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset + 2];
    }
    set voxelDataZ(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset + 2] = value;
    }
    get voxelDataW() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset + 3];
    }
    set voxelDataW(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.VoxelDataOFfset + 3] = value;
    }
    // metadata
    get metadataX() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset];
    }
    set metadataX(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset] =
            value;
    }
    get metadataY() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset + 1];
    }
    set metadataY(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset + 1] = value;
    }
    get metadataZ() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset + 2];
    }
    set metadataZ(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset + 2] = value;
    }
    get metadataW() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset + 3];
    }
    set metadataW(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.MetadataOffset + 3] = value;
    }
    // texture index
    get textureIndexX() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.TextureIndexOffset];
    }
    set textureIndexX(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.TextureIndexOffset] =
            value;
    }
    get textureIndexY() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.TextureIndexOffset + 1];
    }
    set textureIndexY(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.TextureIndexOffset + 1] = value;
    }
    get textureIndexZ() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.TextureIndexOffset + 2];
    }
    set textureIndexZ(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.TextureIndexOffset + 2] = value;
    }
    // uv
    get uvX() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.UVOffset];
    }
    set uvX(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.UVOffset] = value;
    }
    get uvY() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.UVOffset + 1];
    }
    set uvY(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.UVOffset + 1] =
            value;
    }
    // color
    get colorR() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.ColorOffset];
    }
    set colorR(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.ColorOffset] = value;
    }
    get colorG() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.ColorOffset + 1];
    }
    set colorG(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.ColorOffset + 1] =
            value;
    }
    get colorB() {
        return this.data[this.trueIndex + VoxelMeshVertexStructCursor.ColorOffset + 2];
    }
    set colorB(value) {
        this.data[this.trueIndex + VoxelMeshVertexStructCursor.ColorOffset + 2] =
            value;
    }
    trueIndex = 0;
    _index = 0;
    data;
    get index() {
        return this._index;
    }
    set index(index) {
        this._index = index;
        this.trueIndex = index * VoxelMeshVertexStructCursor.VertexFloatSize;
    }
    constructor(data) {
        if (data)
            this.data = data;
    }
    toJSON() {
        return {
            position: [this.positionX, this.positionY, this.positionZ],
            normal: [this.normalX, this.normalY, this.normalZ],
            voxelData: [
                this.voxelDataX,
                this.voxelDataY,
                this.voxelDataZ,
                this.voxelDataW,
            ],
            textureIndex: [
                this.textureIndexX,
                this.textureIndexY,
                this.textureIndexZ,
            ],
            uv: [this.uvX, this.uvY],
            color: [this.colorR, this.colorG, this.colorB],
            metadata: [
                this.metadataX,
                this.metadataY,
                this.metadataZ,
                this.metadataW,
            ],
        };
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelShaderData.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelShaderData.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelShaderData: () => (/* binding */ VoxelShaderData)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

var WindAffectedAnimStates;
(function (WindAffectedAnimStates) {
    WindAffectedAnimStates[WindAffectedAnimStates["Panel"] = 1] = "Panel";
    WindAffectedAnimStates[WindAffectedAnimStates["CrossPanel"] = 2] = "CrossPanel";
    WindAffectedAnimStates[WindAffectedAnimStates["Box"] = 3] = "Box";
})(WindAffectedAnimStates || (WindAffectedAnimStates = {}));
class VoxelShaderData {
    static AnimationStates = {
        WindAffected: WindAffectedAnimStates,
    };
    static v = 0xffff + 0xf + 0xf;
    static LightMask = 0xffff;
    static AOMask = 0b11;
    static VertexMask = 0b11;
    static AnimationMask = 0b11;
    static TextureIndexMax = 0xffff;
    static createTextureIndex(index1, index2) {
        let value = 0;
        value =
            (value & ~(this.TextureIndexMax << 0)) |
                ((index1 & this.TextureIndexMax) << 0);
        value =
            (value & ~(this.TextureIndexMax << 16)) |
                ((index2 & this.TextureIndexMax) << 16);
        return value;
    }
    static create(light1, light2, light3, light4, ao1, ao2, ao3, ao4, animation, vertexIndex, ref = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector4Like.Create()) {
        let x = 0;
        x |= (light1 & this.LightMask) << 0;
        x |= (ao1 & this.AOMask) << 16;
        x |= (ao2 & this.AOMask) << 18;
        x |= (ao3 & this.AOMask) << 20;
        x |= (ao4 & this.AOMask) << 22;
        ref.x = x;
        let y = 0;
        y |= (light2 & this.LightMask) << 0;
        y |= (animation & this.AnimationMask) << 16;
        ref.y = y;
        let z = 0;
        z |= (light3 & this.LightMask) << 0;
        z |= (vertexIndex & this.VertexMask) << 16;
        ref.z = z;
        let w = 0;
        w |= (light4 & this.LightMask) << 0;
        ref.w = w;
        return ref;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/CalcConstants.js"
/*!**********************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/CalcConstants.js ***!
  \**********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CenterDirectionIndex: () => (/* binding */ CenterDirectionIndex),
/* harmony export */   DirectionIndexes: () => (/* binding */ DirectionIndexes),
/* harmony export */   GeometryCheckSetIndexes: () => (/* binding */ GeometryCheckSetIndexes),
/* harmony export */   GradientCheckSets: () => (/* binding */ GradientCheckSets),
/* harmony export */   GradientCheckSetsArray: () => (/* binding */ GradientCheckSetsArray),
/* harmony export */   getInterpolationValue: () => (/* binding */ getInterpolationValue),
/* harmony export */   shouldCauseFlip: () => (/* binding */ shouldCauseFlip)
/* harmony export */ });
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../Math */ "../../packages/vlox/dist/Math/index.js");
/* harmony import */ var _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../Voxels/Geometry/VoxelRelativeCubeIndex */ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Voxels/Cursor/VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");



const GradientCheckSets = [];
GradientCheckSets[0 /* VoxelFaces.Up */] = [];
GradientCheckSets[0 /* VoxelFaces.Up */][0 /* QuadVerticies.TopRight */] = [
    //1
    1, 1, 0,
    //2
    0, 1, 1,
    //3
    1, 1, 1,
];
GradientCheckSets[0 /* VoxelFaces.Up */][1 /* QuadVerticies.TopLeft */] = [
    //1
    -1, 1, 0,
    //2
    0, 1, 1,
    //3
    -1, 1, 1,
];
GradientCheckSets[0 /* VoxelFaces.Up */][2 /* QuadVerticies.BottomLeft */] = [
    //1
    -1, 1, 0,
    //2
    0, 1, -1,
    //3
    -1, 1, -1,
];
GradientCheckSets[0 /* VoxelFaces.Up */][3 /* QuadVerticies.BottomRight */] = [
    //1
    1, 1, 0,
    //2
    0, 1, -1,
    //3
    1, 1, -1,
];
GradientCheckSets[1 /* VoxelFaces.Down */] = [];
GradientCheckSets[1 /* VoxelFaces.Down */][0 /* QuadVerticies.TopRight */] = [
    //1
    -1, -1, 0,
    //2
    0, -1, 1,
    //3
    -1, -1, 1,
];
GradientCheckSets[1 /* VoxelFaces.Down */][1 /* QuadVerticies.TopLeft */] = [
    //1
    1, -1, 0,
    //2
    0, -1, 1,
    //3
    1, -1, 1,
];
GradientCheckSets[1 /* VoxelFaces.Down */][2 /* QuadVerticies.BottomLeft */] = [
    //1
    1, -1, 0,
    //2
    0, -1, -1,
    //3
    1, -1, -1,
];
GradientCheckSets[1 /* VoxelFaces.Down */][3 /* QuadVerticies.BottomRight */] = [
    //1
    -1, -1, 0,
    //2
    0, -1, -1,
    //3
    -1, -1, -1,
];
GradientCheckSets[4 /* VoxelFaces.East */] = [];
GradientCheckSets[4 /* VoxelFaces.East */][0 /* QuadVerticies.TopRight */] = [
    //1
    1, 0, 1,
    //2
    1, 1, 0,
    //3
    1, 1, 1,
];
GradientCheckSets[4 /* VoxelFaces.East */][1 /* QuadVerticies.TopLeft */] = [
    //1
    1, 0, -1,
    //2
    1, 1, 0,
    //3
    1, 1, -1,
];
GradientCheckSets[4 /* VoxelFaces.East */][2 /* QuadVerticies.BottomLeft */] = [
    //1
    1, 0, -1,
    //2
    1, -1, 0,
    //3
    1, -1, -1,
];
GradientCheckSets[4 /* VoxelFaces.East */][3 /* QuadVerticies.BottomRight */] = [
    //1
    1, 0, 1,
    //2
    1, -1, 0,
    //3
    1, -1, 1,
];
GradientCheckSets[5 /* VoxelFaces.West */] = [];
GradientCheckSets[5 /* VoxelFaces.West */][0 /* QuadVerticies.TopRight */] = [
    //1
    -1, 0, -1,
    //2
    -1, 1, 0,
    //3
    -1, 1, -1,
];
GradientCheckSets[5 /* VoxelFaces.West */][1 /* QuadVerticies.TopLeft */] = [
    //1
    -1, 0, 1,
    //2
    -1, 1, 0,
    //3
    -1, 1, 1,
];
GradientCheckSets[5 /* VoxelFaces.West */][2 /* QuadVerticies.BottomLeft */] = [
    //1
    -1, 0, 1,
    //2
    -1, -1, 0,
    //3
    -1, -1, 1,
];
GradientCheckSets[5 /* VoxelFaces.West */][3 /* QuadVerticies.BottomRight */] = [
    //1
    -1, 0, -1,
    //2
    -1, -1, 0,
    //3
    -1, -1, -1,
];
GradientCheckSets[3 /* VoxelFaces.South */] = [];
GradientCheckSets[3 /* VoxelFaces.South */][0 /* QuadVerticies.TopRight */] = [
    //1
    1, 0, -1,
    //2
    0, 1, -1,
    //3
    1, 1, -1,
];
GradientCheckSets[3 /* VoxelFaces.South */][1 /* QuadVerticies.TopLeft */] = [
    //1
    -1, 0, -1,
    //2
    0, 1, -1,
    //3
    -1, 1, -1,
];
GradientCheckSets[3 /* VoxelFaces.South */][2 /* QuadVerticies.BottomLeft */] = [
    //1
    -1, 0, -1,
    //2
    0, -1, -1,
    //3
    -1, -1, -1,
];
GradientCheckSets[3 /* VoxelFaces.South */][3 /* QuadVerticies.BottomRight */] = [
    //1
    1, 0, -1,
    //2
    0, -1, -1,
    //3
    1, -1, -1,
];
GradientCheckSets[2 /* VoxelFaces.North */] = [];
GradientCheckSets[2 /* VoxelFaces.North */][0 /* QuadVerticies.TopRight */] = [
    //1
    -1, 0, 1,
    //2
    0, 1, 1,
    //3
    -1, 1, 1,
];
GradientCheckSets[2 /* VoxelFaces.North */][1 /* QuadVerticies.TopLeft */] = [
    //1
    1, 0, 1,
    //2
    0, 1, 1,
    //3
    1, 1, 1,
];
GradientCheckSets[2 /* VoxelFaces.North */][2 /* QuadVerticies.BottomLeft */] = [
    //1
    1, 0, 1,
    //2
    0, -1, 1,
    //3
    1, -1, 1,
];
GradientCheckSets[2 /* VoxelFaces.North */][3 /* QuadVerticies.BottomRight */] = [
    //1
    -1, 0, 1,
    //2
    0, -1, 1,
    //3
    -1, -1, 1,
];
const GradientCheckSetsArray = new Int8Array(6 * 4 * 9);
const verts = [
    0 /* QuadVerticies.TopRight */,
    1 /* QuadVerticies.TopLeft */,
    2 /* QuadVerticies.BottomLeft */,
    3 /* QuadVerticies.BottomRight */,
];
const faceLength = 9 * 4;
for (const face of _Math__WEBPACK_IMPORTED_MODULE_0__.VoxelFacesArray) {
    for (let v = 0; v < verts.length; v++) {
        for (let i = 0; i < 9; i++) {
            GradientCheckSetsArray[face * faceLength + verts[v] * 9 + i] =
                GradientCheckSets[face][verts[v]][i];
        }
    }
}
const GeometryCheckSetIndexes = [];
for (const face of _Math__WEBPACK_IMPORTED_MODULE_0__.VoxelFacesArray) {
    GeometryCheckSetIndexes[face] ??= [];
    for (let v = 0; v < verts.length; v++) {
        GeometryCheckSetIndexes[face][verts[v]] ??= [];
        let checkSetIndex = 0;
        for (let i = 0; i < 9; i += 3) {
            const x = GradientCheckSets[face][verts[v]][i];
            const y = GradientCheckSets[face][verts[v]][i + 1];
            const z = GradientCheckSets[face][verts[v]][i + 2];
            GeometryCheckSetIndexes[face][verts[v]][checkSetIndex] =
                _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(x, y, z);
            checkSetIndex++;
        }
    }
}
const CenterDirectionIndex = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(0, 0, 0);
const DirectionIndexes = [];
DirectionIndexes[0 /* VoxelFaces.Up */] = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(0, 1, 0);
DirectionIndexes[1 /* VoxelFaces.Down */] = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(0, -1, 0);
DirectionIndexes[2 /* VoxelFaces.North */] = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(0, 0, 1);
DirectionIndexes[3 /* VoxelFaces.South */] = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(0, 0, -1);
DirectionIndexes[4 /* VoxelFaces.East */] = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(1, 0, 0);
DirectionIndexes[5 /* VoxelFaces.West */] = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_1__.VoxelRelativeCubeIndex.getIndex(-1, 0, 0);
/**
quad flip
2       1
|    /  |
|   /   |
|  /    |
| /     |
3       4
*/
function isMax3(num, v1, v2, v3) {
    return num > v1 && num > v2 && num > v3;
}
function isAllEqual(num, v1, v2, v3) {
    return num == v1 && v1 == v2 && v2 == v3;
}
function shouldCauseFlip(topRight, topLeft, bottomLeft, bottomRight) {
    if (isAllEqual(topRight, topLeft, bottomRight, bottomLeft))
        return false;
    if (isMax3(bottomRight, topLeft, bottomLeft, topRight) ||
        isMax3(topLeft, bottomLeft, bottomRight, topRight))
        return false;
    if (isMax3(topRight, topLeft, bottomLeft, bottomRight) ||
        isMax3(bottomLeft, topLeft, bottomRight, topRight))
        return true;
    return (topRight + bottomLeft) / 2 > (topLeft + bottomRight) / 2;
}
const lightData = new _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_2__.VoxelLightData();
function getInterpolationValue(value, weights) {
    return lightData.createLightValue(lightData.getS(value[0]) * weights[0] +
        lightData.getS(value[1]) * weights[1] +
        lightData.getS(value[2]) * weights[2] +
        lightData.getS(value[3]) * weights[3], lightData.getR(value[0]) * weights[0] +
        lightData.getR(value[1]) * weights[1] +
        lightData.getR(value[2]) * weights[2] +
        lightData.getR(value[3]) * weights[3], lightData.getG(value[0]) * weights[0] +
        lightData.getG(value[1]) * weights[1] +
        lightData.getG(value[2]) * weights[2] +
        lightData.getG(value[3]) * weights[3], lightData.getB(value[0]) * weights[0] +
        lightData.getB(value[1]) * weights[1] +
        lightData.getB(value[2]) * weights[2] +
        lightData.getB(value[3]) * weights[3]);
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/FaceDataCalc.js"
/*!*********************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/FaceDataCalc.js ***!
  \*********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ calculateFaceData)
/* harmony export */ });
/* harmony import */ var _Math_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../Math/index.js */ "../../packages/vlox/dist/Math/index.js");
/* harmony import */ var _CalcConstants_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./CalcConstants.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/CalcConstants.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Voxels/Cursor/VoxelLightData.js */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");



const lightData = new _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_2__.VoxelLightData();
function calculateFaceData(face, builder) {
    const x = builder.position.x;
    const y = builder.position.y;
    const z = builder.position.z;
    const vertexData = builder.lightData[face];
    const checkSet = _CalcConstants_js__WEBPACK_IMPORTED_MODULE_1__.GradientCheckSets[face];
    let startLight = 0;
    if (builder.voxel.isLightSource()) {
        startLight = builder.voxel.getLightSourceValue();
    }
    else {
        let hashed = builder.space.getHash(builder.nVoxel, x + _Math_index_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceDirections[face][0], y + _Math_index_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceDirections[face][1], z + _Math_index_js__WEBPACK_IMPORTED_MODULE_0__.VoxelFaceDirections[face][2]);
        startLight = builder.space.lightCache[hashed];
        if (startLight <= 0) {
            hashed = builder.space.getHash(builder.nVoxel, x, y, z);
            startLight = builder.space.lightCache[hashed];
        }
    }
    if (startLight < 0)
        startLight = 0;
    const startS = lightData.getS(startLight);
    const startR = lightData.getR(startLight);
    const startG = lightData.getG(startLight);
    const startB = lightData.getB(startLight);
    for (let vertex = 0; vertex < 4; vertex++) {
        vertexData[vertex] = startLight;
        let s = startS;
        let r = startR;
        let g = startG;
        let b = startB;
        for (let i = 0; i < 9; i += 3) {
            const hashed = builder.space.getHash(builder.nVoxel, checkSet[vertex][i] + x, checkSet[vertex][i + 1] + y, checkSet[vertex][i + 2] + z);
            const nl = builder.space.lightCache[hashed];
            if (nl <= 0)
                continue;
            let ns = lightData.getS(nl);
            let nr = lightData.getR(nl);
            let ng = lightData.getG(nl);
            let nb = lightData.getB(nl);
            if (s < ns)
                s = ns;
            if (r < nr)
                r = nr;
            if (g < ng)
                g = ng;
            if (b < nb)
                b = nb;
        }
        vertexData[vertex] = lightData.createLightValue(s, r, g, b);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/CullRulledFace.js"
/*!************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/CullRulledFace.js ***!
  \************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CullRulledFace: () => (/* binding */ CullRulledFace)
/* harmony export */ });
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");
/* harmony import */ var _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Voxels/Geometry/VoxelRelativeCubeIndex */ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js");



function CullRulledFace(builder, trueFaceIndex) {
    const faceCullMap = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.faceCullMap;
    const faceIndexes = faceCullMap[trueFaceIndex];
    if (!faceIndexes)
        return true;
    const space = builder.space;
    const foundHash = space.foundHash;
    const voxelCache = space.voxelCache;
    const trueVoxelCache = space.trueVoxelCache;
    const reltionalVoxelCache = space.reltionalVoxelCache;
    const reltionalStateCache = space.reltionalStateCache;
    const posX = builder.position.x;
    const posY = builder.position.y;
    const posZ = builder.position.z;
    const nVoxel = builder.nVoxel;
    const geometryIndexLUT = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryIndex;
    const rulelessIndex = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.rulelessIndex;
    const cullingProcedures = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryCullingProcedures;
    const cullingProceduresIndex = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryCullingProceduresIndex;
    const faceCullIndex = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.faceCullIndex;
    const voxelIdToState = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.voxelIdToState;
    const currentVoxelId = builder.voxel.getVoxelId();
    for (let i = 0; i < faceIndexes.length; i++) {
        const directionIndex = faceIndexes[i];
        const p = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_2__.VoxelRelativeCubeIndexPositionMap[directionIndex];
        const hashed = space.getHash(nVoxel, posX + p[0], posY + p[1], posZ + p[2]);
        if (foundHash[hashed] < 2)
            continue;
        const voxelId = voxelCache[hashed];
        const reltionalVoxelId = reltionalVoxelCache[hashed];
        const geometryIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getGeometryIndex(voxelId, reltionalVoxelId);
        const offsetBaseGeometry = geometryIndexLUT[geometryIndex];
        if (offsetBaseGeometry) {
            for (let j = 0; j < offsetBaseGeometry.length; j++) {
                const geoId = offsetBaseGeometry[j];
                if (rulelessIndex[geoId])
                    continue;
                const cullingProcedure = cullingProcedures[cullingProceduresIndex[geoId]];
                const procType = cullingProcedure.type;
                if (procType === "transparent") {
                    if (trueVoxelCache[hashed] !== currentVoxelId)
                        continue;
                }
                if (procType == "none") {
                    continue;
                }
                if (faceCullIndex.getValue(geoId, directionIndex, trueFaceIndex) === 1) {
                    return false;
                }
            }
        }
        const trueVoxelId = trueVoxelCache[hashed];
        const offsetConditionalGeometry = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.getConditionalGeometryNodes(trueVoxelId);
        if (offsetConditionalGeometry) {
            const modelState = voxelIdToState[voxelId];
            const relationalModState = reltionalStateCache[hashed];
            for (let j = 0; j < offsetConditionalGeometry.length; j++) {
                const [condGeoId, requiredModelState, requiredRelationalModelState] = offsetConditionalGeometry[j];
                if (requiredModelState !== modelState ||
                    !requiredRelationalModelState[relationalModState]) {
                    continue;
                }
                const geometries = geometryIndexLUT[condGeoId];
                for (let k = 0; k < geometries.length; k++) {
                    const geoId = geometries[k];
                    if (rulelessIndex[geoId])
                        continue;
                    const cullingProcedure = cullingProcedures[cullingProceduresIndex[geoId]];
                    const procType = cullingProcedure.type;
                    if (procType === "transparent") {
                        if (trueVoxelCache[hashed] !== currentVoxelId)
                            continue;
                    }
                    if (procType == "none") {
                        continue;
                    }
                    if (faceCullIndex.getValue(geoId, directionIndex, trueFaceIndex) === 1) {
                        return false;
                    }
                }
            }
        }
    }
    return true;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulelessFace.js"
/*!***************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulelessFace.js ***!
  \***************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShadeRulelessFace: () => (/* binding */ ShadeRulelessFace)
/* harmony export */ });
/* harmony import */ var _Calc_CalcConstants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Calc/CalcConstants */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/CalcConstants.js");

function ShadeRulelessFace(builder, lightData, vertexWeights, verticesStride) {
    const noAO = builder.voxel.isLightSource() || builder.voxel.noAO();
    const worldLight = builder.vars.light;
    const worldAO = builder.vars.ao;
    for (let v = 0; v < verticesStride; v++) {
        worldAO.vertices[v] = 0;
        worldLight.vertices[v] = (0,_Calc_CalcConstants__WEBPACK_IMPORTED_MODULE_0__.getInterpolationValue)(lightData, vertexWeights[v]);
        if (noAO)
            continue;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulledFace.js"
/*!*************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulledFace.js ***!
  \*************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ShadeRulledFace: () => (/* binding */ ShadeRulledFace)
/* harmony export */ });
/* harmony import */ var _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../Voxels/Geometry/VoxelRelativeCubeIndex */ "../../packages/vlox/dist/Voxels/Geometry/VoxelRelativeCubeIndex.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");
/* harmony import */ var _Calc_CalcConstants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Calc/CalcConstants */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/CalcConstants.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");




function ShadeRulledFace(builder, trueFaceIndex, lightData, vertexWeights, vertexStride) {
    const voxel = builder.voxel;
    const noAO = voxel.isLightSource() || voxel.noAO();
    const worldLightVerts = builder.vars.light.vertices;
    const worldAOVerts = builder.vars.ao.vertices;
    const space = builder.space;
    const foundHash = space.foundHash;
    const noCastAO = space.noCastAO;
    const voxelCache = space.voxelCache;
    const trueVoxelCache = space.trueVoxelCache;
    const reltionalVoxelCache = space.reltionalVoxelCache;
    const reltionalStateCache = space.reltionalStateCache;
    const posX = builder.position.x;
    const posY = builder.position.y;
    const posZ = builder.position.z;
    const nVoxel = builder.nVoxel;
    const aoVertexHitMap = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.aoVertexHitMap;
    const geometryIndex = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.geometryIndex;
    const aoIndex = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.aoIndex;
    const voxelIdToState = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIdToState;
    for (let v = 0; v < vertexStride; v++) {
        worldAOVerts[v] = 0;
        worldLightVerts[v] = (0,_Calc_CalcConstants__WEBPACK_IMPORTED_MODULE_2__.getInterpolationValue)(lightData, vertexWeights[v]);
        if (noAO)
            continue;
        const aoIndexes = aoVertexHitMap[trueFaceIndex][v];
        if (!aoIndexes)
            continue;
        for (let i = 0; i < aoIndexes.length; i++) {
            const directionIndex = aoIndexes[i];
            const p = _Voxels_Geometry_VoxelRelativeCubeIndex__WEBPACK_IMPORTED_MODULE_0__.VoxelRelativeCubeIndexPositionMap[directionIndex];
            const hashed = space.getHash(nVoxel, posX + p[0], posY + p[1], posZ + p[2]);
            if (foundHash[hashed] < 2 || noCastAO[hashed] === 1)
                continue;
            const voxelId = voxelCache[hashed];
            const reltionalVoxelId = reltionalVoxelCache[hashed];
            const geoIdx = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.getGeometryIndex(voxelId, reltionalVoxelId);
            const baseGeo = geometryIndex[geoIdx];
            let shaded = false;
            if (baseGeo) {
                for (let geoIndex = 0; geoIndex < baseGeo.length; geoIndex++) {
                    if (aoIndex.getValue(baseGeo[geoIndex], directionIndex, trueFaceIndex, v)) {
                        if (++worldAOVerts[v] >= 3) {
                            shaded = true;
                            break;
                        }
                    }
                }
            }
            if (shaded)
                continue;
            const trueVoxelId = trueVoxelCache[hashed];
            const offsetConditonalGeometry = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.getConditionalGeometryNodes(trueVoxelId);
            if (offsetConditonalGeometry) {
                const modelState = voxelIdToState[voxelId];
                const relationalModState = reltionalStateCache[hashed];
                for (let j = 0; j < offsetConditonalGeometry.length; j++) {
                    const [geoId, requiredModelState, requiredReltionalModelState] = offsetConditonalGeometry[j];
                    if (requiredModelState !== modelState ||
                        !requiredReltionalModelState[relationalModState])
                        continue;
                    const geometries = geometryIndex[geoId];
                    for (let k = 0; k < geometries.length; k++) {
                        if (aoIndex.getValue(geometries[k], directionIndex, trueFaceIndex, v)) {
                            if (++worldAOVerts[v] >= 3) {
                                shaded = true;
                                break;
                            }
                        }
                    }
                    if (shaded)
                        break;
                }
            }
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GetTexture: () => (/* binding */ GetTexture)
/* harmony export */ });
/* harmony import */ var _Procedures_TextureProcedureRegister__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Procedures/TextureProcedureRegister */ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedureRegister.js");

function GetTexture(builder, data, closestFace, primitive) {
    if (typeof data == "number") {
        builder.vars.textureIndex = data;
    }
    else {
        const procedure = _Procedures_TextureProcedureRegister__WEBPACK_IMPORTED_MODULE_0__.TextureProcedureRegister.get(data.type);
        builder.vars.textureIndex = procedure.getTexture(builder, data, closestFace, primitive);
        procedure.transformUVs(builder, data, closestFace, primitive);
        procedure.getOverlayTexture(builder, data, closestFace, primitive, builder.vars.overlayTextures);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/BeachShade/BeachShadeGeometryNode.js"
/*!*******************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/BeachShade/BeachShadeGeometryNode.js ***!
  \*******************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BeachShadeGeometryNode: () => (/* binding */ BeachShadeGeometryNode)
/* harmony export */ });
/* harmony import */ var _GeometryNode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../GeometryNode */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/GeometryNode.js");
/* harmony import */ var _Common_GetTexture__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Common/GetTexture */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js");
/* harmony import */ var _Common_Faces_ShadeRulelessFace__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Common/Faces/ShadeRulelessFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulelessFace.js");
/* harmony import */ var _Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../Geometry/VoxelGeometryBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js");
/* harmony import */ var _Geometry_Shapes_Box__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../Geometry/Shapes/Box */ "../../packages/vlox/dist/Mesher/Geometry/Shapes/Box.js");
/* harmony import */ var _Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../Geometry/Primitives/Triangle */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js");






const QUAD_VERTEX_WEIGHTS = [
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, 1],
];
const TRIANGLE_VERTEX_WEIGHTS = [
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0],
];
const FULL_QUAD_UVS = [
    [1, 1],
    [0, 1],
    [0, 0],
    [1, 0],
];
const FULL_TRIANGLE_UVS = [
    [0, 0],
    [1, 0],
    [0, 1],
];
const poleBox = _Geometry_Shapes_Box__WEBPACK_IMPORTED_MODULE_4__.Box.Create([
    [0.45, 0, 0.45],
    [0.55, 0.78, 0.55],
]);
const canopyTop = [0.5, 1, 0.5];
const canopyRing = [
    [0.12, 0.78, 0.12],
    [0.88, 0.78, 0.12],
    [0.88, 0.78, 0.88],
    [0.12, 0.78, 0.88],
];
class BeachShadeGeometryNode extends _GeometryNode__WEBPACK_IMPORTED_MODULE_0__.GeoemtryNode {
    init() { }
    resetFaceData() {
        this.builder.vars.light.setAll(0);
        this.builder.vars.ao.setAll(0);
    }
    addQuad(quad, face, texture) {
        const builder = this.builder;
        builder.calculateFaceData(face);
        (0,_Common_Faces_ShadeRulelessFace__WEBPACK_IMPORTED_MODULE_2__.ShadeRulelessFace)(builder, builder.lightData[face], QUAD_VERTEX_WEIGHTS, 4);
        quad.setUVs(FULL_QUAD_UVS);
        (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_1__.GetTexture)(builder, texture, face, quad);
        (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_3__.addVoxelQuad)(builder, quad);
        builder.updateBounds(quad.bounds);
        this.resetFaceData();
    }
    addTriangle(triangle, face, texture) {
        const builder = this.builder;
        builder.calculateFaceData(face);
        (0,_Common_Faces_ShadeRulelessFace__WEBPACK_IMPORTED_MODULE_2__.ShadeRulelessFace)(builder, builder.lightData[face], TRIANGLE_VERTEX_WEIGHTS, 3);
        triangle.uvs.vertices[0].x = 0.5;
        triangle.uvs.vertices[0].y = 1;
        triangle.uvs.vertices[1].x = 1;
        triangle.uvs.vertices[1].y = 0;
        triangle.uvs.vertices[2].x = 0;
        triangle.uvs.vertices[2].y = 0;
        (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_1__.GetTexture)(builder, texture, face, triangle);
        (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_3__.addVoxelTriangle)(builder, triangle);
        builder.updateBounds(triangle.bounds);
        this.resetFaceData();
    }
    add(args) {
        for (const face of [
            0 /* VoxelFaces.Up */,
            1 /* VoxelFaces.Down */,
            2 /* VoxelFaces.North */,
            3 /* VoxelFaces.South */,
            4 /* VoxelFaces.East */,
            5 /* VoxelFaces.West */,
        ]) {
            this.addQuad(poleBox.quads[face], face, args.poleTexture);
        }
        const canopyTriangles = [
            _Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_5__.Triangle.Create([canopyTop, canopyRing[0], canopyRing[1]], FULL_TRIANGLE_UVS, true),
            _Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_5__.Triangle.Create([canopyTop, canopyRing[1], canopyRing[2]], FULL_TRIANGLE_UVS, true),
            _Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_5__.Triangle.Create([canopyTop, canopyRing[2], canopyRing[3]], FULL_TRIANGLE_UVS, true),
            _Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_5__.Triangle.Create([canopyTop, canopyRing[3], canopyRing[0]], FULL_TRIANGLE_UVS, true),
        ];
        for (const triangle of canopyTriangles) {
            this.addTriangle(triangle, 0 /* VoxelFaces.Up */, args.canopyTexture);
        }
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Liquid/FlowGradient.js"
/*!*****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Liquid/FlowGradient.js ***!
  \*****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FlowVerticies: () => (/* binding */ FlowVerticies),
/* harmony export */   getFlowAngle: () => (/* binding */ getFlowAngle),
/* harmony export */   getFlowGradient: () => (/* binding */ getFlowGradient)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

var FlowStates;
(function (FlowStates) {
    FlowStates[FlowStates["None"] = 0] = "None";
    FlowStates[FlowStates["Down"] = 1] = "Down";
    FlowStates[FlowStates["Up"] = 2] = "Up";
})(FlowStates || (FlowStates = {}));
var FlowVerticies;
(function (FlowVerticies) {
    FlowVerticies[FlowVerticies["NorthEast"] = 0] = "NorthEast";
    FlowVerticies[FlowVerticies["NorthWest"] = 1] = "NorthWest";
    FlowVerticies[FlowVerticies["SouthWest"] = 2] = "SouthWest";
    FlowVerticies[FlowVerticies["SouthEsat"] = 3] = "SouthEsat";
})(FlowVerticies || (FlowVerticies = {}));
const checkSets = {
    [FlowVerticies.NorthEast]: [
        //1
        1, 0,
        //2
        0, 1,
        //3
        1, 1,
    ],
    [FlowVerticies.NorthWest]: [
        //1
        -1, 0,
        //2
        0, 1,
        //3
        -1, 1,
    ],
    [FlowVerticies.SouthWest]: [
        //1
        -1, 0,
        //2
        0, -1,
        //3
        -1, -1,
    ],
    [FlowVerticies.SouthEsat]: [
        //1
        1, 0,
        //2
        0, -1,
        //3
        1, -1,
    ],
};
function getLevel(tool, x, y, z) {
    const voxel = tool.nVoxel.getVoxel(x, y, z);
    if (!voxel || !voxel.isRenderable())
        return -1;
    if (!tool.voxel.isSameVoxel(voxel))
        return -1;
    const level = voxel.getLevel();
    const levelState = voxel.getLevelState();
    if (levelState > 0)
        return 7;
    return level;
}
const returnData = [
    _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.East,
    0,
];
function getFlowAngle(vertexLevel) {
    if (vertexLevel.isAllEqualTo(7)) {
        returnData[0] = 0;
        returnData[1] = FlowStates.None;
        return returnData;
    }
    const upRight = vertexLevel.vertices[0 /* QuadVerticies.TopRight */];
    const upLeft = vertexLevel.vertices[1 /* QuadVerticies.TopLeft */];
    const downLeft = vertexLevel.vertices[2 /* QuadVerticies.BottomLeft */];
    const downRight = vertexLevel.vertices[3 /* QuadVerticies.BottomRight */];
    const upEqual = upRight == upLeft;
    const downEqual = downRight == downLeft;
    const rightEqual = upRight == downRight;
    const leftEqual = upLeft == downLeft;
    if (upEqual && downEqual) {
        if (upRight < downRight) {
            returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.North;
            returnData[1] = FlowStates.Up;
            return returnData;
        }
        if (upRight > downRight) {
            returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.South;
            returnData[1] = FlowStates.Up;
            return returnData;
        }
    }
    if (rightEqual && leftEqual) {
        if (upRight < upLeft) {
            returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.East;
            returnData[1] = FlowStates.Up;
            return returnData;
        }
        if (upRight > upLeft) {
            returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.West;
            returnData[1] = FlowStates.Up;
            return returnData;
        }
    }
    if ((downRight < upRight && downRight < upLeft && downRight < downLeft) ||
        (upLeft > upRight && upLeft > downRight && upLeft > downLeft)) {
        returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.SouthEast;
        returnData[1] = FlowStates.Up;
        return returnData;
    }
    if ((upLeft < upRight && upLeft < downRight && upLeft < downLeft) ||
        (downRight > upRight && downRight > upLeft && downRight > downLeft)) {
        returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.NorthWest;
        returnData[1] = FlowStates.Up;
        return returnData;
    }
    if ((upRight < downRight && upRight < upLeft && upRight < downLeft) ||
        (downLeft > downRight && downLeft > upLeft && downLeft > upRight)) {
        returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.NorthEast;
        returnData[1] = FlowStates.Up;
        return returnData;
    }
    if ((downLeft < downRight && downLeft < upLeft && downLeft < upRight) ||
        (upRight > downRight && upRight > upLeft && upRight > downLeft)) {
        returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.SouthWest;
        returnData[1] = FlowStates.Up;
        return returnData;
    }
    returnData[0] = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.CompassAngles.North;
    returnData[1] = FlowStates.Up;
    return returnData;
}
function getFlowGradient(tool, flowStates) {
    const cl = tool.voxel.getLevel();
    const cs = tool.voxel.getLevelState();
    for (let vertex = 0; vertex <= 3; vertex++) {
        const checkSet = checkSets[vertex];
        let finalLevel = cl;
        let zerCount = 0;
        for (let i = 0; i < 6; i += 2) {
            const cx = checkSet[i] + tool.position.x;
            const cz = checkSet[i + 1] + tool.position.z;
            const aboveLevel = getLevel(tool, cx, tool.position.y + 1, cz);
            if (aboveLevel > 0) {
                flowStates.vertices[vertex] = 9;
                finalLevel = 9;
                break;
            }
            const level = getLevel(tool, cx, tool.position.y, cz);
            if (level == -1) {
                zerCount++;
            }
            if (finalLevel < level) {
                finalLevel = level;
            }
        }
        if (((finalLevel < 7 && finalLevel > 3) || cs == 1) && zerCount >= 2) {
            finalLevel = 3;
        }
        flowStates.vertices[vertex] = finalLevel;
    }
    return flowStates;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Liquid/LiquidGeometryNode.js"
/*!***********************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Liquid/LiquidGeometryNode.js ***!
  \***********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LiquidGeometryNode: () => (/* binding */ LiquidGeometryNode)
/* harmony export */ });
/* harmony import */ var _GeometryNode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../GeometryNode */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/GeometryNode.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../Geometry/Primitives/Quad */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js");
/* harmony import */ var _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../Geometry/Primitives/QuadVertexData */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/QuadVertexData.js");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../Math */ "../../packages/vlox/dist/Math/index.js");
/* harmony import */ var _FlowGradient__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./FlowGradient */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Liquid/FlowGradient.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../../Voxels/Cursor/VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../Geometry/VoxelGeometryBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js");
/* harmony import */ var _Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../Common/GetTexture */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js");
/* harmony import */ var _Geometry_Shapes_Box__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../Geometry/Shapes/Box */ "../../packages/vlox/dist/Mesher/Geometry/Shapes/Box.js");










const vertexValue = new _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_3__.QuadScalarVertexData();
const vertexLevel = new _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_3__.QuadScalarVertexData();
const lightData = new _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_6__.VoxelLightData();
const waterHeight = 6 / 7;
const quadRotations = {
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.North]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.North),
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.South]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.South),
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.East]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.East),
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.West]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.West),
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.NorthWest]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.NorthWest),
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.NorthEast]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.NorthEast),
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.SouthWest]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.SouthWest),
    [_amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.SouthEast]: _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.RotateUvs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_2__.Quad.FullUVs, _amodx_math__WEBPACK_IMPORTED_MODULE_1__.CompassAngles.SouthEast),
};
const uvs = [
    [1, 1],
    [0, 1],
    [0, 0],
    [1, 0],
];
const { quads: Quads } = _Geometry_Shapes_Box__WEBPACK_IMPORTED_MODULE_9__.Box.Create([
    [0, 0, 0],
    [1, waterHeight, 1],
]);
Quads[0 /* VoxelFaces.Up */].setUVs(uvs);
Quads[1 /* VoxelFaces.Down */].setUVs(uvs);
class LiquidGeometryNode extends _GeometryNode__WEBPACK_IMPORTED_MODULE_0__.GeoemtryNode {
    init() { }
    isExposed(face, voxelId) {
        const hashed = this.builder.space.getHash(this.builder.nVoxel, _Math__WEBPACK_IMPORTED_MODULE_4__.VoxelFaceDirections[face][0] + this.builder.position.x, _Math__WEBPACK_IMPORTED_MODULE_4__.VoxelFaceDirections[face][1] + this.builder.position.y, _Math__WEBPACK_IMPORTED_MODULE_4__.VoxelFaceDirections[face][2] + this.builder.position.z);
        const found = this.builder.space.foundHash[hashed];
        if (!found)
            return true;
        if (voxelId == this.builder.space.trueVoxelCache[hashed])
            return false;
        if (found == 1 || found == 3)
            return true;
        if (face == 0 /* VoxelFaces.Up */)
            return true;
        return false;
    }
    determineShading(face) {
        this.builder.calculateFaceData(face);
        const lightData = this.builder.lightData[face];
        const worldLight = this.builder.vars.light;
        worldLight.vertices[0] = lightData[0];
        worldLight.vertices[1] = lightData[1];
        worldLight.vertices[2] = lightData[2];
        worldLight.vertices[3] = lightData[3];
    }
    add(args) {
        vertexLevel.setAll(15);
        vertexValue.setAll(0);
        const builder = this.builder;
        let flowTexture = args.flowTexture;
        let stillTexture = args.stillTexture;
        let reverseHeight = false;
        let currentHeight = 0;
        if (builder.voxel.getLevelState() == 1 && builder.voxel.getLevel() < 7) {
            reverseHeight = true;
            currentHeight = 1 - builder.voxel.getLevel() / 7;
        }
        /*     if (builder.voxel.getLevelState() == 1 || builder.voxel.getLevel() == 0) {
          flowTexture = 0;
          stillTexture = 0;
        } */
        const voxelId = builder.voxel.getVoxelId();
        let added = false;
        let upFaceExposed = false;
        if (this.isExposed(0 /* VoxelFaces.Up */, voxelId)) {
            upFaceExposed = true;
            added = true;
            (0,_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.getFlowGradient)(builder, vertexLevel);
            const quad = Quads[0 /* VoxelFaces.Up */];
            this.determineShading(0 /* VoxelFaces.Up */);
            vertexValue.set(vertexLevel.vertices[0] / 7, vertexLevel.vertices[1] / 7, vertexLevel.vertices[2] / 7, vertexLevel.vertices[3] / 7);
            const flowData = (0,_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.getFlowAngle)(vertexLevel);
            const uvSet = quadRotations[flowData[0]];
            builder.vars.animation.setAll(flowData[1]);
            quad.uvs.vertices[0 /* QuadVerticies.TopRight */].x = uvSet[0][0];
            quad.uvs.vertices[0 /* QuadVerticies.TopRight */].y = uvSet[0][1];
            quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].x = uvSet[1][0];
            quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].y = uvSet[1][1];
            quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].x = uvSet[2][0];
            quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].y = uvSet[2][1];
            quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].x = uvSet[3][0];
            quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].y = uvSet[3][1];
            quad.positions.vertices[0].y = vertexValue.vertices[0] * waterHeight;
            quad.positions.vertices[1].y = vertexValue.vertices[1] * waterHeight;
            quad.positions.vertices[2].y = vertexValue.vertices[2] * waterHeight;
            quad.positions.vertices[3].y = vertexValue.vertices[3] * waterHeight;
            if (vertexLevel.vertices[0] != 7 ||
                vertexLevel.vertices[1] != 7 ||
                vertexLevel.vertices[2] != 7 ||
                vertexLevel.vertices[3] != 7) {
                (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, flowTexture, 0 /* VoxelFaces.Up */, quad);
            }
            else {
                (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, stillTexture, 0 /* VoxelFaces.Up */, quad);
            }
            (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_7__.addVoxelQuad)(builder, quad);
            builder.updateBounds(quad.bounds);
        }
        if (this.isExposed(1 /* VoxelFaces.Down */, voxelId)) {
            added = true;
            const quad = Quads[1 /* VoxelFaces.Down */];
            if (reverseHeight) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = currentHeight;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = currentHeight;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
            }
            else {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 0;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 0;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
            }
            quad.setUVs(uvs);
            this.determineShading(1 /* VoxelFaces.Down */);
            (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, stillTexture, 0 /* VoxelFaces.Up */, quad);
            (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_7__.addVoxelQuad)(builder, quad);
            builder.updateBounds(quad.bounds);
        }
        if (this.isExposed(2 /* VoxelFaces.North */, voxelId)) {
            added = true;
            const quad = Quads[2 /* VoxelFaces.North */];
            builder.vars.animation.setAll(1);
            this.determineShading(2 /* VoxelFaces.North */);
            if (upFaceExposed) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthWest] * waterHeight;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthEast] * waterHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.uvs.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthWest];
                quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthEast];
            }
            else if (reverseHeight) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
                quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
            }
            else {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.setUVs(uvs);
            }
            (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, flowTexture, 2 /* VoxelFaces.North */, quad);
            (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_7__.addVoxelQuad)(builder, quad);
            builder.updateBounds(quad.bounds);
        }
        if (this.isExposed(3 /* VoxelFaces.South */, voxelId)) {
            added = true;
            const quad = Quads[3 /* VoxelFaces.South */];
            builder.vars.animation.setAll(1);
            this.determineShading(3 /* VoxelFaces.South */);
            if (upFaceExposed) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthEsat] * waterHeight;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthWest] * waterHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.uvs.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthEsat];
                quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthWest];
            }
            else if (reverseHeight) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
                quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
            }
            else {
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.setUVs(uvs);
            }
            (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, flowTexture, 0 /* VoxelFaces.Up */, quad);
            (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_7__.addVoxelQuad)(builder, quad);
            builder.updateBounds(quad.bounds);
        }
        if (this.isExposed(4 /* VoxelFaces.East */, voxelId)) {
            added = true;
            const quad = Quads[4 /* VoxelFaces.East */];
            builder.vars.animation.setAll(1);
            this.determineShading(4 /* VoxelFaces.East */);
            if (upFaceExposed) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthEast] * waterHeight;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthEsat] * waterHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.uvs.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthEsat];
                quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthEast];
            }
            else if (reverseHeight) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
                quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
            }
            else {
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.setUVs(uvs);
            }
            (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, flowTexture, 0 /* VoxelFaces.Up */, quad);
            (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_7__.addVoxelQuad)(builder, quad);
            builder.updateBounds(quad.bounds);
        }
        if (this.isExposed(5 /* VoxelFaces.West */, voxelId)) {
            added = true;
            const quad = Quads[5 /* VoxelFaces.West */];
            builder.vars.animation.setAll(1);
            this.determineShading(5 /* VoxelFaces.West */);
            if (upFaceExposed) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthWest] * waterHeight;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthWest] * waterHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.uvs.vertices[0 /* QuadVerticies.TopRight */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.SouthWest];
                quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].y =
                    vertexValue.vertices[_FlowGradient__WEBPACK_IMPORTED_MODULE_5__.FlowVerticies.NorthWest];
            }
            else if (reverseHeight) {
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
                quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].y = currentHeight;
                quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].y = currentHeight;
            }
            else {
                quad.positions.vertices[1 /* QuadVerticies.TopLeft */].y = 1;
                quad.positions.vertices[0 /* QuadVerticies.TopRight */].y = 1;
                quad.positions.vertices[2 /* QuadVerticies.BottomLeft */].y = 0;
                quad.positions.vertices[3 /* QuadVerticies.BottomRight */].y = 0;
                quad.setUVs(uvs);
            }
            (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, flowTexture, 0 /* VoxelFaces.Up */, quad);
            (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_7__.addVoxelQuad)(builder, quad);
            builder.updateBounds(quad.bounds);
        }
        builder.vars.light.setAll(0);
        return added;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Subdivision/SubdivisionBuilder.js"
/*!****************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Subdivision/SubdivisionBuilder.js ***!
  \****************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   buildSubdividedFace: () => (/* binding */ buildSubdividedFace),
/* harmony export */   computeEdgeBoundary: () => (/* binding */ computeEdgeBoundary),
/* harmony export */   computeExposedFaces: () => (/* binding */ computeExposedFaces),
/* harmony export */   getPullConfig: () => (/* binding */ getPullConfig),
/* harmony export */   getSubdivisionLevel: () => (/* binding */ getSubdivisionLevel),
/* harmony export */   isSubdivisionCandidate: () => (/* binding */ isSubdivisionCandidate)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../Geometry/Primitives/Quad */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js");
/* harmony import */ var _Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../Geometry/VoxelGeometryBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js");
/* harmony import */ var _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../Geometry/VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../../Math */ "../../packages/vlox/dist/Math/index.js");
/* harmony import */ var _Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../../Voxels/Data/VoxelTag.types */ "../../packages/vlox/dist/Voxels/Data/VoxelTag.types.js");
/* harmony import */ var _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../../Voxels/Data/VoxelTagsRegister */ "../../packages/vlox/dist/Voxels/Data/VoxelTagsRegister.js");
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../Common/GetTexture */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js");









// ------------------------------------------------------------------
//  Constants
// ------------------------------------------------------------------
const STRIDE = _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_3__.VoxelMeshVertexConstants.VertexFloatSize; // 28
/** Max pull displacement in voxel-space units. */
const MAX_PULL = 0.45;
/** Base pull scale factor (adhesion drives this much extra pull). */
const PULL_SCALE = 0.5;
/** Gravity bias scale for adhesive materials (visible droop). */
const GRAVITY_BIAS = 0.5;
/**
 * Base outward bulge along face normal for organic surfaces.
 * Moderate value — enough curvature to break the cubic silhouette
 * without distorting geometry or opening gaps. 0.25 = 25% of a voxel.
 */
const BASE_BULGE = 0.24;
/** Displacement scale for edge-midpoint sub-vertices (vs 1.0 for interior).
 * High value ensures strong curvature at block boundaries — visually fuses adjacent blocks. */
const EDGE_DISPLACE_FACTOR = 0.82;
/** Displacement scale for corner sub-vertices — shared by up to 4 adjacent voxels. */
const CORNER_DISPLACE_FACTOR = 0.52;
/** Depression scale for air-exposed edges/corners (pulls INWARD below surface).
 * Set to 0 to keep exposed edge vertices at the block boundary — prevents visible
 * seams/gaps at mixed-type block boundaries (stone/water, stone/sand, etc.).
 * The organic pillow effect is preserved via EDGE_DISPLACE_FACTOR on inter-voxel edges. */
const AIR_DEPRESS_FACTOR = 0.0;
// R06: AO ray directions for vertex-baked ambient occlusion.
// 5 short downward/diagonal rays cast into the voxel grid per sub-vertex.
// Covers the hemisphere most relevant for organic ground-facing surfaces.
const AO_RAY_DIRS = [
    [0, -1, 0], // straight down
    [1, -1, 0], // diagonal SE
    [-1, -1, 0], // diagonal SW
    [0, -1, 1], // diagonal SN
    [0, -1, -1], // diagonal SS
];
/** Cardinal direction offsets — MUST match VoxelFaces enum order:
 *  0=Up, 1=Down, 2=North, 3=South, 4=East, 5=West */
const cardinalOffsets = [
    [0, 1, 0], // 0 = Up
    [0, -1, 0], // 1 = Down
    [0, 0, 1], // 2 = North
    [0, 0, -1], // 3 = South
    [1, 0, 0], // 4 = East
    [-1, 0, 0], // 5 = West
];
// Reusable vectors to avoid allocation in hot loop
const _pullVector = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
// ------------------------------------------------------------------
//  Edge adjacency table for gap-free edge pull direction blending.
//  For each face, stores which face shares each parametric edge:
//  [j=N (top), i=N (right), j=0 (bottom), i=0 (left)]
//  Both faces sharing an edge will pull their vertices along the
//  bisector of their normals — closing the gap between them.
// ------------------------------------------------------------------
const edgeAdjacency = [
    //                      [j=N (top),       i=N (right),      j=0 (bottom),     i=0 (left)]
    /* Up=0    */ [2 /* VoxelFaces.North */, 4 /* VoxelFaces.East */, 3 /* VoxelFaces.South */, 5 /* VoxelFaces.West */],
    /* Down=1  */ [2 /* VoxelFaces.North */, 5 /* VoxelFaces.West */, 3 /* VoxelFaces.South */, 4 /* VoxelFaces.East */],
    /* North=2 */ [0 /* VoxelFaces.Up */, 4 /* VoxelFaces.East */, 1 /* VoxelFaces.Down */, 5 /* VoxelFaces.West */],
    /* South=3 */ [0 /* VoxelFaces.Up */, 4 /* VoxelFaces.East */, 1 /* VoxelFaces.Down */, 5 /* VoxelFaces.West */],
    /* East=4  */ [0 /* VoxelFaces.Up */, 2 /* VoxelFaces.North */, 1 /* VoxelFaces.Down */, 3 /* VoxelFaces.South */],
    /* West=5  */ [0 /* VoxelFaces.Up */, 3 /* VoxelFaces.South */, 1 /* VoxelFaces.Down */, 2 /* VoxelFaces.North */],
];
// ------------------------------------------------------------------
//  Organic material tokens (same set as QuadVoxelGeometryNode)
// ------------------------------------------------------------------
const organicTokens = new Set([
    "grass",
    "dirt",
    "soil",
    "sand",
    "mud",
    "clay",
    "moss",
    "earth",
    "leaves",
    "vine",
    "wheat",
    "log",
    "wood",
    "stone",
    "gravel",
    "sandstone",
]);
const woodTokens = new Set(["log", "wood"]);
const sedimentaryRockTokens = new Set(["gravel", "sandstone"]);
// ------------------------------------------------------------------
//  Quílez-style noise with analytic derivatives for erosion fBM
//  ref: iquilezles.org/articles/morenoise
// ------------------------------------------------------------------
function noised(x, y, z) {
    // Floor + fract
    const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
    const fx = x - ix, fy = y - iy, fz = z - iz;
    // Quintic interpolation + derivative
    const ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
    const uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const uz = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
    const dux = 30 * fx * fx * (fx * (fx - 2) + 1);
    const duy = 30 * fy * fy * (fy * (fy - 2) + 1);
    const duz = 30 * fz * fz * (fz * (fz - 2) + 1);
    // Hash helper (integer → pseudo-random float)
    const h = (a, b, c) => {
        let n = ((a * 73856093) ^ (b * 19349663) ^ (c * 83492791)) | 0;
        n = ((n >> 13) ^ n);
        n = (n * (n * n * 15731 + 789221) + 1376312589) | 0;
        return (n & 0x7fffffff) / 0x7fffffff;
    };
    // 8 corner values
    const v000 = h(ix, iy, iz), v100 = h(ix + 1, iy, iz);
    const v010 = h(ix, iy + 1, iz), v110 = h(ix + 1, iy + 1, iz);
    const v001 = h(ix, iy, iz + 1), v101 = h(ix + 1, iy, iz + 1);
    const v011 = h(ix, iy + 1, iz + 1), v111 = h(ix + 1, iy + 1, iz + 1);
    // Trilinear + derivatives
    const k0 = v000, k1 = v100 - v000, k2 = v010 - v000, k3 = v001 - v000;
    const k4 = v000 - v100 - v010 + v110;
    const k5 = v000 - v010 - v001 + v011;
    const k6 = v000 - v100 - v001 + v101;
    const k7 = -v000 + v100 + v010 - v110 + v001 - v101 - v011 + v111;
    const val = k0 + k1 * ux + k2 * uy + k3 * uz + k4 * ux * uy + k5 * uy * uz + k6 * ux * uz + k7 * ux * uy * uz;
    const dx_ = dux * (k1 + k4 * uy + k6 * uz + k7 * uy * uz);
    const dy_ = duy * (k2 + k4 * ux + k5 * uz + k7 * ux * uz);
    const dz_ = duz * (k3 + k5 * uy + k6 * ux + k7 * ux * uy);
    return [val, dx_, dy_, dz_];
}
/**
 * Quílez erosion fBM with analytic derivative accumulation.
 * Slopes erode directionally: divide by (1 + dot(d,d)).
 * Returns erosion factor in [0.7 .. 1.3] range.
 */
function erosionFBM(px, py, pz, weathering) {
    let a = 0;
    let b = 1;
    let dx = 0, dy = 0, dz = 0;
    const G = 0.5; // gain
    let sx = px * 0.7, sy = py * 0.7, sz = pz * 0.7;
    for (let i = 0; i < 3; i++) {
        const [val, ddx, ddy, ddz] = noised(sx, sy, sz);
        dx += ddx;
        dy += ddy;
        dz += ddz;
        a += b * val / (1 + dx * dx + dy * dy + dz * dz);
        b *= G;
        sx *= 2;
        sy *= 2;
        sz *= 2;
    }
    return 0.7 + a * 0.6 * (0.5 + weathering * 0.5);
}
// ------------------------------------------------------------------
//  Simple deterministic hash for grain direction per-voxel
// ------------------------------------------------------------------
function hash3f(x, y, z) {
    // fast integer-like hash producing pseudo-random direction
    let h = (x * 73856093) ^ (y * 19349663) ^ (z * 83492791);
    h = ((h >> 13) ^ h) * 0x45d9f3b;
    const a = ((h & 0xff) / 127.5 - 1.0);
    const b = (((h >> 8) & 0xff) / 127.5 - 1.0);
    const c = (((h >> 16) & 0xff) / 127.5 - 1.0);
    const len = Math.sqrt(a * a + b * b + c * c) || 1;
    return [a / len, b / len, c / len];
}
// ------------------------------------------------------------------
//  Bilinear interpolation helpers
// ------------------------------------------------------------------
function lerp(a, b, t) {
    return a + (b - a) * t;
}
function bilinearVec3(p00, p10, p01, p11, s, t, out) {
    out[0] = lerp(lerp(p00[0], p10[0], s), lerp(p01[0], p11[0], s), t);
    out[1] = lerp(lerp(p00[1], p10[1], s), lerp(p01[1], p11[1], s), t);
    out[2] = lerp(lerp(p00[2], p10[2], s), lerp(p01[2], p11[2], s), t);
    return out;
}
function bilinearUV(uv00, uv10, uv01, uv11, s, t) {
    return [
        lerp(lerp(uv00[0], uv10[0], s), lerp(uv01[0], uv11[0], s), t),
        lerp(lerp(uv00[1], uv10[1], s), lerp(uv01[1], uv11[1], s), t),
    ];
}
/**
 * Compute the grain direction for anisotropic pull.
 * Wood → vertical (Y). Sedimentary rock → horizontal (XZ). Everything else → hash(pos).
 */
function getGrainDirection(config, px, py, pz) {
    if (config.isWood)
        return [0, 1, 0];
    if (config.isSedimentaryRock) {
        const len = Math.SQRT1_2; // 1/√2
        return [len, 0, len];
    }
    return hash3f(px | 0, py | 0, pz | 0);
}
// ------------------------------------------------------------------
//  Helper: read a neighbour voxel's effective pull strength.
//  Used for Gaussian corner blending (Idea 2) — called ≤4 times per face.
// ------------------------------------------------------------------
function getNeighborPull(builder, dx, dy, dz) {
    const pos = builder.position;
    const hashed = builder.space.getHash(builder.nVoxel, pos.x + dx, pos.y + dy, pos.z + dz);
    if (builder.space.foundHash[hashed] < 2)
        return 0;
    const neighborId = builder.space.trueVoxelCache[hashed];
    const tags = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_6__.VoxelTagsRegister.VoxelTags[neighborId];
    if (!tags)
        return 0;
    const adhesion = tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.adhesion] ?? 0;
    const shearStrength = tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.shearStrength] ?? 100;
    const porosity = tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.porosity] ?? 0;
    const densityFactor = 1 - Math.min(shearStrength / 5000, 0.6);
    const porosityBoost = 1.0 + porosity * 0.4;
    const intensityMult = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.dissolutionIntensity ?? 1.0;
    return Math.min((BASE_BULGE + adhesion * PULL_SCALE * densityFactor) * porosityBoost * intensityMult, MAX_PULL);
}
// ------------------------------------------------------------------
//  Core: buildSubdividedFace
// ------------------------------------------------------------------
/**
 * Replaces a single quad with a subdivided grid (2×2 or 3×3)
 * with vertex pulling applied to interior sub-vertices.
 *
 * @param builder      - VoxelModelBuilder context
 * @param quad         - Original quad (4 corner positions + normals + UVs)
 * @param face         - Which face of the voxel (Up, North, etc.)
 * @param subdivLevel  - 2 for 2×2, 3 for 3×3
 * @param texture      - Texture arg for GetTexture
 * @param pullConfig   - Physics properties of this voxel
 * @param exposedFaces - Per-direction boolean: true = air/different material neighbour
 */
function buildSubdividedFace(builder, quad, face, subdivLevel, texture, pullConfig, exposedFaces) {
    // R04: LOD — cap subdivision grid size by camera distance so distant sections use fewer triangles.
    // Camera position is supplied each frame via (EngineSettings.settings.terrain as any).lodCameraPos.
    let N = subdivLevel;
    {
        const lodCamPos = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.lodCameraPos ?? null;
        if (lodCamPos) {
            const dx = builder.position.x - lodCamPos[0];
            const dy = builder.position.y - lodCamPos[1];
            const dz = builder.position.z - lodCamPos[2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
            // dist > 96 → N capped at 1; dist > 48 → 2; dist > 16 → 3; nearer → no cap
            const maxNFromDist = dist > 96 ? 1 : dist > 48 ? 2 : dist > 16 ? 3 : N;
            N = Math.min(N, Math.max(maxNFromDist, 1));
        }
    }
    // Derive scalar edgeBoundary from per-direction exposure
    let _airCount = 0;
    for (let k = 0; k < 6; k++)
        if (exposedFaces[k])
            _airCount++;
    const edgeBoundary = _airCount / 6;
    // Corner positions from the original quad (TopRight=0, TopLeft=1, BottomLeft=2, BottomRight=3)
    const p00 = quad.positions.toVec3Array()[2]; // BottomLeft
    const p10 = quad.positions.toVec3Array()[3]; // BottomRight
    const p01 = quad.positions.toVec3Array()[1]; // TopLeft
    const p11 = quad.positions.toVec3Array()[0]; // TopRight
    // Corner UVs
    const uv00 = [
        quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].x,
        quad.uvs.vertices[2 /* QuadVerticies.BottomLeft */].y,
    ];
    const uv10 = [
        quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].x,
        quad.uvs.vertices[3 /* QuadVerticies.BottomRight */].y,
    ];
    const uv01 = [
        quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].x,
        quad.uvs.vertices[1 /* QuadVerticies.TopLeft */].y,
    ];
    const uv11 = [
        quad.uvs.vertices[0 /* QuadVerticies.TopRight */].x,
        quad.uvs.vertices[0 /* QuadVerticies.TopRight */].y,
    ];
    // ------------------------------------------------------------------
    //  Compute pull parameters (shared for all sub-vertices of this face)
    // ------------------------------------------------------------------
    // Face normal direction — sub-vertices will bulge outward along this
    const faceNormal = _Math__WEBPACK_IMPORTED_MODULE_4__.VoxelFaceDirections[face];
    // Pull amount: base bulge + adhesion-driven bonus
    // shearStrength serves as density proxy — use gentler curve so even stone (150) gets significant pull
    const densityFactor = 1 - Math.min(pullConfig.shearStrength / 5000, 0.6);
    const intensityMult = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_7__.EngineSettings.settings.terrain.dissolutionIntensity ?? 1.0;
    // Porosity boost: porous materials (sand=0.4, snow=0.9) get extra curvature
    const porosityBoost = 1.0 + pullConfig.porosity * 0.4;
    // R01: Per-voxel bulge variation via world-position hash
    const voxX = builder.position.x | 0;
    const voxY = builder.position.y | 0;
    const voxZ = builder.position.z | 0;
    const bulgeHash = Math.abs(Math.sin(voxX * 12.9898 + voxY * 78.233 + voxZ * 45.164) * 43758.5453) % 1;
    const bulgeVariation = 0.7 + bulgeHash * 0.6; // range [0.7, 1.3]
    // Base bulge is always applied to every organic face for visible curvature
    const adhesionBonus = pullConfig.adhesion * PULL_SCALE * densityFactor;
    // totalPullBase: material-only pull (no per-block bulgeVariation hash).
    // Used at block-boundary vertices so both sides of a shared edge compute
    // the same displacement → zero-gap seams.
    const totalPullBase = Math.min((BASE_BULGE + adhesionBonus) * porosityBoost * intensityMult, MAX_PULL);
    // totalPull: adds per-block organic variation — used only for interior sub-vertices.
    const totalPull = Math.min((BASE_BULGE * bulgeVariation + adhesionBonus) * porosityBoost * intensityMult, MAX_PULL);
    // Grain direction for anisotropic pull
    const grainDir = getGrainDirection(pullConfig, builder.position.x, builder.position.y, builder.position.z);
    // subdivLevel encoded 0-1 for padding[11]: ramp with N
    // N=3 → 0.6, N=4 → 0.8, N=5 → 1.0
    const subdivLevelNorm = Math.min(N / 5, 1.0);
    // pH normalized (0-14 → 0-1) for padding[27]
    const phNorm = Math.min(pullConfig.ph / 14, 1);
    // pH erosion multiplier: acid (pH < 5) accelerates erosion
    const phErosionMult = pullConfig.ph < 5 ? 1 + (5 - pullConfig.ph) * 0.2 : 1;
    // Weathering factor from topExposure-like data
    // We approximate: edgeBoundary serves as exposure proxy
    const weathering = edgeBoundary;
    // ------------------------------------------------------------------
    //  Idea 1 — Asymmetric pillow constants (one set per face, not per vertex).
    //  dve_asymBiasS/T shift the interior bump peak off-centre via hash,
    //  so every block has a uniquely shaped bulge instead of a perfect pillow.
    //  pH drives curve sharpness: acid (low phNorm) → sharp power-ridge.
    //  High adhesion → gooey smoothstep mound (mud, clay, moss).
    // ------------------------------------------------------------------
    const dve_asymBiasS = Math.sin(voxX * 7.31 + voxZ * 13.17 + voxY * 3.7) * 0.50; // [-0.5, +0.5]
    const dve_asymBiasT = Math.sin(voxZ * 11.73 + voxY * 5.31 + voxX * 19.1) * 0.50;
    const dve_phSharpness = 0.5 + (1.0 - phNorm) * 2.5; // 0.5 (pH14 pillow) … 3.0 (pH0 sharp ridge)
    const dve_isGooey = pullConfig.adhesion > 0.4;
    // ------------------------------------------------------------------
    //  Idea 2 — Gaussian corner blending: precompute pull of the 4 cardinal
    //  face-adjacent neighbours so corner sub-vertices can inherit pull from
    //  adjacent organic blocks, fusing geometry into continuous organic lobes.
    // ------------------------------------------------------------------
    const adj4 = edgeAdjacency[face];
    const _c0 = cardinalOffsets[adj4[0]];
    const _c1 = cardinalOffsets[adj4[1]];
    const _c2 = cardinalOffsets[adj4[2]];
    const _c3 = cardinalOffsets[adj4[3]];
    const adjPulls = [
        getNeighborPull(builder, _c0[0], _c0[1], _c0[2]),
        getNeighborPull(builder, _c1[0], _c1[1], _c1[2]),
        getNeighborPull(builder, _c2[0], _c2[1], _c2[2]),
        getNeighborPull(builder, _c3[0], _c3[1], _c3[2]),
    ];
    // ------------------------------------------------------------------
    //  Generate (N+1) × (N+1) grid of sub-vertex positions
    // ------------------------------------------------------------------
    const gridSize = N + 1;
    const subPositions = new Array(gridSize * gridSize);
    const subUVs = new Array(gridSize * gridSize);
    const subPullStrength = new Array(gridSize * gridSize);
    const subDissolutionProximity = new Array(gridSize * gridSize);
    const subVertAO = new Array(gridSize * gridSize); // R06
    const _pos = [0, 0, 0];
    for (let j = 0; j < gridSize; j++) {
        const t = j / N;
        for (let i = 0; i < gridSize; i++) {
            const s = i / N;
            const idx = j * gridSize + i;
            bilinearVec3(p00, p10, p01, p11, s, t, _pos);
            const baseUV = bilinearUV(uv00, uv10, uv01, uv11, s, t);
            // R01: UV jitter for interior sub-vertices to break grid repetition
            const isCorner = (i === 0 || i === N) && (j === 0 || j === N);
            const isOnEdge = !isCorner && (i === 0 || i === N || j === 0 || j === N);
            if (!isCorner && !isOnEdge) {
                // Interior vertex — apply small UV jitter based on world position hash
                const wx = builder.position.x + _pos[0];
                const wz = builder.position.z + _pos[2];
                const jitterU = (Math.sin(wx * 37.17 + wz * 59.63) * 0.5 + 0.5 - 0.5) * 0.012;
                const jitterV = (Math.sin(wz * 43.29 + wx * 71.41) * 0.5 + 0.5 - 0.5) * 0.012;
                baseUV[0] += jitterU;
                baseUV[1] += jitterV;
            }
            subUVs[idx] = baseUV;
            // ----------------------------------------------------------
            //  Pull direction + displacement factor for continuity / depression
            //  - Inter-voxel edge/corner: pull along FACE NORMAL (both adjacent
            //    voxels agree → seamless join across voxel boundaries).
            //  - Air-exposed edge: pull along NEGATIVE BISECTOR (depression).
            //    Both faces of the same voxel compute the same bisector
            //    (A+B = B+A) → gap-free depressed ridge.
            //  - Air-exposed corner: pull along -faceNormal (depression).
            //  - Interior: full pillow displacement along faceNormal.
            // ----------------------------------------------------------
            const adj = edgeAdjacency[face];
            let displaceFactor;
            // activePull: pull used in the final displacement formula.
            // Interior vertices use totalPull (with hash variation);
            // boundary vertices use totalPullBase or neighbor-averaged value.
            let activePull = totalPull;
            let pullDirX = faceNormal[0];
            let pullDirY = faceNormal[1];
            let pullDirZ = faceNormal[2];
            // R16: Sedimentary rock (sandstone, gravel) uses sharper corners for angular
            // stratified appearance — rounded pillow factor 0.08 vs organic default 0.22.
            const dve_cornerFactor = pullConfig.isSedimentaryRock ? 0.08 : CORNER_DISPLACE_FACTOR;
            if (isCorner) {
                const jAdj = j === N ? adj[0] : adj[2];
                const iAdj = i === N ? adj[1] : adj[3];
                const jExp = exposedFaces[jAdj];
                const iExp = exposedFaces[iAdj];
                if (jExp && iExp) {
                    // Fully air-exposed corner → depress
                    displaceFactor = AIR_DEPRESS_FACTOR * 1.0;
                    pullDirX = -faceNormal[0];
                    pullDirY = -faceNormal[1];
                    pullDirZ = -faceNormal[2];
                }
                else if (!jExp && !iExp) {
                    // Inter-voxel corner: all 4 blocks sharing this corner must land at the
                    // exact same vertex position.
                    //
                    // Direction: faceNormal only.
                    //   Any bisector (3-way or otherwise) uses the SAME BLOCK's adjacent face
                    //   directions (East, North...) — which are OPPOSITE (+X vs -X) when seen
                    //   from the neighboring block. This creates symmetric divergence = gap.
                    //   faceNormal is identical for all blocks sharing this corner. ✓
                    //
                    // Magnitude: equal-weight average of all 4 surrounding blocks' pulls.
                    //   Block A: (A+B+C+D)/4; Block B: (B+A+D+C)/4 = same ✓
                    const jAdjIdx = j === N ? 0 : 2;
                    const iAdjIdx = i === N ? 1 : 3;
                    const pullJ = adjPulls[jAdjIdx];
                    const pullI = adjPulls[iAdjIdx];
                    const jDir = cardinalOffsets[adj[jAdjIdx]];
                    const iDir = cardinalOffsets[adj[iAdjIdx]];
                    const pullD = getNeighborPull(builder, jDir[0] + iDir[0], jDir[1] + iDir[1], jDir[2] + iDir[2]);
                    activePull = (totalPullBase + pullJ + pullI + pullD) * 0.25;
                    displaceFactor = dve_cornerFactor;
                    // pullDir stays as faceNormal (set at the top of the loop) — no change needed.
                }
                else {
                    // Mixed corner: one neighbor air, one solid — apply half of corner factor.
                    displaceFactor = dve_cornerFactor * 0.4;
                    activePull = totalPullBase;
                    // pullDir stays as faceNormal — neutral direction, no divergence.
                }
            }
            else if (isOnEdge) {
                let adjFace;
                if (j === N)
                    adjFace = adj[0];
                else if (i === N)
                    adjFace = adj[1];
                else if (j === 0)
                    adjFace = adj[2];
                else
                    adjFace = adj[3]; // i === 0
                if (exposedFaces[adjFace]) {
                    // Air-exposed edge → depress along negative bisector
                    displaceFactor = AIR_DEPRESS_FACTOR;
                    const adjNormal = _Math__WEBPACK_IMPORTED_MODULE_4__.VoxelFaceDirections[adjFace];
                    const bx = faceNormal[0] + adjNormal[0];
                    const by = faceNormal[1] + adjNormal[1];
                    const bz = faceNormal[2] + adjNormal[2];
                    const bLen = Math.sqrt(bx * bx + by * by + bz * bz);
                    if (bLen > 0.001) {
                        pullDirX = -bx / bLen;
                        pullDirY = -by / bLen;
                        pullDirZ = -bz / bLen;
                    }
                    else {
                        pullDirX = -faceNormal[0];
                        pullDirY = -faceNormal[1];
                        pullDirZ = -faceNormal[2];
                    }
                }
                else {
                    // Inter-voxel edge: pull along faceNormal only.
                    //   A bisector normalize(faceNormal + East) from block A =  [+0.707, 0.707, 0]
                    //   A bisector normalize(faceNormal + West) from block B = [-0.707, 0.707, 0]
                    //   The X components DIVERGE → permanent gap.
                    //   faceNormal = [0,1,0] from both sides → always same direction. ✓
                    displaceFactor = EDGE_DISPLACE_FACTOR;
                    // pullDir already set to faceNormal at the top of the loop — no change needed.
                    const edgeAdjDir = cardinalOffsets[adjFace];
                    const edgeNeighborPull = getNeighborPull(builder, edgeAdjDir[0], edgeAdjDir[1], edgeAdjDir[2]);
                    activePull = (totalPullBase + edgeNeighborPull) * 0.5;
                }
            }
            else {
                // Interior vertex → full displacement
                displaceFactor = 1.0;
            }
            // Dissolution proximity: distance to nearest quad edge (0=center, 1=edge)
            // Edge sub-vertices have max proximity, interior have low proximity
            const edgeDistS = Math.min(s, 1 - s) * 2; // 0 at edges, 1 at center
            const edgeDistT = Math.min(t, 1 - t) * 2;
            const rawProximity = 1 - Math.min(edgeDistS, edgeDistT);
            // The face being rendered IS exposed to air. Sub-vertices at the face's
            // edges are literally AT the air boundary. Use a high base proximity
            // so shader effects (blue noise discard, erosion color, SSS, fresnel,
            // capillary band, splats) are clearly visible.
            // edgeBoundary boosts further for corner voxels (more exposed = more dissolution).
            const worldX = builder.position.x + _pos[0];
            const worldY = builder.position.y + _pos[1];
            const worldZ = builder.position.z + _pos[2];
            // Friction scales noise frequency — rough surfaces (friction=0.8) erode with larger features
            const frictionScale = 0.6 + pullConfig.friction * 0.8;
            const erosionFactor = erosionFBM(worldX * frictionScale, worldY * frictionScale, worldZ * frictionScale, weathering);
            // High base proximity so shader effects (dissolution, SSS, fresnel, capillary) always fire.
            // Porosity amplifies: porous materials dissolve MORE (snow=0.9 → 1.72× boost)
            const exposureFactor = 0.75 + edgeBoundary * 0.35;
            const porosityDissolveMult = 1.0 + pullConfig.porosity * 1.0;
            const dissolveProx = Math.min(Math.max(rawProximity * exposureFactor * erosionFactor * phErosionMult * porosityDissolveMult, 0), 1);
            subDissolutionProximity[idx] = dissolveProx;
            // R06: Vertex-baked AO — cast short rays to count solid voxel neighbors.
            // worldX/Y/Z are the pre-pull positions; round to integer voxel coordinates.
            const aoVx = Math.round(worldX);
            const aoVy = Math.round(worldY);
            const aoVz = Math.round(worldZ);
            let aoOccluded = 0;
            for (let ri = 0; ri < AO_RAY_DIRS.length; ri++) {
                const [rdx, rdy, rdz] = AO_RAY_DIRS[ri];
                const hashed = builder.space.getHash(builder.nVoxel, aoVx + rdx, aoVy + rdy, aoVz + rdz);
                if (builder.space.foundHash[hashed] >= 2)
                    aoOccluded++;
            }
            subVertAO[idx] = 1.0 - aoOccluded / AO_RAY_DIRS.length;
            if (displaceFactor > 0.001 && totalPull > 0.001) {
                // Outward bulge along face normal with noise variation
                // "Pillow" shape: max bulge at center of face, tapering to edges
                const centerDist = Math.min(edgeDistS, edgeDistT); // 0 at edge, 1 at center
                // Idea 1 — Asymmetric interior bulge: shift the pillow peak off-centre.
                // Bias is strongest at face centre (s=t=0.5), fades to 0 at edges so
                // edge/corner vertices always connect cleanly to neighbouring faces.
                let pillowSq;
                if (isOnEdge || isCorner) {
                    pillowSq = 1.0;
                }
                else {
                    const sBias = dve_asymBiasS * (0.5 - Math.abs(s - 0.5)) * 2.0;
                    const tBias = dve_asymBiasT * (0.5 - Math.abs(t - 0.5)) * 2.0;
                    const sShifted = Math.max(0.01, Math.min(0.99, s + sBias));
                    const tShifted = Math.max(0.01, Math.min(0.99, t + tBias));
                    const shiftedEdgeS = Math.min(sShifted, 1.0 - sShifted) * 2.0;
                    const shiftedEdgeT = Math.min(tShifted, 1.0 - tShifted) * 2.0;
                    const shiftedDist = Math.min(shiftedEdgeS, shiftedEdgeT);
                    let pf;
                    if (dve_isGooey) {
                        // High adhesion (mud, clay, moss): smoothstep full mound — no squared taper
                        pf = shiftedDist * shiftedDist * (3.0 - 2.0 * shiftedDist);
                    }
                    else if (phNorm < 0.36) {
                        // Acid material (pH < 5): sharp asymmetric power-curve ridge
                        pf = Math.pow(Math.max(0.0, shiftedDist), dve_phSharpness);
                    }
                    else {
                        // Default: smooth sin pillow (shifted)
                        pf = Math.sin(shiftedDist * Math.PI * 0.5);
                    }
                    pillowSq = pf * pf;
                }
                // Per-vertex noise modulation for organic irregularity.
                // Boundary vertices use weathering=0 so noiseMod is purely world-position
                // based — both blocks sharing the edge will compute the same value.
                const noiseWeathering = (isOnEdge || isCorner) ? 0 : weathering;
                const noiseVal = erosionFBM(worldX * 2.3, worldY * 2.3, worldZ * 2.3, noiseWeathering);
                // noiseVal is in [0.7, 1.3]; remap to [0.5, 1.5] for more variation
                const noiseMod = (noiseVal - 0.7) / 0.6 * 1.0 + 0.5;
                const displacement = activePull * pillowSq * noiseMod * displaceFactor;
                // pullDir was already computed above (face normal, negative bisector, etc.)
                _pullVector.x = pullDirX * displacement;
                _pullVector.y = pullDirY * displacement;
                _pullVector.z = pullDirZ * displacement;
                // Gravity bias for adhesive materials — visible droop
                if (pullConfig.adhesion > 0.2) {
                    _pullVector.y -= (pullConfig.adhesion - 0.2) * GRAVITY_BIAS * displacement;
                }
                // Anisotropic grain — mild modulation only (max 15% reduction)
                const pvLen = Math.sqrt(_pullVector.x * _pullVector.x +
                    _pullVector.y * _pullVector.y +
                    _pullVector.z * _pullVector.z);
                if (pvLen > 0.0001) {
                    const pvNormX = _pullVector.x / pvLen;
                    const pvNormY = _pullVector.y / pvLen;
                    const pvNormZ = _pullVector.z / pvLen;
                    const dot = Math.abs(pvNormX * grainDir[0] +
                        pvNormY * grainDir[1] +
                        pvNormZ * grainDir[2]);
                    const grainFactor = dot * 0.15 + 0.85; // [0.85, 1.0] — minimal reduction
                    _pullVector.x *= grainFactor;
                    _pullVector.y *= grainFactor;
                    _pullVector.z *= grainFactor;
                }
                _pos[0] += _pullVector.x;
                _pos[1] += _pullVector.y;
                _pos[2] += _pullVector.z;
                subPullStrength[idx] = Math.min(Math.sqrt(_pullVector.x * _pullVector.x +
                    _pullVector.y * _pullVector.y +
                    _pullVector.z * _pullVector.z) / MAX_PULL, 1.0);
            }
            else {
                subPullStrength[idx] = 0;
            }
            subPositions[idx] = [_pos[0], _pos[1], _pos[2]];
        }
    }
    // ------------------------------------------------------------------
    //  Vertex-averaged smooth normals
    //  Compute one face normal per sub-quad, then average at shared vertices.
    // ------------------------------------------------------------------
    const quadNormals = new Array(N * N);
    const subNormals = new Array(gridSize * gridSize);
    // Step 1: face normal per sub-quad (left-handed cross, same winding as Quad)
    for (let qj = 0; qj < N; qj++) {
        for (let qi = 0; qi < N; qi++) {
            const trI = (qj + 1) * gridSize + (qi + 1);
            const tlI = (qj + 1) * gridSize + qi;
            const blI = qj * gridSize + qi;
            const tr = subPositions[trI];
            const tl = subPositions[tlI];
            const bl = subPositions[blI];
            // vectorA = tl - tr, vectorB = bl - tr
            const ax = tl[0] - tr[0], ay = tl[1] - tr[1], az = tl[2] - tr[2];
            const bx = bl[0] - tr[0], by = bl[1] - tr[1], bz = bl[2] - tr[2];
            // cross(a, b) negated for left-handed
            let nx = -(ay * bz - az * by);
            let ny = -(az * bx - ax * bz);
            let nz = -(ax * by - ay * bx);
            const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
            quadNormals[qj * N + qi] = [nx / len, ny / len, nz / len];
        }
    }
    // Step 2: average normals at each grid vertex from its adjacent sub-quads
    for (let vj = 0; vj < gridSize; vj++) {
        for (let vi = 0; vi < gridSize; vi++) {
            let sx = 0, sy = 0, sz = 0;
            // Vertex (vi,vj) is shared by up to 4 quads:
            // BottomLeft of quad (vi, vj)
            if (vi < N && vj < N) {
                const n = quadNormals[vj * N + vi];
                sx += n[0];
                sy += n[1];
                sz += n[2];
            }
            // BottomRight of quad (vi-1, vj)
            if (vi > 0 && vj < N) {
                const n = quadNormals[vj * N + (vi - 1)];
                sx += n[0];
                sy += n[1];
                sz += n[2];
            }
            // TopLeft of quad (vi, vj-1)
            if (vi < N && vj > 0) {
                const n = quadNormals[(vj - 1) * N + vi];
                sx += n[0];
                sy += n[1];
                sz += n[2];
            }
            // TopRight of quad (vi-1, vj-1)
            if (vi > 0 && vj > 0) {
                const n = quadNormals[(vj - 1) * N + (vi - 1)];
                sx += n[0];
                sy += n[1];
                sz += n[2];
            }
            const len = Math.sqrt(sx * sx + sy * sy + sz * sz) || 1;
            subNormals[vj * gridSize + vi] = [sx / len, sy / len, sz / len];
        }
    }
    // Step 3 (R10): Cross-boundary normal smoothing.
    // For each edge sub-vertex, blend its averaged normal 50/50 with the cardinal
    // normal of the adjacent face when that direction borders a SOLID voxel neighbour
    // (not exposed to air). This gives C0-continuous normals across voxel face boundaries
    // and eliminates the "quilted pillow" seam without extra vertex attributes.
    for (let vj = 0; vj < gridSize; vj++) {
        for (let vi = 0; vi < gridSize; vi++) {
            const onHEdge = vi === 0 || vi === N;
            const onVEdge = vj === 0 || vj === N;
            if (!onHEdge && !onVEdge)
                continue; // interior vertex — already smooth within face
            const adjTable = edgeAdjacency[face];
            const isCorner = onHEdge && onVEdge;
            if (isCorner) {
                const jAdj = vj === N ? adjTable[0] : adjTable[2];
                const iAdj = vi === N ? adjTable[1] : adjTable[3];
                // Smooth only when BOTH adjacent directions border solid voxels
                if (exposedFaces[jAdj] || exposedFaces[iAdj])
                    continue;
                const cur = subNormals[vj * gridSize + vi];
                // Blend toward faceNormal (not adj face normals).
                // Both blocks sharing this corner compute the same blend target (faceNormal) →
                // corner normals converge to the same value from all sides. No shading seam. ✓
                let bx = cur[0] + faceNormal[0] * 2;
                let by = cur[1] + faceNormal[1] * 2;
                let bz = cur[2] + faceNormal[2] * 2;
                const bLen = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
                subNormals[vj * gridSize + vi] = [bx / bLen, by / bLen, bz / bLen];
            }
            else {
                // Pure edge vertex (exactly one edge direction applies)
                let adjFace;
                if (vj === N)
                    adjFace = adjTable[0];
                else if (vi === N)
                    adjFace = adjTable[1];
                else if (vj === 0)
                    adjFace = adjTable[2];
                else
                    adjFace = adjTable[3]; // vi === 0
                if (exposedFaces[adjFace])
                    continue; // air-exposed edge — keep depression, no smooth
                const cur = subNormals[vj * gridSize + vi];
                // Blend toward faceNormal (same blend target from both sides of the block boundary).
                // Block A (right edge): normalize(localN_A + faceNormal) ≈ faceNormal
                // Block B (left edge):  normalize(localN_B + faceNormal) ≈ faceNormal
                // → both converge to the same normal → no shading crease. ✓
                let bx = cur[0] + faceNormal[0] * 2;
                let by = cur[1] + faceNormal[1] * 2;
                let bz = cur[2] + faceNormal[2] * 2;
                const bLen = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
                subNormals[vj * gridSize + vi] = [bx / bLen, by / bLen, bz / bLen];
            }
        }
    }
    // ------------------------------------------------------------------
    //  Generate N × N sub-quads
    // ------------------------------------------------------------------
    for (let j = 0; j < N; j++) {
        for (let i = 0; i < N; i++) {
            //  topLeft -- topRight           (j+1)
            //  |             |
            //  botLeft - botRight            (j)
            //  (i)          (i+1)
            const blIdx = j * gridSize + i;
            const brIdx = j * gridSize + (i + 1);
            const tlIdx = (j + 1) * gridSize + i;
            const trIdx = (j + 1) * gridSize + (i + 1);
            // Create sub-quad in the engine's winding order:
            // [TopRight=0, TopLeft=1, BottomLeft=2, BottomRight=3]
            const subQuad = _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.Create([
                subPositions[trIdx], // TopRight
                subPositions[tlIdx], // TopLeft
                subPositions[blIdx], // BottomLeft
                subPositions[brIdx], // BottomRight
            ], [subUVs[trIdx], subUVs[tlIdx], subUVs[blIdx], subUVs[brIdx]]);
            // Override normals with vertex-averaged smooth normals
            subQuad.normals.set(_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(subNormals[trIdx]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(subNormals[tlIdx]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(subNormals[blIdx]), _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.FromArray(subNormals[brIdx]));
            // Apply the texture
            (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_8__.GetTexture)(builder, texture, face, subQuad);
            // Record vertex count before writing
            const baseVertex = builder.mesh.vertexCount;
            // Write sub-quad to mesh buffer
            (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_2__.addVoxelQuad)(builder, subQuad);
            // Patch padding slots for the 4 vertices just written
            const vertIndices = [trIdx, tlIdx, blIdx, brIdx];
            for (let v = 0; v < 4; v++) {
                builder.mesh.buffer.setIndex(baseVertex + v);
                const arr = builder.mesh.buffer.currentArray;
                const floatBase = builder.mesh.buffer.curentIndex * STRIDE;
                arr[floatBase + 3] = subDissolutionProximity[vertIndices[v]];
                arr[floatBase + 7] = subPullStrength[vertIndices[v]];
                arr[floatBase + 11] = subdivLevelNorm;
                arr[floatBase + 17] = Math.min(pullConfig.adhesion, 1.0);
                arr[floatBase + 26] = subVertAO[vertIndices[v]]; // R06: vertex-baked AO
                arr[floatBase + 27] = phNorm;
            }
            builder.updateBounds(subQuad.bounds);
        }
    }
}
// ------------------------------------------------------------------
//  Public API: should this face be subdivided?
// ------------------------------------------------------------------
/**
 * Check if a voxel string ID is an organic material that qualifies for subdivision.
 */
function isSubdivisionCandidate(stringId) {
    return organicTokens.has(stringId) ||
        [...organicTokens].some((token) => stringId.includes(token));
}
/**
 * Get physics pull configuration for a voxel.
 */
function getPullConfig(voxelId, stringId) {
    const tags = _Voxels_Data_VoxelTagsRegister__WEBPACK_IMPORTED_MODULE_6__.VoxelTagsRegister.VoxelTags[voxelId];
    if (!tags) {
        return {
            adhesion: 0,
            porosity: 0,
            shearStrength: 100,
            friction: 0.5,
            ph: 7,
            isWood: false,
            isSedimentaryRock: false,
        };
    }
    return {
        adhesion: tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.adhesion] ?? 0,
        porosity: tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.porosity] ?? 0,
        shearStrength: tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.shearStrength] ?? 100,
        friction: tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.friction] ?? 0.5,
        ph: tags[_Voxels_Data_VoxelTag_types__WEBPACK_IMPORTED_MODULE_5__.VoxelTagIds.ph] ?? 7,
        isWood: woodTokens.has(stringId) ||
            [...woodTokens].some((token) => stringId.includes(token)),
        isSedimentaryRock: sedimentaryRockTokens.has(stringId) ||
            [...sedimentaryRockTokens].some((token) => stringId.includes(token)),
    };
}
/**
 * Determine the subdivision level for a given edgeBoundary value.
 * Since every rendered organic face is exposed to air, we always
 * subdivide at least 3×3. Corners/edges with more air neighbors get 4×4.
 * Highly isolated blocks (≥4 air faces, edgeBoundary > 0.8) get 5×5.
 */
function getSubdivisionLevel(edgeBoundary) {
    if (edgeBoundary > 0.8)
        return 5; // 5×5: highly isolated blocks (≥4 air faces)
    if (edgeBoundary > 0.45)
        return 4; // 4×4: corner/edge voxels with multiple air faces
    return 3; // 3×3: standard exposed face (4 interior + 8 edge-mid vertices)
}
/**
 * Per-direction exposure: returns boolean[6] indicating which cardinal
 * neighbours are air or a different material. The rendered face itself
 * is always marked exposed (index === face).
 */
function computeExposedFaces(builder, face) {
    const pos = builder.position;
    const space = builder.space;
    const nVoxel = builder.nVoxel;
    const currentId = builder.voxel.getVoxelId();
    const exposed = [false, false, false, false, false, false];
    exposed[face] = true; // the rendered face is always exposed
    for (let i = 0; i < 6; i++) {
        if (i === face)
            continue;
        const [dx, dy, dz] = cardinalOffsets[i];
        const hashed = space.getHash(nVoxel, pos.x + dx, pos.y + dy, pos.z + dz);
        if (space.foundHash[hashed] < 2 || space.trueVoxelCache[hashed] !== currentId) {
            exposed[i] = true;
        }
    }
    return exposed;
}
/**
 * Compute face-aware edge boundary.
 * The face being rendered is KNOWN to be exposed (face culling ensures this).
 * We count how many OTHER cardinal neighbors are also air/different material.
 * A face that is the only exposed side → edgeBoundary ~0.35 (still gets 2×2).
 * A corner voxel with 3+ air faces → edgeBoundary ~0.6+ (gets 3×3).
 *
 * @param builder - VoxelModelBuilder context
 * @param face    - The face being rendered (known to be exposed)
 */
function computeEdgeBoundary(builder, face) {
    const pos = builder.position;
    const space = builder.space;
    const nVoxel = builder.nVoxel;
    const currentId = builder.voxel.getVoxelId();
    // Count how many of the OTHER 5 cardinal neighbors are different (air/other material)
    let airCount = 0;
    for (let i = 0; i < 6; i++) {
        // Skip the face direction itself — we know it's exposed
        if (i === face)
            continue;
        const [dx, dy, dz] = cardinalOffsets[i];
        const hashed = space.getHash(nVoxel, pos.x + dx, pos.y + dy, pos.z + dz);
        if (space.foundHash[hashed] < 2 || space.trueVoxelCache[hashed] !== currentId) {
            airCount++;
        }
    }
    // Base exposure from the rendered face itself (1/6 ≈ 0.167)
    // Plus contribution from other exposed faces
    // Formula: (1 + airCount) / 6
    // 0 other air faces → 1/6 = 0.167  (but we always subdivide 2×2 now)
    // 1 other air face  → 2/6 = 0.333
    // 2 other air faces → 3/6 = 0.5   (corner → 3×3)
    // 3+ other air faces → 4/6+ = 0.667+ (very exposed → 3×3)
    return (1 + airCount) / 6;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Default/QuadVoxelGeometryNode.js"
/*!********************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Default/QuadVoxelGeometryNode.js ***!
  \********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   QuadVoxelGometryNode: () => (/* binding */ QuadVoxelGometryNode)
/* harmony export */ });
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../Geometry/Primitives/Quad */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Quad.js");
/* harmony import */ var _Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Geometry/VoxelGeometryBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js");
/* harmony import */ var _GeometryNode__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../GeometryNode */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/GeometryNode.js");
/* harmony import */ var _Types_QuadVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Types/QuadVoxelGometryNodeTypes */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/QuadVoxelGometryNodeTypes.js");
/* harmony import */ var _Common_GetTexture__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Common/GetTexture */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js");
/* harmony import */ var _Common_Faces_CullRulledFace__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Common/Faces/CullRulledFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/CullRulledFace.js");
/* harmony import */ var _Common_Faces_ShadeRulledFace__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../Common/Faces/ShadeRulledFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulledFace.js");
/* harmony import */ var _Common_Faces_ShadeRulelessFace__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../Common/Faces/ShadeRulelessFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulelessFace.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Custom_Subdivision_SubdivisionBuilder__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../Custom/Subdivision/SubdivisionBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Custom/Subdivision/SubdivisionBuilder.js");











const ArgIndexes = _Types_QuadVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_4__.QuadVoxelGometryInputs.ArgIndexes;
const transitionFaces = [
    {
        face: 2 /* VoxelFaces.North */,
        direction: "north",
        offset: [0, 0, 1],
        edge: [0, 1],
        diagonalOffsets: [[1, 0, 1], [-1, 0, 1]],
    },
    {
        face: 3 /* VoxelFaces.South */,
        direction: "south",
        offset: [0, 0, -1],
        edge: [3, 2],
        diagonalOffsets: [[1, 0, -1], [-1, 0, -1]],
    },
    {
        face: 4 /* VoxelFaces.East */,
        direction: "east",
        offset: [1, 0, 0],
        edge: [0, 3],
        diagonalOffsets: [[1, 0, 1], [1, 0, -1]],
    },
    {
        face: 5 /* VoxelFaces.West */,
        direction: "west",
        offset: [-1, 0, 0],
        edge: [1, 2],
        diagonalOffsets: [[-1, 0, 1], [-1, 0, -1]],
    },
];
const transitionCorners = [
    {
        diagonalOffset: [1, 0, 1],
        faceA: 2 /* VoxelFaces.North */,
        faceB: 4 /* VoxelFaces.East */,
        neighbors: [1, 3],
        vertex: 0,
    },
    {
        diagonalOffset: [-1, 0, 1],
        faceA: 2 /* VoxelFaces.North */,
        faceB: 5 /* VoxelFaces.West */,
        neighbors: [0, 2],
        vertex: 1,
    },
    {
        diagonalOffset: [-1, 0, -1],
        faceA: 3 /* VoxelFaces.South */,
        faceB: 5 /* VoxelFaces.West */,
        neighbors: [3, 1],
        vertex: 2,
    },
    {
        diagonalOffset: [1, 0, -1],
        faceA: 3 /* VoxelFaces.South */,
        faceB: 4 /* VoxelFaces.East */,
        neighbors: [2, 0],
        vertex: 3,
    },
];
const organicTransitionTokens = [
    "grass",
    "dirt",
    "soil",
    "sand",
    "mud",
    "clay",
    "rock",
    "stone",
    "gravel",
    "moss",
    "earth",
];
function copyPoint(point) {
    return [point[0], point[1], point[2]];
}
function lerpPoint(a, b, alpha) {
    return [
        a[0] + (b[0] - a[0]) * alpha,
        a[1] + (b[1] - a[1]) * alpha,
        a[2] + (b[2] - a[2]) * alpha,
    ];
}
function getQuadCenter(points) {
    return [
        (points[0][0] + points[1][0] + points[2][0] + points[3][0]) / 4,
        (points[0][1] + points[1][1] + points[2][1] + points[3][1]) / 4,
        (points[0][2] + points[1][2] + points[2][2] + points[3][2]) / 4,
    ];
}
function createInsetTopPoints(points, inset, height) {
    const center = getQuadCenter(points);
    return points.map((point) => {
        const nextPoint = copyPoint(point);
        nextPoint[0] += (center[0] - nextPoint[0]) * inset;
        nextPoint[2] += (center[2] - nextPoint[2]) * inset;
        nextPoint[1] += height;
        return nextPoint;
    });
}
function createInsetPoints(points, inset, height) {
    return createInsetTopPoints(points, inset, height);
}
function isOrganicTransitionCandidate(stringId) {
    return organicTransitionTokens.some((token) => stringId.includes(token));
}
function isOpenTransitionNeighbor(foundHash) {
    return foundHash < 2;
}
function isRenderableTransitionNeighbor(foundHash) {
    return foundHash >= 2;
}
function getNeighborHash(space, nVoxel, position, offset) {
    return space.getHash(nVoxel, position.x + offset[0], position.y + offset[1], position.z + offset[2]);
}
function getNeighborStringId(space, hashed) {
    const trueVoxelId = space.trueVoxelCache[hashed];
    if (!trueVoxelId)
        return "dve_air";
    return _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_9__.VoxelLUT.voxelIds.getStringId(trueVoxelId);
}
function isCompatibleTransitionNeighbor(space, hashed, currentStringId) {
    const neighborStringId = getNeighborStringId(space, hashed);
    return (isOrganicTransitionCandidate(neighborStringId) &&
        neighborStringId === currentStringId);
}
class QuadVoxelGometryNode extends _GeometryNode__WEBPACK_IMPORTED_MODULE_3__.GeoemtryNode {
    quad;
    vertexWeights;
    closestFace;
    trueFaceIndex;
    init() {
        this.quad = _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.Create(this.data.positions);
        this.vertexWeights = this.data.weights;
        this.closestFace = this.data.closestFace;
        if (this.data.trueFaceIndex !== undefined)
            this.trueFaceIndex = this.data.trueFaceIndex;
    }
    shadeFace(face) {
        const builder = this.builder;
        builder.calculateFaceData(face);
        this.trueFaceIndex !== undefined && face === this.closestFace
            ? (0,_Common_Faces_ShadeRulledFace__WEBPACK_IMPORTED_MODULE_7__.ShadeRulledFace)(builder, this.trueFaceIndex, builder.lightData[face], this.vertexWeights, 4)
            : (0,_Common_Faces_ShadeRulelessFace__WEBPACK_IMPORTED_MODULE_8__.ShadeRulelessFace)(builder, builder.lightData[face], this.vertexWeights, 4);
    }
    addTransitionQuad(quad, face, texture, useFullUvs = false, doubleSided = false) {
        const builder = this.builder;
        const targetBuilder = builder.transitionBuilder || builder;
        quad.doubleSided = doubleSided;
        this.shadeFace(face);
        if (useFullUvs) {
            quad.setUVs(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.FullUVs);
        }
        (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_5__.GetTexture)(builder, texture, face, quad);
        (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_2__.addVoxelQuad)(builder, quad, targetBuilder);
        targetBuilder.updateBounds(quad.bounds);
    }
    addConvexCorner(corner, points, topInsetPoints, texture) {
        const outerCorner = points[corner.vertex];
        const topInnerCorner = topInsetPoints[corner.vertex];
        const outerA = lerpPoint(outerCorner, points[corner.neighbors[0]], 0.55);
        const outerB = lerpPoint(outerCorner, points[corner.neighbors[1]], 0.55);
        const topInnerA = lerpPoint(topInnerCorner, topInsetPoints[corner.neighbors[0]], 0.55);
        const topInnerB = lerpPoint(topInnerCorner, topInsetPoints[corner.neighbors[1]], 0.55);
        const quad = _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.Create(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.OrderQuadVertices([outerA, outerB, topInnerB, topInnerA], "up"), _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.FullUVs);
        this.addTransitionQuad(quad, 0 /* VoxelFaces.Up */, texture, true, false);
    }
    addConcaveCorner(corner, topInsetPoints, capHeight, texture) {
        const innerCorner = topInsetPoints[corner.vertex];
        const rimA = lerpPoint(innerCorner, topInsetPoints[corner.neighbors[0]], 0.55);
        const rimB = lerpPoint(innerCorner, topInsetPoints[corner.neighbors[1]], 0.55);
        const pocket = getQuadCenter([
            innerCorner,
            rimA,
            rimB,
            lerpPoint(rimA, rimB, 0.5),
        ]);
        pocket[1] -= Math.max(0.1, capHeight * 0.88);
        const quad = _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.Create(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.OrderQuadVertices([rimA, innerCorner, rimB, pocket], "up"), _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.FullUVs);
        this.addTransitionQuad(quad, 0 /* VoxelFaces.Up */, texture, true, false);
    }
    addOrganicTransitions(args) {
        const terrainSettings = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_0__.EngineSettings.settings.terrain;
        if (!terrainSettings.transitionMeshes)
            return;
        if (this.closestFace !== 0 /* VoxelFaces.Up */)
            return;
        const stringId = this.builder.voxel.getStringId();
        if (!isOrganicTransitionCandidate(stringId))
            return;
        const points = this.quad.positions.toVec3Array();
        const position = this.builder.position;
        const space = this.builder.space;
        const nVoxel = this.builder.nVoxel;
        const exposedFaces = transitionFaces.filter(({ offset }) => {
            const hashed = getNeighborHash(space, nVoxel, position, offset);
            return isOpenTransitionNeighbor(space.foundHash[hashed]);
        });
        if (!exposedFaces.length)
            return;
        const exposedFaceSet = new Set(exposedFaces.map((face) => face.face));
        const capHeight = terrainSettings.nearCameraHighDetail
            ? 0.11
            : exposedFaces.length > 1
                ? 0.1
                : 0.08;
        const capInset = terrainSettings.nearCameraHighDetail ? 0.38 : 0.32;
        const topInsetPoints = createInsetPoints(points, capInset, capHeight);
        const capQuad = _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.Create(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.OrderQuadVertices(topInsetPoints, "up"), this.quad.uvs.toVec2Array());
        this.addTransitionQuad(capQuad, 0 /* VoxelFaces.Up */, args[ArgIndexes.Texture], false, false);
        for (const transitionFace of exposedFaces) {
            const blockedDiagonals = transitionFace.diagonalOffsets.reduce((total, diagonalOffset) => {
                const hashed = getNeighborHash(space, nVoxel, position, diagonalOffset);
                const found = space.foundHash[hashed];
                if (!isRenderableTransitionNeighbor(found)) {
                    return total;
                }
                return isCompatibleTransitionNeighbor(space, hashed, stringId)
                    ? total
                    : total + 1;
            }, 0);
            if (blockedDiagonals >= transitionFace.diagonalOffsets.length) {
                continue;
            }
            const outerA = copyPoint(points[transitionFace.edge[0]]);
            const outerB = copyPoint(points[transitionFace.edge[1]]);
            const topA = copyPoint(topInsetPoints[transitionFace.edge[0]]);
            const topB = copyPoint(topInsetPoints[transitionFace.edge[1]]);
            const shoulderQuad = _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.Create(_Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.OrderQuadVertices([outerA, outerB, topB, topA], transitionFace.direction), _Geometry_Primitives_Quad__WEBPACK_IMPORTED_MODULE_1__.Quad.FullUVs);
            this.addTransitionQuad(shoulderQuad, transitionFace.face, args[ArgIndexes.Texture], true, false);
        }
        for (const corner of transitionCorners) {
            if (!exposedFaceSet.has(corner.faceA) || !exposedFaceSet.has(corner.faceB)) {
                continue;
            }
            const hashed = getNeighborHash(space, nVoxel, position, corner.diagonalOffset);
            const diagonalFound = space.foundHash[hashed];
            const diagonalExposed = isOpenTransitionNeighbor(diagonalFound);
            if (isRenderableTransitionNeighbor(diagonalFound) &&
                !isCompatibleTransitionNeighbor(space, hashed, stringId)) {
                continue;
            }
            if (diagonalFound === 3) {
                continue;
            }
            diagonalExposed
                ? this.addConvexCorner(corner, points, topInsetPoints, args[ArgIndexes.Texture])
                : this.addConcaveCorner(corner, topInsetPoints, capHeight, args[ArgIndexes.Texture]);
        }
    }
    add(args) {
        if (!args[ArgIndexes.Enabled])
            return false;
        const builder = this.builder;
        if (this.trueFaceIndex !== undefined &&
            !(0,_Common_Faces_CullRulledFace__WEBPACK_IMPORTED_MODULE_6__.CullRulledFace)(builder, this.trueFaceIndex))
            return false;
        this.shadeFace(this.closestFace);
        const quad = this.quad;
        quad.doubleSided = args[ArgIndexes.DoubleSided];
        const uvs = args[ArgIndexes.UVs];
        //1
        quad.uvs.vertices[0].x = uvs[0][0];
        quad.uvs.vertices[0].y = uvs[0][1];
        //2
        quad.uvs.vertices[1].x = uvs[1][0];
        quad.uvs.vertices[1].y = uvs[1][1];
        //3
        quad.uvs.vertices[2].x = uvs[2][0];
        quad.uvs.vertices[2].y = uvs[2][1];
        //4
        quad.uvs.vertices[3].x = uvs[3][0];
        quad.uvs.vertices[3].y = uvs[3][1];
        (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_5__.GetTexture)(builder, args[ArgIndexes.Texture], this.closestFace, quad);
        // Dissolution subdivision: replace single quad with subdivided grid + vertex pulling
        if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_0__.EngineSettings.settings.terrain.dissolution) {
            const stringId = builder.voxel.getStringId();
            if ((0,_Custom_Subdivision_SubdivisionBuilder__WEBPACK_IMPORTED_MODULE_10__.isSubdivisionCandidate)(stringId)) {
                const exposedFaces = (0,_Custom_Subdivision_SubdivisionBuilder__WEBPACK_IMPORTED_MODULE_10__.computeExposedFaces)(builder, this.closestFace);
                let airCount = 0;
                for (let ef = 0; ef < 6; ef++)
                    if (exposedFaces[ef])
                        airCount++;
                const edgeBoundary = airCount / 6;
                const subdivLevel = (0,_Custom_Subdivision_SubdivisionBuilder__WEBPACK_IMPORTED_MODULE_10__.getSubdivisionLevel)(edgeBoundary);
                const voxelId = builder.voxel.getVoxelId();
                const pullConfig = (0,_Custom_Subdivision_SubdivisionBuilder__WEBPACK_IMPORTED_MODULE_10__.getPullConfig)(voxelId, stringId);
                (0,_Custom_Subdivision_SubdivisionBuilder__WEBPACK_IMPORTED_MODULE_10__.buildSubdividedFace)(builder, quad, this.closestFace, subdivLevel, args[ArgIndexes.Texture], pullConfig, exposedFaces);
                builder.vars.light.setAll(0);
                builder.vars.ao.setAll(0);
                this.addOrganicTransitions(args);
                return true;
            }
        }
        (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_2__.addVoxelQuad)(builder, quad);
        builder.updateBounds(quad.bounds);
        builder.vars.light.setAll(0);
        builder.vars.ao.setAll(0);
        this.addOrganicTransitions(args);
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Default/TriangleVoxelGeometryNode.js"
/*!************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Default/TriangleVoxelGeometryNode.js ***!
  \************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TriangleVoxelGeometryNode: () => (/* binding */ TriangleVoxelGeometryNode)
/* harmony export */ });
/* harmony import */ var _Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Geometry/VoxelGeometryBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelGeometryBuilder.js");
/* harmony import */ var _GeometryNode__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../GeometryNode */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/GeometryNode.js");
/* harmony import */ var _Common_GetTexture__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Common/GetTexture */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/GetTexture.js");
/* harmony import */ var _Types_TriangleVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Types/TriangleVoxelGometryNodeTypes */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/TriangleVoxelGometryNodeTypes.js");
/* harmony import */ var _Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../Geometry/Primitives/Triangle */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/Triangle.js");
/* harmony import */ var _Common_Faces_CullRulledFace__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Common/Faces/CullRulledFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/CullRulledFace.js");
/* harmony import */ var _Common_Faces_ShadeRulledFace__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Common/Faces/ShadeRulledFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulledFace.js");
/* harmony import */ var _Common_Faces_ShadeRulelessFace__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../Common/Faces/ShadeRulelessFace */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Faces/ShadeRulelessFace.js");








const ArgIndexes = _Types_TriangleVoxelGometryNodeTypes__WEBPACK_IMPORTED_MODULE_3__.TriangleVoxelGometryInputs.ArgIndexes;
class TriangleVoxelGeometryNode extends _GeometryNode__WEBPACK_IMPORTED_MODULE_1__.GeoemtryNode {
    triangle;
    vertexWeights;
    closestFace;
    trueFaceIndex;
    init() {
        this.triangle = _Geometry_Primitives_Triangle__WEBPACK_IMPORTED_MODULE_4__.Triangle.Create(this.data.positions);
        this.vertexWeights = this.data.weights;
        this.closestFace = this.data.closestFace;
        if (this.data.trueFaceIndex !== undefined)
            this.trueFaceIndex = this.data.trueFaceIndex;
    }
    add(args) {
        if (!args[ArgIndexes.Enabled])
            return false;
        if (this.trueFaceIndex !== undefined &&
            !(0,_Common_Faces_CullRulledFace__WEBPACK_IMPORTED_MODULE_5__.CullRulledFace)(this.builder, this.trueFaceIndex))
            return false;
        const builder = this.builder;
        builder.calculateFaceData(this.closestFace);
        this.trueFaceIndex !== undefined
            ? (0,_Common_Faces_ShadeRulledFace__WEBPACK_IMPORTED_MODULE_6__.ShadeRulledFace)(this.builder, this.trueFaceIndex, this.builder.lightData[this.closestFace], this.vertexWeights, 3)
            : (0,_Common_Faces_ShadeRulelessFace__WEBPACK_IMPORTED_MODULE_7__.ShadeRulelessFace)(this.builder, this.builder.lightData[this.closestFace], this.vertexWeights, 3);
        const tri = this.triangle;
        tri.doubleSided = args[ArgIndexes.DoubleSided];
        const uvs = args[ArgIndexes.UVs];
        //1
        tri.uvs.vertices[0].x = uvs[0][0];
        tri.uvs.vertices[0].y = uvs[0][1];
        //2
        tri.uvs.vertices[1].x = uvs[1][0];
        tri.uvs.vertices[1].y = uvs[1][1];
        //3
        tri.uvs.vertices[2].x = uvs[2][0];
        tri.uvs.vertices[2].y = uvs[2][1];
        (0,_Common_GetTexture__WEBPACK_IMPORTED_MODULE_2__.GetTexture)(builder, args[ArgIndexes.Texture], this.closestFace, tri);
        (0,_Geometry_VoxelGeometryBuilder__WEBPACK_IMPORTED_MODULE_0__.addVoxelTriangle)(builder, tri);
        builder.updateBounds(tri.bounds);
        builder.vars.light.setAll(0);
        builder.vars.ao.setAll(0);
        return true;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/GeometryNode.js"
/*!***************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/GeometryNode.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GeoemtryNode: () => (/* binding */ GeoemtryNode)
/* harmony export */ });
class GeoemtryNode {
    geometryPaletteId;
    geometry;
    data;
    builder;
    constructor(geometryPaletteId, geometry, data) {
        this.geometryPaletteId = geometryPaletteId;
        this.geometry = geometry;
        this.data = data;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/QuadVoxelGometryNodeTypes.js"
/*!**********************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/QuadVoxelGometryNodeTypes.js ***!
  \**********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   QuadVoxelGometryInputs: () => (/* binding */ QuadVoxelGometryInputs)
/* harmony export */ });
var ArgIndexes;
(function (ArgIndexes) {
    ArgIndexes[ArgIndexes["Enabled"] = 0] = "Enabled";
    ArgIndexes[ArgIndexes["Texture"] = 1] = "Texture";
    ArgIndexes[ArgIndexes["Rotation"] = 2] = "Rotation";
    ArgIndexes[ArgIndexes["DoubleSided"] = 3] = "DoubleSided";
    ArgIndexes[ArgIndexes["UVs"] = 4] = "UVs";
})(ArgIndexes || (ArgIndexes = {}));
class QuadVoxelGometryInputs {
    static ArgIndexes = ArgIndexes;
    static CreateArgs() {
        const args = [];
        args[ArgIndexes.Enabled] = true;
        args[ArgIndexes.Texture] = 0;
        args[ArgIndexes.Rotation] = 0;
        args[ArgIndexes.DoubleSided] = false;
        args[ArgIndexes.UVs] = [
            [1, 1],
            [0, 1],
            [0, 0],
            [1, 0],
        ];
        return args;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/TriangleVoxelGometryNodeTypes.js"
/*!**************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Types/TriangleVoxelGometryNodeTypes.js ***!
  \**************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TriangleVoxelGometryInputs: () => (/* binding */ TriangleVoxelGometryInputs)
/* harmony export */ });
var ArgIndexes;
(function (ArgIndexes) {
    ArgIndexes[ArgIndexes["Enabled"] = 0] = "Enabled";
    ArgIndexes[ArgIndexes["Texture"] = 1] = "Texture";
    ArgIndexes[ArgIndexes["Rotation"] = 2] = "Rotation";
    ArgIndexes[ArgIndexes["DoubleSided"] = 3] = "DoubleSided";
    ArgIndexes[ArgIndexes["UVs"] = 4] = "UVs";
})(ArgIndexes || (ArgIndexes = {}));
class TriangleVoxelGometryInputs {
    static ArgIndexes = ArgIndexes;
    static CreateArgs() {
        const args = [];
        args[ArgIndexes.Enabled] = true;
        args[ArgIndexes.Texture] = 0;
        args[ArgIndexes.Rotation] = 0;
        args[ArgIndexes.DoubleSided] = false;
        args[ArgIndexes.UVs] = [
            [1, 1],
            [0, 1],
            [0, 0],
        ];
        return args;
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/VoxelGeometryConstructor.js"
/*!***************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/VoxelGeometryConstructor.js ***!
  \***************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelGeometryConstructor: () => (/* binding */ VoxelGeometryConstructor)
/* harmony export */ });
/* harmony import */ var _Default_QuadVoxelGeometryNode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Default/QuadVoxelGeometryNode */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Default/QuadVoxelGeometryNode.js");
/* harmony import */ var _Default_TriangleVoxelGeometryNode__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Default/TriangleVoxelGeometryNode */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/Default/TriangleVoxelGeometryNode.js");
/* harmony import */ var _VoxelGeometryConstructorRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../VoxelGeometryConstructorRegister */ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryConstructorRegister.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");




class VoxelGeometryConstructor {
    geometryPaletteId;
    nodes = [];
    cullingProcedure;
    constructor(geometryPaletteId) {
        this.geometryPaletteId = geometryPaletteId;
        this.cullingProcedure =
            _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_3__.GeometryLUT.geometryCullingProcedures[_Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_3__.GeometryLUT.geometryCullingProceduresIndex[geometryPaletteId]];
        const nodes = _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_3__.GeometryLUT.compiledGeometry[geometryPaletteId];
        for (const node of nodes) {
            if (node.type == "custom") {
                const nodeClass = _VoxelGeometryConstructorRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelGeometryConstructorRegister.getCustomNode(node.id);
                const newNode = new nodeClass(geometryPaletteId, this, node);
                newNode.init();
                this.nodes.push(newNode);
            }
            if (node.type == "quad") {
                const newNode = new _Default_QuadVoxelGeometryNode__WEBPACK_IMPORTED_MODULE_0__.QuadVoxelGometryNode(geometryPaletteId, this, node);
                newNode.init();
                this.nodes.push(newNode);
            }
            if (node.type == "triangle") {
                const newNode = new _Default_TriangleVoxelGeometryNode__WEBPACK_IMPORTED_MODULE_1__.TriangleVoxelGeometryNode(geometryPaletteId, this, node);
                newNode.init();
                this.nodes.push(newNode);
            }
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/ConsistentRotationTextureProcedure.js"
/*!**************************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/ConsistentRotationTextureProcedure.js ***!
  \**************************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ConsistentRotationTextureProcedure: () => (/* binding */ ConsistentRotationTextureProcedure)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _TextureProcedure__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../TextureProcedure */ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedure.js");
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Math_Indexing__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../Math/Indexing */ "../../packages/vlox/dist/Math/Indexing.js");




const voxelPos = _amodx_math__WEBPACK_IMPORTED_MODULE_0__.Vector3Like.Create();
const defaultBounds = [4, 4, 4];
class ConsistentRotationTextureProcedure extends _TextureProcedure__WEBPACK_IMPORTED_MODULE_1__.TextureProcedure {
    getTexture(builder, data, closestFace, primitive) {
        return data.texture;
    }
    getOverlayTexture(builder, data, closestFace, primitive, ref) {
        return ref;
    }
    transformUVs(builder, data, closestFace, primitive) {
        const bounds = data.rotationBounds ? data.rotationBounds : defaultBounds;
        _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.voxel.getPositionFromIndex(builder.voxel._index, voxelPos);
        const x = voxelPos.x - Math.floor(voxelPos.x / bounds[0]) * bounds[0];
        const y = voxelPos.y - Math.floor(voxelPos.y / bounds[1]) * bounds[1];
        const z = voxelPos.z - Math.floor(voxelPos.z / bounds[2]) * bounds[2];
        const rotationIndex = (0,_Math_Indexing__WEBPACK_IMPORTED_MODULE_3__.GetYXZOrderArrayIndex)(x, y, z, ...bounds) % data.rotations.length;
        const rotation = data.rotations[rotationIndex];
        for (const v of primitive.uvs.vertices) {
            const oldX = v.x;
            const oldY = v.y;
            switch (rotation) {
                case 90:
                    v.x = 1 - oldY;
                    v.y = oldX;
                    break;
                case 180:
                    v.x = 1 - oldX;
                    v.y = 1 - oldY;
                    break;
                case 270:
                    v.x = oldY;
                    v.y = 1 - oldX;
                    break;
                case 0:
                default:
                    break;
            }
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/OutlinedTextureProcedure.js"
/*!****************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/OutlinedTextureProcedure.js ***!
  \****************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OutlinedTextureProcedure: () => (/* binding */ OutlinedTextureProcedure)
/* harmony export */ });
/* harmony import */ var _TextureProcedure__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../TextureProcedure */ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedure.js");
/* harmony import */ var _Math_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../Math/index.js */ "../../packages/vlox/dist/Math/index.js");


const textureMap = [
    "top",
    "corner-top-right",
    "corner-top-left",
    "corner-top-left-top-right",
    "bottom",
    "corner-bottom-right",
    "corner-bottom-left",
    "corner-bottom-left-bottom-right",
    "right",
    "left",
];
/*
0 -> normal direction
1 -> top right
2 -> top left
*/
const uvsSets = {
    //top bottom faces
    north: {
        0b0: 0,
        0b101: 1,
        0b011: 2,
        0b001: 3,
    },
    south: {
        0b0: 4,
        0b101: 5,
        0b011: 6,
        0b001: 7,
    },
    east: {
        0b0: 8,
    },
    west: {
        0b0: 9,
    },
    //side faces
    top: {
        0b0: 0,
        0b101: 1,
        0b011: 2,
        0b001: 3,
    },
    bottom: {
        0b0: 4,
        0b101: 5,
        0b011: 6,
        0b001: 7,
    },
    right: {
        0b0: 8,
    },
    left: {
        0b0: 9,
    },
};
const CheckSets = {
    [0 /* VoxelFaces.Up */]: {
        north: [
            [0, 0, 1],
            [1, 0, 1],
            [-1, 0, 1],
        ],
        south: [
            [0, 0, -1],
            [1, 0, -1],
            [-1, 0, -1],
        ],
        east: [[1, 0, 0]],
        west: [[-1, 0, 0]],
    },
    [1 /* VoxelFaces.Down */]: {
        north: [
            [0, 0, 1],
            [1, 0, 1],
            [-1, 0, 1],
        ],
        south: [
            [0, 0, -1],
            [1, 0, -1],
            [-1, 0, -1],
        ],
        east: [[-1, 0, 0]],
        west: [[1, 0, 0]],
    },
    [2 /* VoxelFaces.North */]: {
        north: [
            [0, 1, 0],
            [1, 1, 0],
            [-1, 1, 0],
        ],
        south: [
            [0, -1, 0],
            [1, -1, 0],
            [-1, -1, 0],
        ],
        east: [[-1, 0, 0]],
        west: [[1, 0, 0]],
    },
    [3 /* VoxelFaces.South */]: {
        north: [
            [0, 1, 0],
            [1, 1, 0],
            [-1, 1, 0],
        ],
        south: [
            [0, -1, 0],
            [1, -1, 0],
            [-1, -1, 0],
        ],
        east: [[1, 0, 0]],
        west: [[-1, 0, 0]],
    },
    [4 /* VoxelFaces.East */]: {
        north: [
            [0, 1, 0],
            [0, 1, 1],
            [0, 1, -1],
        ],
        south: [
            [0, -1, 0],
            [0, -1, 1],
            [0, -1, -1],
        ],
        east: [[0, 0, 1]],
        west: [[0, 0, -1]],
    },
    [5 /* VoxelFaces.West */]: {
        north: [
            [0, 1, 0],
            [0, 1, 1],
            [0, 1, -1],
        ],
        south: [
            [0, -1, 0],
            [0, -1, 1],
            [0, -1, -1],
        ],
        east: [[0, 0, -1]],
        west: [[0, 0, 1]],
    },
};
const generateCheck = (direction, tool, normal, sets) => {
    const { x, y, z } = tool.position;
    let key = 0b0;
    const currentVoxelId = tool.voxel.getVoxelId();
    for (let i = 0; i < sets.length; i++) {
        const set = sets[i];
        const cx = x + set[0];
        const cy = y + set[1];
        const cz = z + set[2];
        const hashed = tool.space.getHash(tool.nVoxel, cx, cy, cz);
        const sameLevelCheck = currentVoxelId == tool.space.trueVoxelCache[hashed];
        let normalCheck = true;
        const hashedNormal = tool.space.getHash(tool.nVoxel, cx + normal[0], cy + normal[1], cz + normal[2]);
        if (tool.space.foundHash[hashedNormal] == 2) {
            normalCheck = false;
        }
        if (sameLevelCheck && normalCheck) {
            key |= 0b1 << i;
        }
        else {
            key |= 0b0 << i;
            if (i == 0)
                break;
        }
    }
    if (uvsSets[direction][key] == undefined)
        return 0;
    const index = uvsSets[direction][key];
    return textureMap[index];
};
class OutlinedTextureProcedure extends _TextureProcedure__WEBPACK_IMPORTED_MODULE_0__.TextureProcedure {
    getTexture(builder, data, closestFace, primitive) {
        return data.texture;
    }
    getOverlayTexture(builder, data, closestFace, primitive, ref) {
        const set = CheckSets[closestFace];
        const normal = _Math_index_js__WEBPACK_IMPORTED_MODULE_1__.VoxelFaceDirections[closestFace];
        const isTopOrBottom = closestFace === 0 /* VoxelFaces.Up */ || closestFace === 1 /* VoxelFaces.Down */;
        // For top/bottom faces, use north/south/east/west sets.
        // For side faces (north/south/east/west), use top/bottom/right/left sets.
        const dirNorth = isTopOrBottom ? "north" : "top";
        const dirSouth = isTopOrBottom ? "south" : "bottom";
        const dirEast = isTopOrBottom ? "east" : "right";
        const dirWest = isTopOrBottom ? "west" : "left";
        const x = generateCheck(dirNorth, builder, normal, set.north);
        if (x)
            ref.x = data.textureRecrod[x];
        const y = generateCheck(dirSouth, builder, normal, set.south);
        if (y)
            ref.y = data.textureRecrod[y];
        const z = generateCheck(dirEast, builder, normal, set.east);
        if (z)
            ref.z = data.textureRecrod[z];
        const w = generateCheck(dirWest, builder, normal, set.west);
        if (w)
            ref.w = data.textureRecrod[w];
        return ref;
    }
    transformUVs(builder, data, closestFace, primitive) { }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/PillarTextureProcedure.js"
/*!**************************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/PillarTextureProcedure.js ***!
  \**************************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PillarTextureProcedure: () => (/* binding */ PillarTextureProcedure)
/* harmony export */ });
/* harmony import */ var _TextureProcedure__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../TextureProcedure */ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedure.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");


class PillarTextureProcedure extends _TextureProcedure__WEBPACK_IMPORTED_MODULE_0__.TextureProcedure {
    getTexture(builder, data, closestFace, primitive) {
        if (data.direction == "up-down") {
            if (closestFace == 0 /* VoxelFaces.Up */)
                return data.textureRecrod.upTex;
            if (closestFace == 1 /* VoxelFaces.Down */)
                return data.textureRecrod.downTex;
            let sideTexture = data.textureRecrod.sideDisconnectedTex;
            const currentState = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[builder.voxel.getId()];
            const topVoxel = builder.nVoxel.getVoxel(builder.position.x, builder.position.y + 1, builder.position.z);
            const topSame = topVoxel
                ? builder.voxel.isSameVoxel(topVoxel) &&
                    _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[topVoxel.getId()] == currentState
                : false;
            const bottomVoxel = builder.nVoxel.getVoxel(builder.position.x, builder.position.y - 1, builder.position.z);
            const bottomSame = bottomVoxel
                ? builder.voxel.isSameVoxel(bottomVoxel) &&
                    _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[bottomVoxel.getId()] == currentState
                : false;
            if (topSame && !bottomSame) {
                sideTexture = data.textureRecrod.sideDownTex;
            }
            if (!topSame && bottomSame) {
                sideTexture = data.textureRecrod.sideUpTex;
            }
            if (topSame && bottomSame) {
                sideTexture = data.textureRecrod.sideConnectedTex;
            }
            if (closestFace == 2 /* VoxelFaces.North */ ||
                closestFace == 3 /* VoxelFaces.South */ ||
                closestFace == 4 /* VoxelFaces.East */ ||
                closestFace == 5 /* VoxelFaces.West */)
                return sideTexture;
        }
        if (data.direction == "north-south") {
            if (closestFace == 2 /* VoxelFaces.North */)
                return data.textureRecrod.upTex;
            if (closestFace == 3 /* VoxelFaces.South */)
                return data.textureRecrod.downTex;
            let sideTexture = data.textureRecrod.sideDisconnectedTex;
            const currentState = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[builder.voxel.getId()];
            const northVoxel = builder.nVoxel.getVoxel(builder.position.x, builder.position.y, builder.position.z + 1);
            const northSame = northVoxel
                ? builder.voxel.isSameVoxel(northVoxel) &&
                    _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[northVoxel.getId()] == currentState
                : false;
            const southVoxel = builder.nVoxel.getVoxel(builder.position.x, builder.position.y, builder.position.z - 1);
            const southSame = southVoxel
                ? builder.voxel.isSameVoxel(southVoxel) &&
                    _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[southVoxel.getId()] == currentState
                : false;
            if (northSame && !southSame) {
                sideTexture = data.textureRecrod.sideDownTex;
            }
            if (!northSame && southSame) {
                sideTexture = data.textureRecrod.sideUpTex;
            }
            if (northSame && southSame) {
                sideTexture = data.textureRecrod.sideConnectedTex;
            }
            if (closestFace == 0 /* VoxelFaces.Up */ ||
                closestFace == 1 /* VoxelFaces.Down */ ||
                closestFace == 4 /* VoxelFaces.East */ ||
                closestFace == 5 /* VoxelFaces.West */)
                return sideTexture;
        }
        if (data.direction == "east-west") {
            if (closestFace == 4 /* VoxelFaces.East */)
                return data.textureRecrod.upTex;
            if (closestFace == 5 /* VoxelFaces.West */)
                return data.textureRecrod.downTex;
            let sideTexture = data.textureRecrod.sideDisconnectedTex;
            const currentState = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[builder.voxel.getId()];
            const eastVoxel = builder.nVoxel.getVoxel(builder.position.x + 1, builder.position.y, builder.position.z);
            const northSame = eastVoxel
                ? builder.voxel.isSameVoxel(eastVoxel) &&
                    _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[eastVoxel.getId()] == currentState
                : false;
            const westVoxel = builder.nVoxel.getVoxel(builder.position.x - 1, builder.position.y, builder.position.z);
            const westSame = westVoxel
                ? builder.voxel.isSameVoxel(westVoxel) &&
                    _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_1__.VoxelLUT.voxelIdToState[westVoxel.getId()] == currentState
                : false;
            if (northSame && !westSame) {
                sideTexture = data.textureRecrod.sideDownTex;
            }
            if (!northSame && westSame) {
                sideTexture = data.textureRecrod.sideUpTex;
            }
            if (northSame && westSame) {
                sideTexture = data.textureRecrod.sideConnectedTex;
            }
            if (closestFace == 0 /* VoxelFaces.Up */ ||
                closestFace == 1 /* VoxelFaces.Down */ ||
                closestFace == 2 /* VoxelFaces.North */ ||
                closestFace == 3 /* VoxelFaces.South */)
                return sideTexture;
        }
        throw new Error(`Invalid direction for pillar box texture procedure | ${data.direction}`);
    }
    getOverlayTexture(builder, data, closestFace, primitive, ref) {
        return ref;
    }
    transformUVs(builder, data, closestFace, primitive) {
        if ((data.direction == "north-south" &&
            (closestFace == 4 /* VoxelFaces.East */ || closestFace == 5 /* VoxelFaces.West */)) ||
            (data.direction == "east-west" &&
                (closestFace == 2 /* VoxelFaces.North */ ||
                    closestFace == 3 /* VoxelFaces.South */ ||
                    closestFace == 0 /* VoxelFaces.Up */ ||
                    closestFace == 1 /* VoxelFaces.Down */))) {
            for (const v of primitive.uvs.vertices) {
                const oldX = v.x;
                const oldY = v.y;
                v.x = 1 - oldY;
                v.y = oldX;
            }
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedure.js"
/*!************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedure.js ***!
  \************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextureProcedure: () => (/* binding */ TextureProcedure)
/* harmony export */ });
class TextureProcedure {
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedureRegister.js"
/*!********************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/TextureProcedureRegister.js ***!
  \********************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TextureProcedureRegister: () => (/* binding */ TextureProcedureRegister)
/* harmony export */ });
/* harmony import */ var _Default_ConsistentRotationTextureProcedure__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Default/ConsistentRotationTextureProcedure */ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/ConsistentRotationTextureProcedure.js");
/* harmony import */ var _Default_OutlinedTextureProcedure__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Default/OutlinedTextureProcedure */ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/OutlinedTextureProcedure.js");
/* harmony import */ var _Default_PillarTextureProcedure__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Default/PillarTextureProcedure */ "../../packages/vlox/dist/Mesher/Voxels/Models/Procedures/Default/PillarTextureProcedure.js");



class TextureProcedureRegister {
    static procedures = new Map();
    static register(id, procedure) {
        this.procedures.set(id, procedure);
    }
    static get(id) {
        const procedure = this.procedures.get(id);
        if (!procedure)
            throw new Error(`Procedure with id ${id} does not exist`);
        return procedure;
    }
}
TextureProcedureRegister.register("consistent-rotation", new _Default_ConsistentRotationTextureProcedure__WEBPACK_IMPORTED_MODULE_0__.ConsistentRotationTextureProcedure());
TextureProcedureRegister.register("outlined", new _Default_OutlinedTextureProcedure__WEBPACK_IMPORTED_MODULE_1__.OutlinedTextureProcedure());
TextureProcedureRegister.register("pillar", new _Default_PillarTextureProcedure__WEBPACK_IMPORTED_MODULE_2__.PillarTextureProcedure());


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/RenderedMaterials.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/RenderedMaterials.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RenderedMaterials: () => (/* binding */ RenderedMaterials)
/* harmony export */ });
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _VoxelModelBuilder__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./VoxelModelBuilder */ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelModelBuilder.js");
/* harmony import */ var _TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./TransitionMaterialIds */ "../../packages/vlox/dist/Mesher/Voxels/Models/TransitionMaterialIds.js");



const organicTransitionTokens = [
    "grass",
    "dirt",
    "soil",
    "sand",
    "mud",
    "clay",
    "rock",
    "stone",
    "gravel",
    "moss",
    "earth",
];
function isOrganicTransitionCandidate(materialId) {
    return organicTransitionTokens.some((token) => materialId.includes(token));
}
class RenderedMaterials {
    static meshersMap = new Map();
    static meshers = [];
    static init() {
        const materials = [..._Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material._palette];
        for (const mat of materials) {
            const index = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.getNumberId(mat);
            const baseTool = new _VoxelModelBuilder__WEBPACK_IMPORTED_MODULE_1__.VoxelModelBuilder(mat, index, mat, false);
            this.meshersMap.set(mat, baseTool);
            this.meshers[index] = baseTool;
            if (!isOrganicTransitionCandidate(mat)) {
                continue;
            }
            const transitionMaterialId = (0,_TransitionMaterialIds__WEBPACK_IMPORTED_MODULE_2__.getTransitionMaterialId)(mat);
            const transitionIndex = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.isRegistered(transitionMaterialId)
                ? _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.getNumberId(transitionMaterialId)
                : _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_0__.VoxelLUT.material.register(transitionMaterialId);
            const transitionTool = new _VoxelModelBuilder__WEBPACK_IMPORTED_MODULE_1__.VoxelModelBuilder(transitionMaterialId, transitionIndex, mat, true);
            baseTool.transitionBuilder = transitionTool;
            this.meshersMap.set(transitionMaterialId, transitionTool);
            this.meshers[transitionIndex] = transitionTool;
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/TransitionMaterialIds.js"
/*!******************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/TransitionMaterialIds.js ***!
  \******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getBaseMaterialId: () => (/* binding */ getBaseMaterialId),
/* harmony export */   getTransitionMaterialId: () => (/* binding */ getTransitionMaterialId),
/* harmony export */   isTransitionMaterialId: () => (/* binding */ isTransitionMaterialId)
/* harmony export */ });
const transitionMaterialSuffix = "__transition";
function getTransitionMaterialId(materialId) {
    return `${materialId}${transitionMaterialSuffix}`;
}
function isTransitionMaterialId(materialId) {
    return materialId.endsWith(transitionMaterialSuffix);
}
function getBaseMaterialId(materialId) {
    return isTransitionMaterialId(materialId)
        ? materialId.slice(0, -transitionMaterialSuffix.length)
        : materialId;
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryBuilderCacheSpace.js"
/*!***************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryBuilderCacheSpace.js ***!
  \***************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelGeometryBuilderCacheSpace: () => (/* binding */ VoxelGeometryBuilderCacheSpace)
/* harmony export */ });
/* harmony import */ var _Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Voxels/Cursor/VoxelCursor */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js");
/* harmony import */ var _Math_Indexing__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math/Indexing */ "../../packages/vlox/dist/Math/Indexing.js");
/* harmony import */ var _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Voxels/State/VoxelSchemas */ "../../packages/vlox/dist/Voxels/State/VoxelSchemas.js");
/* harmony import */ var _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Voxels/Data/VoxelLUT */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");




class VoxelGeometryBuilderCacheSpace {
    bounds;
    foundHash;
    //cache of the voxel ids
    voxelCache;
    lightCache;
    //cache of the true voxel ids
    trueVoxelCache;
    //cache of the reltional voxel ids
    reltionalVoxelCache;
    //cache of the reltional state
    reltionalStateCache;
    noCastAO;
    fullBlock;
    //cache of voxel level (0-15 density for surface nets)
    levelCache;
    //cache of whether transparent voxel is liquid (vs flora/glass/etc)
    liquidCache;
    offset = [0, 0, 0];
    outOfBoundsIndex = 0;
    voxelCursor = new _Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_0__.VoxelCursor();
    constructor(bounds) {
        this.bounds = bounds;
        const volume = bounds.x * bounds.y * bounds.z;
        const cacheSize = volume + 1;
        this.foundHash = new Uint8Array(cacheSize);
        this.voxelCache = new Uint16Array(cacheSize);
        this.trueVoxelCache = new Uint16Array(cacheSize);
        this.reltionalVoxelCache = new Uint16Array(cacheSize);
        this.lightCache = new Int32Array(cacheSize);
        this.reltionalStateCache = new Uint16Array(cacheSize);
        this.fullBlock = new Uint8Array(cacheSize);
        this.noCastAO = new Uint8Array(cacheSize);
        this.levelCache = new Uint8Array(cacheSize);
        this.liquidCache = new Uint8Array(cacheSize);
        this.outOfBoundsIndex = volume;
    }
    start(x, y, z) {
        this.offset[0] = x;
        this.offset[1] = y;
        this.offset[2] = z;
        this.fullBlock.fill(0);
        this.lightCache.fill(0);
        this.foundHash.fill(0);
        this.voxelCache.fill(0);
        this.trueVoxelCache.fill(0);
        this.reltionalVoxelCache.fill(0);
        this.reltionalStateCache.fill(0);
        this.noCastAO.fill(0);
        this.levelCache.fill(0);
        this.liquidCache.fill(0);
        // Any query outside the cache resolves to an air-like sentinel instead of
        // silently indexing outside the typed arrays.
        this.foundHash[this.outOfBoundsIndex] = 1;
    }
    isInBounds(x, y, z) {
        const lx = x - this.offset[0];
        const ly = y - this.offset[1];
        const lz = z - this.offset[2];
        return (lx >= 0 && lx < this.bounds.x &&
            ly >= 0 && ly < this.bounds.y &&
            lz >= 0 && lz < this.bounds.z);
    }
    getIndex(x, y, z) {
        return (0,_Math_Indexing__WEBPACK_IMPORTED_MODULE_1__.GetYXZOrderArrayIndex)(x - this.offset[0], y - this.offset[1], z - this.offset[2], this.bounds.x, this.bounds.y, this.bounds.z);
    }
    getHash(dataCursor, x, y, z) {
        if (!this.isInBounds(x, y, z)) {
            return this.outOfBoundsIndex;
        }
        const hashed = this.getIndex(x, y, z);
        if (this.foundHash[hashed] == 0) {
            this.hashState(dataCursor, hashed, x, y, z);
        }
        return hashed;
    }
    hashState(dataCursor, index, x, y, z) {
        if (this.foundHash[index] > 0)
            return;
        const voxel = dataCursor.getVoxel(x, y, z);
        if (voxel) {
            this.lightCache[index] = voxel.getLight();
        }
        if (!voxel || !voxel.isRenderable()) {
            this.foundHash[index] = 1;
            return;
        }
        const trueVoxelId = voxel.getVoxelId();
        const voxelId = voxel.getId();
        this.trueVoxelCache[index] = trueVoxelId;
        this.voxelCache[index] = voxelId;
        //cache level (0-15) for density queries
        const rawLevel = voxel.getLevel();
        this.levelCache[index] = rawLevel > 0 ? rawLevel : 15;
        if (voxel.isOpaque()) {
            this.foundHash[index] = 2;
        }
        else {
            this.foundHash[index] = 3;
        }
        this.fullBlock[index] = voxel.tags["dve_full_block"] ? 1 : 0;
        //no ao
        this.noCastAO[index] = voxel.isLightSource() || voxel.noAO() ? 1 : 0;
        this.voxelCursor.copy(voxel).process();
        //cache liquid flag from substance tags
        this.liquidCache[index] = this.voxelCursor.substanceTags["dve_is_liquid"] ? 1 : 0;
        const relationalBuilder = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.reltionalStateBuilderMap[_Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.modelsIndex[trueVoxelId]];
        relationalBuilder.position.x = x;
        relationalBuilder.position.y = y;
        relationalBuilder.position.z = z;
        relationalBuilder.voxel = this.voxelCursor;
        relationalBuilder.dataCursor = dataCursor;
        const reltionalState = relationalBuilder.buildState();
        this.reltionalStateCache[index] = reltionalState;
        const relationalModBuilder = _Voxels_State_VoxelSchemas__WEBPACK_IMPORTED_MODULE_2__.VoxelSchemas.reltionalModBuilderMap[trueVoxelId];
        let reltionalMod = 0;
        if (relationalModBuilder) {
            relationalModBuilder.position.x = x;
            relationalModBuilder.position.y = y;
            relationalModBuilder.position.z = z;
            relationalModBuilder.voxel = this.voxelCursor;
            relationalModBuilder.dataCursor = dataCursor;
            reltionalMod = relationalModBuilder.buildState();
        }
        this.reltionalVoxelCache[index] = _Voxels_Data_VoxelLUT__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.getReltionalVoxelId(trueVoxelId, reltionalState, reltionalMod);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryConstructorRegister.js"
/*!*****************************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/VoxelGeometryConstructorRegister.js ***!
  \*****************************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelGeometryConstructorRegister: () => (/* binding */ VoxelGeometryConstructorRegister)
/* harmony export */ });
/* harmony import */ var _Nodes_VoxelGeometryConstructor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Nodes/VoxelGeometryConstructor */ "../../packages/vlox/dist/Mesher/Voxels/Models/Nodes/VoxelGeometryConstructor.js");
/* harmony import */ var _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Voxels/Data/GeometryLUT */ "../../packages/vlox/dist/Voxels/Data/GeometryLUT.js");


class VoxelGeometryConstructorRegister {
    static geometry = [];
    static customNodes = new Map();
    static registerCustomNode(id, node) {
        this.customNodes.set(id, node);
    }
    static getCustomNode(id) {
        const node = this.customNodes.get(id);
        if (!node)
            throw new Error(`Custom geometry node [${id}] does not exist.`);
        return node;
    }
    static init() {
        for (let i = 0; i < _Voxels_Data_GeometryLUT__WEBPACK_IMPORTED_MODULE_1__.GeometryLUT.compiledGeometry.length; i++) {
            this.geometry[i] = new _Nodes_VoxelGeometryConstructor__WEBPACK_IMPORTED_MODULE_0__.VoxelGeometryConstructor(i);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Mesher/Voxels/Models/VoxelModelBuilder.js"
/*!**************************************************************************!*\
  !*** ../../packages/vlox/dist/Mesher/Voxels/Models/VoxelModelBuilder.js ***!
  \**************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelModelBuilder: () => (/* binding */ VoxelModelBuilder)
/* harmony export */ });
/* harmony import */ var _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Geometry/Primitives/QuadVertexData */ "../../packages/vlox/dist/Mesher/Geometry/Primitives/QuadVertexData.js");
/* harmony import */ var _Math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../Math */ "../../packages/vlox/dist/Math/index.js");
/* harmony import */ var _Common_Calc_FaceDataCalc_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Common/Calc/FaceDataCalc.js */ "../../packages/vlox/dist/Mesher/Voxels/Models/Common/Calc/FaceDataCalc.js");
/* harmony import */ var _Geometry_Proto_ProtoMesh__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Geometry/Proto/ProtoMesh */ "../../packages/vlox/dist/Mesher/Geometry/Proto/ProtoMesh.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../Geometry/VoxelMeshVertexStructCursor */ "../../packages/vlox/dist/Mesher/Voxels/Geometry/VoxelMeshVertexStructCursor.js");
//tools
//data






class VoxelVars {
    textureIndex = 0;
    overlayTextures = _amodx_math__WEBPACK_IMPORTED_MODULE_4__.Vector4Like.Create();
    light = new _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_0__.QuadScalarVertexData();
    ao = new _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_0__.QuadScalarVertexData();
    animation = new _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_0__.QuadScalarVertexData();
    level = new _Geometry_Primitives_QuadVertexData__WEBPACK_IMPORTED_MODULE_0__.QuadScalarVertexData();
    reset() {
        this.textureIndex = 0;
        this.overlayTextures.x = 0;
        this.overlayTextures.y = 0;
        this.overlayTextures.z = 0;
        this.overlayTextures.w = 0;
    }
}
class VoxelModelBuilder {
    id;
    materialIndex;
    baseMaterialId;
    isTransitionGeometry;
    space;
    voxel;
    nVoxel;
    transitionBuilder = null;
    /**The current world position */
    position = _amodx_math__WEBPACK_IMPORTED_MODULE_4__.Vector3Like.Create();
    /**The current local origin  */
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_4__.Vector3Like.Create();
    mesh = new _Geometry_Proto_ProtoMesh__WEBPACK_IMPORTED_MODULE_3__.ProtoMesh(_Geometry_VoxelMeshVertexStructCursor__WEBPACK_IMPORTED_MODULE_5__.VoxelMeshVertexStructCursor.VertexFloatSize);
    bvhTool = null;
    vars = new VoxelVars();
    dataCalculated;
    condiotnalGeometryData;
    lightData;
    effects;
    constructor(id, materialIndex, baseMaterialId = id, isTransitionGeometry = false) {
        //  this.faceDataOverride.currentVoxel = this.voxel;
        //  this.faceDataOverride.neighborVoxel = this.nVoxel;
        this.id = id;
        this.materialIndex = materialIndex;
        this.baseMaterialId = baseMaterialId;
        this.isTransitionGeometry = isTransitionGeometry;
        this.dataCalculated = [];
        for (const face of _Math__WEBPACK_IMPORTED_MODULE_1__.VoxelFacesArray) {
            this.dataCalculated[face] = false;
        }
        this.condiotnalGeometryData = [];
        for (const face of _Math__WEBPACK_IMPORTED_MODULE_1__.VoxelFacesArray) {
            this.condiotnalGeometryData[face] = [];
            this.condiotnalGeometryData[face][0 /* QuadVerticies.TopRight */] = [[], [], []];
            this.condiotnalGeometryData[face][1 /* QuadVerticies.TopLeft */] = [[], [], []];
            this.condiotnalGeometryData[face][2 /* QuadVerticies.BottomLeft */] = [
                [],
                [],
                [],
            ];
            this.condiotnalGeometryData[face][3 /* QuadVerticies.BottomRight */] = [
                [],
                [],
                [],
            ];
        }
        this.lightData = [];
        for (const face of _Math__WEBPACK_IMPORTED_MODULE_1__.VoxelFacesArray) {
            this.lightData[face] = [];
            this.lightData[face][0 /* QuadVerticies.TopRight */] = 0;
            this.lightData[face][1 /* QuadVerticies.TopLeft */] = 0;
            this.lightData[face][2 /* QuadVerticies.BottomLeft */] = 0;
            this.lightData[face][3 /* QuadVerticies.BottomRight */] = 0;
        }
    }
    bounds = {
        min: [0, 0, 0],
        max: [0, 0, 0],
    };
    _indexStart = 0;
    startConstruction() {
        this._indexStart = this.mesh.indicieCount;
        this.bounds.min[0] = Infinity;
        this.bounds.min[1] = Infinity;
        this.bounds.min[2] = Infinity;
        this.bounds.max[0] = -Infinity;
        this.bounds.max[1] = -Infinity;
        this.bounds.max[2] = -Infinity;
        this._boundsUpdate = false;
    }
    endConstruction() {
        this.vars.reset();
        if (this.bvhTool) {
            if (!this._boundsUpdate)
                return false;
            this.bvhTool.updateVoxel(this.position.x, this.position.y, this.position.z, this._indexStart, this.materialIndex, this.mesh.indicieCount, this.bounds.min[0], this.bounds.min[1], this.bounds.min[2], this.bounds.max[0], this.bounds.max[1], this.bounds.max[2]);
        }
        return true;
    }
    _boundsUpdate = false;
    updateBounds(bounds) {
        const origin = this.origin;
        //min
        if (origin.x + bounds[0][0] < this.bounds.min[0])
            this.bounds.min[0] = origin.x + bounds[0][0];
        if (origin.y + bounds[0][1] < this.bounds.min[1])
            this.bounds.min[1] = origin.y + bounds[0][1];
        if (origin.z + bounds[0][2] < this.bounds.min[2])
            this.bounds.min[2] = origin.z + bounds[0][2];
        //max
        if (origin.x + bounds[1][0] > this.bounds.max[0])
            this.bounds.max[0] = origin.x + bounds[1][0];
        if (origin.y + bounds[1][1] > this.bounds.max[1])
            this.bounds.max[1] = origin.y + bounds[1][1];
        if (origin.z + bounds[1][2] > this.bounds.max[2])
            this.bounds.max[2] = origin.z + bounds[1][2];
        this._boundsUpdate = true;
    }
    calculateFaceData(direction) {
        if (this.dataCalculated[direction])
            return true;
        (0,_Common_Calc_FaceDataCalc_js__WEBPACK_IMPORTED_MODULE_2__["default"])(direction, this);
        this.dataCalculated[direction] = true;
    }
    clearCalculatedData() {
        this.dataCalculated[0 /* VoxelFaces.Up */] = false;
        this.dataCalculated[1 /* VoxelFaces.Down */] = false;
        this.dataCalculated[2 /* VoxelFaces.North */] = false;
        this.dataCalculated[3 /* VoxelFaces.South */] = false;
        this.dataCalculated[4 /* VoxelFaces.East */] = false;
        this.dataCalculated[5 /* VoxelFaces.West */] = false;
    }
    clear() {
        this.vars.reset();
        this.mesh.clear();
        return this;
    }
}


/***/ }

}]);
//# sourceMappingURL=packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Math_UtilFunc-9b8692.bundle.js.map