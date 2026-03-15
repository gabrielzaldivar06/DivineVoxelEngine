"use strict";
(self["webpackChunkvlox_test"] = self["webpackChunkvlox_test"] || []).push([["packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511"],{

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

/***/ "../../packages/vlox/dist/Tasks/Paint/Common.js"
/*!******************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Common.js ***!
  \******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   canUpdate: () => (/* binding */ canUpdate),
/* harmony export */   checkLightUpdate: () => (/* binding */ checkLightUpdate),
/* harmony export */   updateArea: () => (/* binding */ updateArea),
/* harmony export */   updatePowerTask: () => (/* binding */ updatePowerTask)
/* harmony export */ });
/* harmony import */ var _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Math/CardinalNeighbors.js */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");
/* harmony import */ var _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Voxels/Cursor/VoxelLightData.js */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _Propagation_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Propagation/index.js */ "../../packages/vlox/dist/Tasks/Propagation/index.js");



const updatePowerTask = (tasks) => {
    const [dimension, x, y, z] = tasks.origin;
    tasks.nDataCursor.setFocalPoint(dimension, x, y, z);
    for (const n of _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D) {
        const nx = n[0] + x;
        const ny = n[1] + y;
        const nz = n[2] + z;
        const nVoxel = tasks.nDataCursor.getVoxel(nx, ny, nz);
        if (!nVoxel)
            continue;
        if (nVoxel.getPower() > 0) {
            tasks.power.update.push(nx, ny, nz);
        }
    }
};
const lightData = new _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_1__.VoxelLightData();
const canUpdate = (x, y, z, data) => {
    const { includedAreas, excludeAreas } = data;
    // Check if includedAreas is set and not empty
    if (includedAreas && includedAreas.length > 0) {
        let insideIncluded = false;
        for (let i = 0; i < includedAreas.length; i++) {
            const min = includedAreas[i][0];
            const max = includedAreas[i][1];
            if (x >= min[0] &&
                x <= max[0] &&
                y >= min[1] &&
                y <= max[1] &&
                z >= min[2] &&
                z <= max[2]) {
                insideIncluded = true;
                break;
            }
        }
        if (!insideIncluded)
            return false;
    }
    // Check if excludeAreas is set and not empty
    if (excludeAreas && excludeAreas.length > 0) {
        for (let i = 0; i < excludeAreas.length; i++) {
            const min = excludeAreas[i][0];
            const max = excludeAreas[i][1];
            if (x >= min[0] &&
                x <= max[0] &&
                y >= min[1] &&
                y <= max[1] &&
                z >= min[2] &&
                z <= max[2]) {
                return false;
            }
        }
    }
    return true;
};
/**Checks if the given voxel needs a light update and adds it to the needed queues */
const checkLightUpdate = (x, y, z, tasks) => {
    let needSunRemove = false;
    let needSunUpdate = false;
    let needRGBRemove = false;
    let needRGBUpdate = false;
    let voxel = tasks.nDataCursor.getVoxel(x, y, z);
    const lightValue = voxel.getLight();
    const sunValue = lightData.getS(lightValue);
    if (sunValue == 15) {
        const voxel = tasks.nDataCursor.getVoxel(x, y + 1, z);
        if (voxel) {
            const light = voxel.getLight();
            const v = lightData.getS(light);
            if (light < 0 || v != 15) {
                needSunRemove = true;
            }
        }
    }
    const redValue = lightData.getR(lightValue);
    const greenValue = lightData.getG(lightValue);
    const blueValue = lightData.getB(lightValue);
    const hasSunLight = sunValue > 0;
    const hasRGBLight = voxel.hasRGBLight();
    let foundHigherSun = false;
    let foundHigherRed = false;
    let foundHigherGreen = false;
    let foundHigherBlue = false;
    let lowestSunValue = Infinity;
    let lowestRedValue = Infinity;
    let lowestGreenValue = Infinity;
    let lowestBlueValue = Infinity;
    for (let i = 0; i < _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D.length; i++) {
        const n = _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i];
        const nx = n[0] + x;
        const ny = n[1] + y;
        const nz = n[2] + z;
        const nVoxel = tasks.nDataCursor.getVoxel(nx, ny, nz);
        if (!nVoxel)
            continue;
        const nLight = nVoxel.getLight();
        if (nLight === -1)
            continue;
        if (hasSunLight) {
            const nSunValue = lightData.getS(nLight);
            if (nSunValue < lowestSunValue) {
                lowestSunValue = nSunValue;
            }
            if (nSunValue > sunValue) {
                foundHigherSun = true;
            }
        }
        if (hasRGBLight) {
            const nRedValue = lightData.getR(nLight);
            if (nRedValue < lowestRedValue) {
                lowestRedValue = nRedValue;
            }
            if (nRedValue > redValue) {
                foundHigherRed = true;
            }
            const nGreenValue = lightData.getG(nLight);
            if (nGreenValue < lowestGreenValue) {
                lowestGreenValue = nGreenValue;
            }
            if (nGreenValue > greenValue) {
                foundHigherGreen = true;
            }
            const nBlueValue = lightData.getB(nLight);
            if (nBlueValue < lowestBlueValue) {
                lowestBlueValue = nBlueValue;
            }
            if (nBlueValue > blueValue) {
                foundHigherBlue = true;
            }
        }
    }
    if (hasSunLight) {
        // sun
        if (sunValue != 15 && sunValue != 0 && !foundHigherSun) {
            needSunRemove = true;
        }
        if ((foundHigherSun || sunValue == 15) &&
            lowestSunValue < sunValue - _Voxels_Cursor_VoxelLightData_js__WEBPACK_IMPORTED_MODULE_1__.VoxelLightData.SunFallOffValue) {
            needSunUpdate = true;
        }
    }
    voxel = tasks.nDataCursor.getVoxel(x, y, z);
    if (hasRGBLight && !voxel.isLightSource()) {
        // red
        if (redValue != 15 && !foundHigherRed) {
            needRGBRemove = true;
        }
        if ((foundHigherRed || redValue == 15) && lowestRedValue < redValue - 1) {
            needRGBUpdate = true;
        }
        // green
        if (greenValue != 15 && !foundHigherGreen) {
            needRGBRemove = true;
        }
        if ((foundHigherGreen || greenValue == 15) &&
            lowestGreenValue < greenValue - 1) {
            needRGBUpdate = true;
        }
        // blue
        if (blueValue != 15 && !foundHigherBlue) {
            needRGBRemove = true;
        }
        if ((foundHigherBlue || blueValue == 15) &&
            lowestBlueValue < blueValue - 1) {
            needRGBUpdate = true;
        }
    }
    else if (voxel.isLightSource()) {
        needRGBUpdate = true;
        needRGBRemove = false;
    }
    if (needSunRemove) {
        tasks.sun.remove.push(x, y, z);
    }
    if (needSunUpdate && !needSunRemove) {
        tasks.sun.update.push(x, y, z);
    }
    if (needRGBRemove) {
        tasks.rgb.remove.push(x, y, z);
    }
    if (needRGBUpdate && !needRGBRemove) {
        tasks.rgb.update.push(x, y, z);
    }
    // Radiation
    const radValue = voxel.getRadiation();
    if (radValue > 0 && !voxel.isRadiationSource()) {
        let foundHigherRad = false;
        let lowestRadValue = Infinity;
        for (let i = 0; i < _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D.length; i++) {
            const n = _Math_CardinalNeighbors_js__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i];
            const nRVoxel = tasks.nDataCursor.getVoxel(n[0] + x, n[1] + y, n[2] + z);
            if (!nRVoxel)
                continue;
            const nRad = nRVoxel.getRadiation();
            if (nRad < lowestRadValue)
                lowestRadValue = nRad;
            if (nRad > radValue)
                foundHigherRad = true;
        }
        if (!foundHigherRad) {
            tasks.radiation.remove.push(x, y, z);
        }
        else if (lowestRadValue < radValue - 1) {
            tasks.radiation.update.push(x, y, z);
        }
    }
    else if (voxel.isRadiationSource()) {
        tasks.radiation.update.push(x, y, z);
    }
};
const updateArea = (tasks, sx, sy, sz, ex, ey, ez) => {
    for (let x = sx - 1; x < ex + 1; x++) {
        for (let y = sy - 1; y < ey + 1; y++) {
            for (let z = sz - 1; z < ez + 1; z++) {
                const voxel = tasks.sDataCursor.getVoxel(x, y, z);
                if (!voxel)
                    continue;
                voxel.updateVoxel(2);
                checkLightUpdate(x, y, z, tasks);
                tasks.bounds.updateDisplay(x, y, z);
            }
        }
    }
    (0,_Propagation_index_js__WEBPACK_IMPORTED_MODULE_2__.SunRemove)(tasks);
    (0,_Propagation_index_js__WEBPACK_IMPORTED_MODULE_2__.RGBRemove)(tasks);
    (0,_Propagation_index_js__WEBPACK_IMPORTED_MODULE_2__.RadiationRemove)(tasks);
    (0,_Propagation_index_js__WEBPACK_IMPORTED_MODULE_2__.SunUpdate)(tasks);
    (0,_Propagation_index_js__WEBPACK_IMPORTED_MODULE_2__.RGBUpdate)(tasks);
    (0,_Propagation_index_js__WEBPACK_IMPORTED_MODULE_2__.RadiationUpdate)(tasks);
    tasks.bounds.markDisplayDirty();
};


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxel.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxel.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EraseVoxel: () => (/* binding */ EraseVoxel)
/* harmony export */ });
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _VoxelUpdateTask_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../VoxelUpdateTask.js */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Common_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Common.js */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _Propagation_Power_PowerUpdate_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate.js */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");




const tasks = new _VoxelUpdateTask_js__WEBPACK_IMPORTED_MODULE_1__.VoxelUpdateTask();
/**
 * Erases a voxel at the given location.
 * Returns the trueVoxelId of the erased voxel (0 if air or not found),
 * so callers on the render thread can fire fracture events.
 */
function EraseVoxel(location, updateData) {
    const [dimension, x, y, z] = location;
    if (!(0,_Common_js__WEBPACK_IMPORTED_MODULE_2__.canUpdate)(x, y, z, updateData))
        return 0;
    tasks.setOriginAt(location);
    let voxel = tasks.sDataCursor.getVoxel(x, y, z);
    if (!voxel)
        return 0;
    // Capture voxel info before zeroing so the caller can use it for fracture splats
    const erasedVoxelId = voxel.getVoxelId();
    const foundPower = voxel.getPower();
    voxel.ids[voxel._index] = 0;
    voxel.level[voxel._index] = 0;
    voxel.secondary[voxel._index] = 0;
    voxel.light[voxel._index] = 0;
    voxel.updateVoxel(1);
    (0,_Common_js__WEBPACK_IMPORTED_MODULE_2__.updateArea)(tasks, x - 1, y - 1, z - 1, x + 1, y + 1, z + 1);
    voxel = tasks.sDataCursor.getVoxel(x, y, z);
    if (_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__.EngineSettings.doPower) {
        if (foundPower > -1) {
            voxel.setLevel(foundPower);
            tasks.power.remove.push(x, y, z);
            (0,_Propagation_Power_PowerUpdate_js__WEBPACK_IMPORTED_MODULE_3__.PowerRemove)(tasks);
            (0,_Propagation_Power_PowerUpdate_js__WEBPACK_IMPORTED_MODULE_3__.PowerUpdate)(tasks);
        }
    }
    tasks.bounds.markDisplayDirty();
    return erasedVoxelId;
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelPath.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelPath.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ EraseVoxelPath)
/* harmony export */ });
/* harmony import */ var _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../VoxelUpdateTask */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Common */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Templates/Path/VoxelPath */ "../../packages/vlox/dist/Templates/Path/VoxelPath.js");




const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__.VoxelUpdateTask();
const min = _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create();
const max = _amodx_math__WEBPACK_IMPORTED_MODULE_2__.Vector3Like.Create();
const updateBounds = (x, y, z) => {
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
};
function EraseVoxelPath(dimension, [ox, oy, oz], voxelPathData, updateData) {
    tasks.setOriginAt([dimension, ox, oy, oz]);
    const path = new _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_3__.VoxelPath(voxelPathData);
    for (let i = 0; i < path.segments.length; i++) {
        const { start, end, voxel } = path.segments[i];
        min.x = Infinity;
        min.y = Infinity;
        min.z = Infinity;
        max.x = -Infinity;
        max.y = -Infinity;
        max.z = -Infinity;
        const [sx, sy, sz] = start;
        const [ex, ey, ez] = end;
        const dx = ex - sx;
        const dy = ey - sy;
        const dz = ez - sz;
        const steps = Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
        if (steps === 0) {
            if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(sx, sy, sz, updateData))
                continue;
            const voxel = tasks.nDataCursor.getVoxel(sx, sy, sz);
            if (!voxel)
                continue;
            voxel.ids[voxel._index] = 0;
            voxel.level[voxel._index] = 0;
            voxel.secondary[voxel._index] = 0;
            voxel.light[voxel._index] = 0;
            voxel.updateVoxel(1);
            (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, sx, sy, sz, sx, sy, sz);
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
            if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(vx, vy, vz, updateData))
                continue;
            const voxel = tasks.nDataCursor.getVoxel(vx, vy, vz);
            if (!voxel)
                continue;
            voxel.ids[voxel._index] = 0;
            voxel.level[voxel._index] = 0;
            voxel.secondary[voxel._index] = 0;
            voxel.light[voxel._index] = 0;
            voxel.updateVoxel(1);
            updateBounds(vx, vy, vz);
        }
        (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, min.x, min.y, min.z, max.x, max.y, max.z);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelTemplate.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Erase/EraseVoxelTemplate.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ EraseVoxelTemplate)
/* harmony export */ });
/* harmony import */ var _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../VoxelUpdateTask */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Common */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Templates/VoxelTemplateRegister */ "../../packages/vlox/dist/Templates/VoxelTemplateRegister.js");



const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__.VoxelUpdateTask();
function EraseVoxelTemplate(dimension, [ox, oy, oz], templateData, updateData) {
    const voxelTemplate = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelTemplateRegister.create(templateData);
    tasks.setOriginAt([dimension, ox, oy, oz]);
    const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
    for (let x = 0; x < sx; x++) {
        for (let y = 0; y < sy; y++) {
            for (let z = 0; z < sz; z++) {
                const tx = ox + x;
                const ty = oy + y;
                const tz = oz + z;
                if (!voxelTemplate.isIncluded(voxelTemplate.getIndex(x, y, z)))
                    continue;
                if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(tx, ty, tz, updateData))
                    continue;
                if (!tasks.sDataCursor.inBounds(tx, ty, tz))
                    continue;
                const voxel = tasks.sDataCursor.getVoxel(tx, ty, tz);
                if (!voxel || voxel.isAir())
                    continue;
                voxel.ids[voxel._index] = 0;
                voxel.level[voxel._index] = 0;
                voxel.secondary[voxel._index] = 0;
                voxel.light[voxel._index] = 0;
                voxel.updateVoxel(1);
            }
        }
    }
    (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, ox, oy, oz, ox + sx, oy + sy, oz + sz);
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxel.js"
/*!****************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxel.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PaintVoxel: () => (/* binding */ PaintVoxel)
/* harmony export */ });
/* harmony import */ var _Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Settings/EngineSettings.js */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _VoxelUpdateTask_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../VoxelUpdateTask.js */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Common_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Common.js */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _Propagation_Power_PowerUpdate_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate.js */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");




const tasks = new _VoxelUpdateTask_js__WEBPACK_IMPORTED_MODULE_1__.VoxelUpdateTask();
function PaintVoxel(location, raw, updateData) {
    const [dimension, x, y, z] = location;
    if (!(0,_Common_js__WEBPACK_IMPORTED_MODULE_2__.canUpdate)(x, y, z, updateData))
        return;
    tasks.setOriginAt(location);
    let voxel = tasks.sDataCursor.getVoxel(x, y, z);
    if (!voxel)
        return;
    raw[1] = 0;
    voxel = tasks.sDataCursor.getVoxel(x, y, z);
    voxel.setRaw(raw);
    voxel.updateVoxel(0);
    (0,_Common_js__WEBPACK_IMPORTED_MODULE_2__.updateArea)(tasks, x, y, z, x, y, z);
    if (_Settings_EngineSettings_js__WEBPACK_IMPORTED_MODULE_0__.EngineSettings.doPower) {
        if (voxel.tags["dve_can_be_powered"] ||
            voxel.tags["dve_is_power_source"] ||
            voxel.tags["dve_can_carry_power"] ||
            voxel.tags["dve_can_hold_power"]) {
            (0,_Common_js__WEBPACK_IMPORTED_MODULE_2__.updatePowerTask)(tasks);
            tasks.power.update.push(x, y, z);
            (0,_Propagation_Power_PowerUpdate_js__WEBPACK_IMPORTED_MODULE_3__.PowerUpdate)(tasks);
        }
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelPath.js"
/*!********************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelPath.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PaintVoxelPath)
/* harmony export */ });
/* harmony import */ var _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../VoxelUpdateTask */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Common */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _Voxels_Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Voxels/Types/PaintVoxelData */ "../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js");
/* harmony import */ var _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Templates/Path/VoxelPath */ "../../packages/vlox/dist/Templates/Path/VoxelPath.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");





const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__.VoxelUpdateTask();
const min = _amodx_math__WEBPACK_IMPORTED_MODULE_4__.Vector3Like.Create();
const max = _amodx_math__WEBPACK_IMPORTED_MODULE_4__.Vector3Like.Create();
const updateBounds = (x, y, z) => {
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
};
function PaintVoxelPath(dimension, [ox, oy, oz], voxelPathData, updateData) {
    tasks.setOriginAt([dimension, ox, oy, oz]);
    const path = new _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_3__.VoxelPath(voxelPathData);
    for (let i = 0; i < path.segments.length; i++) {
        const { start, end, voxel } = path.segments[i];
        const rawVoxel = _Voxels_Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_2__.PaintVoxelData.ToRaw(voxel);
        min.x = Infinity;
        min.y = Infinity;
        min.z = Infinity;
        max.x = -Infinity;
        max.y = -Infinity;
        max.z = -Infinity;
        const [sx, sy, sz] = start;
        const [ex, ey, ez] = end;
        const dx = ex - sx;
        const dy = ey - sy;
        const dz = ez - sz;
        const steps = Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dz));
        if (steps === 0) {
            if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(sx, sy, sz, updateData))
                continue;
            const voxel = tasks.nDataCursor.getVoxel(sx, sy, sz);
            if (!voxel)
                continue;
            voxel.setLight(0);
            voxel.setRaw(rawVoxel);
            voxel.updateVoxel(0);
            (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, sx, sy, sz, sx, sy, sz);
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
            if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(vx, vy, vz, updateData))
                continue;
            const voxel = tasks.nDataCursor.getVoxel(vx, vy, vz);
            if (!voxel)
                continue;
            voxel.setLight(0);
            voxel.setRaw(rawVoxel);
            voxel.updateVoxel(0);
            updateBounds(vx, vy, vz);
        }
        (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, min.x, min.y, min.z, max.x, max.y, max.z);
    }
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelTemplate.js"
/*!************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Paint/Paint/PaintVoxelTemplate.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ PaintVoxelTemplate)
/* harmony export */ });
/* harmony import */ var _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../VoxelUpdateTask */ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js");
/* harmony import */ var _Common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Common */ "../../packages/vlox/dist/Tasks/Paint/Common.js");
/* harmony import */ var _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../Templates/VoxelTemplateRegister */ "../../packages/vlox/dist/Templates/VoxelTemplateRegister.js");



const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__.VoxelUpdateTask();
const raw = [0, 0, 0, 0];
function PaintVoxelTemplate(dimension, [ox, oy, oz], templateData, updateData) {
    const voxelTemplate = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelTemplateRegister.create(templateData);
    tasks.setOriginAt([dimension, ox, oy, oz]);
    const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
    for (let x = 0; x < sx; x++) {
        for (let y = 0; y < sy; y++) {
            for (let z = 0; z < sz; z++) {
                const tx = ox + x;
                const ty = oy + y;
                const tz = oz + z;
                const index = voxelTemplate.getIndex(x, y, z);
                if (voxelTemplate.isAir(index))
                    continue;
                if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(tx, ty, tz, updateData))
                    continue;
                if (!tasks.sDataCursor.inBounds(tx, ty, tz))
                    continue;
                const voxel = tasks.sDataCursor.getVoxel(tx, ty, tz);
                if (!voxel)
                    continue;
                voxelTemplate.getRaw(index, raw);
                if (raw[0] == 0)
                    continue;
                raw[1] = 0;
                voxel.setRaw(raw);
                voxel.updateVoxel(0);
            }
        }
    }
    (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, ox, oy, oz, ox + sx, oy + sy, oz + sz);
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/CommonFunctions.js"
/*!**********************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Illumanation/CommonFunctions.js ***!
  \**********************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getFullSunLight: () => (/* binding */ getFullSunLight),
/* harmony export */   getMinusOneForRGB: () => (/* binding */ getMinusOneForRGB),
/* harmony export */   getMinusOneForSun: () => (/* binding */ getMinusOneForSun),
/* harmony export */   getSunLightForUnderVoxel: () => (/* binding */ getSunLightForUnderVoxel),
/* harmony export */   isGreaterOrEqualThanForRGBRemove: () => (/* binding */ isGreaterOrEqualThanForRGBRemove),
/* harmony export */   isGreaterOrEqualThanForSunRemove: () => (/* binding */ isGreaterOrEqualThanForSunRemove),
/* harmony export */   isLessThanForRGBAdd: () => (/* binding */ isLessThanForRGBAdd),
/* harmony export */   isLessThanForRGBRemove: () => (/* binding */ isLessThanForRGBRemove),
/* harmony export */   isLessThanForSunAdd: () => (/* binding */ isLessThanForSunAdd),
/* harmony export */   isLessThanForSunAddDown: () => (/* binding */ isLessThanForSunAddDown),
/* harmony export */   isLessThanForSunAddUp: () => (/* binding */ isLessThanForSunAddUp),
/* harmony export */   isLessThanForSunRemove: () => (/* binding */ isLessThanForSunRemove),
/* harmony export */   minusOneForAll: () => (/* binding */ minusOneForAll),
/* harmony export */   removeRGBLight: () => (/* binding */ removeRGBLight),
/* harmony export */   removeSunLight: () => (/* binding */ removeSunLight),
/* harmony export */   sunLightCompareForDownSunRemove: () => (/* binding */ sunLightCompareForDownSunRemove)
/* harmony export */ });
function getS(value) {
    return value & 0xf;
}
function getR(value) {
    return (value & (0xf << 4)) >> 4;
}
function getG(value) {
    return (value & (0xf << 8)) >> 8;
}
function getB(value) {
    return (value & (0xf << 12)) >> 12;
}
function setS(value, sl) {
    return (sl & ~0xf) | value;
}
function setR(value, sl) {
    return (sl & ~(0xf << 4)) | (value << 4);
}
function setG(value, sl) {
    return (sl & ~(0xf << 8)) | (value << 8);
}
function setB(value, sl) {
    return (sl & ~(0xf << 12)) | (value << 12);
}
/**# Is Less Than For RGB Remove
 * ---
 * Compares values for the RGB encoded light values.
 * Used for RGB light remove.
 * @param n1
 * @param n2
 */
function isLessThanForRGBRemove(n1, n2) {
    let r1 = getR(n1);
    let g1 = getG(n1);
    let b1 = getB(n1);
    let r2 = getR(n2);
    let g2 = getG(n2);
    let b2 = getB(n2);
    return r1 < r2 || g1 < g2 || b1 < b2;
}
/**# Is Less Than For RGB Add
 * ---
 * Compares values for the RGB encoded light values.
 * Used for RGB light add.
 * @param n1
 * @param n2
 */
function isLessThanForRGBAdd(n1, n2) {
    let r1 = getR(n1) + 2;
    let g1 = getG(n1) + 2;
    let b1 = getB(n1) + 2;
    let r2 = getR(n2);
    let g2 = getG(n2);
    let b2 = getB(n2);
    return r1 <= r2 || g1 <= g2 || b1 <= b2;
}
/**# Is Greater Or Equal Than For RGB Remove
 * ---
 * Compares values for the RGB encoded light values.
 * Used for RGB light remove.
 * @param n1
 * @param n2
 */
function isGreaterOrEqualThanForRGBRemove(n1, n2) {
    let r1 = getR(n1);
    let g1 = getG(n1);
    let b1 = getB(n1);
    let r2 = getR(n2);
    let g2 = getG(n2);
    let b2 = getB(n2);
    return r1 >= r2 || g1 >= g2 || b1 >= b2;
}
/**# Get Minus One For RGB
 * ---
 * Returns the RGB light values minus one.
 * @param sl - source light value
 */
function getMinusOneForRGB(sl, nl) {
    let s = getS(nl);
    let r = getR(sl) - 1;
    if (r < 0)
        r = 0;
    let rn = getR(nl);
    if (r < rn) {
        r = rn;
    }
    let g = getG(sl) - 1;
    if (g < 0)
        g = 0;
    let gn = getG(nl);
    if (g < gn) {
        g = gn;
    }
    let b = getB(sl) - 1;
    if (b < 0)
        b = 0;
    let bn = getB(nl);
    if (b < bn) {
        b = bn;
    }
    let bv = 0;
    bv = setS(s, bv);
    bv = setR(r, bv);
    bv = setG(g, bv);
    bv = setB(b, bv);
    return bv;
}
/**# Remove RGB Light
 * ---
 * Removes all RGB light from an encoded light value.
 * @param sl - source light value
 */
function removeRGBLight(sl) {
    let s = getS(sl);
    let bv = 0;
    bv = setR(0, bv);
    bv = setG(0, bv);
    bv = setB(0, bv);
    bv = setS(s, bv);
    return bv;
}
/**# Get Full Sun Light
 * --
 * Alters the encoded light number passed to it to give it full sun light.
 * @param sl - source light value
 */
function getFullSunLight(sl) {
    return sl | 0b1111;
}
/**# Is Less Than For Sun Add
 * ---
 * Used to calculate sun light addition.
 * Used to check all neighbors expect down.
 * @param n1
 * @param n2
 */
function isLessThanForSunAdd(n1, n2, SRS) {
    let sl1 = getS(n1);
    let sl2 = getS(n2);
    return sl1 + SRS < sl2;
}
/**# Is Less Than For Sun AddDown
 *
 * Used to calculate sun light addition.
 * Used to check only the down neighbor.
 * @param n1
 * @param n2
 */
function isLessThanForSunAddDown(n1, n2, SRS) {
    let sl1 = getS(n1);
    let sl2 = getS(n2);
    if (sl2 == 0xf) {
        return sl1 < sl2;
    }
    return sl1 + SRS < sl2;
}
function isLessThanForSunAddUp(n1, n2, SRS) {
    let sl1 = getS(n1);
    let sl2 = getS(n2);
    if (sl1 == sl2)
        return false;
    if (sl2 == 0xf || sl1 == 0xf)
        return false;
    return sl1 + SRS < sl2;
}
/**# Get Sun Light For Under Voxel
 * ---
 * Gets the sun light value for sun light addition when setting the
 * down neighbor.
 * @param currentVoxel
 */
function getSunLightForUnderVoxel(sl, nl, SRS) {
    let s = getS(sl);
    let sn = getS(nl);
    if (s == 15) {
        sn = s;
    }
    if (s < 15) {
        sn = s - SRS;
    }
    let r = getR(nl);
    let g = getG(nl);
    let b = getB(nl);
    let bv = 0;
    bv = setS(sn, bv);
    bv = setR(r, bv);
    bv = setG(g, bv);
    bv = setB(b, bv);
    return bv;
}
/**# Get Minus One For Sun
 * ---
 * Returns the sun light level passed to it minus one.
 * Used for sun light addition on all neighbors expect the down one.
 * @param sl - source light value
 */
function getMinusOneForSun(sl, nl, SRS) {
    let s = getS(sl) - SRS;
    if (s < 0)
        s = 0;
    let sn = getS(nl);
    if (s < sn) {
        s = sn;
    }
    let r = getR(nl);
    let g = getG(nl);
    let b = getB(nl);
    let bv = 0;
    bv = setS(s, bv);
    bv = setR(r, bv);
    bv = setG(g, bv);
    bv = setB(b, bv);
    return bv;
}
/**# Is Less Than For Sun Remove
 * ---
 * Compares two encoded light values sun light values.
 * Used for sun light removal.
 * @param n1
 * @param sl - source light value
 */
function isLessThanForSunRemove(n1, sl) {
    let s1 = getS(n1);
    let s2 = getS(sl);
    return s1 < s2;
}
/**# Is Greater Or Equal Than For Sun Remove
 * ---
 * Compares two encoded light values sun light values.
 * Used for sun light removal.
 * @param n1
 * @param sl - source light value
 */
function isGreaterOrEqualThanForSunRemove(n1, sl) {
    let s1 = getS(n1);
    let s2 = getS(sl);
    return s1 >= s2;
}
/**# Sun Light Compare ForDown Sun Remove
 * ---
 * Compares two encoded light values sun light values.
 * Used for sun light removal in the downward direction only.
 * @param n1
 * @param sl - source light value
 */
function sunLightCompareForDownSunRemove(n1, sl) {
    let s2 = getS(sl);
    if (s2 == 0xf)
        return true;
    let s1 = getS(n1);
    return s1 < s2;
}
/**# Remove Sun Light
 * ---
 * Removes the sun light from a light encoded value.
 * @param sl - source light value
 */
function removeSunLight(sl) {
    return setS(0, sl);
}
function minusOneForAll(sl, SRS) {
    let s = getS(sl) - SRS;
    let r = getR(sl) - 1;
    let g = getG(sl) - 1;
    let b = getB(sl) - 1;
    if (s < 0)
        s = 0;
    if (r < 0)
        r = 0;
    if (g < 0)
        g = 0;
    if (b < 0)
        b = 0;
    let nl = setS(s, 0);
    nl = setR(r, nl);
    nl = setG(g, nl);
    nl = setB(b, nl);
    return nl;
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/RGBUpdate.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Illumanation/RGBUpdate.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RGBRemove: () => (/* binding */ RGBRemove),
/* harmony export */   RGBUpdate: () => (/* binding */ RGBUpdate)
/* harmony export */ });
/* harmony import */ var _CommonFunctions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CommonFunctions */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/CommonFunctions.js");

function RGBUpdate(tasks) {
    const queue = tasks.rgb.update;
    const sDataCursor = tasks.sDataCursor;
    const nDataCursor = tasks.nDataCursor;
    const bounds = tasks.bounds;
    let queueIndex = 0;
    while (queueIndex < queue.length) {
        const x = queue[queueIndex++];
        const y = queue[queueIndex++];
        const z = queue[queueIndex++];
        const voxel = sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.getLight();
        if (sl <= 0)
            continue;
        let nx, ny, nz, nVoxel, nl;
        nx = x + 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBAdd)(nl, sl)) {
                    queue.push(nx, y, z);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.getMinusOneForRGB)(sl, nl));
                }
            }
        }
        nx = x - 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBAdd)(nl, sl)) {
                    queue.push(nx, y, z);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.getMinusOneForRGB)(sl, nl));
                }
            }
        }
        ny = y + 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBAdd)(nl, sl)) {
                    queue.push(x, ny, z);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.getMinusOneForRGB)(sl, nl));
                }
            }
        }
        ny = y - 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBAdd)(nl, sl)) {
                    queue.push(x, ny, z);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.getMinusOneForRGB)(sl, nl));
                }
            }
        }
        nz = z + 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBAdd)(nl, sl)) {
                    queue.push(x, y, nz);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.getMinusOneForRGB)(sl, nl));
                }
            }
        }
        nz = z - 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBAdd)(nl, sl)) {
                    queue.push(x, y, nz);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.getMinusOneForRGB)(sl, nl));
                }
            }
        }
        bounds.updateDisplay(x, y, z);
    }
    queue.length = 0;
}
function RGBRemove(tasks) {
    const remove = tasks.rgb.remove;
    const update = tasks.rgb.update;
    const removeMap = tasks.rgb.removeMap;
    const updateMap = tasks.rgb.updateMap;
    const sDataCursor = tasks.sDataCursor;
    const nDataCursor = tasks.nDataCursor;
    const bounds = tasks.bounds;
    let removeIndex = 0;
    while (removeIndex < remove.length) {
        const x = remove[removeIndex++];
        const y = remove[removeIndex++];
        const z = remove[removeIndex++];
        if (removeMap.has(x, y, z))
            continue;
        removeMap.add(x, y, z);
        const voxel = sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.getLight();
        if (sl <= 0)
            continue;
        let nx, ny, nz, nVoxel, nl, n1HasRGB;
        nx = x + 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                n1HasRGB = nVoxel.hasRGBLight();
                if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBRemove)(nl, sl)) {
                    remove.push(nx, y, z);
                    if (nVoxel.isLightSource()) {
                        update.push(nx, y, z);
                    }
                }
                else if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isGreaterOrEqualThanForRGBRemove)(nl, sl) && !updateMap.has(nx, y, z)) {
                    updateMap.add(nx, y, z);
                    update.push(nx, y, z);
                }
            }
        }
        nx = x - 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                n1HasRGB = nVoxel.hasRGBLight();
                if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBRemove)(nl, sl)) {
                    remove.push(nx, y, z);
                    if (nVoxel.isLightSource()) {
                        update.push(nx, y, z);
                    }
                }
                else if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isGreaterOrEqualThanForRGBRemove)(nl, sl) && !updateMap.has(nx, y, z)) {
                    updateMap.add(nx, y, z);
                    update.push(nx, y, z);
                }
            }
        }
        ny = y + 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                n1HasRGB = nVoxel.hasRGBLight();
                if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBRemove)(nl, sl)) {
                    remove.push(x, ny, z);
                    if (nVoxel.isLightSource()) {
                        update.push(x, ny, z);
                    }
                }
                else if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isGreaterOrEqualThanForRGBRemove)(nl, sl) && !updateMap.has(x, ny, z)) {
                    updateMap.add(x, ny, z);
                    update.push(x, ny, z);
                }
            }
        }
        ny = y - 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                n1HasRGB = nVoxel.hasRGBLight();
                if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBRemove)(nl, sl)) {
                    remove.push(x, ny, z);
                    if (nVoxel.isLightSource()) {
                        update.push(x, ny, z);
                    }
                }
                else if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isGreaterOrEqualThanForRGBRemove)(nl, sl) && !updateMap.has(x, ny, z)) {
                    updateMap.add(x, ny, z);
                    update.push(x, ny, z);
                }
            }
        }
        nz = z + 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                n1HasRGB = nVoxel.hasRGBLight();
                if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBRemove)(nl, sl)) {
                    remove.push(x, y, nz);
                    if (nVoxel.isLightSource()) {
                        update.push(x, y, nz);
                    }
                }
                else if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isGreaterOrEqualThanForRGBRemove)(nl, sl) && !updateMap.has(x, y, nz)) {
                    updateMap.add(x, y, nz);
                    update.push(x, y, nz);
                }
            }
        }
        nz = z - 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                n1HasRGB = nVoxel.hasRGBLight();
                if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isLessThanForRGBRemove)(nl, sl)) {
                    remove.push(x, y, nz);
                    if (nVoxel.isLightSource()) {
                        update.push(x, y, nz);
                    }
                }
                else if (n1HasRGB && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.isGreaterOrEqualThanForRGBRemove)(nl, sl) && !updateMap.has(x, y, nz)) {
                    updateMap.add(x, y, nz);
                    update.push(x, y, nz);
                }
            }
        }
        bounds.updateDisplay(x, y, z);
        voxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_0__.removeRGBLight)(sl));
    }
    remove.length = 0;
    removeMap.clear();
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/SunUpdate.js"
/*!****************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Illumanation/SunUpdate.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SunRemove: () => (/* binding */ SunRemove),
/* harmony export */   SunUpdate: () => (/* binding */ SunUpdate)
/* harmony export */ });
/* harmony import */ var _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Voxels/Cursor/VoxelLightData */ "../../packages/vlox/dist/Voxels/Cursor/VoxelLightData.js");
/* harmony import */ var _CommonFunctions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./CommonFunctions */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/CommonFunctions.js");


function SunUpdate(tasks) {
    const queue = tasks.sun.update;
    const sDataCursor = tasks.sDataCursor;
    const nDataCursor = tasks.nDataCursor;
    const bounds = tasks.bounds;
    const sunFallOff = _Voxels_Cursor_VoxelLightData__WEBPACK_IMPORTED_MODULE_0__.VoxelLightData.SunFallOffValue;
    let queueIndex = 0;
    while (queueIndex < queue.length) {
        const x = queue[queueIndex++];
        const y = queue[queueIndex++];
        const z = queue[queueIndex++];
        const voxel = sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.getLight();
        if (sl <= 0)
            continue;
        let nx, ny, nz, nVoxel, nl;
        nx = x + 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                    queue.push(nx, y, z);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.getMinusOneForSun)(sl, nl, sunFallOff));
                }
            }
        }
        nx = x - 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                    queue.push(nx, y, z);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.getMinusOneForSun)(sl, nl, sunFallOff));
                }
            }
        }
        nz = z + 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                    queue.push(x, y, nz);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.getMinusOneForSun)(sl, nl, sunFallOff));
                }
            }
        }
        nz = z - 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                    queue.push(x, y, nz);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.getMinusOneForSun)(sl, nl, sunFallOff));
                }
            }
        }
        ny = y + 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunAdd)(nl, sl, sunFallOff)) {
                    queue.push(x, ny, z);
                    nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.getMinusOneForSun)(sl, nl, sunFallOff));
                }
            }
        }
        ny = y - 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > -1 && (0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunAddDown)(nl, sl, sunFallOff)) {
                    if (nVoxel.isAir()) {
                        queue.push(x, ny, z);
                        nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.getSunLightForUnderVoxel)(sl, nl, sunFallOff));
                    }
                    else if (!nVoxel.isOpaque()) {
                        queue.push(x, ny, z);
                        nVoxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.getMinusOneForSun)(sl, nl, sunFallOff));
                    }
                }
            }
        }
        bounds.updateDisplay(x, y, z);
    }
    queue.length = 0;
}
function SunRemove(tasks) {
    const remove = tasks.sun.remove;
    const update = tasks.sun.update;
    const removeMap = tasks.sun.removeMap;
    const updateMap = tasks.sun.updateMap;
    const sDataCursor = tasks.sDataCursor;
    const nDataCursor = tasks.nDataCursor;
    const bounds = tasks.bounds;
    let removeIndex = 0;
    while (removeIndex < remove.length) {
        const x = remove[removeIndex++];
        const y = remove[removeIndex++];
        const z = remove[removeIndex++];
        if (removeMap.has(x, y, z))
            continue;
        removeMap.add(x, y, z);
        const voxel = sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.getLight();
        if (sl <= 0)
            continue;
        let nx, ny, nz, nVoxel, nl;
        nx = x + 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > 0) {
                    if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunRemove)(nl, sl)) {
                        remove.push(nx, y, z);
                    }
                    else if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isGreaterOrEqualThanForSunRemove)(nl, sl) && !updateMap.has(nx, y, z)) {
                        updateMap.add(nx, y, z);
                        update.push(nx, y, z);
                    }
                }
            }
        }
        nx = x - 1;
        if (nDataCursor.inBounds(nx, y, z)) {
            nVoxel = nDataCursor.getVoxel(nx, y, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > 0) {
                    if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunRemove)(nl, sl)) {
                        remove.push(nx, y, z);
                    }
                    else if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isGreaterOrEqualThanForSunRemove)(nl, sl) && !updateMap.has(nx, y, z)) {
                        updateMap.add(nx, y, z);
                        update.push(nx, y, z);
                    }
                }
            }
        }
        nz = z + 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > 0) {
                    if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunRemove)(nl, sl)) {
                        remove.push(x, y, nz);
                    }
                    else if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isGreaterOrEqualThanForSunRemove)(nl, sl) && !updateMap.has(x, y, nz)) {
                        updateMap.add(x, y, nz);
                        update.push(x, y, nz);
                    }
                }
            }
        }
        nz = z - 1;
        if (nDataCursor.inBounds(x, y, nz)) {
            nVoxel = nDataCursor.getVoxel(x, y, nz);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > 0) {
                    if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunRemove)(nl, sl)) {
                        remove.push(x, y, nz);
                    }
                    else if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isGreaterOrEqualThanForSunRemove)(nl, sl) && !updateMap.has(x, y, nz)) {
                        updateMap.add(x, y, nz);
                        update.push(x, y, nz);
                    }
                }
            }
        }
        ny = y + 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > 0) {
                    if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isLessThanForSunRemove)(nl, sl)) {
                        remove.push(x, ny, z);
                    }
                    else if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isGreaterOrEqualThanForSunRemove)(nl, sl) && !updateMap.has(x, ny, z)) {
                        updateMap.add(x, ny, z);
                        update.push(x, ny, z);
                    }
                }
            }
        }
        ny = y - 1;
        if (nDataCursor.inBounds(x, ny, z)) {
            nVoxel = nDataCursor.getVoxel(x, ny, z);
            if (nVoxel) {
                nl = nVoxel.getLight();
                if (nl > 0) {
                    if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.sunLightCompareForDownSunRemove)(nl, sl)) {
                        remove.push(x, ny, z);
                    }
                    else if ((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.isGreaterOrEqualThanForSunRemove)(nl, sl) && !updateMap.has(x, ny, z)) {
                        updateMap.add(x, ny, z);
                        update.push(x, ny, z);
                    }
                }
            }
        }
        bounds.updateDisplay(x, y, z);
        voxel.setLight((0,_CommonFunctions__WEBPACK_IMPORTED_MODULE_1__.removeSunLight)(sl));
    }
    remove.length = 0;
    removeMap.clear();
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js"
/*!***********************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PowerRemove: () => (/* binding */ PowerRemove),
/* harmony export */   PowerUpdate: () => (/* binding */ PowerUpdate)
/* harmony export */ });
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");

//@todo change array to not use push and shift
function PowerUpdate(tasks) {
    const queue = tasks.power.update;
    while (queue.length) {
        const x = queue.shift();
        const y = queue.shift();
        const z = queue.shift();
        const voxel = tasks.sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.getPower();
        if (sl <= 0)
            continue;
        for (let i = 0; i < 6; i++) {
            const nx = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][0] + x;
            const ny = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][1] + y;
            const nz = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][2] + z;
            if (!tasks.nDataCursor.inBounds(nx, ny, nz))
                continue;
            const voxel = tasks.nDataCursor.getVoxel(nx, ny, nz);
            if (!voxel)
                continue;
            const nl = voxel.getPower();
            if (nl > -1 && nl < sl) {
                if (voxel.tags["dve_can_carry_power"]) {
                    queue.push(nx, ny, nz);
                }
                voxel.setPower(sl - 1);
            }
        }
        tasks.bounds.updateDisplay(x, y, z);
    }
}
function PowerRemove(tasks) {
    const remove = tasks.power.remove;
    const update = tasks.power.update;
    const removeMap = tasks.power.removeMap;
    const updateMap = tasks.power.updateMap;
    while (remove.length) {
        const x = remove.shift();
        const y = remove.shift();
        const z = remove.shift();
        if (removeMap.has(x, y, z))
            continue;
        removeMap.add(x, y, z);
        const voxel = tasks.sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.isAir() ? voxel.getLevel() : voxel.getPower();
        if (sl <= 0)
            continue;
        for (let i = 0; i < 6; i++) {
            const nx = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][0] + x;
            const ny = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][1] + y;
            const nz = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][2] + z;
            if (!tasks.nDataCursor.inBounds(nx, ny, nz))
                continue;
            const voxel = tasks.nDataCursor.getVoxel(nx, ny, nz);
            if (!voxel)
                continue;
            const nl = voxel.isAir() ? voxel.getLevel() : voxel.getPower();
            if (nl > 0 && nl < sl) {
                remove.push(nx, ny, nz);
                if (voxel.isPowerSource()) {
                    update.push(nx, ny, nz);
                }
            }
            else {
                if (nl > 0 && nl > sl && !updateMap.has(nx, ny, nz)) {
                    updateMap.add(nx, ny, nz);
                    update.push(nx, ny, nz);
                }
            }
        }
        tasks.bounds.updateDisplay(x, y, z);
        voxel.setPower(0);
    }
    removeMap.clear();
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/Radiation/RadiationUpdate.js"
/*!*******************************************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/Radiation/RadiationUpdate.js ***!
  \*******************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RadiationRemove: () => (/* binding */ RadiationRemove),
/* harmony export */   RadiationUpdate: () => (/* binding */ RadiationUpdate)
/* harmony export */ });
/* harmony import */ var _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../Math/CardinalNeighbors */ "../../packages/vlox/dist/Math/CardinalNeighbors.js");

/**
 * Radiation flood-fill propagation.
 * Follows the same pattern as PowerUpdate but uses a dedicated radiation Uint8Array
 * instead of packing into the level byte.
 * Falloff: 1 per block. Blocked by opaque voxels.
 */
function RadiationUpdate(tasks) {
    const queue = tasks.radiation.update;
    const sDataCursor = tasks.sDataCursor;
    const nDataCursor = tasks.nDataCursor;
    const bounds = tasks.bounds;
    let queueIndex = 0;
    while (queueIndex < queue.length) {
        const x = queue[queueIndex++];
        const y = queue[queueIndex++];
        const z = queue[queueIndex++];
        const voxel = sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        let sl = voxel.getRadiation();
        if (voxel.isRadiationSource()) {
            const sourceVal = voxel.getRadiationSourceValue();
            if (sourceVal > sl) {
                sl = sourceVal;
                voxel.setRadiation(sl);
            }
        }
        if (sl <= 0)
            continue;
        for (let i = 0; i < 6; i++) {
            const nx = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][0] + x;
            const ny = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][1] + y;
            const nz = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][2] + z;
            if (!nDataCursor.inBounds(nx, ny, nz))
                continue;
            const nVoxel = nDataCursor.getVoxel(nx, ny, nz);
            if (!nVoxel)
                continue;
            if (nVoxel.isOpaque() && !nVoxel.isRadiationSource())
                continue;
            const nl = nVoxel.getRadiation();
            const propagated = sl - 1;
            if (propagated > nl) {
                nVoxel.setRadiation(propagated);
                queue.push(nx, ny, nz);
            }
        }
        bounds.updateDisplay(x, y, z);
    }
    queue.length = 0;
}
function RadiationRemove(tasks) {
    const remove = tasks.radiation.remove;
    const update = tasks.radiation.update;
    const removeMap = tasks.radiation.removeMap;
    const updateMap = tasks.radiation.updateMap;
    const sDataCursor = tasks.sDataCursor;
    const nDataCursor = tasks.nDataCursor;
    const bounds = tasks.bounds;
    let removeIndex = 0;
    while (removeIndex < remove.length) {
        const x = remove[removeIndex++];
        const y = remove[removeIndex++];
        const z = remove[removeIndex++];
        if (removeMap.has(x, y, z))
            continue;
        removeMap.add(x, y, z);
        const voxel = sDataCursor.getVoxel(x, y, z);
        if (!voxel)
            continue;
        const sl = voxel.getRadiation();
        if (sl <= 0)
            continue;
        for (let i = 0; i < 6; i++) {
            const nx = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][0] + x;
            const ny = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][1] + y;
            const nz = _Math_CardinalNeighbors__WEBPACK_IMPORTED_MODULE_0__.CardinalNeighbors3D[i][2] + z;
            if (!nDataCursor.inBounds(nx, ny, nz))
                continue;
            const nVoxel = nDataCursor.getVoxel(nx, ny, nz);
            if (!nVoxel)
                continue;
            const nl = nVoxel.getRadiation();
            if (nl > 0 && nl < sl) {
                remove.push(nx, ny, nz);
                if (nVoxel.isRadiationSource()) {
                    update.push(nx, ny, nz);
                }
            }
            else if (nl > 0 && nl >= sl && !updateMap.has(nx, ny, nz)) {
                updateMap.add(nx, ny, nz);
                update.push(nx, ny, nz);
            }
        }
        bounds.updateDisplay(x, y, z);
        voxel.setRadiation(0);
    }
    remove.length = 0;
    removeMap.clear();
}


/***/ },

/***/ "../../packages/vlox/dist/Tasks/Propagation/index.js"
/*!***********************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/Propagation/index.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RGBRemove: () => (/* reexport safe */ _Illumanation_RGBUpdate__WEBPACK_IMPORTED_MODULE_0__.RGBRemove),
/* harmony export */   RGBUpdate: () => (/* reexport safe */ _Illumanation_RGBUpdate__WEBPACK_IMPORTED_MODULE_0__.RGBUpdate),
/* harmony export */   RadiationRemove: () => (/* reexport safe */ _Radiation_RadiationUpdate__WEBPACK_IMPORTED_MODULE_2__.RadiationRemove),
/* harmony export */   RadiationUpdate: () => (/* reexport safe */ _Radiation_RadiationUpdate__WEBPACK_IMPORTED_MODULE_2__.RadiationUpdate),
/* harmony export */   SunRemove: () => (/* reexport safe */ _Illumanation_SunUpdate__WEBPACK_IMPORTED_MODULE_1__.SunRemove),
/* harmony export */   SunUpdate: () => (/* reexport safe */ _Illumanation_SunUpdate__WEBPACK_IMPORTED_MODULE_1__.SunUpdate)
/* harmony export */ });
/* harmony import */ var _Illumanation_RGBUpdate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Illumanation/RGBUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/RGBUpdate.js");
/* harmony import */ var _Illumanation_SunUpdate__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Illumanation/SunUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Illumanation/SunUpdate.js");
/* harmony import */ var _Radiation_RadiationUpdate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Radiation/RadiationUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Radiation/RadiationUpdate.js");





/***/ },

/***/ "../../packages/vlox/dist/Tasks/VoxelUpdateTask.js"
/*!*********************************************************!*\
  !*** ../../packages/vlox/dist/Tasks/VoxelUpdateTask.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TaskMap: () => (/* binding */ TaskMap),
/* harmony export */   VoxelUpdateTask: () => (/* binding */ VoxelUpdateTask)
/* harmony export */ });
/* harmony import */ var _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../World/Cursor/WorldCursor */ "../../packages/vlox/dist/World/Cursor/WorldCursor.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../World/WorldRegister */ "../../packages/vlox/dist/World/WorldRegister.js");




class TaskMap {
    _map = [];
    get size() {
        return this._map.length;
    }
    origin = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
    start(x, y, z) {
        this._map.length = 0;
        this.origin.x = x;
        this.origin.y = y;
        this.origin.z = z;
    }
    has(x, y, z) {
        return (this._map[_amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.HashXYZ(x - this.origin.x, y - this.origin.y, z - this.origin.z)] !== undefined);
    }
    add(x, y, z) {
        this._map[_amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.HashXYZ(x - this.origin.x, y - this.origin.y, z - this.origin.z)] = true;
    }
    delete(x, y, z) {
        //@ts-ignore
        this._map[_amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.HashXYZ(x - this.origin.x, y - this.origin.y, z - this.origin.z)] = undefined;
    }
    clear() {
        this._map.length = 0;
    }
}
const NegativeInfinityVec3 = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create(-Infinity, -Infinity, -Infinity);
const InfinityVec3 = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create(Infinity, Infinity, Infinity);
const tempPosition = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Create();
class UpdatedBounds {
    _task;
    displayMin = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Clone(InfinityVec3);
    displayMax = _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Clone(NegativeInfinityVec3);
    dimension = 0;
    constructor(_task) {
        this._task = _task;
    }
    start(dimension) {
        this.dimension = dimension || 0;
        _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Copy(this.displayMin, InfinityVec3);
        _amodx_math__WEBPACK_IMPORTED_MODULE_1__.Vector3Like.Copy(this.displayMax, NegativeInfinityVec3);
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
    getSections() {
        const minSectionPos = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getPosition(this.displayMin.x, this.displayMin.y, this.displayMin.z, tempPosition);
        const minX = minSectionPos.x;
        const minY = minSectionPos.y;
        const minZ = minSectionPos.z;
        const maxSectionPos = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getPosition(this.displayMax.x, this.displayMax.y, this.displayMax.z, tempPosition);
        const maxX = maxSectionPos.x;
        const maxY = maxSectionPos.y;
        const maxZ = maxSectionPos.z;
        const sectionPositions = [];
        for (let x = minX; x <= maxX; x += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.x) {
            for (let y = minY; y <= maxY; y += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.y) {
                for (let z = minZ; z <= maxZ; z += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.z) {
                    if (!this._task.nDataCursor.inBounds(x, y, z))
                        continue;
                    sectionPositions.push([x, y, z]);
                }
            }
        }
        return sectionPositions;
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
        const minSectionPos = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getPosition(this.displayMin.x - 1, this.displayMin.y - 1, this.displayMin.z - 1, tempPosition);
        const minX = minSectionPos.x;
        const minY = minSectionPos.y;
        const minZ = minSectionPos.z;
        const maxSectionPos = _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.getPosition(this.displayMax.x + 1, this.displayMax.y + 1, this.displayMax.z + 1, tempPosition);
        const maxX = maxSectionPos.x;
        const maxY = maxSectionPos.y;
        const maxZ = maxSectionPos.z;
        for (let x = minX; x <= maxX; x += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.x) {
            for (let z = minZ; z <= maxZ; z += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.z) {
                for (let y = minY; y <= maxY; y += _World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.section.bounds.y) {
                    if (!_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.world.inBounds(x, y, z))
                        continue;
                    const sector = _World_WorldRegister__WEBPACK_IMPORTED_MODULE_3__.WorldRegister.sectors.get(this.dimension, x, y, z);
                    if (!sector)
                        continue;
                    const section = sector.getSection(x, y, z);
                    if (!section.canRender())
                        continue;
                    section.incrementTick(section._Ticks.displayDirty);
                }
            }
        }
    }
}
class VoxelUpdateTask {
    flow = new FlowQueues();
    rgb = new LightQueue();
    sun = new LightQueue();
    power = new PowerQueue();
    radiation = new RadiationQueue();
    bounds = new UpdatedBounds(this);
    sDataCursor = new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_0__.WorldCursor();
    nDataCursor = new _World_Cursor_WorldCursor__WEBPACK_IMPORTED_MODULE_0__.WorldCursor();
    origin = [0, 0, 0, 0];
    setOrigin(dimension, x, y, z) {
        this.sDataCursor.setFocalPoint(dimension, x, y, z);
        this.nDataCursor.setFocalPoint(dimension, x, y, z);
        this.origin[0] = dimension;
        this.origin[1] = x;
        this.origin[2] = y;
        this.origin[3] = z;
        this.rgb.removeMap.start(x, y, z);
        this.sun.removeMap.start(x, y, z);
        this.rgb.updateMap.start(x, y, z);
        this.sun.updateMap.start(x, y, z);
        this.radiation.removeMap.start(x, y, z);
        this.radiation.updateMap.start(x, y, z);
        this.flow.update.map.start(x, y, z);
        this.flow.remove.map.start(x, y, z);
        this.flow.remove.noRemoveMap.start(x, y, z);
        this.bounds.start(dimension);
        this.clear();
    }
    setOriginAt(origin) {
        this.setOrigin(...origin);
    }
    clear() {
        this.rgb.clear();
        this.sun.clear();
        this.flow.clear();
        this.radiation.clear();
    }
}
class FlowQueues {
    update = {
        queue: [],
        map: new TaskMap(),
    };
    remove = {
        queue: [],
        map: new TaskMap(),
        noRemoveMap: new TaskMap(),
    };
    clear() {
        this.update.queue.length = 0;
        this.update.map.clear();
        this.remove.queue.length = 0;
        this.remove.map.clear();
        this.remove.noRemoveMap.clear();
    }
}
class LightQueue {
    update = [];
    remove = [];
    removeMap = new TaskMap();
    updateMap = new TaskMap();
    clear() {
        this.update.length = 0;
        this.remove.length = 0;
        this.removeMap.clear();
        this.updateMap.clear();
    }
}
class PowerQueue {
    update = [];
    remove = [];
    removeMap = new TaskMap();
    updateMap = new TaskMap();
    clear() {
        this.update.length = 0;
        this.remove.length = 0;
        this.removeMap.clear();
        this.updateMap.clear();
    }
}
class RadiationQueue {
    update = [];
    remove = [];
    removeMap = new TaskMap();
    updateMap = new TaskMap();
    clear() {
        this.update.length = 0;
        this.remove.length = 0;
        this.removeMap.clear();
        this.updateMap.clear();
    }
}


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

/***/ "../../packages/vlox/dist/Templates/Path/VoxelPath.js"
/*!************************************************************!*\
  !*** ../../packages/vlox/dist/Templates/Path/VoxelPath.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VoxelPath: () => (/* binding */ VoxelPath),
/* harmony export */   VoxelPathSegment: () => (/* binding */ VoxelPathSegment)
/* harmony export */ });
/* harmony import */ var _Util_TypedEventTarget__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/TypedEventTarget */ "../../packages/vlox/dist/Util/TypedEventTarget.js");
/* harmony import */ var _Voxels_Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Voxels/Types/PaintVoxelData */ "../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js");


class VoxelPathSegment extends _Util_TypedEventTarget__WEBPACK_IMPORTED_MODULE_0__.TypedEventTarget {
    path;
    index;
    static CreateNew(data) {
        return {
            start: data.start ? data.start : [0, 0, 0],
            end: data.end ? data.end : [0, 0, 0],
            voxel: data.voxel ? data.voxel : _Voxels_Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create(),
            transient: data.transient ? data.transient : undefined,
        };
    }
    start;
    end;
    voxel;
    transient = false;
    constructor(path, index, data) {
        super();
        this.path = path;
        this.index = index;
        this.start = data.start;
        this.end = data.end;
        this.voxel = data.voxel;
        this.transient = data.transient || false;
    }
    setPoints([sx, sy, sz], [ex, ey, ez]) {
        let updated = false;
        if (this.start[0] != sx || this.start[1] != sy || this.start[2] != sz) {
            updated = true;
        }
        this.start[0] = sx;
        this.start[1] = sy;
        this.start[2] = sz;
        if (this.end[0] != ex || this.end[1] != ey || this.end[2] != ez) {
            updated = true;
        }
        this.end[0] = ex;
        this.end[1] = ey;
        this.end[2] = ez;
        if (updated) {
            this.dispatch("updated", {});
        }
    }
    getPoint(point) {
        if (point == 0)
            return this.start;
        if (point == 1)
            return this.end;
        throw new Error(`Point must be 0 or 1 get ${point}`);
    }
    setPoint(point, vec) {
        if (point == 0) {
            return this.setPoints(vec, this.end);
        }
        if (point == 1) {
            return this.setPoints(this.start, vec);
        }
        throw new Error(`Point must be 0 or 1 get ${point}`);
    }
    toJSON() {
        return {
            start: [...this.start],
            end: [...this.end],
            voxel: { ...this.voxel },
            ...(this.transient ? { transient: true } : {}),
        };
    }
}
class VoxelPath extends _Util_TypedEventTarget__WEBPACK_IMPORTED_MODULE_0__.TypedEventTarget {
    data;
    static CreateNew(data) {
        return {
            segments: data.segments ? data.segments : [],
        };
    }
    segments = [];
    constructor(data) {
        super();
        this.data = data;
        for (let i = 0; i < data.segments.length; i++) {
            this.segments.push(new VoxelPathSegment(this, i, data.segments[i]));
        }
    }
    get totalSegments() {
        return this.segments.length;
    }
    lastSegment() {
        if (!this.segments.length)
            return null;
        return this.segments[(this.totalSegments - 1) % this.totalSegments];
    }
    firstSegment() {
        if (!this.segments.length)
            return null;
        return this.segments[0];
    }
    addSegment(data) {
        const segment = new VoxelPathSegment(this, this.segments.length, data);
        this.segments.push(segment);
        this.dispatch("segmentAdded", segment);
        return true;
    }
    removeSegment(segment) {
        for (let i = this.segments.length - 1; i > -1; i--) {
            this.segments[i].index--;
            if (this.segments[i] == segment) {
                console.log("found segment to remove", i);
                this.segments.splice(i, 1);
                break;
            }
        }
        this.dispatch("segmentRemoved", segment);
        return false;
    }
    removePoint(segmentIndex, pointIndex) {
        if (!this.segments.length)
            return false;
        if (!this.segments[segmentIndex])
            return false;
        if (segmentIndex > 0) {
            const segment = this.segments[segmentIndex];
            const previousSegment = this.segments.at(segmentIndex - 1);
            if (pointIndex == 0) {
                previousSegment.setPoints(previousSegment.start, segment.end);
            }
            if (pointIndex == 1) {
                previousSegment.setPoints(previousSegment.start, segment.start);
            }
            this.removeSegment(segment);
        }
        else {
            this.removeSegment(this.segments[0]);
        }
    }
    toJSON() {
        const segments = [];
        for (let i = 0; i < this.segments.length; i++) {
            segments.push(this.segments[i].toJSON());
        }
        return {
            segments,
        };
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

/***/ "../../packages/vlox/dist/Tools/Brush/Brush.js"
/*!*****************************************************!*\
  !*** ../../packages/vlox/dist/Tools/Brush/Brush.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BrushTool: () => (/* binding */ BrushTool)
/* harmony export */ });
/* harmony import */ var _World_Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../World/Cursor/WorldCursor.js */ "../../packages/vlox/dist/World/Cursor/WorldCursor.js");
/* harmony import */ var _Voxels_Cursor_VoxelCursor_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Voxels/Cursor/VoxelCursor.js */ "../../packages/vlox/dist/Voxels/Cursor/VoxelCursor.js");
/* harmony import */ var _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../World/WorldRegister.js */ "../../packages/vlox/dist/World/WorldRegister.js");
/* harmony import */ var _Voxels_Data_VoxelLUT_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Voxels/Data/VoxelLUT.js */ "../../packages/vlox/dist/Voxels/Data/VoxelLUT.js");
/* harmony import */ var _Voxels_Types_PaintVoxelData_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Voxels/Types/PaintVoxelData.js */ "../../packages/vlox/dist/Voxels/Types/PaintVoxelData.js");





const air = [0, 0, 0, 0];
const temp = [0, 0, 0, 0];
_Voxels_Types_PaintVoxelData_js__WEBPACK_IMPORTED_MODULE_4__.PaintVoxelData.Set;
class BrushTool {
    data = _Voxels_Types_PaintVoxelData_js__WEBPACK_IMPORTED_MODULE_4__.PaintVoxelData.Create();
    dimension = 0;
    x = 0;
    y = 0;
    z = 0;
    voxelCursor = new _Voxels_Cursor_VoxelCursor_js__WEBPACK_IMPORTED_MODULE_1__.VoxelCursor();
    dataCursor = new _World_Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_0__.WorldCursor();
    setXYZ(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
    }
    newSector() {
        _World_WorldRegister_js__WEBPACK_IMPORTED_MODULE_2__.WorldRegister.sectors.new(this.dimension, this.x, this.y, this.z);
    }
    setData(data) {
        this.clear();
        if (data.name) {
            this.setName(data.name);
        }
        else {
            if (data.id)
                this.setId(data.id);
        }
        if (data.secondaryName) {
            this.setSecondaryName(data.secondaryName);
        }
        else {
            if (data.secondaryVoxelId)
                this.setSecondaryId(data.secondaryVoxelId);
        }
        this.data.state = data.state ? data.state : 0;
        this.data.level = data.level ? data.level : 0;
        this.data.levelState = data.levelState ? data.levelState : 0;
        this.data.mod = data.mod ? data.mod : 0;
        return this;
    }
    getData() {
        return this.data;
    }
    setRaw(data) {
        this.voxelCursor.setRaw(data).process();
        this.data.id = this.voxelCursor.getStringId();
        this.data.state = this.voxelCursor.getState();
        this.data.levelState = this.voxelCursor.getLevelState();
        this.data.level = this.voxelCursor.getLevel();
        this.voxelCursor.setSecondary(true);
        if (this.voxelCursor.secondaryId >= 2) {
            this.data.secondaryVoxelId = this.voxelCursor.getStringId();
        }
        this.voxelCursor.setSecondary(false);
        this.data.mod = this.voxelCursor.getMod();
        return this;
    }
    getRaw() {
        return _Voxels_Cursor_VoxelCursor_js__WEBPACK_IMPORTED_MODULE_1__.VoxelCursor.VoxelDataToRaw(this.data);
    }
    setId(id) {
        this.data.id = id;
        this.data.name = _Voxels_Data_VoxelLUT_js__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIdToNameMap.get(id);
        return this;
    }
    setName(name) {
        this.data.id = _Voxels_Data_VoxelLUT_js__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelNametoIdMap.get(name);
        this.data.name = name;
        return this;
    }
    setSecondaryId(id) {
        this.data.secondaryVoxelId = id;
        if (id) {
            this.data.secondaryName = _Voxels_Data_VoxelLUT_js__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelIdToNameMap.get(id);
        }
        else {
            this.data.secondaryName = "";
        }
        return this;
    }
    setSecondaryName(name) {
        if (name) {
            this.data.secondaryVoxelId = _Voxels_Data_VoxelLUT_js__WEBPACK_IMPORTED_MODULE_3__.VoxelLUT.voxelNametoIdMap.get(name);
        }
        else {
            this.data.secondaryVoxelId = "";
        }
        this.data.secondaryName = name;
        return this;
    }
    setShapeState(state) {
        this.data.state = state;
        return this;
    }
    setLevel(level) {
        this.data.level = level;
        return this;
    }
    setLevelState(levelState) {
        this.data.levelState = levelState;
        return this;
    }
    setMod(mod) {
        this.data.mod = mod;
        return this;
    }
    clear() {
        this.data.id = "dve_air";
        this.data.name = "";
        this.data.secondaryVoxelId = "";
        this.data.level = 0;
        this.data.levelState = 0;
        this.data.state = 0;
        this.data.mod = 0;
        this.x = 0;
        this.y = 0;
        this.z = 0;
    }
    _paint() {
        if (!this.dataCursor.inBounds(this.x, this.y, this.z))
            return false;
        const voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        if (!voxel)
            return;
        if (!this.data.id || this.data.id == "dve_air")
            return false;
        voxel.setStringId(this.data.id, this.data.state, this.data.mod);
        voxel.setLevel(this.data.level);
        if (this.data.secondaryVoxelId && this.data.secondaryVoxelId != "dve_air") {
            voxel.setSecondary(true);
            voxel.setStringId(this.data.secondaryVoxelId);
            voxel.setSecondary(false);
        }
        voxel.process();
        if (voxel.isLightSource() && voxel.getLightSourceValue()) {
            voxel.setLight(voxel.getLightSourceValue());
        }
        voxel.updateVoxel(0);
    }
    _paintRaw(raw) {
        if (!this.dataCursor.inBounds(this.x, this.y, this.z))
            return false;
        const voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        if (!voxel)
            return;
        voxel.setId(raw[0]);
        voxel.setLevel(raw[2]);
        voxel.setSecondary(true);
        voxel.setId(raw[3]);
        voxel.setSecondary(false);
        voxel.process();
        if (voxel.isLightSource() && voxel.getLightSourceValue()) {
            voxel.setLight(voxel.getLightSourceValue());
        }
        voxel.updateVoxel(0);
    }
    _erase() {
        const voxel = this.dataCursor.getVoxel(this.x, this.y, this.z);
        if (!voxel)
            return;
        voxel.setRaw(air).updateVoxel(1);
    }
    paint() {
        this._paint();
        return this;
    }
    paintTemplate(voxelTemplate) {
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    if (!this.dataCursor.inBounds(tx, ty, tz))
                        continue;
                    if (voxelTemplate.isAir(voxelTemplate.getIndex(x, y, z)))
                        continue;
                    voxelTemplate.getRaw(voxelTemplate.getIndex(x, y, z), temp);
                    this.setRaw(temp);
                    this.setXYZ(tx, ty, tz).paint();
                }
            }
        }
    }
    paintPath(data) {
        throw new Error("Paint path not implemented.");
    }
    erase() {
        this._erase();
        return this;
    }
    eraseTemplate(voxelTemplate) {
        const { x: ox, y: oy, z: oz } = this;
        const { x: sx, y: sy, z: sz } = voxelTemplate.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    if (!this.dataCursor.inBounds(tx, ty, tz))
                        continue;
                    if (voxelTemplate.isAir(voxelTemplate.getIndex(x, y, z)))
                        continue;
                    this.setXYZ(x, y, z).erase();
                }
            }
        }
    }
    eraseSelection(selection) {
        const { x: ox, y: oy, z: oz } = selection.origin;
        const { x: sx, y: sy, z: sz } = selection.bounds.size;
        for (let x = 0; x < sx; x++) {
            for (let y = 0; y < sy; y++) {
                for (let z = 0; z < sz; z++) {
                    const tx = ox + x;
                    const ty = oy + y;
                    const tz = oz + z;
                    if (!this.dataCursor.inBounds(tx, ty, tz))
                        continue;
                    if (!selection.isSelected(tx, ty, tz))
                        continue;
                    this.setXYZ(x, y, z).erase();
                }
            }
        }
    }
    erasePath(data) {
        throw new Error("Erase path not implemented.");
    }
    start(dimension, x, y, z) {
        this.dataCursor.setFocalPoint(dimension, x, y, z);
        this.dimension = dimension;
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
    }
    stop() {
        return this;
    }
}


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

/***/ "../../packages/vlox/dist/World/index.js"
/*!***********************************************!*\
  !*** ../../packages/vlox/dist/World/index.js ***!
  \***********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dimension: () => (/* reexport safe */ _Dimension_Dimension_js__WEBPACK_IMPORTED_MODULE_2__.Dimension),
/* harmony export */   Section: () => (/* reexport safe */ _Section_Section_js__WEBPACK_IMPORTED_MODULE_0__.Section),
/* harmony export */   Sector: () => (/* reexport safe */ _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_1__.Sector),
/* harmony export */   WorldCursor: () => (/* reexport safe */ _Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_3__.WorldCursor)
/* harmony export */ });
/* harmony import */ var _Section_Section_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Section/Section.js */ "../../packages/vlox/dist/World/Section/Section.js");
/* harmony import */ var _Sector_Sector_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Sector/Sector.js */ "../../packages/vlox/dist/World/Sector/Sector.js");
/* harmony import */ var _Dimension_Dimension_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Dimension/Dimension.js */ "../../packages/vlox/dist/World/Dimension/Dimension.js");
/* harmony import */ var _Cursor_WorldCursor_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Cursor/WorldCursor.js */ "../../packages/vlox/dist/World/Cursor/WorldCursor.js");






/***/ }

}]);
//# sourceMappingURL=packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511.bundle.js.map