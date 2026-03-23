"use strict";
(self["webpackChunkvlox_demo"] = self["webpackChunkvlox_demo"] || []).push([["packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511"],{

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
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");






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
function eraseAndTrackPower(tasks, dimension, vx, vy, vz) {
    const voxel = tasks.nDataCursor.getVoxel(vx, vy, vz);
    if (!voxel)
        return false;
    const foundPower = _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.doPower ? voxel.getPower() : -1;
    voxel.ids[voxel._index] = 0;
    voxel.level[voxel._index] = 0;
    voxel.secondary[voxel._index] = 0;
    voxel.light[voxel._index] = 0;
    voxel.updateVoxel(1);
    if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_4__.EngineSettings.doPower && foundPower > -1) {
        const v = tasks.nDataCursor.getVoxel(vx, vy, vz);
        if (v) {
            v.setLevel(foundPower);
            tasks.power.remove.push(vx, vy, vz);
            return true;
        }
    }
    return false;
}
function EraseVoxelPath(dimension, [ox, oy, oz], voxelPathData, updateData) {
    tasks.setOriginAt([dimension, ox, oy, oz]);
    const path = new _Templates_Path_VoxelPath__WEBPACK_IMPORTED_MODULE_3__.VoxelPath(voxelPathData);
    let needsPowerRemove = false;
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
            if (eraseAndTrackPower(tasks, dimension, sx, sy, sz)) {
                needsPowerRemove = true;
            }
            (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, sx, sy, sz, sx, sy, sz);
            continue;
        }
        const stepX = dx / steps;
        const stepY = dy / steps;
        const stepZ = dz / steps;
        let x = sx;
        let y = sy;
        let z = sz;
        let wroteVoxel = false;
        for (let step = 0; step <= steps; step++) {
            const vx = Math.floor(x);
            const vy = Math.floor(y);
            const vz = Math.floor(z);
            x += stepX;
            y += stepY;
            z += stepZ;
            if (!(0,_Common__WEBPACK_IMPORTED_MODULE_1__.canUpdate)(vx, vy, vz, updateData))
                continue;
            if (eraseAndTrackPower(tasks, dimension, vx, vy, vz)) {
                needsPowerRemove = true;
            }
            wroteVoxel = true;
            updateBounds(vx, vy, vz);
        }
        if (wroteVoxel) {
            (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, min.x, min.y, min.z, max.x, max.y, max.z);
        }
    }
    tasks.setOriginAt([dimension, ox, oy, oz]);
    if (needsPowerRemove) {
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_5__.PowerRemove)(tasks);
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_5__.PowerUpdate)(tasks);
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
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");





const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__.VoxelUpdateTask();
function EraseVoxelTemplate(dimension, [ox, oy, oz], templateData, updateData) {
    const voxelTemplate = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelTemplateRegister.create(templateData);
    tasks.setOriginAt([dimension, ox, oy, oz]);
    let needsPowerRemove = false;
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
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");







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
    let needsPowerUpdate = false;
    for (let i = 0; i < path.segments.length; i++) {
        const { start, end, voxel } = path.segments[i];
        const rawVoxel = _Voxels_Types_PaintVoxelData__WEBPACK_IMPORTED_MODULE_2__.PaintVoxelData.ToRaw(voxel);
        let wroteVoxel = false;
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
            if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.doPower && voxel.doesVoxelAffectLogic()) {
                tasks.setOriginAt([dimension, sx, sy, sz]);
                (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updatePowerTask)(tasks);
                tasks.power.update.push(sx, sy, sz);
                needsPowerUpdate = true;
            }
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
            if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_5__.EngineSettings.doPower && voxel.doesVoxelAffectLogic()) {
                tasks.setOriginAt([dimension, vx, vy, vz]);
                (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updatePowerTask)(tasks);
                tasks.power.update.push(vx, vy, vz);
                needsPowerUpdate = true;
            }
            wroteVoxel = true;
            updateBounds(vx, vy, vz);
        }
        if (wroteVoxel) {
            (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, min.x, min.y, min.z, max.x, max.y, max.z);
        }
    }
    tasks.setOriginAt([dimension, ox, oy, oz]);
    if (needsPowerUpdate) {
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_6__.PowerUpdate)(tasks);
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
/* harmony import */ var _Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../Settings/EngineSettings */ "../../packages/vlox/dist/Settings/EngineSettings.js");
/* harmony import */ var _Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Propagation/Power/PowerUpdate */ "../../packages/vlox/dist/Tasks/Propagation/Power/PowerUpdate.js");





const tasks = new _VoxelUpdateTask__WEBPACK_IMPORTED_MODULE_0__.VoxelUpdateTask();
const raw = [0, 0, 0, 0];
function PaintVoxelTemplate(dimension, [ox, oy, oz], templateData, updateData) {
    const voxelTemplate = _Templates_VoxelTemplateRegister__WEBPACK_IMPORTED_MODULE_2__.VoxelTemplateRegister.create(templateData);
    tasks.setOriginAt([dimension, ox, oy, oz]);
    let needsPowerUpdate = false;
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
                if (_Settings_EngineSettings__WEBPACK_IMPORTED_MODULE_3__.EngineSettings.doPower && voxel.doesVoxelAffectLogic()) {
                    tasks.setOriginAt([dimension, tx, ty, tz]);
                    (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updatePowerTask)(tasks);
                    tasks.power.update.push(tx, ty, tz);
                    needsPowerUpdate = true;
                }
            }
        }
    }
    tasks.setOriginAt([dimension, ox, oy, oz]);
    (0,_Common__WEBPACK_IMPORTED_MODULE_1__.updateArea)(tasks, ox, oy, oz, ox + sx, oy + sy, oz + sz);
    if (needsPowerUpdate) {
        (0,_Propagation_Power_PowerUpdate__WEBPACK_IMPORTED_MODULE_4__.PowerUpdate)(tasks);
    }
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
        this.data.stateString = data.stateString || "";
        this.data.modString = data.modString || "";
        this.data.secondaryState = data.secondaryState ? data.secondaryState : 0;
        this.data.secondaryMod = data.secondaryMod ? data.secondaryMod : 0;
        this.data.secondaryStateString = data.secondaryStateString || "";
        this.data.secondaryModString = data.secondaryModString || "";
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
        this.data.secondaryName = "";
        this.data.level = 0;
        this.data.levelState = 0;
        this.data.state = 0;
        this.data.mod = 0;
        this.data.stateString = "";
        this.data.modString = "";
        this.data.secondaryState = 0;
        this.data.secondaryMod = 0;
        this.data.secondaryStateString = "";
        this.data.secondaryModString = "";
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
                    this.setXYZ(tx, ty, tz).erase();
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
                    this.setXYZ(tx, ty, tz).erase();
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