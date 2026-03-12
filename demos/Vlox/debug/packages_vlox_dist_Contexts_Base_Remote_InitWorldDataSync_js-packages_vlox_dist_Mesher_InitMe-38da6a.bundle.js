"use strict";
(self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || []).push([["packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Mesher_InitMe-38da6a"],{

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
    const EPSILON = 0;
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
    /*   if (maxX - minX < EPSILON) {
      minX -= EPSILON / 2;
      maxX += Number.EPSILON / 2;
    }
    if (maxY - minY < EPSILON) {
      maxY -= EPSILON / 2;
      minY += Number.EPSILON / 2;
    }
    if (maxZ - minZ < EPSILON) {
      maxZ -= EPSILON / 2;
      minZ += EPSILON / 2;
    } */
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
        this.uvs.vertices[0].x = uv1[0];
        this.uvs.vertices[0].y = uv1[1];
        // e.g. this.uvs.set(Vector2Like.FromArray(uv1), Vector2Like.FromArray(uv2), Vector2Like.FromArray(uv3));
        // Adapt to however your TriVector2VertexData sets 3 corners.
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
        this.vertices[0 /* TriangleVerticies.One */] += v1;
        this.vertices[1 /* TriangleVerticies.Two */] += v2;
        this.vertices[2 /* TriangleVerticies.Three */] += v3;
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
        this.curentIndex =
            (index * this.vertexFloatSize - bufferIndex * this.sectorSize) /
                this.vertexFloatSize;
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
    offset = [0, 0, 0];
    voxelCursor = new _Voxels_Cursor_VoxelCursor__WEBPACK_IMPORTED_MODULE_0__.VoxelCursor();
    constructor(bounds) {
        this.bounds = bounds;
        const volume = bounds.x * bounds.y * bounds.z;
        this.foundHash = new Uint8Array(volume);
        this.voxelCache = new Uint16Array(volume);
        this.trueVoxelCache = new Uint16Array(volume);
        this.reltionalVoxelCache = new Uint16Array(volume);
        this.lightCache = new Int32Array(volume);
        this.reltionalStateCache = new Uint16Array(volume);
        this.fullBlock = new Uint8Array(volume);
        this.noCastAO = new Uint8Array(volume);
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
    }
    getIndex(x, y, z) {
        return (0,_Math_Indexing__WEBPACK_IMPORTED_MODULE_1__.GetYXZOrderArrayIndex)(x - this.offset[0], y - this.offset[1], z - this.offset[2], this.bounds.x, this.bounds.y, this.bounds.z);
    }
    getHash(dataCursor, x, y, z) {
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
//# sourceMappingURL=packages_vlox_dist_Contexts_Base_Remote_InitWorldDataSync_js-packages_vlox_dist_Mesher_InitMe-38da6a.bundle.js.map