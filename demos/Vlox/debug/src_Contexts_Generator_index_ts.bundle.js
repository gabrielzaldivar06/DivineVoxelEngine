/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Contexts/Generator/Types/Beach.ts"
/*!***********************************************!*\
  !*** ./src/Contexts/Generator/Types/Beach.ts ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Beach: () => (/* binding */ Beach)
/* harmony export */ });
/* harmony import */ var _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/rng/perlin/index */ "../../libs/amodx/rng/dist/perlin/index.js");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");



class Beach {
    voxels = {
        stone: "dve_dream_stone",
        grass: "dve_dream_grass",
        sand: "dve_sand",
        water: "dve_liquid_dream_ether",
    };
    waterLevel = 24;
    beachLineBase = 20;
    inlandRise = 0.28;
    grassDreamStone;
    showcaseRaws;
    terrainNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d();
    shorelineNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d();
    rockNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d();
    init() {
        this.grassDreamStone = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Populate({
            id: "dve_dream_stone",
            modString: "grassy=true",
        }))[0];
        this.showcaseRaws = {
            dreamStone: this.createRawVoxel({ id: "dve_dream_stone", modString: "grassy=false" }),
            grassyStone: this.createRawVoxel({ id: "dve_dream_stone", modString: "grassy=true" }),
            dirt: this.createRawVoxel({ id: "dve_dirt" }),
            sand: this.createRawVoxel({ id: "dve_sand" }),
            grassTuft: this.createRawVoxel({ id: "dve_dream_grass" }),
            dreamFence: this.createRawVoxel({ id: "dve_dream_fence" }),
            beachChain: this.createRawVoxel({ id: "dve_beach_chain", stateString: "axis=y" }),
            beachDiamond: this.createRawVoxel({ id: "dve_beach_diamond" }),
            beachShade: this.createRawVoxel({ id: "dve_beach_shade" }),
            dreamCandle: this.createRawVoxel({ id: "dve_dream_candle" }),
            panelNorth: this.createRawVoxel({
                id: "dve_dread_stone_thin_panel",
                stateString: "placement=north",
            }),
            panelEast: this.createRawVoxel({
                id: "dve_dread_stone_thin_panel",
                stateString: "placement=east",
            }),
            panelSouth: this.createRawVoxel({
                id: "dve_dread_stone_thin_panel",
                stateString: "placement=south",
            }),
            stair0: this.createRawVoxel({
                id: "dve_dread_stone_stair",
                stateString: "placement=up,rotation=0,connected=false",
            }),
            stair90: this.createRawVoxel({
                id: "dve_dread_stone_stair",
                stateString: "placement=up,rotation=90,connected=false",
            }),
            stair180: this.createRawVoxel({
                id: "dve_dread_stone_stair",
                stateString: "placement=up,rotation=180,connected=false",
            }),
            stair270: this.createRawVoxel({
                id: "dve_dread_stone_stair",
                stateString: "placement=up,rotation=270,connected=false",
            }),
        };
        this.terrainNoise.noiseSeed(923401);
        this.shorelineNoise.noiseSeed(923499);
        this.rockNoise.noiseSeed(923577);
    }
    createRawVoxel(data) {
        return _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Populate(data));
    }
    paintRawVoxel(brush, x, y, z, raw) {
        if (!brush.dataCursor.inBounds(x, y, z))
            return;
        brush.setRaw(raw).setXYZ(x, y, z).paint();
    }
    paintPad(brush, startX, startY, startZ, width, depth) {
        for (let x = 0; x < width; x++) {
            for (let z = 0; z < depth; z++) {
                this.paintRawVoxel(brush, startX + x, startY, startZ + z, this.showcaseRaws.dreamStone);
            }
        }
    }
    paintPrism(brush, startX, startY, startZ, width, height, depth, raw) {
        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                for (let z = 0; z < depth; z++) {
                    this.paintRawVoxel(brush, startX + x, startY + y, startZ + z, raw);
                }
            }
        }
    }
    placeMaterialShowcase(brush, anchorX, anchorZ) {
        const surfaceY = Math.floor(this.getTerrainHeight(anchorX, anchorZ)) + 1;
        const baseY = Math.max(this.waterLevel + 2, surfaceY);
        const padStartX = anchorX - 6;
        const padStartZ = anchorZ - 6;
        this.paintPad(brush, padStartX, baseY, padStartZ, 13, 13);
        this.paintPrism(brush, anchorX - 5, baseY + 1, anchorZ - 5, 4, 2, 4, this.showcaseRaws.dirt);
        this.paintPrism(brush, anchorX - 5, baseY + 3, anchorZ - 5, 4, 1, 4, this.showcaseRaws.grassyStone);
        this.paintRawVoxel(brush, anchorX - 4, baseY + 4, anchorZ - 4, this.showcaseRaws.grassTuft);
        this.paintRawVoxel(brush, anchorX - 3, baseY + 4, anchorZ - 3, this.showcaseRaws.grassTuft);
        this.paintPrism(brush, anchorX + 1, baseY + 1, anchorZ - 5, 4, 2, 4, this.showcaseRaws.dirt);
        this.paintPrism(brush, anchorX + 3, baseY + 2, anchorZ - 5, 2, 1, 4, this.showcaseRaws.grassyStone);
        this.paintRawVoxel(brush, anchorX + 3, baseY + 3, anchorZ - 4, this.showcaseRaws.grassTuft);
        this.paintRawVoxel(brush, anchorX + 4, baseY + 3, anchorZ - 3, this.showcaseRaws.grassTuft);
        this.paintPrism(brush, anchorX - 5, baseY + 1, anchorZ + 1, 4, 2, 4, this.showcaseRaws.sand);
        this.paintPrism(brush, anchorX - 4, baseY + 3, anchorZ + 2, 2, 1, 2, this.showcaseRaws.sand);
        this.paintRawVoxel(brush, anchorX - 3, baseY + 4, anchorZ + 3, this.showcaseRaws.sand);
        this.paintPrism(brush, anchorX + 1, baseY + 1, anchorZ + 1, 4, 3, 4, this.showcaseRaws.dreamStone);
        this.paintPrism(brush, anchorX + 2, baseY + 4, anchorZ + 2, 2, 1, 2, this.showcaseRaws.dreamStone);
        this.paintPrism(brush, anchorX - 1, baseY + 1, anchorZ - 1, 2, 1, 6, this.showcaseRaws.dirt);
        this.paintPrism(brush, anchorX - 1, baseY + 2, anchorZ + 1, 2, 1, 4, this.showcaseRaws.grassyStone);
        this.paintRawVoxel(brush, anchorX, baseY + 3, anchorZ + 2, this.showcaseRaws.grassTuft);
        this.paintRawVoxel(brush, anchorX, baseY + 3, anchorZ + 3, this.showcaseRaws.grassTuft);
        this.paintRawVoxel(brush, padStartX, baseY + 1, padStartZ, this.showcaseRaws.dreamCandle);
        this.paintRawVoxel(brush, padStartX + 12, baseY + 1, padStartZ, this.showcaseRaws.dreamCandle);
        this.paintRawVoxel(brush, padStartX, baseY + 1, padStartZ + 12, this.showcaseRaws.dreamCandle);
        this.paintRawVoxel(brush, padStartX + 12, baseY + 1, padStartZ + 12, this.showcaseRaws.dreamCandle);
    }
    placeGeometryShowcase(brush, anchorX, anchorZ) {
        const surfaceY = Math.floor(this.getTerrainHeight(anchorX, anchorZ)) + 1;
        const baseY = Math.max(this.waterLevel + 2, surfaceY);
        const padStartX = anchorX - 3;
        const padStartZ = anchorZ - 3;
        this.paintPad(brush, padStartX, baseY, padStartZ, 7, 7);
        for (let fenceX = anchorX - 2; fenceX <= anchorX + 2; fenceX++) {
            this.paintRawVoxel(brush, fenceX, baseY + 1, anchorZ - 2, this.showcaseRaws.dreamFence);
        }
        this.paintRawVoxel(brush, anchorX - 1, baseY + 2, anchorZ - 2, this.showcaseRaws.beachChain);
        this.paintRawVoxel(brush, anchorX + 1, baseY + 2, anchorZ - 2, this.showcaseRaws.beachChain);
        this.paintRawVoxel(brush, anchorX, baseY + 1, anchorZ - 1, this.showcaseRaws.beachShade);
        this.paintRawVoxel(brush, anchorX - 2, baseY + 1, anchorZ, this.showcaseRaws.panelNorth);
        this.paintRawVoxel(brush, anchorX, baseY + 1, anchorZ, this.showcaseRaws.panelEast);
        this.paintRawVoxel(brush, anchorX + 2, baseY + 1, anchorZ, this.showcaseRaws.panelSouth);
        this.paintRawVoxel(brush, anchorX, baseY + 2, anchorZ + 1, this.showcaseRaws.beachDiamond);
        this.paintRawVoxel(brush, anchorX - 2, baseY + 1, anchorZ + 2, this.showcaseRaws.stair0);
        this.paintRawVoxel(brush, anchorX - 1, baseY + 1, anchorZ + 2, this.showcaseRaws.stair90);
        this.paintRawVoxel(brush, anchorX + 1, baseY + 1, anchorZ + 2, this.showcaseRaws.stair180);
        this.paintRawVoxel(brush, anchorX + 2, baseY + 1, anchorZ + 2, this.showcaseRaws.stair270);
        this.paintRawVoxel(brush, padStartX, baseY + 1, padStartZ, this.showcaseRaws.dreamCandle);
        this.paintRawVoxel(brush, padStartX + 6, baseY + 1, padStartZ, this.showcaseRaws.dreamCandle);
        this.paintRawVoxel(brush, padStartX, baseY + 1, padStartZ + 6, this.showcaseRaws.dreamCandle);
        this.paintRawVoxel(brush, padStartX + 6, baseY + 1, padStartZ + 6, this.showcaseRaws.dreamCandle);
    }
    placeShowcaseStructures(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        const maxX = sx + sectorWidth - 1;
        const maxY = sy + sectorHeight - 1;
        const maxZ = sz + sectorDepth - 1;
        const anchors = [
            [40, 60],
            [52, 68],
        ];
        for (const [anchorX, anchorZ] of anchors) {
            const baseY = Math.max(this.waterLevel + 2, Math.floor(this.getTerrainHeight(anchorX, anchorZ)) + 1);
            if (anchorX < sx - 8 || anchorX > maxX + 8)
                continue;
            if (anchorZ < sz - 8 || anchorZ > maxZ + 8)
                continue;
            if (baseY < sy - 4 || baseY > maxY + 6)
                continue;
            this.placeGeometryShowcase(brush, anchorX, anchorZ);
        }
    }
    placeMaterialShowcaseStructures(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        const maxX = sx + sectorWidth - 1;
        const maxY = sy + sectorHeight - 1;
        const maxZ = sz + sectorDepth - 1;
        const anchors = [[0, 62]];
        for (const [anchorX, anchorZ] of anchors) {
            const baseY = Math.max(this.waterLevel + 2, Math.floor(this.getTerrainHeight(anchorX, anchorZ)) + 1);
            if (anchorX < sx - 14 || anchorX > maxX + 14)
                continue;
            if (anchorZ < sz - 14 || anchorZ > maxZ + 14)
                continue;
            if (baseY < sy - 4 || baseY > maxY + 8)
                continue;
            this.placeMaterialShowcase(brush, anchorX, anchorZ);
        }
    }
    getBeachLine(z) {
        const large = this.shorelineNoise.get(z / 180, 0.15, 0.25) * 18;
        const medium = this.shorelineNoise.get(z / 72, 0.42, 0.6) * 7;
        const micro = this.shorelineNoise.get(z / 24, 0.83, 0.92) * 2.4;
        return this.beachLineBase + large + medium + micro;
    }
    getCoastDistance(x, z) {
        return x - this.getBeachLine(z);
    }
    isSandBand(coastDistance, terrainHeight) {
        return coastDistance >= -10 && coastDistance <= 24 && terrainHeight <= this.waterLevel + 8;
    }
    getSandDepth(coastDistance, terrainHeight) {
        if (!this.isSandBand(coastDistance, terrainHeight))
            return 0;
        if (coastDistance <= 4)
            return 4;
        if (coastDistance <= 12)
            return 3;
        return 2;
    }
    getTerrainHeight(x, z) {
        const coastDistance = this.getCoastDistance(x, z);
        const duneNoise = this.terrainNoise.get(x / 42, 0.31, z / 42) * 4.5;
        const rippleNoise = this.terrainNoise.get(x / 14, 0.67, z / 14) * 0.8;
        if (coastDistance <= 0) {
            return this.waterLevel - 5 + coastDistance * 0.14 + duneNoise * 0.35;
        }
        const shoreLift = Math.min(10, coastDistance * this.inlandRise);
        const duneLift = Math.max(0, this.terrainNoise.get(x / 28, 0.9, z / 28) * 5);
        return this.waterLevel - 1 + shoreLift + duneNoise + duneLift + rippleNoise;
    }
    async generate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        const maxY = sy + sectorHeight;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                const coastDistance = this.getCoastDistance(x, z);
                const terrainHeight = Math.floor(this.getTerrainHeight(x, z));
                const sandDepth = this.getSandDepth(coastDistance, terrainHeight);
                for (let y = sy; y < maxY; y++) {
                    if (y <= terrainHeight) {
                        const depthFromSurface = terrainHeight - y;
                        const surfaceVoxel = depthFromSurface <= sandDepth ? this.voxels.sand : this.voxels.stone;
                        brush.setId(surfaceVoxel).setXYZ(x, y, z).paint();
                        continue;
                    }
                    if (y <= this.waterLevel && terrainHeight < this.waterLevel) {
                        brush
                            .setId(this.voxels.water)
                            .setLevel(7)
                            .setXYZ(x, y, z)
                            .paint()
                            .setLevel(0);
                    }
                }
            }
        }
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        const cursor = brush.dataCursor;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                const coastDistance = this.getCoastDistance(x, z);
                for (let y = sy; y < sy + sectorHeight; y++) {
                    const voxel = cursor.getVoxel(x, y, z);
                    if (!voxel)
                        continue;
                    const above = cursor.getVoxel(x, y + 1, z);
                    if (!above?.isAir())
                        continue;
                    if (voxel.getStringId() === this.voxels.sand) {
                        const duneGrassNoise = this.terrainNoise.get(x / 11, 1.7, z / 11);
                        const rockNoise = this.rockNoise.get(x / 8, 0.27, z / 8);
                        if (y >= this.waterLevel + 3 &&
                            coastDistance >= 8 &&
                            coastDistance <= 22 &&
                            duneGrassNoise > 0.58) {
                            brush.setId(this.voxels.grass).setXYZ(x, y + 1, z).paint();
                            continue;
                        }
                        if (y >= this.waterLevel - 1 &&
                            y <= this.waterLevel + 3 &&
                            coastDistance >= -2 &&
                            coastDistance <= 14 &&
                            rockNoise > 0.68) {
                            brush.setId(this.voxels.stone).setXYZ(x, y + 1, z).paint();
                            const east = cursor.getVoxel(x + 1, y + 1, z);
                            const south = cursor.getVoxel(x, y + 1, z + 1);
                            const top = cursor.getVoxel(x, y + 2, z);
                            if (east?.isAir() && rockNoise > 0.78) {
                                brush.setId(this.voxels.stone).setXYZ(x + 1, y + 1, z).paint();
                            }
                            if (south?.isAir() && rockNoise > 0.82) {
                                brush.setId(this.voxels.stone).setXYZ(x, y + 1, z + 1).paint();
                            }
                            if (top?.isAir() && rockNoise > 0.88) {
                                brush.setId(this.voxels.stone).setXYZ(x, y + 2, z).paint();
                            }
                        }
                        continue;
                    }
                    if (voxel.getStringId() !== this.voxels.stone)
                        continue;
                    if (y >= this.waterLevel + 4) {
                        voxel.setId(this.grassDreamStone);
                        const grassChance = this.terrainNoise.get(x / 9, 1.2, z / 9);
                        if (grassChance > 0.58) {
                            brush.setId(this.voxels.grass).setXYZ(x, y + 1, z).paint();
                        }
                        continue;
                    }
                    if (y >= this.waterLevel + 1) {
                        const dampBand = this.terrainNoise.get(x / 18, 1.8, z / 18);
                        if (dampBand > 0.74) {
                            brush.setId(this.voxels.grass).setXYZ(x, y + 1, z).paint();
                        }
                    }
                }
            }
        }
        this.placeMaterialShowcaseStructures(sx, sy, sz, brush);
        this.placeShowcaseStructures(sx, sy, sz, brush);
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/Classic.ts"
/*!*************************************************!*\
  !*** ./src/Contexts/Generator/Types/Classic.ts ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Classic: () => (/* binding */ Classic)
/* harmony export */ });
/* harmony import */ var _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./RNG/WorldSpaceRandom */ "./src/Contexts/Generator/Types/RNG/WorldSpaceRandom.ts");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");



class Classic {
    indexed = new _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_0__.WorldSpaceRandom(123213);
    paintVoxels = {
        stone: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({ id: "dve_dream_stone" }),
        dirt: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({ id: "dve_dirt" }),
        sand: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({ id: "dve_sand" }),
        lamp: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({ id: "dve_dream_lamp" }),
        ether: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({ id: "dve_liquid_dream_ether" }),
        etherFull: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({
            id: "dve_liquid_dream_ether",
            level: 7,
        }),
        pillar: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({ id: "dve_dream_stone_pillar" }),
        grass: _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Create({ id: "dve_dream_grass" }),
    };
    voxels = {};
    grassDreamStone;
    init() {
        for (const key in this.paintVoxels) {
            this.voxels[key] = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(this.paintVoxels[key]);
        }
        this.grassDreamStone = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Populate({
            id: "dve_dream_stone",
            modString: "grassy=true",
        }))[0];
    }
    placeMaterialShowcaseCompact(brush, anchorX, anchorZ) {
        const baseY = this.minY + 20;
        const cellSize = 12;
        const gap = 4;
        const pedestalHeight = 6;
        const halfSpan = cellSize + gap / 2;
        const cells = [
            { x: anchorX - halfSpan - cellSize / 2, z: anchorZ - halfSpan - cellSize / 2, raw: this.voxels.dirt, top: this.voxels.stone, tuft: true },
            { x: anchorX + gap / 2, z: anchorZ - halfSpan - cellSize / 2, raw: this.voxels.dirt, top: this.voxels.sand, tuft: false },
            { x: anchorX - halfSpan - cellSize / 2, z: anchorZ + gap / 2, raw: this.voxels.sand, top: this.voxels.sand, tuft: false },
            { x: anchorX + gap / 2, z: anchorZ + gap / 2, raw: this.voxels.stone, top: this.voxels.stone, tuft: false },
        ];
        for (const cell of cells) {
            for (let dx = 0; dx < cellSize; dx++) {
                for (let dz = 0; dz < cellSize; dz++) {
                    const x = cell.x + dx;
                    const z = cell.z + dz;
                    const isEdge = dx === 0 ||
                        dz === 0 ||
                        dx === cellSize - 1 ||
                        dz === cellSize - 1;
                    brush.setXYZ(x, baseY - 2, z).paintRaw(this.voxels.stone);
                    for (let dy = baseY - 1; dy < baseY + pedestalHeight - 1; dy++) {
                        brush.setXYZ(x, dy, z).paintRaw(isEdge ? this.voxels.stone : cell.raw);
                    }
                    brush.setXYZ(x, baseY + pedestalHeight - 1, z).paintRaw(cell.top);
                    if (!isEdge && dx > 1 && dz > 1 && dx < cellSize - 2 && dz < cellSize - 2) {
                        brush.setXYZ(x, baseY + pedestalHeight, z).paintRaw(cell.top);
                    }
                }
            }
            if (cell.tuft) {
                for (let dx = 3; dx <= cellSize - 4; dx += 3) {
                    for (let dz = 3; dz <= cellSize - 4; dz += 3) {
                        brush
                            .setXYZ(cell.x + dx, baseY + pedestalHeight + 1, cell.z + dz)
                            .paintRaw(this.voxels.grass);
                    }
                }
            }
        }
        for (let dy = 0; dy < pedestalHeight + 1; dy++) {
            brush.setXYZ(anchorX, baseY + dy, anchorZ).paintRaw(this.voxels.pillar);
        }
        brush.setXYZ(anchorX, baseY + pedestalHeight + 1, anchorZ).paintRaw(this.voxels.lamp);
        brush.setXYZ(anchorX - 14, baseY + pedestalHeight, anchorZ - 14).paintRaw(this.voxels.lamp);
        brush.setXYZ(anchorX + 14, baseY + pedestalHeight, anchorZ - 14).paintRaw(this.voxels.lamp);
        brush.setXYZ(anchorX - 14, baseY + pedestalHeight, anchorZ + 14).paintRaw(this.voxels.lamp);
        brush.setXYZ(anchorX + 14, baseY + pedestalHeight, anchorZ + 14).paintRaw(this.voxels.lamp);
    }
    minY = 60;
    generateCrazyChunk(chunkX, chunkZ, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        for (let x = chunkX; x < sectorWidth + chunkX; x++) {
            for (let z = chunkZ; z < sectorDepth + chunkZ; z++) {
                for (let y = 0; y < sectorHeight; y++) {
                    if (y < Math.floor(Math.random() * this.minY)) {
                        brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                        if (Math.random() > 0.8) {
                            brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                        }
                    }
                }
            }
        }
    }
    generateSpikeChunk(chunkX, chunkZ, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        let rx = 0;
        for (let x = chunkX; x < sectorWidth + chunkX; x++) {
            let rz = 0;
            for (let z = chunkZ; z < sectorDepth + chunkZ; z++) {
                for (let y = 0; y < 200; y++) {
                    brush.setXYZ(x, y, z);
                    if (rx == 0 || rz == 0 || rx == 15 || rz == 15) {
                        if (y == this.minY ||
                            y == this.minY + 28 ||
                            y == this.minY + 54 ||
                            y == this.minY + 56 ||
                            y == this.minY + 86) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (rx == 0 || rz == 0 || rx == 15 || rz == 15) {
                        if (y == this.minY + 1 ||
                            y == this.minY + 26 ||
                            y == this.minY + 30 ||
                            y == this.minY + 52 ||
                            y == this.minY + 58 ||
                            y == this.minY + 84 ||
                            y == this.minY + 88) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (rx == 1 || rz == 1 || rx == 14 || rz == 14) {
                        if (y == this.minY + 2 ||
                            y == this.minY + 24 ||
                            y == this.minY + 32 ||
                            y == this.minY + 52 ||
                            y == this.minY + 60 ||
                            y == this.minY + 82 ||
                            y == this.minY + 86 ||
                            y == this.minY + 90) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (rx == 2 || rz == 2 || rx == 13 || rz == 13) {
                        if (y == this.minY + 4 ||
                            y == this.minY + 22 ||
                            y == this.minY + 34 ||
                            y == this.minY + 50 ||
                            y == this.minY + 62 ||
                            y == this.minY + 80 ||
                            y == this.minY + 88 ||
                            y == this.minY + 92) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (rx == 3 || rz == 3 || rx == 12 || rz == 12) {
                        if (y == this.minY + 6 ||
                            y == this.minY + 20 ||
                            y == this.minY + 36 ||
                            y == this.minY + 48 ||
                            y == this.minY + 64 ||
                            y == this.minY + 78 ||
                            y == this.minY + 90 ||
                            y == this.minY + 94) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (rx == 4 || rz == 4 || rx == 11 || rz == 11) {
                        if (y == this.minY + 8 ||
                            y == this.minY + 18 ||
                            y == this.minY + 38 ||
                            y == this.minY + 46 ||
                            y == this.minY + 66 ||
                            y == this.minY + 74 ||
                            y == this.minY + 96) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (rx == 5 || rz == 5 || rx == 10 || rz == 10) {
                        if (y == this.minY + 10 ||
                            y == this.minY + 16 ||
                            y == this.minY + 40 ||
                            y == this.minY + 44 ||
                            y == this.minY + 68 ||
                            y == this.minY + 72 ||
                            y == this.minY + 98) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (rx == 6 || rz == 6 || rx == 9 || rz == 9) {
                        if (y == this.minY + 12 ||
                            y == this.minY + 14 ||
                            y == this.minY + 42 ||
                            y == this.minY + 70 ||
                            this.minY + 100) {
                            brush.paintRaw(this.voxels.pillar);
                        }
                    }
                    if (y < this.minY) {
                        brush.paintRaw(this.voxels.pillar);
                    }
                }
                rz++;
            }
            rx++;
        }
    }
    generatePondChunk(chunkX, chunkZ, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        for (let x = chunkX; x < sectorWidth + chunkX; x++) {
            for (let z = chunkZ; z < sectorDepth + chunkZ; z++) {
                for (let y = 0; y < sectorHeight; y++) {
                    brush.setXYZ(x, y, z);
                    if (y < this.minY - 6) {
                        brush.paintRaw(this.voxels.stone);
                    }
                    if (y >= this.minY - 6 && y <= this.minY) {
                        brush.paintRaw(this.voxels.etherFull);
                    }
                    if (y == this.minY + 1)
                        break;
                }
            }
        }
        return true;
    }
    generateHoleChunk(chunkX, chunkZ, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        let rx = 0;
        for (let x = chunkX; x < sectorWidth + chunkX; x++) {
            let rz = 0;
            for (let z = chunkZ; z < sectorDepth + chunkZ; z++) {
                for (let y = 0; y < sectorHeight; y++) {
                    if (rx == 0 || rz == 0 || rx == 15 || rz == 15) {
                        if (y > this.minY)
                            break;
                        if (y == this.minY) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                            if (Math.random() > 0.8) {
                                brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                            }
                        }
                    }
                    if (rx == 1 || rz == 1 || rx == 14 || rz == 14) {
                        if (y == this.minY - 1) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                            if (Math.random() > 0.8) {
                                brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                            }
                        }
                    }
                    if (rx == 2 || rz == 2 || rx == 13 || rz == 13) {
                        if (y == this.minY - 2) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                            if (Math.random() > 0.8) {
                                brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                            }
                        }
                    }
                    if (rx == 3 || rz == 3 || rx == 12 || rz == 12) {
                        if (y == this.minY - 3) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                            if (Math.random() > 0.8) {
                                brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                            }
                        }
                    }
                    if (rx == 4 || rz == 4 || rx == 11 || rz == 11) {
                        if (y == this.minY - 4) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                            if (Math.random() > 0.8) {
                                brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                            }
                        }
                    }
                    if (rx == 5 || rz == 5 || rx == 10 || rz == 10) {
                        if (y == this.minY - 5) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                            if (Math.random() > 0.8) {
                                brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                            }
                        }
                    }
                    if (rx == 6 || rz == 6 || rx == 9 || rz == 9) {
                        if (y == this.minY - 6) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                            if (Math.random() > 0.8) {
                                brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                            }
                        }
                    }
                    if (y < this.minY - 7) {
                        brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                        if (Math.random() > 0.8) {
                            brush.setXYZ(x, y + 1, z).paintRaw(this.voxels.grass);
                        }
                    }
                }
                rz++;
            }
            rx++;
        }
    }
    generateNormalChunk(chunkX, chunkZ, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        for (let x = chunkX; x < sectorWidth + chunkX; x++) {
            for (let z = chunkZ; z < sectorDepth + chunkZ; z++) {
                for (let y = 0; y < sectorHeight; y++) {
                    if (y > this.minY + 1)
                        break;
                    if (y <= this.minY) {
                        brush.setXYZ(x, y, z).paintRaw(this.voxels.stone);
                    }
                    if (y == this.minY + 1) {
                        if (Math.random() > 0.8) {
                            brush.setXYZ(x, y, z).paintRaw(this.voxels.grass);
                        }
                    }
                }
            }
        }
    }
    async generate(sx, sy, sz, brush) {
        let toss = Math.random();
        let spiked = false;
        let crazy = false;
        let hole = false;
        let pond = false;
        if (toss < 0.2) {
            crazy = true;
        }
        if (toss > 0.2 && toss < 0.3) {
            spiked = true;
        }
        if (toss > 0.3 && toss < 0.6) {
            hole = true;
        }
        if (toss > 0.8) {
            pond = true;
        }
        if (crazy) {
            this.generateCrazyChunk(sx, sz, brush);
            return;
        }
        if (hole) {
            this.generateHoleChunk(sx, sz, brush);
            return;
        }
        if (spiked) {
            this.generateSpikeChunk(sx, sz, brush);
            return;
        }
        if (pond) {
            this.generatePondChunk(sx, sz, brush);
            return;
        }
        this.generateNormalChunk(sx, sz, brush);
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        const cursor = brush.dataCursor;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                for (let y = sy; y < sy + sectorHeight; y++) {
                    const voxel = cursor.getVoxel(x, y, z);
                    if (voxel && voxel.getStringId() == "dve_dream_stone") {
                        const nVoxel = cursor.getVoxel(x, y + 1, z);
                        if (nVoxel?.isAir() || nVoxel?.getStringId() == "dve_dream_grass") {
                            cursor.getVoxel(x, y, z).setId(this.grassDreamStone);
                        }
                    }
                }
            }
        }
        const maxX = sx + sectorWidth - 1;
        const maxZ = sz + sectorDepth - 1;
        const anchorX = 24;
        const anchorZ = 24;
        if (anchorX >= sx - 6 &&
            anchorX <= maxX + 6 &&
            anchorZ >= sz - 6 &&
            anchorZ <= maxZ + 6) {
            this.placeMaterialShowcaseCompact(brush, anchorX, anchorZ);
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/DreadAndDreamWorld.ts"
/*!************************************************************!*\
  !*** ./src/Contexts/Generator/Types/DreadAndDreamWorld.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DreadAndDreamWorld: () => (/* binding */ DreadAndDreamWorld)
/* harmony export */ });
/* harmony import */ var _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./RNG/WorldSpaceRandom */ "./src/Contexts/Generator/Types/RNG/WorldSpaceRandom.ts");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/rng/perlin/index */ "../../libs/amodx/rng/dist/perlin/index.js");
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");





const perlin = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__.PerlinNoise3d();
const perlin2 = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__.PerlinNoise3d();
const bioneNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__.PerlinNoise3d();
perlin.noiseSeed(12341234);
perlin2.noiseSeed(989989989);
bioneNoise.noiseSeed(59695022384);
const biomeOffset = _amodx_math__WEBPACK_IMPORTED_MODULE_3__.Vector2Like.Create(-20_000, 3_000);
const dreamBiomeVoxels = {
    stone: "dve_dream_stone",
    grass: "dve_dream_grass",
    water: "dve_liquid_dream_ether",
};
const dreadBiomeVoxels = {
    stone: "dve_dread_stone",
    grass: "dve_dread_grass",
    water: "dve_liquid_dread_ether",
};
const pillarBiome = {
    stone: "dve_dread_stone_pillar",
    grass: "dve_dread_stone_pillar",
    water: "dve_dread_stone_pillar",
};
const waveLength = 100;
const xOffSet = 1_000;
const zOffSet = 1_000;
class DreadAndDreamWorld {
    indexed = new _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_0__.WorldSpaceRandom(123213);
    grassDreamStone;
    grassDreadStone;
    init() {
        this.grassDreamStone = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Populate({
            id: "dve_dream_stone",
            modString: "grassy=true",
        }))[0];
        this.grassDreadStone = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Populate({
            id: "dve_dread_stone",
            modString: "grassy=true",
        }))[0];
    }
    generateTree(brush, x, y, z) {
        brush.setId("dve_dream_log");
        const voxel = brush.dataCursor.getVoxel(x, y - 1, z);
        if (!voxel || !voxel.isRenderable())
            return;
        let height = (30 * Math.random()) >> 0;
        height < 5 ? (height += 5) : true;
        for (let i = 0; i < height; i++) {
            brush.setXYZ(x, y + i, z).paint();
        }
        let k = 5;
        for (let iy = height - 4; iy <= height + 1; iy++) {
            this.generateCircle(brush, "dve_dream_leaves", x, iy + y, z, k, true, true);
            k--;
        }
        brush
            .setId("dve_dream_leaves")
            .setXYZ(x, y + height, z)
            .paint();
    }
    generateSpike(brush, xp, minY, zp) {
        brush.setId("dve_dread_stone_pillar");
        let rx = 0;
        for (let x = xp; x < 16 + xp; x++) {
            let rz = 0;
            for (let z = zp; z < 16 + zp; z++) {
                for (let y = 0; y < +200; y++) {
                    brush.setXYZ(x, y, z);
                    const voxel = brush.dataCursor.getVoxel(x, y, z);
                    if (voxel && voxel.isRenderable())
                        return;
                    if (rx == 0 || rz == 0 || rx == 15 || rz == 15) {
                        if (y == minY ||
                            y == minY + 28 ||
                            y == minY + 54 ||
                            y == minY + 56 ||
                            y == minY + 86) {
                            brush.paint();
                        }
                    }
                    if (rx == 0 || rz == 0 || rx == 15 || rz == 15) {
                        if (y == minY + 1 ||
                            y == minY + 26 ||
                            y == minY + 30 ||
                            y == minY + 52 ||
                            y == minY + 58 ||
                            y == minY + 84 ||
                            y == minY + 88) {
                            brush.paint();
                        }
                    }
                    if (rx == 1 || rz == 1 || rx == 14 || rz == 14) {
                        if (y == minY + 2 ||
                            y == minY + 24 ||
                            y == minY + 32 ||
                            y == minY + 52 ||
                            y == minY + 60 ||
                            y == minY + 82 ||
                            y == minY + 86 ||
                            y == minY + 90) {
                            brush.paint();
                        }
                    }
                    if (rx == 2 || rz == 2 || rx == 13 || rz == 13) {
                        if (y == minY + 4 ||
                            y == minY + 22 ||
                            y == minY + 34 ||
                            y == minY + 50 ||
                            y == minY + 62 ||
                            y == minY + 80 ||
                            y == minY + 88 ||
                            y == minY + 92) {
                            brush.paint();
                        }
                    }
                    if (rx == 3 || rz == 3 || rx == 12 || rz == 12) {
                        if (y == minY + 6 ||
                            y == minY + 20 ||
                            y == minY + 36 ||
                            y == minY + 48 ||
                            y == minY + 64 ||
                            y == minY + 78 ||
                            y == minY + 90 ||
                            y == minY + 94) {
                            brush.paint();
                        }
                    }
                    if (rx == 4 || rz == 4 || rx == 11 || rz == 11) {
                        if (y == minY + 8 ||
                            y == minY + 18 ||
                            y == minY + 38 ||
                            y == minY + 46 ||
                            y == minY + 66 ||
                            y == minY + 74 ||
                            y == minY + 96) {
                            brush.paint();
                        }
                    }
                    if (rx == 5 || rz == 5 || rx == 10 || rz == 10) {
                        if (y == minY + 10 ||
                            y == minY + 16 ||
                            y == minY + 40 ||
                            y == minY + 44 ||
                            y == minY + 68 ||
                            y == minY + 72 ||
                            y == minY + 98) {
                            brush.paint();
                        }
                    }
                    if (rx == 6 || rz == 6 || rx == 9 || rz == 9) {
                        if (y == minY + 12 ||
                            y == minY + 14 ||
                            y == minY + 42 ||
                            y == minY + 70 ||
                            minY + 100) {
                            brush.paint();
                        }
                    }
                    if (y < minY) {
                        brush.paint();
                    }
                }
                rz++;
            }
            rx++;
        }
    }
    generateCircle(brush, vox, x, y, z, radius, skipCenter = false, noDestory = false) {
        let rx = x - radius;
        let rz = z - radius;
        brush.setId(vox);
        for (let ix = rx; ix <= x + radius; ix++) {
            for (let iz = rz; iz <= z + radius; iz++) {
                if (skipCenter) {
                    if (ix == x && iz == z)
                        continue;
                }
                if (noDestory) {
                    const voxel = brush.dataCursor.getVoxel(ix, y, iz);
                    if (voxel && voxel.isRenderable())
                        return;
                }
                if ((0,_amodx_math__WEBPACK_IMPORTED_MODULE_3__.Distance2D)(ix, x, iz, z) < radius) {
                    brush.setXYZ(ix, y, iz).paint();
                }
            }
        }
    }
    async generate(sx, sy, sz, brush) {
        let madeSpke = false;
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y;
        for (let x = sx; x < sectorWidth + sx; x++) {
            for (let z = sz; z < sectorDepth + sz; z++) {
                const bn = bioneNoise.get((x + biomeOffset.x - 4_000) / 200, 0, (z + biomeOffset.y + zOffSet) / 200);
                let biome = "dream";
                let voxels = dreamBiomeVoxels;
                if (bn > 0.3) {
                    biome = "dread";
                    voxels = dreadBiomeVoxels;
                }
                if (bn > 0.5) {
                    biome = "pillar";
                    voxels = pillarBiome;
                }
                if (bn > 0.7) {
                    biome = "dream";
                    voxels = dreamBiomeVoxels;
                }
                if (bn == 0.5) {
                    biome = "pillar-mix";
                    if (Math.random() > 0.6) {
                        voxels = pillarBiome;
                    }
                    else {
                        voxels = dreadBiomeVoxels;
                    }
                }
                for (let y = 0; y < sectorHeight; y++) {
                    if (y == 0) {
                        brush.setId(voxels.stone);
                        brush.setXYZ(x, y, z).paint();
                        continue;
                    }
                    let wl = waveLength;
                    if (biome == "dread") {
                        wl = 40;
                    }
                    if (biome == "pillar") {
                        wl = 20;
                    }
                    if (biome == "pillar-mix") {
                        wl = 30;
                    }
                    const height = (perlin.get((x + xOffSet) / wl, y / wl, (z + zOffSet) / wl) *
                        120) >>>
                        0;
                    const carve = perlin2.get((x + xOffSet) / 30, y / 30, (z + zOffSet) / 50) * 0.9;
                    if (y == height - 1 && !(carve > 0.5 && carve < 0.6)) {
                        let flip = Math.random();
                        if (flip > 0.96) {
                            if (biome == "dream") {
                                this.generateTree(brush, x, y, z);
                                continue;
                            }
                        }
                        if (flip > 0.99 && y > 50) {
                            let flip2 = Math.random();
                            if (flip2 > 0.99) {
                                if (biome == "dread" && !madeSpke) {
                                    madeSpke = true;
                                    this.generateSpike(brush, x, y, z);
                                }
                            }
                        }
                    }
                    if (y < height && !(carve > 0.5 && carve < 0.6)) {
                        brush.setId(voxels.stone);
                        brush.setXYZ(x, y, z).paint();
                        let flip = Math.random();
                        if (flip > 0.92) {
                            brush.setId(voxels.grass);
                            brush.setXYZ(x, y + 1, z).paint();
                        }
                    }
                    else {
                        if (y <= 30) {
                            brush
                                .setId(voxels.water)
                                .setLevel(7)
                                .setXYZ(x, y, z)
                                .paint()
                                .setLevel(0);
                            continue;
                        }
                    }
                }
            }
        }
        brush.stop();
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_4__.WorldSpaces.sector.bounds.y;
        const cursor = brush.dataCursor;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                for (let y = sy; y < sy + sectorHeight; y++) {
                    const voxel = cursor.getVoxel(x, y, z);
                    if (voxel && voxel.getStringId() == "dve_dream_stone") {
                        const nVoxel = cursor.getVoxel(x, y + 1, z);
                        if (nVoxel?.isAir() || nVoxel?.getStringId() == "dve_dream_grass") {
                            cursor.getVoxel(x, y, z).setId(this.grassDreamStone);
                        }
                    }
                    if (voxel && voxel.getStringId() == "dve_dread_stone") {
                        const nVoxel = cursor.getVoxel(x, y + 1, z);
                        if (nVoxel?.isAir() || nVoxel?.getStringId() == "dve_dread_grass") {
                            cursor.getVoxel(x, y, z).setId(this.grassDreadStone);
                        }
                    }
                }
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/DreadEther.ts"
/*!****************************************************!*\
  !*** ./src/Contexts/Generator/Types/DreadEther.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DreadEther: () => (/* binding */ DreadEther)
/* harmony export */ });
/* harmony import */ var _Functions_GenereateSpikePond__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Functions/GenereateSpikePond */ "./src/Contexts/Generator/Types/Functions/GenereateSpikePond.ts");
/* harmony import */ var _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./RNG/WorldSpaceRandom */ "./src/Contexts/Generator/Types/RNG/WorldSpaceRandom.ts");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");




class DreadEther {
    indexed = new _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_1__.WorldSpaceRandom(123213);
    voxels = {
        stone: "dve_dread_stone",
        lamp: "dve_dread_lamp",
        ether: "dve_liquid_dread_ether",
        pillar: "dve_dread_stone_pillar",
        grass: "dve_dread_grass",
    };
    grassDreamStone;
    init() {
        this.grassDreamStone = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__.PaintVoxelData.Populate({
            id: "dve_dread_stone",
            modString: "grassy=true",
        }))[0];
    }
    async generate(sx, sy, sz, brush) {
        const voxels = this.voxels;
        this.indexed.setXYZ(sx, sy, sz);
        const chunkTypeFile = this.indexed.random();
        if (chunkTypeFile < 0.5) {
            return (0,_Functions_GenereateSpikePond__WEBPACK_IMPORTED_MODULE_0__.GenereateSpikePond)(brush, voxels.ether, voxels.pillar, voxels.lamp, sx, sy, sz, 2);
        }
        return (0,_Functions_GenereateSpikePond__WEBPACK_IMPORTED_MODULE_0__.GenerateCappedSpikePond)(brush, voxels.ether, voxels.pillar, voxels.lamp, voxels.stone, voxels.grass, sx, sy, sz);
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.y;
        const cursor = brush.dataCursor;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                for (let y = sy; y < sy + sectorHeight; y++) {
                    const voxel = cursor.getVoxel(x, y, z);
                    if (voxel && voxel.getStringId() == this.voxels.stone) {
                        const nVoxel = cursor.getVoxel(x, y + 1, z);
                        if (nVoxel?.isAir() || nVoxel?.getStringId() == this.voxels.grass) {
                            cursor.getVoxel(x, y, z).setId(this.grassDreamStone);
                            if (Math.random() > 0.9) {
                                brush
                                    .setId(this.voxels.grass)
                                    .setXYZ(x, y + 1, z)
                                    .paint();
                            }
                        }
                    }
                }
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/DreamEther.ts"
/*!****************************************************!*\
  !*** ./src/Contexts/Generator/Types/DreamEther.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DreamEther: () => (/* binding */ DreamEther)
/* harmony export */ });
/* harmony import */ var _Functions_GenereateSpikePond__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Functions/GenereateSpikePond */ "./src/Contexts/Generator/Types/Functions/GenereateSpikePond.ts");
/* harmony import */ var _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./RNG/WorldSpaceRandom */ "./src/Contexts/Generator/Types/RNG/WorldSpaceRandom.ts");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");




class DreamEther {
    indexed = new _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_1__.WorldSpaceRandom(123213);
    voxels = {
        stone: "dve_dream_stone",
        lamp: "dve_dream_lamp",
        ether: "dve_liquid_dream_ether",
        pillar: "dve_dream_stone_pillar",
        grass: "dve_dream_grass",
    };
    grassDreamStone;
    init() {
        this.grassDreamStone = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_2__.PaintVoxelData.Populate({
            id: "dve_dream_stone",
            modString: "grassy=true",
        }))[0];
    }
    async generate(sx, sy, sz, brush) {
        const voxels = this.voxels;
        this.indexed.setXYZ(sx, sy, sz);
        const chunkTypeFile = this.indexed.random();
        if (chunkTypeFile < 0.5) {
            return (0,_Functions_GenereateSpikePond__WEBPACK_IMPORTED_MODULE_0__.GenereateSpikePond)(brush, voxels.ether, voxels.pillar, voxels.lamp, sx, sy, sz, 2);
        }
        return (0,_Functions_GenereateSpikePond__WEBPACK_IMPORTED_MODULE_0__.GenerateCappedSpikePond)(brush, voxels.ether, voxels.pillar, voxels.lamp, voxels.stone, voxels.grass, sx, sy, sz);
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_3__.WorldSpaces.sector.bounds.y;
        const cursor = brush.dataCursor;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                for (let y = sy; y < sy + sectorHeight; y++) {
                    const voxel = cursor.getVoxel(x, y, z);
                    if (voxel && voxel.getStringId() == this.voxels.stone) {
                        const nVoxel = cursor.getVoxel(x, y + 1, z);
                        if (nVoxel?.isAir() || nVoxel?.getStringId() == this.voxels.grass) {
                            cursor.getVoxel(x, y, z).setId(this.grassDreamStone);
                            if (Math.random() > 0.9) {
                                brush
                                    .setId(this.voxels.grass)
                                    .setXYZ(x, y + 1, z)
                                    .paint();
                            }
                        }
                    }
                }
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/EditorSandbox.ts"
/*!*******************************************************!*\
  !*** ./src/Contexts/Generator/Types/EditorSandbox.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EditorSandbox: () => (/* binding */ EditorSandbox)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @amodx/rng/perlin/index */ "../../libs/amodx/rng/dist/perlin/index.js");



// ── Island geometry parameters ──────────────────────────────────────────
const CX = 0;
const CZ = 0;
const ISLAND_RADIUS = 30;
const WATER_LEVEL = 20;
const PEAK_HEIGHT = 14;
const BEACH_WIDTH = 5;
const DIRT_DEPTH = 3;
// ── Hydrology features (world-space coordinates) ────────────────────────
// Elevated reservoir on the hilltop — initial water source
const RESERVOIR = {
    minX: -6, maxX: 6, minZ: -6, maxZ: 6,
    floorY: 28, wallHeight: 4,
};
// Sloped channel from reservoir down toward the retention pool
const CHANNEL = {
    minX: -1, maxX: 1, minZ: 7, maxZ: 22,
    floorY: 26, depth: 2,
};
// Mid-level retention pool where water collects before draining
const POOL = {
    minX: -5, maxX: 5, minZ: 16, maxZ: 24,
    floorY: 22, depth: 3,
};
// Drain from pool toward the ocean
const DRAIN = {
    minX: -1, maxX: 1, minZ: 24, maxZ: 32,
    floorY: 20, depth: 2,
};
class EditorSandbox {
    stone = "dve_dream_stone";
    dirt = "dve_dirt";
    sand = "dve_sand";
    water = "dve_liquid_dream_ether";
    grassyStoneRaw;
    shapeNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__.PerlinNoise3d();
    heightNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__.PerlinNoise3d();
    bumpNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_2__.PerlinNoise3d();
    init() {
        this.grassyStoneRaw = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_0__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_0__.PaintVoxelData.Populate({
            id: this.stone,
            modString: "grassy=true",
        }));
        this.shapeNoise.noiseSeed(55123);
        this.heightNoise.noiseSeed(88712);
        this.bumpNoise.noiseSeed(33401);
    }
    // ── Island shape helpers ────────────────────────────────────────────────
    getRadius(x, z) {
        const n1 = this.shapeNoise.get(x / 50, 0.5, z / 50) * 8;
        const n2 = this.shapeNoise.get(x / 18, 1.3, z / 18) * 3;
        return ISLAND_RADIUS + n1 + n2;
    }
    getShoreDistance(x, z) {
        const dx = x - CX;
        const dz = z - CZ;
        return this.getRadius(x, z) - Math.sqrt(dx * dx + dz * dz);
    }
    getTerrainHeight(x, z) {
        const dx = x - CX;
        const dz = z - CZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        const radius = this.getRadius(x, z);
        const shoreDistance = radius - dist;
        // Normalized 0→1 from shore→center
        const t = Math.max(0, Math.min(1, shoreDistance / radius));
        // Quintic smooth bell for dome shape
        const bell = t * t * t * (t * (t * 6 - 15) + 10);
        const detail = this.heightNoise.get(x / 30, 0.4, z / 30) * 4 * bell;
        const bump = this.bumpNoise.get(x / 8, 2.0, z / 8) * 0.8;
        // Coastal smoothstep blending
        const coastT = Math.max(0, Math.min(1, (shoreDistance + 10) / 18));
        const coastBlend = coastT * coastT * (3 - 2 * coastT);
        const oceanFloor = WATER_LEVEL -
            5 +
            Math.max(-12, Math.min(0, shoreDistance)) * 0.4 +
            this.bumpNoise.get(x / 14, 4.1, z / 14) * 0.8;
        const inland = WATER_LEVEL - 1 + bell * PEAK_HEIGHT + detail + bump;
        return oceanFloor * (1 - coastBlend) + inland * coastBlend;
    }
    // ── Hydrology feature carving ──────────────────────────────────────────
    isInsideReservoir(x, y, z) {
        const r = RESERVOIR;
        if (x < r.minX || x > r.maxX || z < r.minZ || z > r.maxZ)
            return false;
        const isWall = x === r.minX || x === r.maxX || z === r.minZ || z === r.maxZ;
        if (isWall)
            return y > r.floorY + r.wallHeight;
        return y > r.floorY;
    }
    isInsideChannel(x, y, z) {
        const c = CHANNEL;
        if (x < c.minX || x > c.maxX || z < c.minZ || z > c.maxZ)
            return false;
        const progress = (z - c.minZ) / (c.maxZ - c.minZ);
        const floorAtZ = c.floorY - progress * (c.floorY - POOL.floorY);
        return y > floorAtZ && y <= floorAtZ + c.depth;
    }
    isInsidePool(x, y, z) {
        const p = POOL;
        if (x < p.minX || x > p.maxX || z < p.minZ || z > p.maxZ)
            return false;
        const isWall = x === p.minX || x === p.maxX || z === p.minZ || z === p.maxZ;
        if (isWall)
            return y > p.floorY + p.depth;
        return y > p.floorY;
    }
    isInsideDrain(x, y, z) {
        const d = DRAIN;
        if (x < d.minX || x > d.maxX || z < d.minZ || z > d.maxZ)
            return false;
        return y > d.floorY && y <= d.floorY + d.depth;
    }
    isCarved(x, y, z) {
        return (this.isInsideReservoir(x, y, z) ||
            this.isInsideChannel(x, y, z) ||
            this.isInsidePool(x, y, z) ||
            this.isInsideDrain(x, y, z));
    }
    shouldFillCarvedWater(x, y, z) {
        // Seed the reservoir with 2 layers of water
        return (x >= RESERVOIR.minX + 1 &&
            x <= RESERVOIR.maxX - 1 &&
            z >= RESERVOIR.minZ + 1 &&
            z <= RESERVOIR.maxZ - 1 &&
            y > RESERVOIR.floorY &&
            y <= RESERVOIR.floorY + 2);
    }
    // ── Generation ─────────────────────────────────────────────────────────
    async generate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y;
        const maxY = sy + sectorHeight;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                const terrainH = this.getTerrainHeight(x, z);
                const tFloor = Math.floor(terrainH);
                const shoreDistance = this.getShoreDistance(x, z);
                const beachZone = shoreDistance > 0 && shoreDistance < BEACH_WIDTH;
                const isLand = shoreDistance > 0;
                for (let y = sy; y < maxY; y++) {
                    // Carved hydrology features
                    if (isLand && this.isCarved(x, y, z)) {
                        if (this.shouldFillCarvedWater(x, y, z)) {
                            brush
                                .setXYZ(x, y, z)
                                .setId(this.water)
                                .setLevel(7)
                                .setLevelState(1)
                                .paint()
                                .setLevel(0)
                                .setLevelState(0);
                        }
                        continue;
                    }
                    if (y <= tFloor && (isLand || y <= WATER_LEVEL - 3)) {
                        // Solid terrain
                        const depthFromSurface = tFloor - y;
                        if (beachZone) {
                            brush.setXYZ(x, y, z).setId(this.sand).setLevel(0).paint().setLevel(0);
                        }
                        else if (depthFromSurface < DIRT_DEPTH && isLand) {
                            brush.setXYZ(x, y, z).setId(this.dirt).setLevel(0).paint().setLevel(0);
                        }
                        else {
                            brush.setXYZ(x, y, z).setId(this.stone).setLevel(0).paint().setLevel(0);
                        }
                    }
                    else if (y <= WATER_LEVEL && !isLand) {
                        // Ocean water
                        brush
                            .setXYZ(x, y, z)
                            .setId(this.water)
                            .setLevel(7)
                            .setLevelState(1)
                            .paint()
                            .setLevel(0)
                            .setLevelState(0);
                    }
                }
            }
        }
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.z;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                const terrainH = this.getTerrainHeight(x, z);
                const tFloor = Math.floor(terrainH);
                const shoreDistance = this.getShoreDistance(x, z);
                const beachZone = shoreDistance > 0 && shoreDistance < BEACH_WIDTH;
                if (shoreDistance <= 0)
                    continue;
                if (this.isCarved(x, tFloor, z))
                    continue;
                const y = tFloor;
                if (y < sy || y >= sy + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y)
                    continue;
                if (beachZone) {
                    brush.setXYZ(x, y, z).setId(this.sand).setLevel(0).paint().setLevel(0);
                }
                else if (shoreDistance > BEACH_WIDTH + 2) {
                    brush
                        .setXYZ(x, y, z)
                        .setRaw(this.grassyStoneRaw)
                        .setLevel(0)
                        .paint()
                        .setLevel(0);
                }
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/Forest.ts"
/*!************************************************!*\
  !*** ./src/Contexts/Generator/Types/Forest.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Forest: () => (/* binding */ Forest)
/* harmony export */ });
/* harmony import */ var _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./RNG/WorldSpaceRandom */ "./src/Contexts/Generator/Types/RNG/WorldSpaceRandom.ts");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/rng/perlin/index */ "../../libs/amodx/rng/dist/perlin/index.js");
/* harmony import */ var _Functions_Tree__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Functions/Tree */ "./src/Contexts/Generator/Types/Functions/Tree.ts");





class Forest {
    indexed = new _RNG_WorldSpaceRandom__WEBPACK_IMPORTED_MODULE_0__.WorldSpaceRandom(123213);
    voxels = {
        stone: "dve_dream_stone",
        lamp: "dve_dream_lamp",
        ether: "dve_liquid_dream_ether",
        pillar: "dve_dream_stone_pillar",
        grass: "dve_dream_grass",
        log: "dve_dream_log",
        leaves: "dve_dream_leaves",
    };
    grassDreamStone;
    perlin = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_3__.PerlinNoise3d();
    offsets = [1000, 100, 10000];
    init() {
        this.grassDreamStone = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Populate({
            id: "dve_dream_stone",
            modString: "grassy=true",
        }))[0];
        this.perlin.noiseSeed(13129301280);
    }
    maxHeight = 60;
    noiseHeight(x, z) {
        const [xOffSet, yOffSet, zOffSet] = this.offsets;
        const scale = 120;
        return (this.perlin.get((x + xOffSet) / scale, yOffSet / scale, (z + zOffSet) / scale) * this.maxHeight);
    }
    async generate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        for (let x = sx; x < sectorWidth + sx; x++) {
            for (let z = sz; z < sectorDepth + sz; z++) {
                const noiseHeight = this.noiseHeight(x, z);
                for (let y = sy; y < noiseHeight; y++) {
                    if (y == 0) {
                        brush.setId(this.voxels.stone).setXYZ(x, y, z).paint();
                        continue;
                    }
                    brush.setId(this.voxels.stone);
                    brush.setXYZ(x, y, z).paint();
                }
            }
        }
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        let totalTrees = 0;
        const cursor = brush.dataCursor;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                for (let y = 0; y < sectorHeight; y++) {
                    const voxel = cursor.getVoxel(x, y, z);
                    const isAir = voxel?.isAir();
                    if (isAir && y <= 20) {
                        brush.setId(this.voxels.ether).setLevel(7).setXYZ(x, y, z).paint().setLevel(0);
                        continue;
                    }
                    if (voxel && voxel.getStringId() == this.voxels.stone) {
                        const nVoxel = cursor.getVoxel(x, y + 1, z);
                        if (nVoxel?.isAir() || nVoxel?.getStringId() == this.voxels.grass) {
                            cursor.getVoxel(x, y, z).setId(this.grassDreamStone);
                        }
                    }
                    const belowStone = cursor.getVoxel(x, y - 1, z)?.getStringId() == this.voxels.stone;
                    if (isAir && belowStone) {
                        if (Math.random() > 0.6) {
                            brush.setXYZ(x, y, z).setId(this.voxels.grass).paint();
                            continue;
                        }
                        if (Math.random() > 0.95) {
                            let height = (Math.random() * 10) >> 0;
                            let i = 0;
                            while (height--) {
                                brush
                                    .setXYZ(x, y + i, z)
                                    .setId(this.voxels.pillar)
                                    .paint();
                                i++;
                            }
                            brush
                                .setXYZ(x, y + i, z)
                                .setId(this.voxels.lamp)
                                .paint();
                            continue;
                        }
                        if (totalTrees < 4) {
                            if (Math.random() > 0.98) {
                                (0,_Functions_Tree__WEBPACK_IMPORTED_MODULE_4__.GenerateTree)(brush, x, y, z, this.voxels.log, this.voxels.leaves);
                                totalTrees++;
                                continue;
                            }
                        }
                    }
                }
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/Functions/Circle.ts"
/*!**********************************************************!*\
  !*** ./src/Contexts/Generator/Types/Functions/Circle.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenerateCircle: () => (/* binding */ GenerateCircle)
/* harmony export */ });
/* harmony import */ var _amodx_math__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/math */ "../../libs/amodx/math/dist/index.js");

function GenerateCircle(brush, voxel, sx, sy, sz, radius, skipCenter = false, noDestory = false) {
    let rx = sx - radius;
    let rz = sz - radius;
    brush.setId(voxel);
    const dataTool = brush.dataCursor;
    for (let ix = rx; ix <= sx + radius; ix++) {
        for (let iz = rz; iz <= sz + radius; iz++) {
            if (skipCenter) {
                if (ix == sx && iz == sz)
                    continue;
            }
            if (noDestory) {
                const voxel = dataTool.getVoxel(ix, sy, iz);
                if (voxel) {
                    if (voxel.isAir() && voxel.getLevelState() == 1)
                        continue;
                    if (voxel.isRenderable())
                        continue;
                }
            }
            if ((0,_amodx_math__WEBPACK_IMPORTED_MODULE_0__.Distance2D)(ix, sx, iz, sz) < radius) {
                brush.setXYZ(ix, sy, iz).paint();
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/Functions/GenereateSpikePond.ts"
/*!**********************************************************************!*\
  !*** ./src/Contexts/Generator/Types/Functions/GenereateSpikePond.ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenerateCappedSpikePond: () => (/* binding */ GenerateCappedSpikePond),
/* harmony export */   GenereateSpikePond: () => (/* binding */ GenereateSpikePond)
/* harmony export */ });
function GenereateSpikePond(brush, ether, pillar, lamp, chunkX, chunkY, chunkZ, minPillarHeight = 5) {
    let maxY = 30;
    let spaceHeight = (10 + Math.random() * 3) >> 0;
    // let noHole = true;
    for (let x = 0; x < +16; x++) {
        for (let z = 0; z < 16; z++) {
            let spikeHeight = (2 + Math.random() * 4) >> 0;
            let makePillar = Math.random() > 0.98;
            let pillarHeight = (minPillarHeight + Math.random() * 5) >> 0;
            for (let y = 0; y <= maxY + spaceHeight + pillarHeight; y++) {
                let tx = x + chunkX;
                let ty = y + chunkY;
                let tz = z + chunkZ;
                brush.setXYZ(tx, ty, tz);
                if (!makePillar) {
                    if (y <= maxY - spaceHeight + 1) {
                        brush.setId(pillar).paint();
                    }
                    if (y > maxY - spaceHeight && y <= maxY - spaceHeight + spikeHeight) {
                        brush.setId(pillar).paint();
                    }
                    if (y <= maxY && y >= maxY - spaceHeight + spikeHeight) {
                        brush.setId(ether).setLevel(7).paint().setLevel(0);
                    }
                }
                else {
                    if (y < maxY + spaceHeight + pillarHeight) {
                        brush.setId(pillar).paint();
                    }
                    if (y == maxY + spaceHeight + pillarHeight) {
                        brush.setId(lamp).paint();
                    }
                }
            }
        }
    }
}
function GenerateCappedSpikePond(brush, ether, pillar, lamp, stone, grass, chunkX, chunkY, chunkZ) {
    let maxY = (64 + Math.random() * 5) >> 0;
    let pondY = 30;
    let holeMade = false;
    let hole = false;
    let noHole = Math.random() > 0.2;
    let add = Math.random() > 0.5 ? -1 : 1;
    let spaceHeight = (15 + Math.random() * 3 * add) >> 0;
    let lampMax = 5;
    let currentLamp = 0;
    // let noHole = true;
    for (let x = 0; x < +16; x++) {
        for (let z = 0; z < 16; z++) {
            hole = false;
            if (Math.random() > 0.9 && !holeMade && !noHole) {
                hole = true;
                holeMade = true;
            }
            let addLamp = false;
            let flip = Math.random();
            if (flip > 0.5 && flip < 0.55 && currentLamp < lampMax) {
                addLamp = true;
                currentLamp++;
            }
            let makePillar = Math.random() > 0.98;
            let pondPilar = Math.random() > 0.98;
            let pillarLiquid = Math.random() > 0.98;
            let pondPillarSpikeHeight = (2 + Math.random() * 20) >> 0;
            let pondSpikeHeight = (2 + Math.random() * 4) >> 0;
            let spikeHeight = (4 + Math.random() * 6) >> 0;
            for (let y = 0; y < 120; y++) {
                if (y >= maxY - 20 - spaceHeight && y <= maxY + 6 && hole) {
                    continue;
                }
                let tx = x + chunkX;
                let ty = y + chunkY;
                let tz = z + chunkZ;
                brush.setXYZ(tx, ty, tz);
                if (pillarLiquid && y < spikeHeight + maxY + add * spaceHeight) {
                    brush.setId(ether).setLevel(7).paint().setLevel(0);
                    continue;
                }
                if (pondPilar && y <= pondY + pondPillarSpikeHeight) {
                    if (y == pondY + pondPillarSpikeHeight) {
                        brush.setId(lamp).paint();
                    }
                    else {
                        brush.setId(pillar).paint();
                    }
                }
                else {
                    if (y <= 20 + pondSpikeHeight) {
                        brush.setId(pillar).paint();
                    }
                    if (y >= 20 + pondSpikeHeight && y <= pondY) {
                        brush
                            .setId(ether)
                            .setLevel(7)
                            .setLevelState(1)
                            .paint()
                            .setLevel(0)
                            .setLevelState(0);
                    }
                }
                if (y >= maxY + add * spaceHeight - spikeHeight + 5 &&
                    y <= spikeHeight + maxY + add * spaceHeight) {
                    if (x == 0 || z == 0 || x == 15 || z == 15) {
                        if (Math.random() > 0.7) {
                            continue;
                        }
                    }
                    if (y < maxY + spaceHeight) {
                        if (!makePillar) {
                            brush.setId(stone).paint();
                        }
                        else {
                            if (y == maxY + add * spaceHeight - spikeHeight + 5) {
                                brush.setId(lamp).paint();
                            }
                            else {
                                brush.setId(pillar).paint();
                            }
                        }
                    }
                    else {
                        brush.setId(stone).paint();
                    }
                }
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/Functions/Tree.ts"
/*!********************************************************!*\
  !*** ./src/Contexts/Generator/Types/Functions/Tree.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenerateTree: () => (/* binding */ GenerateTree)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_Math_VisitAll__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Math/VisitAll */ "../../packages/vlox/dist/Math/VisitAll.js");
/* harmony import */ var _Circle__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Circle */ "./src/Contexts/Generator/Types/Functions/Circle.ts");


const start = { x: 0, y: 0, z: 0 };
const end = { x: 0, y: 0, z: 0 };
function GenerateTree(brush, sx, sy, sz, logId, leafId) {
    const height = ((Math.random() * 15) >> 0) + 5;
    const rx = ((sx - 2 + Math.random() * 4) >> 0) + 1;
    const rz = ((sz - 2 + Math.random() * 4) >> 0) + 1;
    start.x = sx;
    start.y = sy;
    start.z = sz;
    end.x = rx;
    end.y = sy + height;
    end.z = rz;
    brush.setId(logId);
    let c = 0;
    let canGen = true;
    const dataCursor = brush.dataCursor;
    const voxels = (0,_divinevoxel_vlox_Math_VisitAll__WEBPACK_IMPORTED_MODULE_0__.VisitAll)(start, end, (x, y, z) => {
        c++;
        const voxel = dataCursor.getVoxel(x, y, z);
        if (voxel) {
            if (voxel.getLevelState() > 0) {
                canGen = false;
            }
        }
        if (c > 50) {
            end.x = x;
            end.y = y;
            end.z = z;
            return false;
        }
        return true;
    });
    if (!canGen)
        return false;
    for (let i = 0; i < voxels.length; i += 3) {
        const x = voxels[i];
        const y = voxels[i + 1];
        const z = voxels[i + 2];
        brush.setXYZ(x, y, z).paint();
    }
    let capHeight = ((Math.random() * 5) >> 0) + 1;
    if (capHeight < 4)
        capHeight = 4;
    let i = capHeight;
    let radius = 1;
    while (i--) {
        brush.setId(logId);
        if (i == capHeight - 1) {
            brush.setId(leafId);
        }
        brush.setXYZ(end.x, end.y + i, end.z).paint();
        (0,_Circle__WEBPACK_IMPORTED_MODULE_1__.GenerateCircle)(brush, leafId, end.x, end.y + i, end.z, radius, true, true);
        radius++;
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/HydraulicErosion.ts"
/*!**********************************************************!*\
  !*** ./src/Contexts/Generator/Types/HydraulicErosion.ts ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_EROSION_PARAMS: () => (/* binding */ DEFAULT_EROSION_PARAMS),
/* harmony export */   ErosionMap: () => (/* binding */ ErosionMap),
/* harmony export */   simulateErosion: () => (/* binding */ simulateErosion)
/* harmony export */ });
/**
 * HydraulicErosion — generator-time hydraulic erosion for Island terrain.
 *
 * Operates on a 2D heightmap extracted from the island density field.
 * Simulates virtual water droplets that erode steep slopes and deposit
 * sediment in basins. The output is a 2D delta map that the Island
 * generator applies to voxel `level` values before Surface Nets meshing.
 *
 * All work happens inside the generator thread — no new tasks or threads.
 */
/** Calibrated defaults for a 16×16 sector. */
const DEFAULT_EROSION_PARAMS = {
    dropletsPerSector: 200,
    maxDropletLifetime: 40,
    erosionRate: 0.4,
    depositionRate: 0.35,
    sedimentCapacityFactor: 5.0,
    minSlope: 0.01,
    inertia: 0.3,
    gravity: 6.0,
    evaporationRate: 0.01,
    brushRadius: 3,
    maxDelta: 3.0,
    minHeightFloor: 0,
};
/**
 * Simple seeded LCG for deterministic droplet placement.
 * Keeps erosion reproducible across runs.
 */
class SeededRng {
    state;
    constructor(seed) {
        this.state = seed | 0 || 1;
    }
    /** Returns a float in [0, 1). */
    next() {
        this.state = (this.state * 1664525 + 1013904223) | 0;
        return (this.state >>> 0) / 4294967296;
    }
}
/** Holds a padded 2D heightmap and the erosion delta grid. */
class ErosionMap {
    /** Heights including border padding (width = sectorW + 2*pad). */
    heights;
    /** Accumulated erosion / deposition deltas (same size as heights). */
    deltas;
    /** Padded grid width. */
    width;
    /** Padded grid depth. */
    depth;
    /** Border padding in voxels. */
    pad;
    /** World X of the (0,0) cell in the padded grid. */
    originX;
    /** World Z of the (0,0) cell in the padded grid. */
    originZ;
    constructor(sectorW, sectorD, pad, originX, originZ) {
        this.pad = pad;
        this.width = sectorW + pad * 2;
        this.depth = sectorD + pad * 2;
        this.originX = originX;
        this.originZ = originZ;
        this.heights = new Float32Array(this.width * this.depth);
        this.deltas = new Float32Array(this.width * this.depth);
    }
    idx(lx, lz) {
        return lz * this.width + lx;
    }
    getHeight(lx, lz) {
        return this.heights[this.idx(lx, lz)];
    }
    setHeight(lx, lz, h) {
        this.heights[this.idx(lx, lz)] = h;
    }
    getDelta(lx, lz) {
        return this.deltas[this.idx(lx, lz)];
    }
    addDelta(lx, lz, d) {
        this.deltas[this.idx(lx, lz)] += d;
    }
    /** Bilinear interpolated height at fractional local coords. */
    sampleHeight(fx, fz) {
        const x0 = Math.floor(fx);
        const z0 = Math.floor(fz);
        const x1 = Math.min(x0 + 1, this.width - 1);
        const z1 = Math.min(z0 + 1, this.depth - 1);
        const tx = fx - x0;
        const tz = fz - z0;
        const h00 = this.heights[this.idx(x0, z0)];
        const h10 = this.heights[this.idx(x1, z0)];
        const h01 = this.heights[this.idx(x0, z1)];
        const h11 = this.heights[this.idx(x1, z1)];
        return (h00 * (1 - tx) * (1 - tz) +
            h10 * tx * (1 - tz) +
            h01 * (1 - tx) * tz +
            h11 * tx * tz);
    }
    /** Gradient at fractional local coords (returns [gx, gz]). */
    sampleGradient(fx, fz) {
        const x0 = Math.floor(fx);
        const z0 = Math.floor(fz);
        const x1 = Math.min(x0 + 1, this.width - 1);
        const z1 = Math.min(z0 + 1, this.depth - 1);
        const tx = fx - x0;
        const tz = fz - z0;
        const h00 = this.heights[this.idx(x0, z0)];
        const h10 = this.heights[this.idx(x1, z0)];
        const h01 = this.heights[this.idx(x0, z1)];
        const h11 = this.heights[this.idx(x1, z1)];
        const gx = (h10 - h00) * (1 - tz) + (h11 - h01) * tz;
        const gz = (h01 - h00) * (1 - tx) + (h11 - h10) * tx;
        return [gx, gz];
    }
}
/**
 * Precomputes a circular weight kernel for erosion/deposition brush.
 * Weights fall off linearly from center. Sum is normalized to 1.
 */
function buildBrushWeights(radius) {
    const cells = [];
    let total = 0;
    for (let dz = -radius; dz <= radius; dz++) {
        for (let dx = -radius; dx <= radius; dx++) {
            const dist = Math.sqrt(dx * dx + dz * dz);
            if (dist > radius)
                continue;
            const w = Math.max(0, radius - dist);
            cells.push({ dx, dz, w });
            total += w;
        }
    }
    const inv = total > 0 ? 1 / total : 0;
    const offsets = new Int8Array(cells.length * 2);
    const weights = new Float32Array(cells.length);
    for (let i = 0; i < cells.length; i++) {
        offsets[i * 2] = cells[i].dx;
        offsets[i * 2 + 1] = cells[i].dz;
        weights[i] = cells[i].w * inv;
    }
    return { offsets, weights };
}
/**
 * Run hydraulic erosion on a populated ErosionMap.
 *
 * After this call, `map.deltas` contains per-cell height changes that the
 * caller should apply to voxel levels.
 */
function simulateErosion(map, params, seed) {
    const rng = new SeededRng(seed);
    const brush = buildBrushWeights(params.brushRadius);
    const numBrushCells = brush.weights.length;
    const maxDelta = params.maxDelta;
    const minFloor = params.minHeightFloor;
    // Usable spawning region — stay inside the padding so droplets always
    // have room to sample gradients around them.
    const safeMin = map.pad;
    const safeMaxX = map.width - map.pad - 1;
    const safeMaxZ = map.depth - map.pad - 1;
    const spanX = safeMaxX - safeMin;
    const spanZ = safeMaxZ - safeMin;
    if (spanX <= 0 || spanZ <= 0)
        return;
    for (let d = 0; d < params.dropletsPerSector; d++) {
        // Spawn droplet at random position inside safe region.
        let posX = safeMin + rng.next() * spanX;
        let posZ = safeMin + rng.next() * spanZ;
        let dirX = 0;
        let dirZ = 0;
        let speed = 1;
        let water = 1;
        let sediment = 0;
        for (let step = 0; step < params.maxDropletLifetime; step++) {
            const cellX = Math.floor(posX);
            const cellZ = Math.floor(posZ);
            // Abort if the droplet has left the safe zone.
            if (cellX < 1 || cellX >= map.width - 2 || cellZ < 1 || cellZ >= map.depth - 2)
                break;
            const oldHeight = map.sampleHeight(posX, posZ);
            const [gx, gz] = map.sampleGradient(posX, posZ);
            // Blend direction with inertia.
            dirX = dirX * params.inertia - gx * (1 - params.inertia);
            dirZ = dirZ * params.inertia - gz * (1 - params.inertia);
            // Normalize direction.
            const len = Math.sqrt(dirX * dirX + dirZ * dirZ);
            if (len < 1e-6) {
                // No gradient — pick a random direction.
                const angle = rng.next() * Math.PI * 2;
                dirX = Math.cos(angle);
                dirZ = Math.sin(angle);
            }
            else {
                dirX /= len;
                dirZ /= len;
            }
            // Move droplet by one unit.
            const newPosX = posX + dirX;
            const newPosZ = posZ + dirZ;
            // New position out of safe zone — stop.
            if (newPosX < 1 || newPosX >= map.width - 2 || newPosZ < 1 || newPosZ >= map.depth - 2)
                break;
            const newHeight = map.sampleHeight(newPosX, newPosZ);
            const heightDiff = newHeight - oldHeight;
            // Sediment capacity — higher speed and water → more carrying power.
            const sedimentCapacity = Math.max(-heightDiff, params.minSlope) *
                speed *
                water *
                params.sedimentCapacityFactor;
            if (sediment > sedimentCapacity || heightDiff > 0) {
                // -- DEPOSIT --
                // Going uphill or over-saturated: drop sediment.
                let depositAmount = heightDiff > 0
                    ? Math.min(sediment, heightDiff)
                    : (sediment - sedimentCapacity) * params.depositionRate;
                // Guard against NaN / negative.
                if (!(depositAmount > 0))
                    depositAmount = 0;
                sediment -= depositAmount;
                // Deposit with brush kernel.
                for (let b = 0; b < numBrushCells; b++) {
                    const bx = cellX + brush.offsets[b * 2];
                    const bz = cellZ + brush.offsets[b * 2 + 1];
                    if (bx >= 0 && bx < map.width && bz >= 0 && bz < map.depth) {
                        const delta = depositAmount * brush.weights[b];
                        const newDelta = map.getDelta(bx, bz) + delta;
                        // Clamp cumulative delta.
                        if (newDelta > maxDelta)
                            continue;
                        map.heights[map.idx(bx, bz)] += delta;
                        map.addDelta(bx, bz, delta);
                    }
                }
            }
            else {
                // -- ERODE --
                let erodeAmount = Math.min((sedimentCapacity - sediment) * params.erosionRate, -heightDiff);
                // Guard against NaN / negative.
                if (!(erodeAmount > 0))
                    erodeAmount = 0;
                for (let b = 0; b < numBrushCells; b++) {
                    const bx = cellX + brush.offsets[b * 2];
                    const bz = cellZ + brush.offsets[b * 2 + 1];
                    if (bx >= 0 && bx < map.width && bz >= 0 && bz < map.depth) {
                        // Don't erode below height floor.
                        const curH = map.heights[map.idx(bx, bz)];
                        if (curH <= minFloor)
                            continue;
                        const delta = erodeAmount * brush.weights[b];
                        const clamped = Math.min(delta, curH - minFloor);
                        const newDelta = map.getDelta(bx, bz) - clamped;
                        // Clamp cumulative delta.
                        if (newDelta < -maxDelta)
                            continue;
                        map.heights[map.idx(bx, bz)] -= clamped;
                        map.addDelta(bx, bz, -clamped);
                    }
                }
                sediment += erodeAmount;
            }
            // Update droplet physics.
            // heightDiff = newHeight - oldHeight, negative when going downhill.
            // Negate so droplets accelerate downhill, decelerate uphill.
            speed = Math.sqrt(Math.max(0, speed * speed - heightDiff * params.gravity));
            water *= 1 - params.evaporationRate;
            posX = newPosX;
            posZ = newPosZ;
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/HydrologyScenario.ts"
/*!***********************************************************!*\
  !*** ./src/Contexts/Generator/Types/HydrologyScenario.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HydrologyScenario: () => (/* binding */ HydrologyScenario)
/* harmony export */ });
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");


class HydrologyScenario {
    scenario;
    stone = "dve_dream_stone";
    dirt = "dve_dirt";
    sand = "dve_sand";
    water = "dve_liquid_dream_ether";
    grassyStoneRaw;
    constructor(scenario) {
        this.scenario = scenario;
    }
    init() {
        this.grassyStoneRaw = _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_0__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_0__.PaintVoxelData.Populate({
            id: this.stone,
            modString: "grassy=true",
        }));
    }
    async generate(sx, sy, sz, brush) {
        switch (this.scenario) {
            case "well-fill":
                this.generateWellFill(sx, sy, sz, brush);
                break;
            case "dam-break":
                this.generateDamBreak(sx, sy, sz, brush);
                break;
            case "cave-flood":
                this.generateCaveFlood(sx, sy, sz, brush);
                break;
            case "waterfall-containment":
                this.generateWaterfallContainment(sx, sy, sz, brush);
                break;
        }
    }
    async decorate(sx, sy, sz, brush) {
        if (this.scenario === "well-fill") {
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -48, maxX: -43, minY: 27, maxY: 27, minZ: -18, maxZ: 18 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -11, maxX: 7, minY: 27, maxY: 27, minZ: -18, maxZ: 18 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: 23, maxX: 28, minY: 27, maxY: 27, minZ: -18, maxZ: 18 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -48, maxX: -43, minY: 25, maxY: 25, minZ: -14, maxZ: 14 }, "sand");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -11, maxX: -9, minY: 25, maxY: 25, minZ: -14, maxZ: 14 }, "sand");
        }
        if (this.scenario === "dam-break") {
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -48, maxX: -43, minY: 29, maxY: 29, minZ: -20, maxZ: 20 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -7, maxX: 40, minY: 29, maxY: 29, minZ: -20, maxZ: -17 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -7, maxX: 40, minY: 29, maxY: 29, minZ: 17, maxZ: 20 }, "grass");
        }
        if (this.scenario === "cave-flood") {
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -12, maxX: 5, minY: 31, maxY: 31, minZ: -20, maxZ: 20 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: 35, maxX: 40, minY: 31, maxY: 31, minZ: -20, maxZ: 20 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: 6, maxX: 34, minY: 31, maxY: 31, minZ: 11, maxZ: 20 }, "grass");
            this.paintSurfaceCap(brush, sx, sy, sz, { minX: -42, maxX: -12, minY: 5, maxY: 5, minZ: -12, maxZ: 12 }, "sand");
        }
    }
    sectorBounds(sx, sy, sz) {
        return {
            minX: sx,
            maxX: sx + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.x - 1,
            minY: sy,
            maxY: sy + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.y - 1,
            minZ: sz,
            maxZ: sz + _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.sector.bounds.z - 1,
        };
    }
    intersectBox(sx, sy, sz, box) {
        const sector = this.sectorBounds(sx, sy, sz);
        return {
            minX: Math.max(sector.minX, box.minX),
            maxX: Math.min(sector.maxX, box.maxX),
            minY: Math.max(sector.minY, box.minY),
            maxY: Math.min(sector.maxY, box.maxY),
            minZ: Math.max(sector.minZ, box.minZ),
            maxZ: Math.min(sector.maxZ, box.maxZ),
        };
    }
    forEachInBox(sx, sy, sz, box, visit) {
        const bounded = this.intersectBox(sx, sy, sz, box);
        if (bounded.minX > bounded.maxX ||
            bounded.minY > bounded.maxY ||
            bounded.minZ > bounded.maxZ) {
            return;
        }
        for (let x = bounded.minX; x <= bounded.maxX; x++) {
            for (let z = bounded.minZ; z <= bounded.maxZ; z++) {
                for (let y = bounded.minY; y <= bounded.maxY; y++) {
                    visit(x, y, z);
                }
            }
        }
    }
    paintSolidBox(brush, sx, sy, sz, box, voxelId) {
        this.forEachInBox(sx, sy, sz, box, (x, y, z) => {
            brush.setXYZ(x, y, z).setId(voxelId).setLevel(0).paint().setLevel(0);
        });
    }
    eraseBox(brush, sx, sy, sz, box) {
        this.forEachInBox(sx, sy, sz, box, (x, y, z) => {
            brush.setXYZ(x, y, z).erase();
        });
    }
    fillLiquidBox(brush, sx, sy, sz, box, source = false) {
        this.forEachInBox(sx, sy, sz, box, (x, y, z) => {
            brush
                .setXYZ(x, y, z)
                .setId(this.water)
                .setLevel(7)
                .setLevelState(source ? 1 : 0)
                .paint()
                .setLevel(0)
                .setLevelState(0);
        });
    }
    paintSurfaceCap(brush, sx, sy, sz, box, type) {
        this.forEachInBox(sx, sy, sz, box, (x, y, z) => {
            brush.setXYZ(x, y, z);
            if (type === "grass") {
                brush.setRaw(this.grassyStoneRaw).setLevel(0).paint().setLevel(0);
            }
            else {
                brush.setId(this.sand).setLevel(0).paint().setLevel(0);
            }
        });
    }
    generateWellFill(sx, sy, sz, brush) {
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -48,
            maxX: 28,
            minY: 0,
            maxY: 6,
            minZ: -18,
            maxZ: 18,
        }, this.stone);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -48,
            maxX: 28,
            minY: 7,
            maxY: 8,
            minZ: -18,
            maxZ: 18,
        }, this.dirt);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -42,
            maxX: -8,
            minY: 7,
            maxY: 18,
            minZ: -12,
            maxZ: 12,
        }, this.stone);
        this.eraseBox(brush, sx, sy, sz, {
            minX: -40,
            maxX: -10,
            minY: 8,
            maxY: 17,
            minZ: -10,
            maxZ: 10,
        });
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: 8,
            maxX: 22,
            minY: 2,
            maxY: 18,
            minZ: -6,
            maxZ: 6,
        }, this.stone);
        this.eraseBox(brush, sx, sy, sz, {
            minX: 10,
            maxX: 20,
            minY: 2,
            maxY: 17,
            minZ: -4,
            maxZ: 4,
        });
        this.eraseBox(brush, sx, sy, sz, {
            minX: -10,
            maxX: 10,
            minY: 8,
            maxY: 10,
            minZ: -2,
            maxZ: 2,
        });
        this.eraseBox(brush, sx, sy, sz, {
            minX: -2,
            maxX: 14,
            minY: 7,
            maxY: 16,
            minZ: -18,
            maxZ: -7,
        });
        this.fillLiquidBox(brush, sx, sy, sz, {
            minX: -39,
            maxX: -11,
            minY: 9,
            maxY: 16,
            minZ: -9,
            maxZ: 9,
        }, true);
    }
    generateDamBreak(sx, sy, sz, brush) {
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -48,
            maxX: 40,
            minY: 0,
            maxY: 6,
            minZ: -20,
            maxZ: 20,
        }, this.stone);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -48,
            maxX: 40,
            minY: 7,
            maxY: 8,
            minZ: -20,
            maxZ: 20,
        }, this.dirt);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -42,
            maxX: -4,
            minY: 7,
            maxY: 20,
            minZ: -14,
            maxZ: 14,
        }, this.stone);
        this.eraseBox(brush, sx, sy, sz, {
            minX: -40,
            maxX: -6,
            minY: 8,
            maxY: 19,
            minZ: -12,
            maxZ: 12,
        });
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -5,
            maxX: -4,
            minY: 8,
            maxY: 18,
            minZ: -12,
            maxZ: 12,
        }, this.stone);
        this.eraseBox(brush, sx, sy, sz, {
            minX: -5,
            maxX: -4,
            minY: 9,
            maxY: 15,
            minZ: -3,
            maxZ: 3,
        });
        this.eraseBox(brush, sx, sy, sz, {
            minX: -4,
            maxX: 32,
            minY: 7,
            maxY: 11,
            minZ: -6,
            maxZ: 6,
        });
        this.eraseBox(brush, sx, sy, sz, {
            minX: -6,
            maxX: 16,
            minY: 7,
            maxY: 18,
            minZ: -20,
            maxZ: -9,
        });
        this.fillLiquidBox(brush, sx, sy, sz, {
            minX: -39,
            maxX: -7,
            minY: 9,
            maxY: 18,
            minZ: -11,
            maxZ: 11,
        }, true);
    }
    generateCaveFlood(sx, sy, sz, brush) {
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -48,
            maxX: 48,
            minY: 0,
            maxY: 5,
            minZ: -24,
            maxZ: 24,
        }, this.stone);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -48,
            maxX: 48,
            minY: 6,
            maxY: 7,
            minZ: -24,
            maxZ: 24,
        }, this.dirt);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -42,
            maxX: -10,
            minY: 6,
            maxY: 16,
            minZ: -12,
            maxZ: 12,
        }, this.stone);
        this.eraseBox(brush, sx, sy, sz, {
            minX: -40,
            maxX: -12,
            minY: 7,
            maxY: 15,
            minZ: -10,
            maxZ: 10,
        });
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: 6,
            maxX: 34,
            minY: 6,
            maxY: 18,
            minZ: -10,
            maxZ: 10,
        }, this.stone);
        this.eraseBox(brush, sx, sy, sz, {
            minX: 8,
            maxX: 32,
            minY: 7,
            maxY: 17,
            minZ: -8,
            maxZ: 8,
        });
        this.eraseBox(brush, sx, sy, sz, {
            minX: -12,
            maxX: 8,
            minY: 8,
            maxY: 10,
            minZ: -2,
            maxZ: 2,
        });
        this.eraseBox(brush, sx, sy, sz, {
            minX: 6,
            maxX: 34,
            minY: 7,
            maxY: 17,
            minZ: -20,
            maxZ: -9,
        });
        this.fillLiquidBox(brush, sx, sy, sz, {
            minX: -39,
            maxX: -13,
            minY: 8,
            maxY: 14,
            minZ: -9,
            maxZ: 9,
        }, true);
    }
    /**
     * Waterfall Containment scenario:
     *
     *  ┌──────────────────┐ Y=22  Elevated cliff with source pool
     *  │   WATER SOURCE   │       Water overflows through spillway
     *  └────────┬─────────┘ Y=20
     *           │ spillway (waterfall drops ~11 voxels)
     *           ▼
     *  ┌────────────────┐ Y=16  Open-top rock container
     *  │                │
     *  │   fills up...  │
     *  │           ▪──── escape hole at Y=11 (3 above floor)
     *  └────────────────┘ Y=8   Floor
     */
    generateWaterfallContainment(sx, sy, sz, brush) {
        // ── Ground platform ──
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -34, maxX: 30, minY: 0, maxY: 7, minZ: -16, maxZ: 16,
        }, this.stone);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -34, maxX: 30, minY: 7, maxY: 8, minZ: -16, maxZ: 16,
        }, this.dirt);
        // ── Elevated cliff (water source structure) ──
        // Solid mass
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -28, maxX: -4, minY: 8, maxY: 22, minZ: -8, maxZ: 8,
        }, this.stone);
        // Carve pool interior at top of cliff
        this.eraseBox(brush, sx, sy, sz, {
            minX: -26, maxX: -6, minY: 20, maxY: 22, minZ: -6, maxZ: 6,
        });
        // Spillway opening on +X face (water exits here and falls)
        this.eraseBox(brush, sx, sy, sz, {
            minX: -6, maxX: -4, minY: 20, maxY: 22, minZ: -2, maxZ: 2,
        });
        // Fill source pool with water (source=true so it regenerates)
        this.fillLiquidBox(brush, sx, sy, sz, {
            minX: -25, maxX: -7, minY: 20, maxY: 21, minZ: -5, maxZ: 5,
        }, true);
        // ── Open-top rock container (catches the waterfall) ──
        // Outer walls
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: -4, maxX: 14, minY: 8, maxY: 16, minZ: -8, maxZ: 8,
        }, this.stone);
        // Carve interior (open top)
        this.eraseBox(brush, sx, sy, sz, {
            minX: -2, maxX: 12, minY: 9, maxY: 16, minZ: -6, maxZ: 6,
        });
        // ── Escape hole at 3 voxels above floor ──
        // Floor is Y=8, so hole is at Y=11
        // Punch through +X wall (X=12..14), 3 wide in Z, 1 tall
        this.eraseBox(brush, sx, sy, sz, {
            minX: 12, maxX: 14, minY: 11, maxY: 11, minZ: -1, maxZ: 1,
        });
        // ── Drainage slope (so escaped water has somewhere to flow) ──
        // Small walled channel leading away from the hole
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: 14, maxX: 26, minY: 8, maxY: 10, minZ: -4, maxZ: 4,
        }, this.stone);
        // Channel walls
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: 14, maxX: 26, minY: 10, maxY: 12, minZ: -4, maxZ: -3,
        }, this.stone);
        this.paintSolidBox(brush, sx, sy, sz, {
            minX: 14, maxX: 26, minY: 10, maxY: 12, minZ: 3, maxZ: 4,
        }, this.stone);
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/Island.ts"
/*!************************************************!*\
  !*** ./src/Contexts/Generator/Types/Island.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Island: () => (/* binding */ Island)
/* harmony export */ });
/* harmony import */ var _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/rng/perlin/index */ "../../libs/amodx/rng/dist/perlin/index.js");
/* harmony import */ var _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @divinevoxel/vlox/Voxels */ "../../packages/vlox/dist/Voxels/index.js");
/* harmony import */ var _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @divinevoxel/vlox/World/WorldSpaces */ "../../packages/vlox/dist/World/WorldSpaces.js");
/* harmony import */ var _Functions_Tree__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Functions/Tree */ "./src/Contexts/Generator/Types/Functions/Tree.ts");
/* harmony import */ var _HydraulicErosion__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./HydraulicErosion */ "./src/Contexts/Generator/Types/HydraulicErosion.ts");





// Island center in world space
const ISLAND_CX = 0;
const ISLAND_CZ = 0;
// Horizontal radii (before noise perturbation)
const ISLAND_RADIUS = 38;
// Water level (Y)
const WATER_LEVEL = 30;
// Peak height above water
const PEAK_HEIGHT = 22;
// Beach band width inward from shore
const BEACH_WIDTH = 7;
// Sand depth layers
const SAND_DEPTH = 3;
// Dirt depth layers below surface (non-sand zones)
const DIRT_DEPTH = 4;
class Island {
    /** Enable/disable hydraulic erosion during generation (feature flag). */
    hydraulicErosion = true;
    /** Override erosion parameters for tuning. */
    erosionParams = {
        ..._HydraulicErosion__WEBPACK_IMPORTED_MODULE_4__.DEFAULT_EROSION_PARAMS,
        minHeightFloor: WATER_LEVEL,
        maxDelta: 8,
        dropletsPerSector: 500,
        erosionRate: 0.6,
    };
    voxels = {
        stone: "dve_dream_stone",
        dirt: "dve_dirt",
        sand: "dve_sand",
        water: "dve_liquid_dream_ether",
        grass: "dve_dream_grass",
        log: "dve_dream_log",
        leaves: "dve_dream_leaves",
    };
    raws;
    erosionFieldCache = new Map();
    // Noise layers
    shapeNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d(); // island silhouette warping
    heightNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d(); // terrain elevation detail
    bumpNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d(); // fine surface bumps
    rockNoise = new _amodx_rng_perlin_index__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d(); // rocky outcrops
    createRawVoxel(data) {
        return _divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.ToRaw(_divinevoxel_vlox_Voxels__WEBPACK_IMPORTED_MODULE_1__.PaintVoxelData.Populate(data));
    }
    init() {
        this.raws = {
            grassyStone: this.createRawVoxel({ id: "dve_dream_stone", modString: "grassy=true" }),
            stone: this.createRawVoxel({ id: "dve_dream_stone", modString: "grassy=false" }),
            dirt: this.createRawVoxel({ id: "dve_dirt" }),
            sand: this.createRawVoxel({ id: "dve_sand" }),
            grassTuft: this.createRawVoxel({ id: "dve_dream_grass" }),
        };
        this.shapeNoise.noiseSeed(77341);
        this.heightNoise.noiseSeed(1193421);
        this.bumpNoise.noiseSeed(88231);
        this.rockNoise.noiseSeed(4412799);
        this.erosionFieldCache.clear();
    }
    /**
     * Effective island radius at (x, z), warped by noise so the
     * shoreline is organic (not a perfect circle).
     */
    getRadius(x, z) {
        const n1 = this.shapeNoise.get(x / 60, 0.5, z / 60) * 12; // large bulges
        const n2 = this.shapeNoise.get(x / 22, 1.3, z / 22) * 5; // medium indent
        const n3 = this.shapeNoise.get(x / 9, 2.1, z / 9) * 2; // fine jitter
        return ISLAND_RADIUS + n1 + n2 + n3;
    }
    smoothstep(edge0, edge1, value) {
        const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
        return t * t * (3 - 2 * t);
    }
    /**
     * Smooth "island dome" height at (x, z).
     * Uses a broad coastal blend instead of a hard radius cutoff.
     * This gives Surface Nets an actual slope to fuse, rather than a
     * near-vertical binary shoreline.
     */
    getTerrainHeight(x, z) {
        const dx = x - ISLAND_CX;
        const dz = z - ISLAND_CZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        const radius = this.getRadius(x, z);
        const shoreDistance = radius - dist;
        const normalizedCenter = Math.max(0, Math.min(1, shoreDistance / radius));
        const bell = normalizedCenter *
            normalizedCenter *
            normalizedCenter *
            (normalizedCenter * (normalizedCenter * 6 - 15) + 10);
        const coastDetailFade = this.smoothstep(-8, 2, shoreDistance) *
            (1 - this.smoothstep(10, 24, shoreDistance));
        const detailA = this.heightNoise.get(x / 48, 0.4, z / 48) * 8;
        const detailB = this.heightNoise.get(x / 18, 1.1, z / 18) * 3.5 * (1 - coastDetailFade * 0.45);
        const bump = this.bumpNoise.get(x / 7, 2.0, z / 7) * 1.2 * (1 - coastDetailFade * 0.8);
        const rock = this.rockNoise.get(x / 14, 0.7, z / 14);
        const shelfNoise = this.shapeNoise.get(x / 28, 2.6, z / 28) * 1.4 * (1 - coastDetailFade * 0.7);
        // Central rocky spire bonus
        const rockSpire = bell > 0.72 ? (bell - 0.72) * 18 * rock : 0;
        // Far offshore floor gradually drops instead of snapping at the radius.
        const offshoreDistance = Math.max(-18, Math.min(0, shoreDistance));
        const oceanFloor = WATER_LEVEL - 7 + offshoreDistance * 0.6 + this.bumpNoise.get(x / 16, 4.1, z / 16) * 1.1;
        // Inland terrain. Near the coast this is still low, then rises as the island thickens.
        const inlandTerrain = WATER_LEVEL - 2 + bell * PEAK_HEIGHT + detailA * bell + detailB + bump + rockSpire;
        // Lift the beach band so the shoreline actually meets sea level instead of
        // resolving several voxels below it.
        const coastalLift = this.smoothstep(-5, 4, shoreDistance) *
            (1 - this.smoothstep(10, 20, shoreDistance)) *
            4.6;
        // Blend across a wide coastal band, from seabed to beach to inland mass.
        const coastT = Math.max(0, Math.min(1, (shoreDistance + 14) / 22));
        const coastBlend = coastT * coastT * (3 - 2 * coastT);
        return oceanFloor * (1 - coastBlend) + (inlandTerrain + shelfNoise + coastalLift) * coastBlend;
    }
    /**
     * Distance from the shoreline in voxels (positive = inland, negative = ocean).
     */
    getShoreDistance(x, z) {
        const dx = x - ISLAND_CX;
        const dz = z - ISLAND_CZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        return this.getRadius(x, z) - dist;
    }
    getOceanFloorHeight(x, z) {
        const shoreDistance = this.getShoreDistance(x, z);
        const offshoreDistance = Math.max(-18, Math.min(0, shoreDistance));
        return (WATER_LEVEL - 7 +
            offshoreDistance * 0.6 +
            this.bumpNoise.get(x / 16, 4.1, z / 16) * 1.1);
    }
    /**
     * Returns the amount of near-surface shell that should be treated as visual
     * smoothing support rather than physical coastline mass.
     */
    getPhysicalCoastShellDepth(shoreDistance) {
        return (this.smoothstep(-4, 3, shoreDistance) *
            (1 - this.smoothstep(8, 20, shoreDistance)) *
            1.8);
    }
    getBasePhysicalTerrainHeight(x, z) {
        const shoreDistance = this.getShoreDistance(x, z);
        return this.getTerrainHeight(x, z) - this.getPhysicalCoastShellDepth(shoreDistance);
    }
    /**
     * Physical coastline surface used by world generation, water fill, and
     * decoration. This excludes the extra outer shell that is useful for smooth
     * rendering but should not block shoreline contact in the logical world.
     */
    getPhysicalTerrainHeight(x, z) {
        const shoreDistance = this.getShoreDistance(x, z);
        const physicalHeight = this.getBasePhysicalTerrainHeight(x, z);
        const shoreAnchorMask = this.smoothstep(-5, 2, shoreDistance) *
            (1 - this.smoothstep(5, 12, shoreDistance));
        const shoreAnchorHeight = WATER_LEVEL +
            0.9 +
            this.bumpNoise.get(x / 18, 3.3, z / 18) * 0.2;
        let resolvedHeight = Math.max(physicalHeight, physicalHeight * (1 - shoreAnchorMask) + shoreAnchorHeight * shoreAnchorMask);
        const shoreContinuityMask = this.smoothstep(-4, 1.5, shoreDistance) *
            (1 - this.smoothstep(6, 14, shoreDistance));
        if (shoreContinuityMask > 0.001) {
            const continuityAverage = (physicalHeight +
                this.getBasePhysicalTerrainHeight(x - 1, z) +
                this.getBasePhysicalTerrainHeight(x + 1, z) +
                this.getBasePhysicalTerrainHeight(x, z - 1) +
                this.getBasePhysicalTerrainHeight(x, z + 1)) /
                5;
            const continuityHeight = continuityAverage - 0.1;
            resolvedHeight = Math.max(resolvedHeight, resolvedHeight * (1 - shoreContinuityMask) + continuityHeight * shoreContinuityMask);
        }
        return resolvedHeight;
    }
    getEffectivePhysicalTerrainHeight(x, z, erosionDelta) {
        const shoreDistance = this.getShoreDistance(x, z);
        const erodedHeight = this.getPhysicalTerrainHeight(x, z) + erosionDelta;
        const shorelineContactMask = this.smoothstep(-6, 2, shoreDistance) *
            (1 - this.smoothstep(6, 14, shoreDistance));
        if (shorelineContactMask <= 0.001) {
            return erodedHeight;
        }
        const localCoastalHeight = this.getCoastalHeightAverage(x, z) - 0.35;
        const waterContactHeight = WATER_LEVEL - 0.05 + this.bumpNoise.get(x / 18, 5.3, z / 18) * 0.08;
        const minimumContactHeight = Math.max(waterContactHeight, localCoastalHeight);
        return Math.max(erodedHeight, erodedHeight * (1 - shorelineContactMask) + minimumContactHeight * shorelineContactMask);
    }
    /**
     * Physical occupancy field. Starts from the full island body field and then
     * removes a shallow coastal shell near the visible surface so the world truth
     * matches the intended shoreline contact.
     */
    getPhysicalOccupancyField(x, y, z) {
        const bodyField = this.getIslandDensity(x, y, z);
        const shoreDistance = this.getShoreDistance(x, z);
        const physicalTopHeight = this.getPhysicalTerrainHeight(x, z);
        const depthBelowPhysicalTop = Math.max(0, physicalTopHeight - y);
        const coastBand = this.smoothstep(-4, 4, shoreDistance) *
            (1 - this.smoothstep(6, 18, shoreDistance));
        const nearSurface = 1 - this.smoothstep(0.5, 4.5, depthBelowPhysicalTop);
        const shellBias = coastBand * nearSurface * 0.55;
        const detachedNoiseBias = coastBand * nearSurface * 0.16;
        return bodyField - shellBias - detachedNoiseBias;
    }
    isPhysicalSolidField(bodyField) {
        return bodyField > -0.5;
    }
    getCoastalHeightAverage(x, z) {
        return (this.getPhysicalTerrainHeight(x, z) +
            this.getPhysicalTerrainHeight(x - 1, z) +
            this.getPhysicalTerrainHeight(x + 1, z) +
            this.getPhysicalTerrainHeight(x, z - 1) +
            this.getPhysicalTerrainHeight(x, z + 1)) / 5;
    }
    shouldCullWeakCoastalSurface(x, y, bodyField, effectiveH, effectiveFloor, z, shoreDistance) {
        if (y !== effectiveFloor)
            return false;
        if (y > WATER_LEVEL + 1)
            return false;
        const coastRecoveryBand = this.smoothstep(-4, 2, shoreDistance) *
            (1 - this.smoothstep(5, 11, shoreDistance));
        if (coastRecoveryBand <= 0.001)
            return false;
        const coastalHeightAverage = this.getCoastalHeightAverage(x, z);
        const blendedCoastalHeight = effectiveH * 0.45 + coastalHeightAverage * 0.55;
        const heightBelowSea = WATER_LEVEL + 0.8 - blendedCoastalHeight;
        if (heightBelowSea <= 0)
            return false;
        const weakSurfaceBias = -0.02 + coastRecoveryBand * 0.14 + heightBelowSea * 0.05;
        return bodyField < weakSurfaceBias;
    }
    shouldFillWater(y, isPhysicalSolid, effectiveFloor, erosionDelta, shoreDistance = Infinity) {
        // Allow water up to 1 voxel above WATER_LEVEL in the coastal band so the
        // surface mesh can close the gap between terrain top and ocean volume.
        const coastalWaterCeiling = shoreDistance < 12 && shoreDistance > -8
            ? WATER_LEVEL + 1
            : WATER_LEVEL;
        if (y > coastalWaterCeiling)
            return false;
        if (!isPhysicalSolid)
            return true;
        if (erosionDelta < -0.5 && y > effectiveFloor)
            return true;
        return false;
    }
    shouldUseCoastalHeightfieldMode(shoreDistance, effectiveH) {
        const coastModeBand = this.smoothstep(-8, 4, shoreDistance) *
            (1 - this.smoothstep(10, 20, shoreDistance));
        if (coastModeBand <= 0.001)
            return false;
        return effectiveH <= WATER_LEVEL + 8.5;
    }
    hasDepositionalSupport(previousFilledY, y, originalFloor) {
        if (y <= originalFloor + 1)
            return true;
        return previousFilledY === y - 1;
    }
    getDepositedSurfaceLevel(y, effectiveH, effectiveFloor) {
        if (y !== effectiveFloor)
            return 0;
        const frac = effectiveH - effectiveFloor;
        return Math.max(9, Math.min(15, Math.round(9 + frac * 6)));
    }
    getIslandDensity(x, y, z) {
        const dx = x - ISLAND_CX;
        const dz = z - ISLAND_CZ;
        const dist = Math.sqrt(dx * dx + dz * dz);
        const shoreDistance = this.getShoreDistance(x, z);
        const topHeight = this.getTerrainHeight(x, z);
        const floorHeight = this.getOceanFloorHeight(x, z);
        const thickness = Math.max(8, topHeight - floorHeight);
        const centerY = floorHeight + thickness * 0.46;
        const verticalRadius = thickness * 0.56;
        const baseRadius = this.getRadius(x, z);
        // Broaden the body as it goes down so the island reads as a real mass,
        // not as vertical columns under a top surface. Near the shoreline and
        // around water level, that deep mass needs to back off so the ocean can
        // physically meet the beach instead of being pushed outward by a hidden
        // underwater overhang.
        const inlandBulgeStrength = 0.78 + this.smoothstep(2, 14, shoreDistance) * 0.57;
        const coastBulgeFade = 1 - this.smoothstep(-2, 12, shoreDistance);
        const depthBelowSeaLevel = Math.max(0, WATER_LEVEL - y);
        const deepMassRecovery = this.smoothstep(3, 18, depthBelowSeaLevel);
        const coastBulgeScale = 0.18 + deepMassRecovery * 0.82;
        const lowerBulgeStrength = inlandBulgeStrength * ((1 - coastBulgeFade) + coastBulgeFade * coastBulgeScale);
        const lowerBulge = Math.max(0, centerY - y) * lowerBulgeStrength;
        const upperPinch = Math.max(0, y - centerY) * 0.28;
        const effectiveRadius = Math.max(6, baseRadius + lowerBulge - upperPinch);
        const radial = dist / effectiveRadius;
        const vertical = (y - centerY) / verticalRadius;
        const bodyField = 1 - radial * radial - vertical * vertical;
        // Slight erosion near the coast so the silhouette is less perfect.
        const coastNoiseFade = this.smoothstep(-6, 2, shoreDistance) *
            (1 - this.smoothstep(8, 18, shoreDistance));
        const coastNoise = this.bumpNoise.get(x / 10, y / 18, z / 10) * 0.12 * (1 - coastNoiseFade * 0.85);
        return bodyField + coastNoise;
    }
    /**
     * Map a signed density field value to the voxel level (0–15).
     *
     * The iso-surface threshold used by Surface Nets is 8/15 ≈ 0.533.
     * To produce smooth geometry, voxels on BOTH sides of the threshold
     * must carry non-zero level values:
     *
     *   bodyField  >  0.35  →  level 0  (cache→15, density 1.0 — deep inside)
     *   bodyField  ≈  0     →  level 8  (density ≈ 0.533 — right on iso)
     *   bodyField  ≈ -0.4   →  level 1  (density ≈ 0.067 — outer shell)
     *   bodyField  < -0.5   →  not painted (air, density 0)
     *
     * This ensures the 2×2×2 Surface Nets cells have edge crossings in
     * all three axes, producing genuinely smooth diagonal quads.
     */
    bodyFieldToLevel(bodyField) {
        // Deep interior — fully solid
        if (bodyField > 0.35)
            return 0;
        // Map bodyField ∈ [-0.5, 0.35] → level ∈ [9, 15]
        // All levels ≥ 9 → density ≥ 9/15 = 0.6, above iso-threshold 8/15 ≈ 0.533.
        // Old range [1,15] wasted half its levels below the threshold, creating
        // invisible voxels that Surface Nets treated as air → holes/floating quads.
        const t = (bodyField + 0.5) / 0.85;
        const clamped = Math.max(0, Math.min(1, t));
        return Math.max(9, Math.min(15, Math.round(9 + clamped * 6)));
    }
    getErosionCacheKey(sx, sz) {
        return `${sx}:${sz}`;
    }
    buildErosionField(sx, sz, sectorWidth, sectorDepth) {
        const scx = sx + sectorWidth / 2 - ISLAND_CX;
        const scz = sz + sectorDepth / 2 - ISLAND_CZ;
        const sectorDist = Math.sqrt(scx * scx + scz * scz);
        const maxIslandReach = ISLAND_RADIUS + 30;
        if (sectorDist >= maxIslandReach)
            return null;
        const pad = this.erosionParams.brushRadius + 2;
        const map = new _HydraulicErosion__WEBPACK_IMPORTED_MODULE_4__.ErosionMap(sectorWidth, sectorDepth, pad, sx - pad, sz - pad);
        for (let lz = 0; lz < map.depth; lz++) {
            for (let lx = 0; lx < map.width; lx++) {
                const wx = map.originX + lx;
                const wz = map.originZ + lz;
                map.setHeight(lx, lz, this.getPhysicalTerrainHeight(wx, wz));
            }
        }
        const seed = ((sx * 73856093) ^ (sz * 19349663)) | 0;
        (0,_HydraulicErosion__WEBPACK_IMPORTED_MODULE_4__.simulateErosion)(map, this.erosionParams, seed);
        const width = map.width;
        const depth = map.depth;
        const maxDelta = this.erosionParams.maxDelta;
        const pass1 = new Float32Array(width * depth);
        for (let lz = 0; lz < depth; lz++) {
            for (let lx = 0; lx < width; lx++) {
                let sum = 0;
                let weight = 0;
                for (let dz = -2; dz <= 2; dz++) {
                    for (let dx = -2; dx <= 2; dx++) {
                        const nlx = lx + dx;
                        const nlz = lz + dz;
                        if (nlx >= 0 && nlx < width && nlz >= 0 && nlz < depth) {
                            let delta = map.getDelta(nlx, nlz);
                            delta = Math.max(-maxDelta, Math.min(maxDelta, delta));
                            const dist = Math.abs(dx) + Math.abs(dz);
                            const sampleWeight = dist === 0 ? 4 : dist === 1 ? 2 : dist === 2 ? 1 : 0.5;
                            sum += delta * sampleWeight;
                            weight += sampleWeight;
                        }
                    }
                }
                pass1[lz * width + lx] = sum / weight;
            }
        }
        const smoothedDeltas = new Float32Array(width * depth);
        for (let lz = 0; lz < depth; lz++) {
            for (let lx = 0; lx < width; lx++) {
                let sum = 0;
                let weight = 0;
                for (let dz = -1; dz <= 1; dz++) {
                    for (let dx = -1; dx <= 1; dx++) {
                        const nlx = lx + dx;
                        const nlz = lz + dz;
                        if (nlx >= 0 && nlx < width && nlz >= 0 && nlz < depth) {
                            const sampleWeight = dx === 0 && dz === 0 ? 2 : (Math.abs(dx) + Math.abs(dz) === 1 ? 1 : 0.707);
                            sum += pass1[nlz * width + nlx] * sampleWeight;
                            weight += sampleWeight;
                        }
                    }
                }
                smoothedDeltas[lz * width + lx] = sum / weight;
            }
        }
        return { map, smoothedDeltas };
    }
    getSharedErosionField(sx, sz, sectorWidth, sectorDepth) {
        if (!this.hydraulicErosion)
            return null;
        const key = this.getErosionCacheKey(sx, sz);
        const cached = this.erosionFieldCache.get(key);
        if (cached)
            return cached;
        const field = this.buildErosionField(sx, sz, sectorWidth, sectorDepth);
        if (!field)
            return null;
        this.erosionFieldCache.set(key, field);
        if (this.erosionFieldCache.size > 64) {
            const oldestKey = this.erosionFieldCache.keys().next().value;
            if (oldestKey)
                this.erosionFieldCache.delete(oldestKey);
        }
        return field;
    }
    async generate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const sectorHeight = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.y;
        const maxY = sy + sectorHeight;
        const erosionField = this.getSharedErosionField(sx, sz, sectorWidth, sectorDepth);
        const erosionMap = erosionField?.map ?? null;
        const smoothedDeltas = erosionField?.smoothedDeltas ?? null;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                const terrainH = this.getPhysicalTerrainHeight(x, z);
                const tFloor = Math.floor(terrainH);
                const shoreDistance = this.getShoreDistance(x, z);
                const beachZone = shoreDistance < BEACH_WIDTH;
                const nearShore = !beachZone && tFloor <= WATER_LEVEL + 4;
                // Erosion height delta for this column (0 when disabled).
                let erosionDelta = 0;
                if (smoothedDeltas && erosionMap) {
                    const lx = x - erosionMap.originX;
                    const lz = z - erosionMap.originZ;
                    erosionDelta = smoothedDeltas[lz * erosionMap.width + lx];
                    // Sprint 2: Reduce erosion on beaches so material bands stay readable.
                    if (beachZone)
                        erosionDelta *= 0.3;
                }
                // Effective terrain height after erosion (used for material depth).
                const effectiveH = this.getEffectivePhysicalTerrainHeight(x, z, erosionDelta);
                const effectiveFloor = Math.floor(effectiveH);
                const useCoastalHeightfieldMode = this.shouldUseCoastalHeightfieldMode(shoreDistance, effectiveH);
                let previousFilledY = Number.NEGATIVE_INFINITY;
                for (let y = sy; y < maxY; y++) {
                    const bodyField = this.getPhysicalOccupancyField(x, y, z);
                    const isHeightfieldSurface = y <= effectiveFloor;
                    const isPhysicalSolid = useCoastalHeightfieldMode
                        ? isHeightfieldSurface && bodyField > -0.5
                        : this.isPhysicalSolidField(bodyField) &&
                            !this.shouldCullWeakCoastalSurface(x, y, bodyField, effectiveH, effectiveFloor, z, shoreDistance);
                    if (y > effectiveFloor) {
                        if (this.shouldFillWater(y, false, effectiveFloor, erosionDelta, shoreDistance)) {
                            brush.setId(this.voxels.water).setLevel(7).setXYZ(x, y, z).paint().setLevel(0);
                        }
                        continue;
                    }
                    if (isPhysicalSolid) {
                        // Voxel is solid per density field.
                        let level;
                        if (useCoastalHeightfieldMode) {
                            // Monotonically increasing density from surface to depth.
                            // All levels ≥ 9 → density ≥ 0.6, always above iso 0.533.
                            const depthBelowSurface = effectiveH - y;
                            if (depthBelowSurface > 2) {
                                level = 0; // deep inside → cache 15 → density 1.0
                            }
                            else {
                                const t = Math.max(0, Math.min(1, depthBelowSurface / 2));
                                level = Math.max(9, Math.min(15, Math.round(9 + t * 6)));
                            }
                        }
                        else {
                            level = this.bodyFieldToLevel(bodyField);
                            // At the eroded surface, ensure density is above iso-threshold.
                            if (y === effectiveFloor) {
                                const frac = effectiveH - effectiveFloor;
                                level = Math.max(9, Math.min(15, Math.round(9 + frac * 6)));
                            }
                        }
                        // At or below water level, push terrain density to max so the
                        // iso-surface rises to meet the water surface (~y + 0.47).
                        if (y === effectiveFloor && effectiveFloor <= WATER_LEVEL) {
                            level = 0;
                        }
                        const depthFromTop = Math.max(0, effectiveFloor - y);
                        let raw;
                        if (beachZone || (nearShore && depthFromTop <= SAND_DEPTH)) {
                            raw = this.raws.sand;
                        }
                        else if (depthFromTop <= DIRT_DEPTH) {
                            raw = this.raws.dirt;
                        }
                        else {
                            raw = this.raws.stone;
                        }
                        brush.setRaw(raw).setLevel(level).setXYZ(x, y, z).paint().setLevel(0);
                        previousFilledY = y;
                        continue;
                    }
                    // Deposition: fill air voxels between original top and deposited top.
                    if (erosionDelta > 0.5 && y <= effectiveFloor && y > tFloor) {
                        if (!this.hasDepositionalSupport(previousFilledY, y, tFloor))
                            continue;
                        const level = this.getDepositedSurfaceLevel(y, effectiveH, effectiveFloor);
                        const raw = this.raws.sand; // deposited sediment
                        brush.setRaw(raw).setLevel(level).setXYZ(x, y, z).paint().setLevel(0);
                        previousFilledY = y;
                        continue;
                    }
                    if (this.shouldFillWater(y, isPhysicalSolid, effectiveFloor, erosionDelta, shoreDistance)) {
                        // Ocean / lake water exists anywhere below sea level where physical
                        // terrain does not occupy the voxel after erosion/deposition.
                        brush.setId(this.voxels.water).setLevel(7).setXYZ(x, y, z).paint().setLevel(0);
                    }
                }
            }
        }
    }
    async decorate(sx, sy, sz, brush) {
        const sectorWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.x;
        const sectorDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_2__.WorldSpaces.sector.bounds.z;
        const erosionField = this.getSharedErosionField(sx, sz, sectorWidth, sectorDepth);
        const erosionMap = erosionField?.map ?? null;
        const smoothedDeltas = erosionField?.smoothedDeltas ?? null;
        for (let x = sx; x < sx + sectorWidth; x++) {
            for (let z = sz; z < sz + sectorDepth; z++) {
                const shoreDistance = this.getShoreDistance(x, z);
                // Only decorate clearly inland areas
                if (shoreDistance < BEACH_WIDTH + 1)
                    continue;
                const terrainH = this.getPhysicalTerrainHeight(x, z);
                const tFloor = Math.floor(terrainH);
                let erosionDelta = 0;
                if (erosionMap && smoothedDeltas) {
                    const lx = x - erosionMap.originX;
                    const lz = z - erosionMap.originZ;
                    if (lx >= 0 && lx < erosionMap.width && lz >= 0 && lz < erosionMap.depth) {
                        erosionDelta = smoothedDeltas[lz * erosionMap.width + lx];
                        if (shoreDistance < BEACH_WIDTH)
                            erosionDelta *= 0.3;
                    }
                }
                const effectiveH = this.getEffectivePhysicalTerrainHeight(x, z, erosionDelta);
                const effectiveFloor = Math.floor(effectiveH);
                const useCoastalHeightfieldMode = this.shouldUseCoastalHeightfieldMode(shoreDistance, effectiveH);
                // Skip decoration on columns that remained materially eroded after the
                // same smoothing pass used by generate().
                if (erosionMap && smoothedDeltas) {
                    const lx = x - erosionMap.originX;
                    const lz = z - erosionMap.originZ;
                    if (lx >= 0 && lx < erosionMap.width && lz >= 0 && lz < erosionMap.depth) {
                        const delta = smoothedDeltas[lz * erosionMap.width + lx];
                        if (delta < -0.5)
                            continue;
                    }
                }
                const surfaceBodyField = this.getPhysicalOccupancyField(x, effectiveFloor, z);
                const hasDepositedSurface = erosionDelta > 0.5 && effectiveFloor > tFloor;
                const surfaceLevel = hasDepositedSurface
                    ? this.getDepositedSurfaceLevel(effectiveFloor, effectiveH, effectiveFloor)
                    : useCoastalHeightfieldMode
                        ? 0
                        : this.bodyFieldToLevel(surfaceBodyField);
                // Surface must be above water and not sand zone
                if (effectiveFloor <= WATER_LEVEL)
                    continue;
                const surfaceY = effectiveFloor;
                if (!brush.dataCursor.inBounds(x, surfaceY, z))
                    continue;
                // Paint grassy stone on the surface, preserving fractional density level
                brush.setRaw(this.raws.grassyStone).setLevel(surfaceLevel).setXYZ(x, surfaceY, z).paint().setLevel(0);
                // Grass tufts — occasional decoration one block above
                const grassNoise = this.bumpNoise.get(x / 5, 3.7, z / 5);
                if (grassNoise > 0.55 && brush.dataCursor.inBounds(x, surfaceY + 1, z)) {
                    brush.setRaw(this.raws.grassTuft).setXYZ(x, surfaceY + 1, z).paint();
                }
                // Trees — inland ground, below rocky peak band, not too close to shore
                const treeNoise = this.rockNoise.get(x / 9, 1.4, z / 9);
                const heightFraction = (surfaceY - WATER_LEVEL) / PEAK_HEIGHT;
                if (treeNoise > 0.68 &&
                    heightFraction < 0.72 &&
                    shoreDistance > BEACH_WIDTH + 8) {
                    (0,_Functions_Tree__WEBPACK_IMPORTED_MODULE_3__.GenerateTree)(brush, x, surfaceY + 1, z, this.voxels.log, this.voxels.leaves);
                }
            }
        }
    }
}


/***/ },

/***/ "./src/Contexts/Generator/Types/RNG/WorldSpaceRandom.ts"
/*!**************************************************************!*\
  !*** ./src/Contexts/Generator/Types/RNG/WorldSpaceRandom.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WorldSpaceRandom: () => (/* binding */ WorldSpaceRandom)
/* harmony export */ });
/* harmony import */ var _amodx_rng_IndexedRNG_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @amodx/rng/IndexedRNG/index */ "../../libs/amodx/rng/dist/IndexedRNG/index.js");

class WorldSpaceRandom {
    seed;
    rng;
    x = 0;
    y = 0;
    z = 0;
    constructor(seed) {
        this.seed = seed;
        this.rng = new _amodx_rng_IndexedRNG_index__WEBPACK_IMPORTED_MODULE_0__.IndexedRNG(seed);
    }
    setXYZ(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
    }
    random() {
        const x = this.x ? this.x : 1;
        const y = this.y ? this.y : 1;
        const z = this.z ? this.z : 1;
        return this.rng.get(x * y * z);
    }
}


/***/ },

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
    genType = null;
    constructor() {
        if (WorldGen.instance)
            return WorldGen.instance;
        WorldGen.instance = this;
    }
    init() {
        this.brush = _divinevoxel_vlox_Tasks_WorldGeneration_WorldGeneration__WEBPACK_IMPORTED_MODULE_0__.WorldGeneration.getBrush();
        _divinevoxel_vlox_Tasks_WorldGeneration_WorldGeneration__WEBPACK_IMPORTED_MODULE_0__.WorldGeneration.setWorldGen(this);
    }
    setGenType(genType) {
        this.genType = genType;
    }
    async generate(dimension, cx, y, cz) {
        const brush = this.brush;
        brush.start(dimension, cx, y, cz);
        try {
            if (this.genType) {
                await this.genType.generate(cx, y, cz, brush);
                return;
            }
            const chunkWidth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.bounds.x;
            const chunkDepth = _divinevoxel_vlox_World_WorldSpaces__WEBPACK_IMPORTED_MODULE_1__.WorldSpaces.section.bounds.z;
            let minus = 0;
            const startY = 60;
            brush.setId("dve_dread_stone");
            for (let x = cx + minus; x < chunkWidth + cx - minus; x++) {
                for (let z = cz + minus; z < chunkDepth + cz - minus; z++) {
                    brush.setXYZ(x, startY + y, z).paint();
                }
            }
        }
        finally {
            brush.stop();
        }
    }
    async decorate(dimension, cx, y, cz) {
        const brush = this.brush;
        brush.start(dimension, cx, y, cz);
        try {
            if (this.genType) {
                await this.genType.decorate(cx, y, cz, brush);
                return;
            }
        }
        finally {
            brush.stop();
        }
    }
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
/* harmony import */ var _Types_Forest__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Types/Forest */ "./src/Contexts/Generator/Types/Forest.ts");
/* harmony import */ var _amodx_threads__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @amodx/threads */ "../../libs/amodx/threads/dist/index.js");
/* harmony import */ var _Types_DreamEther__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Types/DreamEther */ "./src/Contexts/Generator/Types/DreamEther.ts");
/* harmony import */ var _Types_DreadEther__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Types/DreadEther */ "./src/Contexts/Generator/Types/DreadEther.ts");
/* harmony import */ var _Types_Classic__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Types/Classic */ "./src/Contexts/Generator/Types/Classic.ts");
/* harmony import */ var _Types_Beach__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Types/Beach */ "./src/Contexts/Generator/Types/Beach.ts");
/* harmony import */ var _Types_DreadAndDreamWorld__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Types/DreadAndDreamWorld */ "./src/Contexts/Generator/Types/DreadAndDreamWorld.ts");
/* harmony import */ var _Types_Island__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Types/Island */ "./src/Contexts/Generator/Types/Island.ts");
/* harmony import */ var _Types_HydrologyScenario__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Types/HydrologyScenario */ "./src/Contexts/Generator/Types/HydrologyScenario.ts");
/* harmony import */ var _Types_EditorSandbox__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./Types/EditorSandbox */ "./src/Contexts/Generator/Types/EditorSandbox.ts");












const gen = new _WorldGen__WEBPACK_IMPORTED_MODULE_1__.WorldGen();
gen.init();
await (0,_divinevoxel_vlox_Init_StartGenerator__WEBPACK_IMPORTED_MODULE_0__.StartGenerator)({});
_amodx_threads__WEBPACK_IMPORTED_MODULE_3__.Threads.registerTask("set-gen-type", (type) => {
    let genType;
    switch (type) {
        case "forest":
            genType = new _Types_Forest__WEBPACK_IMPORTED_MODULE_2__.Forest();
            break;
        case "dream-ether":
            genType = new _Types_DreamEther__WEBPACK_IMPORTED_MODULE_4__.DreamEther();
            break;
        case "dread-ether":
            genType = new _Types_DreadEther__WEBPACK_IMPORTED_MODULE_5__.DreadEther();
            break;
        case "dread-and-dream-world":
            genType = new _Types_DreadAndDreamWorld__WEBPACK_IMPORTED_MODULE_8__.DreadAndDreamWorld();
            break;
        case "classic":
            genType = new _Types_Classic__WEBPACK_IMPORTED_MODULE_6__.Classic();
            break;
        case "beach":
            genType = new _Types_Beach__WEBPACK_IMPORTED_MODULE_7__.Beach();
            break;
        case "island":
            genType = new _Types_Island__WEBPACK_IMPORTED_MODULE_9__.Island();
            break;
        case "editor":
            genType = new _Types_EditorSandbox__WEBPACK_IMPORTED_MODULE_11__.EditorSandbox();
            break;
        case "hydrology-well-fill":
            genType = new _Types_HydrologyScenario__WEBPACK_IMPORTED_MODULE_10__.HydrologyScenario("well-fill");
            break;
        case "hydrology-dam-break":
            genType = new _Types_HydrologyScenario__WEBPACK_IMPORTED_MODULE_10__.HydrologyScenario("dam-break");
            break;
        case "hydrology-cave-flood":
            genType = new _Types_HydrologyScenario__WEBPACK_IMPORTED_MODULE_10__.HydrologyScenario("cave-flood");
            break;
        case "hydrology-waterfall-containment":
            genType = new _Types_HydrologyScenario__WEBPACK_IMPORTED_MODULE_10__.HydrologyScenario("waterfall-containment");
            break;
        default:
            console.error(`Unkown gen type ${type}`);
            return;
    }
    genType.init();
    gen.setGenType(genType);
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } }, 1);

/***/ },

/***/ "../../libs/amodx/binary/dist/Arrays/BitArray.js"
/*!*******************************************************!*\
  !*** ../../libs/amodx/binary/dist/Arrays/BitArray.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BitArray: () => (/* binding */ BitArray)
/* harmony export */ });
/* harmony import */ var _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Util/BinaryArrays.js */ "../../libs/amodx/binary/dist/Util/BinaryArrays.js");

class BitArray {
    buffer;
    data;
    constructor(buffer) {
        this.buffer = buffer;
        this.data = new DataView(ArrayBuffer.isView(buffer) ? buffer.buffer : buffer);
        return new Proxy(this, {
            get: (target, property) => {
                if (typeof property === "string" && !isNaN(Number(property))) {
                    const index = Number(property);
                    return target.get(index);
                }
                return target[property];
            },
            set: (target, property, value) => {
                if (typeof property === "string" && !isNaN(Number(property))) {
                    const index = Number(property);
                    target.set(index, value);
                    return true;
                }
                target[property] = value;
                return true;
            },
        });
    }
    get length() {
        return this.buffer.byteLength * 8;
    }
    get(index) {
        if (index < 0 || index >= this.length) {
            throw new RangeError(`Index ${index} is out of bounds`);
        }
        return _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_0__.BinaryArrays.getBitArrayIndexView(this.data, 0, index);
    }
    set(index, value) {
        if (index < 0 || index >= this.length) {
            throw new RangeError(`Index ${index} is out of bounds`);
        }
        if (value < 0 || value > 1) {
            throw new RangeError(`Value ${value} is out of bounds for a bit`);
        }
        _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_0__.BinaryArrays.setBitArrayIndexView(this.data, 0, index, value);
    }
    [Symbol.iterator]() {
        let index = 0;
        return {
            next: () => {
                if (index < this.length) {
                    return { value: this.get(index++), done: false };
                }
                else {
                    return { value: undefined, done: true };
                }
            },
        };
    }
    forEach(callback) {
        for (let i = 0; i < this.length; i++) {
            callback(this.get(i), i, this);
        }
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js"
/*!*************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Constants/BinaryTypes.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryNumberTypes: () => (/* binding */ BinaryNumberTypes),
/* harmony export */   ByteCounts: () => (/* binding */ ByteCounts),
/* harmony export */   MappedByteCounts: () => (/* binding */ MappedByteCounts)
/* harmony export */ });
var BinaryNumberTypes;
(function (BinaryNumberTypes) {
    BinaryNumberTypes[BinaryNumberTypes["Int8"] = 0] = "Int8";
    BinaryNumberTypes[BinaryNumberTypes["Uint8"] = 1] = "Uint8";
    BinaryNumberTypes[BinaryNumberTypes["Uint8Clamped"] = 2] = "Uint8Clamped";
    BinaryNumberTypes[BinaryNumberTypes["Int16"] = 3] = "Int16";
    BinaryNumberTypes[BinaryNumberTypes["Uint16"] = 4] = "Uint16";
    BinaryNumberTypes[BinaryNumberTypes["Float32"] = 5] = "Float32";
    BinaryNumberTypes[BinaryNumberTypes["Int32"] = 6] = "Int32";
    BinaryNumberTypes[BinaryNumberTypes["Uint32"] = 7] = "Uint32";
    BinaryNumberTypes[BinaryNumberTypes["Float64"] = 8] = "Float64";
    BinaryNumberTypes[BinaryNumberTypes["BigInt"] = 9] = "BigInt";
    BinaryNumberTypes[BinaryNumberTypes["BigUint"] = 10] = "BigUint";
})(BinaryNumberTypes || (BinaryNumberTypes = {}));
var ByteCounts;
(function (ByteCounts) {
    ByteCounts[ByteCounts["Int8"] = 1] = "Int8";
    ByteCounts[ByteCounts["Uint8"] = 1] = "Uint8";
    ByteCounts[ByteCounts["Uint8Clamped"] = 1] = "Uint8Clamped";
    ByteCounts[ByteCounts["Int16"] = 2] = "Int16";
    ByteCounts[ByteCounts["Uint16"] = 2] = "Uint16";
    ByteCounts[ByteCounts["Float32"] = 4] = "Float32";
    ByteCounts[ByteCounts["Int32"] = 4] = "Int32";
    ByteCounts[ByteCounts["Uint32"] = 4] = "Uint32";
    ByteCounts[ByteCounts["Float64"] = 8] = "Float64";
    ByteCounts[ByteCounts["BigInt"] = 8] = "BigInt";
    ByteCounts[ByteCounts["BigUint"] = 8] = "BigUint";
})(ByteCounts || (ByteCounts = {}));
const MappedByteCounts = {
    [BinaryNumberTypes.Int8]: ByteCounts.Int8,
    [BinaryNumberTypes.Uint8]: ByteCounts.Uint8,
    [BinaryNumberTypes.Uint8Clamped]: ByteCounts.Uint8Clamped,
    [BinaryNumberTypes.Int16]: ByteCounts.Int16,
    [BinaryNumberTypes.Uint16]: ByteCounts.Uint16,
    [BinaryNumberTypes.Float32]: ByteCounts.Float32,
    [BinaryNumberTypes.Int32]: ByteCounts.Int32,
    [BinaryNumberTypes.Uint32]: ByteCounts.Uint32,
    [BinaryNumberTypes.Float64]: ByteCounts.Float64,
    [BinaryNumberTypes.BigInt]: ByteCounts.BigInt,
    [BinaryNumberTypes.BigUint]: ByteCounts.BigUint,
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/BinaryObject.js"
/*!***********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/BinaryObject.js ***!
  \***********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryObject: () => (/* binding */ BinaryObject)
/* harmony export */ });
/* harmony import */ var _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TypedNodes.js */ "../../libs/amodx/binary/dist/Object/TypedNodes.js");
/* harmony import */ var _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Functions/BufferToObject.js */ "../../libs/amodx/binary/dist/Object/Functions/BufferToObject.js");
/* harmony import */ var _Functions_ObjectToTypedNodes_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Functions/ObjectToTypedNodes.js */ "../../libs/amodx/binary/dist/Object/Functions/ObjectToTypedNodes.js");
/* harmony import */ var _Functions_TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Functions/TypedNodesToBuffer.js */ "../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js");




class BinaryObject {
    static nodes = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__.TypedNodes;
    static setUseSharedMemory(useSharedMemory) {
        _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__.BufferToObject.setUseSharedMemory(useSharedMemory);
    }
    static bufferToObject(buffer, byteOffSet = 0, byteLength = 0) {
        return _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__.BufferToObject.toObject(buffer, byteOffSet, byteLength);
    }
    static objectToBuffer(obj) {
        return _Functions_ObjectToTypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.ObjectToTypedNodes.toBuffer(obj);
    }
    static objectToTypedNodes(object) {
        return _Functions_ObjectToTypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.ObjectToTypedNodes.tokTypedNodes(object);
    }
    static typedNodeToBuffer(data) {
        return _Functions_TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__.TypedNodesToBuffer.toBuffer(data);
    }
    static bufferToTypedNodes(buffer, byteOffSet = 0, byteLength = 0) {
        return _Functions_BufferToObject_js__WEBPACK_IMPORTED_MODULE_1__.BufferToObject.toTypedNodes(buffer, byteOffSet, byteLength);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js"
/*!****************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Classes/TypedNode.js ***!
  \****************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedNode: () => (/* binding */ TypedNode)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");

class TypedNode {
    data;
    get length() {
        return this.data[2];
    }
    get marker() {
        return this.data[0];
    }
    get numberType() {
        return _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.MappedMarkertoPrimitive[this.marker];
    }
    get listType() {
        return this.data[1];
    }
    get value() {
        return this.data[3];
    }
    set value(data) {
        this.data[3] = data;
    }
    constructor(marker, value, listType = 0, length = 0) {
        this.data = [marker, listType, length, value];
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js"
/*!****************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryObjectMarkers: () => (/* binding */ BinaryObjectMarkers),
/* harmony export */   MappedMarkertoPrimitive: () => (/* binding */ MappedMarkertoPrimitive)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

var BinaryObjectMarkers;
(function (BinaryObjectMarkers) {
    BinaryObjectMarkers[BinaryObjectMarkers["Name"] = 0] = "Name";
    BinaryObjectMarkers[BinaryObjectMarkers["Object"] = 1] = "Object";
    BinaryObjectMarkers[BinaryObjectMarkers["ObjectEnd"] = 2] = "ObjectEnd";
    BinaryObjectMarkers[BinaryObjectMarkers["Array"] = 3] = "Array";
    BinaryObjectMarkers[BinaryObjectMarkers["ArrayEnd"] = 4] = "ArrayEnd";
    BinaryObjectMarkers[BinaryObjectMarkers["Int8"] = 5] = "Int8";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint8"] = 6] = "Uint8";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint8Clamped"] = 7] = "Uint8Clamped";
    BinaryObjectMarkers[BinaryObjectMarkers["Int16"] = 8] = "Int16";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint16"] = 9] = "Uint16";
    BinaryObjectMarkers[BinaryObjectMarkers["Float32"] = 10] = "Float32";
    BinaryObjectMarkers[BinaryObjectMarkers["Int32"] = 11] = "Int32";
    BinaryObjectMarkers[BinaryObjectMarkers["Uint32"] = 12] = "Uint32";
    BinaryObjectMarkers[BinaryObjectMarkers["Float64"] = 13] = "Float64";
    BinaryObjectMarkers[BinaryObjectMarkers["BigInt"] = 14] = "BigInt";
    BinaryObjectMarkers[BinaryObjectMarkers["BigUint"] = 15] = "BigUint";
    BinaryObjectMarkers[BinaryObjectMarkers["String"] = 16] = "String";
    BinaryObjectMarkers[BinaryObjectMarkers["Boolean"] = 17] = "Boolean";
    BinaryObjectMarkers[BinaryObjectMarkers["Undefined"] = 18] = "Undefined";
    BinaryObjectMarkers[BinaryObjectMarkers["ArrayBuffer"] = 19] = "ArrayBuffer";
    BinaryObjectMarkers[BinaryObjectMarkers["TypedArray"] = 20] = "TypedArray";
    BinaryObjectMarkers[BinaryObjectMarkers["Json"] = 21] = "Json";
    BinaryObjectMarkers[BinaryObjectMarkers["Blob"] = 22] = "Blob";
    BinaryObjectMarkers[BinaryObjectMarkers["Null"] = 23] = "Null";
})(BinaryObjectMarkers || (BinaryObjectMarkers = {}));
const MappedMarkertoPrimitive = {
    [BinaryObjectMarkers.Int8]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8,
    [BinaryObjectMarkers.Uint8]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8,
    [BinaryObjectMarkers.Uint8Clamped]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped,
    [BinaryObjectMarkers.Int16]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16,
    [BinaryObjectMarkers.Uint16]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16,
    [BinaryObjectMarkers.Float32]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32,
    [BinaryObjectMarkers.Int32]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32,
    [BinaryObjectMarkers.Uint32]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32,
    [BinaryObjectMarkers.Float64]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64,
    [BinaryObjectMarkers.BigInt]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt,
    [BinaryObjectMarkers.BigUint]: _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint,
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Functions/BufferToObject.js"
/*!***********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Functions/BufferToObject.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BufferToObject: () => (/* binding */ BufferToObject)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../Util/ByteDataGet.js */ "../../libs/amodx/binary/dist/Util/ByteDataGet.js");
/* harmony import */ var _Util_TypedArrayCreate_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/TypedArrayCreate.js */ "../../libs/amodx/binary/dist/Util/TypedArrayCreate.js");





class BufferToObject {
    static _mode = "object";
    static _sharedMemory = false;
    static _cobj = {};
    static _parents = [];
    static _objArray = [];
    static _name = "";
    static _length = 0;
    static _objCount = 0;
    static _inOject = false;
    static _newTypedNode(type, value, listType = 0) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_2__.TypedNode(type, value, listType);
    }
    static _assign(value) {
        if (this._mode == "object" || this._mode == "json") {
            if (Array.isArray(this._cobj)) {
                this._cobj.push(value);
            }
            else {
                this._cobj[this._name] = value;
            }
        }
        else {
            if (Array.isArray(this._cobj.value)) {
                this._cobj.value.push(value);
            }
            else {
                this._cobj.value[this._name] = value;
            }
        }
    }
    static markFunctions = {
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Name]: (dv, index) => {
            this._name = "";
            const length = Number(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1));
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 * 2;
            for (let i = index; i < index + length; i++) {
                this._name += String.fromCharCode(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, i));
            }
            return index + length * _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
        },
        //made this actually do something not sure if it is was meant not to
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object]: (dv, index) => {
            let newObj;
            if (this._mode == "object") {
                newObj = {};
            }
            else {
                newObj = this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object, {});
            }
            if (this._objCount != 0) {
                this._assign(newObj);
                this._parents.push(this._cobj);
            }
            this._objCount++;
            this._cobj = newObj;
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ObjectEnd]: (dv, index) => {
            if (this._parents.length > 0) {
                this._cobj = this._parents.pop();
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array]: (dv, index) => {
            let newObj;
            if (this._mode == "object") {
                newObj = [];
            }
            else {
                newObj = this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array, []);
            }
            if (this._objCount != 0) {
                this._assign(newObj);
                this._parents.push(this._cobj);
            }
            this._objCount++;
            this._cobj = newObj;
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayEnd]: (dv, index) => {
            if (this._parents.length > 0) {
                this._cobj = this._parents.pop();
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Boolean]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value ? false : true);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Boolean, value ? false : true));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Undefined]: (dv, index) => {
            if (this._mode != "type-node") {
                this._assign(undefined);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Undefined, undefined));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Null]: (dv, index) => {
            if (this._mode != "type-node") {
                this._assign(null);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Null, null));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int8]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Int8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int8, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8Clamped]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint8, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int16]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Int16](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int16, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int16 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint16]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint16](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint16, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint16 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float32]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Float32](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float32, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Float32 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int32]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Int32](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Int32, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Int32 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint32]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Uint32, value));
            }
            return (_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32 + index + 1);
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float64]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Float64](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Float64, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Float64 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigInt]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.BigInt](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigInt, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.BigInt + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigUint]: (dv, index) => {
            const value = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.BigUint](dv, index + 1);
            if (this._mode != "type-node") {
                this._assign(value);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.BigUint, value));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.BigUint + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String]: (dv, index) => {
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
            let string = "";
            for (let i = index; i < index + length; i++) {
                string += String.fromCharCode(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, i));
            }
            if (this._mode != "type-node") {
                this._assign(string);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String, string));
            }
            return index + length * _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray]: (dv, index) => {
            const type = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index + 1);
            if (type === undefined)
                throw new Error(`Not a valid type for a typed array ${type}`);
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 2);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 * 2 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32;
            let array;
            if (this._mode == "json") {
                array = [];
            }
            else {
                array = _Util_TypedArrayCreate_js__WEBPACK_IMPORTED_MODULE_4__.TypedArrayCreate[type](length, this._sharedMemory);
            }
            const func = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[type];
            for (let i = 0; i < length; i++) {
                array[i] = func(dv, index);
                index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.MappedByteCounts[type];
            }
            if (this._mode != "type-node") {
                this._assign(array);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray, array, type));
            }
            return index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Blob]: (dv, index) => {
            if (this._mode != "type-node") {
                this._assign(Blob);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Blob, undefined));
            }
            return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer]: (dv, index) => {
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32;
            const array = new Uint8Array(this._sharedMemory
                ? new SharedArrayBuffer(length)
                : new ArrayBuffer(length));
            for (let i = 0; i < length; i++) {
                array[i] = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
                index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8;
            }
            if (this._mode != "type-node") {
                this._assign(array.buffer);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer, array.buffer));
            }
            return index;
        },
        [_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json]: (dv, index) => {
            const length = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32](dv, index + 1);
            index += _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Float32 + _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
            let jsonString = "";
            for (let i = index; i < index + length; i++) {
                jsonString += String.fromCharCode(_Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, i));
            }
            const result = JSON.parse(jsonString);
            if (this._mode != "type-node") {
                this._assign(result);
            }
            else {
                this._assign(this._newTypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json, result));
            }
            return index + length * _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8;
        },
    };
    static setUseSharedMemory(useSharedMemory) {
        this._sharedMemory = useSharedMemory;
    }
    static toObject(buffer, byteOffSet = 0, byteOffSetEnd = 0) {
        this._mode = "object";
        let byteEnd;
        if (byteOffSetEnd == 0) {
            byteEnd = buffer.byteLength;
        }
        else {
            byteEnd = byteOffSet + byteOffSetEnd;
        }
        const dv = new DataView(buffer);
        this._objCount = 0;
        let index = byteOffSet;
        let markType = _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object;
        while (index < byteEnd) {
            markType = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
            index = this.markFunctions[markType](dv, index);
        }
        return this._cobj;
    }
    static toJSON(buffer, byteOffSet = 0, byteOffSetEnd = 0) {
        this._mode = "json";
        let byteEnd;
        if (byteOffSetEnd == 0) {
            byteEnd = buffer.byteLength;
        }
        else {
            byteEnd = byteOffSet + byteOffSetEnd;
        }
        const dv = new DataView(buffer);
        this._objCount = 0;
        let index = byteOffSet;
        let markType = _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object;
        while (index < byteEnd) {
            markType = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
            index = this.markFunctions[markType](dv, index);
        }
        return this._cobj;
    }
    static toTypedNodes(buffer, byteOffSet = 0, byteOffSetEnd = 0) {
        this._mode = "type-node";
        let byteEnd;
        if (byteOffSetEnd == 0) {
            byteEnd = buffer.byteLength;
        }
        else {
            byteEnd = byteOffSet + byteOffSetEnd;
        }
        this._mode = "object";
        const dv = new DataView(buffer);
        this._objCount = 0;
        let index = byteOffSet;
        let markType = _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object;
        while (index < byteEnd) {
            markType = _Util_ByteDataGet_js__WEBPACK_IMPORTED_MODULE_3__.ByteDataGet[_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8](dv, index);
            index = this.markFunctions[markType](dv, index);
        }
        return this._cobj;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Functions/ObjectToTypedNodes.js"
/*!***************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Functions/ObjectToTypedNodes.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ObjectToTypedNodes: () => (/* binding */ ObjectToTypedNodes)
/* harmony export */ });
/* harmony import */ var _Util_TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/TypedArrayMap.js */ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js");
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../TypedNodes.js */ "../../libs/amodx/binary/dist/Object/TypedNodes.js");
/* harmony import */ var _TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./TypedNodesToBuffer.js */ "../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js");




class ObjectToTypedNodes {
    static _name = "";
    static _traverseObj(obj) {
        const node = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.object({});
        for (const key of Object.keys(obj)) {
            const value = obj[key];
            this._name = key;
            if (typeof value == "undefined" || value === null) {
                node.value[key] = this._addPrimitive(value);
                continue;
            }
            if (value instanceof _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode) {
                node.value[key] = value;
                continue;
            }
            if (ArrayBuffer.isView(value)) {
                node.value[key] = this._addPrimitive(value);
                continue;
            }
            if (value instanceof ArrayBuffer ||
                (typeof SharedArrayBuffer !== "undefined" &&
                    value instanceof SharedArrayBuffer)) {
                node.value[key] = this._addPrimitive(value);
                continue;
            }
            if (value instanceof Blob ||
                (typeof File !== "undefined" && value instanceof File)) {
                continue;
            }
            if (typeof value == "object" && !Array.isArray(value)) {
                node.value[key] = this._traverseObj(value);
                continue;
            }
            if (typeof value == "object" && Array.isArray(value)) {
                node.value[key] = this._traverseArray(value);
                continue;
            }
            node.value[key] = this._addPrimitive(value);
        }
        return node;
    }
    static _traverseArray(array) {
        const node = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.array([]);
        for (const value of array) {
            if (typeof value == "undefined" || value === null) {
                node.value.push(this._addPrimitive(value));
                continue;
            }
            if (value instanceof _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode) {
                node.value.push(value);
                continue;
            }
            if (ArrayBuffer.isView(value)) {
                node.value.push(this._addPrimitive(value));
                continue;
            }
            if (typeof value == "object" && !Array.isArray(value)) {
                node.value.push(this._traverseObj(value));
                continue;
            }
            if (typeof value == "object" &&
                Array.isArray(value) &&
                !ArrayBuffer.isView(value)) {
                node.value.push(this._traverseArray(value));
                continue;
            }
            node.value.push(this._addPrimitive(value));
        }
        return node;
    }
    static _addPrimitive(node) {
        if (node === null) {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.null();
        }
        if (typeof node == "string") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.string(node);
        }
        if (typeof node == "number") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.float64(node);
        }
        if (typeof node == "boolean") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.boolean(node);
        }
        if (typeof node == "undefined") {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.undefined();
        }
        if (node instanceof ArrayBuffer ||
            (typeof SharedArrayBuffer !== "undefined" &&
                node instanceof SharedArrayBuffer)) {
            return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.arrayBuffer(node);
        }
        if (ArrayBuffer.isView(node)) {
            if (_Util_TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_0__.TypedArrayClassRecord.has(node.constructor)) {
                return _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.typedArray(_Util_TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_0__.TypedArrayClassRecord.get(node.constructor), node);
            }
        }
        if (node instanceof _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode) {
            return node;
        }
        throw new Error(`Unsuppourted type for DBO parser.`);
    }
    static tokTypedNodes(object) {
        if (typeof object == "object" && !Array.isArray(object)) {
            const parent = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.object({});
            parent.value = this._traverseObj(object).value;
            return parent;
        }
        if (typeof object == "object" && Array.isArray(object)) {
            const parent = _TypedNodes_js__WEBPACK_IMPORTED_MODULE_2__.TypedNodes.array([]);
            parent.value = this._traverseArray(object).value;
            return parent;
        }
        return this._addPrimitive(object);
    }
    static toBuffer(object) {
        const typedNodes = this.tokTypedNodes(object);
        return _TypedNodesToBuffer_js__WEBPACK_IMPORTED_MODULE_3__.TypedNodesToBuffer.toBuffer(typedNodes);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js"
/*!***************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/Functions/TypedNodesToBuffer.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedNodesToBuffer: () => (/* binding */ TypedNodesToBuffer)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_ByteEncoder_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/ByteEncoder.js */ "../../libs/amodx/binary/dist/Util/ByteEncoder.js");



class TypedNodesToBuffer {
    static _proto = [];
    static _tokenizeString(string) {
        for (let i = 0; i < string.length; i++) {
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, string.charCodeAt(i));
        }
    }
    static _traverseObj(data) {
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object);
        for (const key of Object.keys(data.value)) {
            let length = key.length;
            if (length > 255) {
                throw new Error("An object key cannot be longer then 255 chars.");
            }
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Name);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, key.length);
            this._tokenizeString(key);
            const node = data.value[key];
            if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseObj(node);
                continue;
            }
            if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseArray(node);
                continue;
            }
            this._tokenizePrimiives(node);
        }
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ObjectEnd);
    }
    static _traverseArray(data) {
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array);
        //for object array start and end marks
        const array = data.value;
        for (const node of array) {
            if (typeof node.value == "undefined" || node.value === null) {
                this._tokenizePrimiives(node);
                continue;
            }
            if (typeof node.value == "object" &&
                !Array.isArray(node.value) &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseObj(node);
                continue;
            }
            if (typeof node.value == "object" &&
                Array.isArray(node.value) &&
                !ArrayBuffer.isView(node.value)) {
                this._traverseArray(node);
                continue;
            }
            this._tokenizePrimiives(node);
        }
        this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayEnd);
    }
    static _tokenizePrimiives(node) {
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.String);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, node.value.length);
            for (let i = 0; i < node.value.length; i++) {
                this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, node.value.charCodeAt(i));
            }
            return;
        }
        if (typeof node.value == "number") {
            this._addMarker(node.marker);
            this._addToken(node.numberType, node.value);
            return;
        }
        if (typeof node.value == "boolean") {
            this._addMarker(node.marker);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, node.value ? 0 : 1);
            return;
        }
        if (node.value == null) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Null);
            return;
        }
        if (typeof node.value == "undefined") {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Undefined);
            return;
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.ArrayBuffer);
            const view = new Uint8Array(node.value);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, view.length);
            for (let i = 0; i < view.length; i++) {
                this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, view[i]);
            }
            return;
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray) {
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.TypedArray);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, node.listType);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, node.value.length);
            let array = node.value;
            for (let i = 0; i < array.length; i++) {
                this._addToken(node.listType, array[i]);
            }
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json) {
            let json = "";
            if (typeof node.value == "object") {
                json = JSON.stringify(node.value);
            }
            else {
                json = node.value;
            }
            this._addMarker(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Json);
            this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint32, json.length);
            for (let i = 0; i < json.length; i++) {
                this._addToken(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, json.charCodeAt(i));
            }
            return;
        }
    }
    static _tokenize(node) {
        //start as two bytes for the stand and end tags
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Object &&
            !Array.isArray(node.value)) {
            this._traverseObj(node);
        }
        if (node.marker == _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObjectMarkers.Array && Array.isArray(node.value)) {
            this._traverseArray(node);
        }
    }
    static toBuffer(data) {
        this._tokenize(data);
        const array = Uint8Array.from(this._proto);
        this._proto = [];
        return array.buffer;
    }
    static _addMarker(marker) {
        _Util_ByteEncoder_js__WEBPACK_IMPORTED_MODULE_2__.ByteEncoder.setValue(_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.BinaryNumberTypes.Uint8, marker).addBytes(this._proto);
    }
    static _addToken(type, value) {
        _Util_ByteEncoder_js__WEBPACK_IMPORTED_MODULE_2__.ByteEncoder.setValue(type, value).addBytes(this._proto);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/TypedNodes.js"
/*!*********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/TypedNodes.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedNodes: () => (/* binding */ TypedNodes)
/* harmony export */ });
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Constants/BinaryObjectMarkers.js */ "../../libs/amodx/binary/dist/Object/Constants/BinaryObjectMarkers.js");


class TypedNodes {
    static json(data) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Json, data);
    }
    static object(data) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Object, data);
    }
    static array(data) {
        if (!Array.isArray(data))
            throw new Error("Data for array must be an array.");
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Array, data);
    }
    static int8(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Int8, value);
    }
    static uIint8(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Uint8, value);
    }
    static int16(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Int16, value);
    }
    static uint16(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Uint16, value);
    }
    static uint32(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Uint32, value);
    }
    static int32(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Int32, value);
    }
    static float32(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Float32, value);
    }
    static float64(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Float64, value);
    }
    static bingInt(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.BigInt, value);
    }
    static bigUint(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.BigUint, value);
    }
    static boolean(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Boolean, value);
    }
    static undefined() {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Undefined, undefined);
    }
    static null() {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.Null, null);
    }
    static arrayBuffer(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.ArrayBuffer, value);
    }
    static typedArray(type, value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.TypedArray, 
        //@ts-ignore
        ArrayBuffer.isView(value) ? value : TypedArrayMap[type].from(value), type);
    }
    static string(value) {
        return new _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode(_Constants_BinaryObjectMarkers_js__WEBPACK_IMPORTED_MODULE_1__.BinaryObjectMarkers.String, value);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Object/index.js"
/*!****************************************************!*\
  !*** ../../libs/amodx/binary/dist/Object/index.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryObject: () => (/* reexport safe */ _BinaryObject_js__WEBPACK_IMPORTED_MODULE_2__.BinaryObject),
/* harmony export */   TypedNode: () => (/* reexport safe */ _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__.TypedNode),
/* harmony export */   TypedNodes: () => (/* reexport safe */ _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__.TypedNodes)
/* harmony export */ });
/* harmony import */ var _TypedNodes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TypedNodes.js */ "../../libs/amodx/binary/dist/Object/TypedNodes.js");
/* harmony import */ var _Classes_TypedNode_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/TypedNode.js */ "../../libs/amodx/binary/dist/Object/Classes/TypedNode.js");
/* harmony import */ var _BinaryObject_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BinaryObject.js */ "../../libs/amodx/binary/dist/Object/BinaryObject.js");





/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/BinaryStructs.js"
/*!************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/BinaryStructs.js ***!
  \************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryTags: () => (/* binding */ BinaryTags)
/* harmony export */ });
/* harmony import */ var _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Classes/RemoteBinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js");
/* harmony import */ var _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/BinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js");


class BinaryTags {
    static createTagManager(id) {
        return new _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__.BinaryStruct(id);
    }
    static createRemoteTagManager(id) {
        return new _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_0__.RemoteBinaryStruct(id);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js"
/*!*******************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js ***!
  \*******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryStruct: () => (/* binding */ BinaryStruct)
/* harmony export */ });
/* harmony import */ var _BinraryStructBase__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinraryStructBase */ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js");
/* harmony import */ var _Functions_CreateIndex__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Functions/CreateIndex */ "../../libs/amodx/binary/dist/Struct/Functions/CreateIndex.js");


class BinaryStruct extends _BinraryStructBase__WEBPACK_IMPORTED_MODULE_0__.BinraryStructBase {
    id;
    properties = [];
    constructor(id) {
        super(id);
        this.id = id;
    }
    registerProperty(...PropertyData) {
        PropertyData.forEach((_) => this.properties.push(_));
    }
    init(initData) {
        const data = (0,_Functions_CreateIndex__WEBPACK_IMPORTED_MODULE_1__.CreateIndex)(this.properties, initData?.numberOfIndexes, initData?.indexBufferMode == "shared");
        this.structData = data;
        this.data = new DataView(data.buffer);
        this.index = new DataView(data.indexBuffer);
        this.indexMap = data.indexMap;
        this.structArrayIndexes = data.structArrayIndexes;
        this.structSize = data.structSize;
        return data;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js"
/*!************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js ***!
  \************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinraryStructBase: () => (/* binding */ BinraryStructBase)
/* harmony export */ });
/* harmony import */ var _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/BinaryUtil.js */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");
/* harmony import */ var _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Constants/StructPropertyTypes.js */ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js");
/* harmony import */ var _Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Struct/Functions/GetIndexData.js */ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js");
/* harmony import */ var _Functions_CreateInstance_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Functions/CreateInstance.js */ "../../libs/amodx/binary/dist/Struct/Functions/CreateInstance.js");
/* harmony import */ var _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/BinaryArrays.js */ "../../libs/amodx/binary/dist/Util/BinaryArrays.js");





class BinraryStructBase {
    id;
    byteOffSet = 0;
    structSize = 0;
    structArrayIndexes = 0;
    structArrayIndex = 0;
    structData;
    data = new DataView(new ArrayBuffer(0));
    indexMap = {};
    index = new DataView(new ArrayBuffer(0));
    constructor(id) {
        this.id = id;
    }
    setData(data) {
        this.data = data;
    }
    setBuffer(data) {
        this.data = new DataView(data);
    }
    getBuffer() {
        if (this.data instanceof DataView) {
            return this.data.buffer;
        }
        return this.data;
    }
    setStructArrayIndex(index) {
        this.structArrayIndex = index;
        this.byteOffSet = index * this.structSize;
    }
    getProperty(id) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(this.data.getUint8(indexData[0] + this.byteOffSet), indexData[1], indexData[2]);
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedNumber(this.data, indexData[0] + this.byteOffSet, indexData[2]);
        }
        return -Infinity;
    }
    setProperty(id, value) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
            this.data.setUint8(indexData[0] + this.byteOffSet, _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(this.data.getUint8(indexData[0] + this.byteOffSet), indexData[1], value, indexData[2]));
            return true;
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
            _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setTypedNumber(this.data, indexData[0] + this.byteOffSet, indexData[2], value);
            return true;
        }
        return false;
    }
    getArrayPropertyValue(id, index) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedNumber(this.data, indexData[0] +
                this.byteOffSet +
                index * _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(indexData[2]), indexData[2]);
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
            return _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_4__.BinaryArrays.getBitArrayIndexView(this.data, indexData[0] + this.byteOffSet, index);
        }
        throw new Error(`Tag with id: ${id} is not an array.`);
    }
    /**## getArrayTagByteIndex
     *  Get the actual byte index for the provided index of the array.
     * @param id
     * @param index
     * @returns
     */
    getArrayPropertyByteIndex(id, index) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            return (indexData[0] +
                this.byteOffSet +
                index * _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(indexData[2]));
        }
        return -Infinity;
    }
    setArrayPropertyValue(id, index, value) {
        const byteIndex = this.indexMap[id];
        if (byteIndex === undefined) {
            throw new Error(`Tag with id: ${id} does not exist.`);
        }
        const indexData = (0,_Struct_Functions_GetIndexData_js__WEBPACK_IMPORTED_MODULE_2__.GetIndexData)(this.index, byteIndex);
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            return _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setTypedNumber(this.data, indexData[0] +
                this.byteOffSet +
                index * _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(indexData[2]), indexData[2], value);
        }
        if (indexData[4] == _Constants_StructPropertyTypes_js__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
            return _Util_BinaryArrays_js__WEBPACK_IMPORTED_MODULE_4__.BinaryArrays.setBitArrayIndexView(this.data, indexData[0] + this.byteOffSet, index, value);
        }
        return -Infinity;
    }
    /**## instantiate
     * Creates an object to read/write to the struct buffer.
     * @param structArrayIndex - Default is the current index.
     * @returns
     */
    instantiate() {
        const instance = (0,_Functions_CreateInstance_js__WEBPACK_IMPORTED_MODULE_3__.CreateInstance)(this.structData);
        instance.setBuffer(this.getBuffer());
        instance.setIndex(this.structArrayIndex);
        return instance;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js"
/*!*************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InstantiatedStruct: () => (/* binding */ InstantiatedStruct)
/* harmony export */ });
class InstantiatedStruct {
    structByteOffSet = 0;
    structSize = 0;
    structArrayIndexes = 0;
    structArrayIndex = 0;
    structData;
    setData(view) {
        this.structData = view;
    }
    setBuffer(buffer) {
        this.structData = new DataView(buffer);
    }
    setIndex(index) {
        this.structArrayIndex = index;
        this.structByteOffSet = index * this.structSize;
    }
    serialize() {
        throw new Error("Not implemented");
    }
    deserialize(data) {
        throw new Error("Not implemented");
    }
    createClone() {
        throw new Error("Not implemented");
    }
    setDefaults() {
        throw new Error("Not implemented");
    }
    getKeys() {
        throw new Error("Not implemented");
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js"
/*!*************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js ***!
  \*************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RemoteBinaryStruct: () => (/* binding */ RemoteBinaryStruct)
/* harmony export */ });
/* harmony import */ var _BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinraryStructBase.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js");

class RemoteBinaryStruct extends _BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_0__.BinraryStructBase {
    id;
    constructor(id) {
        super(id);
        this.id = id;
    }
    init(data) {
        this.structData = data;
        this.data = new DataView(data.buffer);
        this.index = new DataView(data.indexBuffer);
        this.indexMap = data.indexMap;
        this.structArrayIndexes = data.structArrayIndexes;
        this.structSize = data.structSize;
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js"
/*!****************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js ***!
  \****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StructPropertyTypes: () => (/* binding */ StructPropertyTypes)
/* harmony export */ });
var StructPropertyTypes;
(function (StructPropertyTypes) {
    StructPropertyTypes[StructPropertyTypes["Boolean"] = 0] = "Boolean";
    StructPropertyTypes[StructPropertyTypes["TypedNumber"] = 1] = "TypedNumber";
    StructPropertyTypes[StructPropertyTypes["TypedNumberArray"] = 2] = "TypedNumberArray";
    StructPropertyTypes[StructPropertyTypes["BitArray"] = 3] = "BitArray";
    StructPropertyTypes[StructPropertyTypes["Vector2"] = 4] = "Vector2";
    StructPropertyTypes[StructPropertyTypes["Vector3"] = 5] = "Vector3";
    StructPropertyTypes[StructPropertyTypes["Vector4"] = 6] = "Vector4";
})(StructPropertyTypes || (StructPropertyTypes = {}));


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Functions/CreateIndex.js"
/*!********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Functions/CreateIndex.js ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateIndex: () => (/* binding */ CreateIndex)
/* harmony export */ });
/* harmony import */ var _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Util/BinaryUtil.js */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");
/* harmony import */ var _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Constants/BinaryTypes */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Constants/StructPropertyTypes */ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js");
/* harmony import */ var _GetIndexData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./GetIndexData */ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js");




const PropertyIndexSize = _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint32 * 2 + _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_1__.ByteCounts.Uint8 * 3;
function CreateIndex(schemaNodes, structArrayIndexes = 1, shared = false) {
    const schema = new Map();
    for (const node of schemaNodes) {
        schema.set(node.id, node);
    }
    const propertyDefaults = {};
    /*
  [Process properties]
  */
    const headers = new Map();
    const booleans = [];
    const numbers = [];
    const typedNumbers = new Map();
    const typedNumbersArrays = new Map();
    const vector2s = new Map();
    const vector3s = new Map();
    const vector4s = new Map();
    const bitArrays = [];
    schema.forEach((property) => {
        if (property.default)
            propertyDefaults[property.id] = property.default;
        if (property.type == "header") {
            let properties = headers.get(property.numberType);
            if (!properties) {
                properties = [];
                headers.set(property.numberType, properties);
            }
            properties.push(property);
        }
        if (property.type == "boolean") {
            booleans.push(property);
        }
        if (property.type == "number") {
            const range = property.range;
            const bitSize = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.calculateBitsNeeded(range[0], range[1]);
            numbers[bitSize] ??= [];
            numbers[bitSize].push(property);
        }
        if (property.type == "typed-number") {
            let properties = typedNumbers.get(property.numberType);
            if (!properties) {
                properties = [];
                typedNumbers.set(property.numberType, properties);
            }
            properties.push(property);
        }
        if (property.type == "typed-number-array") {
            let arrayproperties = typedNumbersArrays.get(property.numberType);
            if (!arrayproperties) {
                arrayproperties = [];
                typedNumbersArrays.set(property.numberType, arrayproperties);
            }
            arrayproperties.push(property);
        }
        if (property.type == "vector-2") {
            let vectorProperties = vector2s.get(property.numberType);
            if (!vectorProperties) {
                vectorProperties = [];
                vector2s.set(property.numberType, vectorProperties);
            }
            vectorProperties.push(property);
        }
        if (property.type == "vector-3") {
            let vectorProperties = vector3s.get(property.numberType);
            if (!vectorProperties) {
                vectorProperties = [];
                vector3s.set(property.numberType, vectorProperties);
            }
            vectorProperties.push(property);
        }
        if (property.type == "vector-4") {
            let vectorProperties = vector4s.get(property.numberType);
            if (!vectorProperties) {
                vectorProperties = [];
                vector4s.set(property.numberType, vectorProperties);
            }
            vectorProperties.push(property);
        }
        if (property.type == "bit-array") {
            bitArrays.push(property);
        }
    });
    /*
  [Build Index]
  */
    const indexSize = schema.size * PropertyIndexSize;
    let indexBuffer = new ArrayBuffer(indexSize);
    if (shared) {
        indexBuffer = new SharedArrayBuffer(indexSize);
    }
    const indexMap = {};
    const index = new DataView(indexBuffer);
    let indexBufferIndex = 0;
    let structSize = 0;
    let bitIndex = 0;
    let bitSize = 1;
    /*
  [Headers]
  */
    headers.forEach((structProperties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < structProperties.length; i++) {
            const headerProperties = structProperties[i];
            indexMap[headerProperties.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, headerProperties.numberType, 0, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.TypedNumber);
            structSize += byteSise;
        }
    });
    /*
  [Booleans]
  */
    bitSize = 1;
    for (let i = 0; i < booleans.length; i++) {
        const booleanProperty = booleans[i];
        indexMap[booleanProperty.id] = indexBufferIndex;
        indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, bitIndex, bitSize, 0, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Boolean);
        bitIndex++;
        if (bitIndex >= 8) {
            structSize++;
            bitIndex = 0;
        }
    }
    /*
  [Typed Numbers]
  */
    bitIndex = 0;
    structSize++;
    typedNumbers.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const typedNumberProperty = properties[i];
            indexMap[typedNumberProperty.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, typedNumberProperty.numberType, 0, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.TypedNumber);
            structSize += byteSise;
        }
    });
    /*
  [Typed Numbers Arrays]
  */
    structSize++;
    typedNumbersArrays.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const typedNumberArrayProperty = properties[i];
            indexMap[typedNumberArrayProperty.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, typedNumberArrayProperty.numberType, typedNumberArrayProperty.length, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.TypedNumberArray);
            structSize += byteSise * typedNumberArrayProperty.length;
        }
    });
    /*
  [vector 2s]
  */
    structSize++;
    vector2s.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const vector2Propeerty = properties[i];
            indexMap[vector2Propeerty.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, vector2Propeerty.numberType, 2, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Vector2);
            structSize += byteSise * 2;
        }
    });
    /*
  [vector 3s]
  */
    structSize++;
    vector3s.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const Property = properties[i];
            indexMap[Property.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, Property.numberType, 3, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Vector3);
            structSize += byteSise * 3;
        }
    });
    /*
  [vector 4s]
  */
    structSize++;
    vector4s.forEach((properties, type) => {
        const byteSise = _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getTypedSize(type);
        for (let i = 0; i < properties.length; i++) {
            const Property = properties[i];
            indexMap[Property.id] = indexBufferIndex;
            indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, Property.numberType, 4, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.Vector4);
            structSize += byteSise * 4;
        }
    });
    /*
  [bit arrays]
  */
    structSize++;
    bitArrays.forEach((properties) => {
        const byteSise = Math.ceil(properties.length / 8) + 1;
        indexMap[properties.id] = indexBufferIndex;
        indexBufferIndex = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.SetIndexData)(index, indexBufferIndex, structSize, 0, byteSise, properties.length, _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_2__.StructPropertyTypes.BitArray);
        structSize += byteSise;
    });
    /*
  [Create Remote Property Manager Data]
  */
    const remoteData = {
        bufferSize: structSize * structArrayIndexes,
        buffer: new ArrayBuffer(0),
        indexBuffer,
        indexMap,
        propertyDefaults,
        structSize,
        structArrayIndexes,
    };
    return remoteData;
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Functions/CreateInstance.js"
/*!***********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Functions/CreateInstance.js ***!
  \***********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateInstance: () => (/* binding */ CreateInstance)
/* harmony export */ });
/* harmony import */ var _Classes_InstantiatedStruct__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Classes/InstantiatedStruct */ "../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js");
/* harmony import */ var _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Constants/StructPropertyTypes */ "../../libs/amodx/binary/dist/Struct/Constants/StructPropertyTypes.js");
/* harmony import */ var _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Util/BinaryUtil */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");
/* harmony import */ var _GetIndexData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./GetIndexData */ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js");
/* harmony import */ var _Util_TypedArrayMap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../Util/TypedArrayMap */ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js");
/* harmony import */ var _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../Util/BinaryArrays */ "../../libs/amodx/binary/dist/Util/BinaryArrays.js");
/* harmony import */ var _Arrays_BitArray__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../Arrays/BitArray */ "../../libs/amodx/binary/dist/Arrays/BitArray.js");







const vector2Indexes = { x: 0, y: 1 };
const vector3Indexes = { x: 0, y: 1, z: 2 };
const vector4Indexes = { x: 0, y: 1, z: 2, w: 3 };
function CreateInstance(data) {
    const index = new DataView(data.indexBuffer);
    const GeneratedClass = class extends _Classes_InstantiatedStruct__WEBPACK_IMPORTED_MODULE_0__.InstantiatedStruct {
        constructor() {
            super();
            this.structSize = data.structSize;
            this.structArrayIndexes = data.structArrayIndexes;
        }
        _props = new Map();
    };
    const keys = [];
    Object.defineProperty(GeneratedClass.prototype, "createClone", {
        get() {
            return () => {
                const clone = new GeneratedClass();
                if (this.structData?.buffer)
                    clone.setBuffer(this.structData.buffer);
                clone.setIndex(this.structArrayIndex);
                return clone;
            };
        },
    });
    Object.defineProperty(GeneratedClass.prototype, "getKeys", {
        get() {
            return () => keys;
        },
    });
    const seralize = (parent) => {
        const object = {};
        for (const [key, propertyByteIndex] of Object.entries(data.indexMap)) {
            const [byteIndex, bitOffSet, bitSize, length, type] = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.GetIndexData)(index, propertyByteIndex);
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
                object[key] = Boolean(parent[key]);
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
                object[key] = Number(parent[key]);
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
                const array = new _Util_TypedArrayMap__WEBPACK_IMPORTED_MODULE_4__.TypedArrayClassMap[bitSize](length);
                for (let i = 0; i < length; i++) {
                    array[i] = parent[key][i];
                }
                object[key] = array;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
                const array = new Uint8Array(Math.ceil(length / 8));
                const view = new DataView(array.buffer);
                for (let i = 0; i < length; i++) {
                    _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__.BinaryArrays.setBitArrayIndexView(view, 0, i, parent[key][i]);
                }
                object[key] = array;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector2) {
                object[key] = {
                    x: parent[key].x,
                    y: parent[key].y,
                };
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector3) {
                object[key] = {
                    x: parent[key].x,
                    y: parent[key].y,
                    z: parent[key].z,
                };
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector4) {
                object[key] = {
                    x: parent[key].x,
                    y: parent[key].y,
                    z: parent[key].z,
                    w: parent[key].w,
                };
            }
        }
        return object;
    };
    const deserialize = (parent, seralized) => {
        for (const [key, propertyByteIndex] of Object.entries(data.indexMap)) {
            const [byteIndex, bitOffSet, bitSize, length, type] = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.GetIndexData)(index, propertyByteIndex);
            if (seralized[key] === undefined)
                continue;
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
                parent[key] = seralized[key] ? 1 : 0;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
                parent[key] = Number(seralized[key]);
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
                for (let i = 0; i < seralized[key].length; i++) {
                    parent[key][i] = seralized[key][i];
                }
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
                const bitArray = new _Arrays_BitArray__WEBPACK_IMPORTED_MODULE_6__.BitArray(seralized[key]);
                const t1 = [];
                const t2 = [];
                for (let i = 0; i < length; i++) {
                    parent[key][i] = bitArray[i];
                    t1[i] = parent[key][i];
                    t2[i] = bitArray[i];
                }
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector2) {
                parent[key].x = seralized[key].x;
                parent[key].y = seralized[key].y;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector3) {
                parent[key].x = seralized[key].x;
                parent[key].y = seralized[key].y;
                parent[key].z = seralized[key].z;
            }
            if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector4) {
                parent[key].x = seralized[key].x;
                parent[key].y = seralized[key].y;
                parent[key].z = seralized[key].z;
                parent[key].w = seralized[key].w;
            }
        }
    };
    Object.defineProperty(GeneratedClass.prototype, "serialize", {
        get() {
            return () => seralize(this);
        },
    });
    Object.defineProperty(GeneratedClass.prototype, "deserialize", {
        get() {
            return (data) => deserialize(this, data);
        },
    });
    Object.defineProperty(GeneratedClass.prototype, "setDefaults", {
        get() {
            return () => {
                for (const [id, value] of Object.entries(data.propertyDefaults)) {
                    const v = this[id];
                    if (Array.isArray(v) && Array.isArray(value)) {
                        for (let i = 0; i < value.length; i++) {
                            v[i] = value[i];
                        }
                        continue;
                    }
                    if (typeof v == "object" && typeof value == "object") {
                        for (const key of Object.keys(value)) {
                            v[key] = value[key];
                        }
                        continue;
                    }
                    if (typeof v == "number" && typeof value == "number") {
                        this[id] = value;
                    }
                }
            };
        },
    });
    for (const [key, propertyByteIndex] of Object.entries(data.indexMap)) {
        keys.push(key);
        const [byteIndex, bitOffSet, bitSize, length, type] = (0,_GetIndexData__WEBPACK_IMPORTED_MODULE_3__.GetIndexData)(index, propertyByteIndex);
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Boolean) {
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getBitValue(this.structData.getUint8(byteIndex + this.structByteOffSet), bitOffSet, bitSize);
                },
                set(value) {
                    this.structData.setUint8(byteIndex + this.structByteOffSet, _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setBitValue(this.structData.getUint8(byteIndex + this.structByteOffSet), bitOffSet, value, bitSize));
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumber) {
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(this.structData, byteIndex + this.structByteOffSet, bitSize);
                },
                set(value) {
                    _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(this.structData, byteIndex + this.structByteOffSet, bitSize, value);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.BitArray) {
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy(new Array(length), {
                            get(target, index) {
                                return _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__.BinaryArrays.getBitArrayIndexView(self.structData, byteIndex + self.structByteOffSet, +index);
                            },
                            set(target, index, value) {
                                _Util_BinaryArrays__WEBPACK_IMPORTED_MODULE_5__.BinaryArrays.setBitArrayIndexView(self.structData, byteIndex + self.structByteOffSet, +index, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.TypedNumberArray) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy(new Array(length), {
                            get(target, index) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    +index * typedNumberSize, bitSize);
                            },
                            set(target, index, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    +index * typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector2) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy({}, {
                            get(target, property) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector2Indexes[property] *
                                        typedNumberSize, bitSize);
                            },
                            set(target, property, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector2Indexes[property] *
                                        typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector3) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy({}, {
                            get(target, property) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector3Indexes[property] *
                                        typedNumberSize, bitSize);
                            },
                            set(target, property, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector3Indexes[property] *
                                        typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
        if (type == _Constants_StructPropertyTypes__WEBPACK_IMPORTED_MODULE_1__.StructPropertyTypes.Vector4) {
            const typedNumberSize = _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedSize(bitSize);
            Object.defineProperty(GeneratedClass.prototype, key, {
                get() {
                    if (!this._props)
                        this._props = new Map();
                    const self = this;
                    if (!self._props.has(key)) {
                        const proxy = new Proxy({}, {
                            get(target, property) {
                                return _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.getTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector4Indexes[property] *
                                        typedNumberSize, bitSize);
                            },
                            set(target, property, value) {
                                _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_2__.BinaryUtil.setTypedNumber(self.structData, byteIndex +
                                    self.structByteOffSet +
                                    vector4Indexes[property] *
                                        typedNumberSize, bitSize, value);
                                return true;
                            },
                        });
                        self._props.set(key, proxy);
                    }
                    return self._props.get(key);
                },
            });
        }
    }
    return new GeneratedClass();
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js"
/*!*********************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Functions/GetIndexData.js ***!
  \*********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GetIndexData: () => (/* binding */ GetIndexData),
/* harmony export */   SetIndexData: () => (/* binding */ SetIndexData)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../Constants/BinaryTypes */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Util/BinaryUtil */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");


const StuctIndexData = [0, 0, 0, 0, 0];
const GetIndexData = (data, indexBufferIndex) => {
    StuctIndexData[0] = data.getUint32(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32);
    StuctIndexData[1] = data.getUint8(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8);
    StuctIndexData[2] = data.getUint8(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8);
    StuctIndexData[3] = data.getUint32(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32);
    StuctIndexData[4] = data.getUint8(indexBufferIndex);
    indexBufferIndex += _Util_BinaryUtil__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil.getTypedSize(_Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8);
    return StuctIndexData;
};
const SetIndexData = (data, indexBufferIndex, byteIndex, bitOffSet, bitSize, length, type) => {
    data.setUint32(indexBufferIndex, byteIndex);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint32;
    data.setUint8(indexBufferIndex, bitOffSet);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint8;
    data.setUint8(indexBufferIndex, bitSize);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint8;
    data.setUint32(indexBufferIndex, length);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint32;
    data.setUint8(indexBufferIndex, type);
    indexBufferIndex += _Constants_BinaryTypes__WEBPACK_IMPORTED_MODULE_0__.ByteCounts.Uint8;
    return indexBufferIndex;
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructData.types.js"
/*!***************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Types/BinaryStructData.types.js ***!
  \***************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructSchema.types.js"
/*!*****************************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Types/BinaryStructSchema.types.js ***!
  \*****************************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/Types/index.js"
/*!**********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/Types/index.js ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _BinaryStructSchema_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryStructSchema.types */ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructSchema.types.js");
/* harmony import */ var _BinaryStructData_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./BinaryStructData.types */ "../../libs/amodx/binary/dist/Struct/Types/BinaryStructData.types.js");




/***/ },

/***/ "../../libs/amodx/binary/dist/Struct/index.js"
/*!****************************************************!*\
  !*** ../../libs/amodx/binary/dist/Struct/index.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryStruct: () => (/* reexport safe */ _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_2__.BinaryStruct),
/* harmony export */   BinaryTags: () => (/* reexport safe */ _BinaryStructs_js__WEBPACK_IMPORTED_MODULE_0__.BinaryTags),
/* harmony export */   BinaryUtil: () => (/* reexport safe */ _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_6__.BinaryUtil),
/* harmony export */   BinraryStructBase: () => (/* reexport safe */ _Classes_BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_3__.BinraryStructBase),
/* harmony export */   InstantiatedStruct: () => (/* reexport safe */ _Classes_InstantiatedStruct_js__WEBPACK_IMPORTED_MODULE_4__.InstantiatedStruct),
/* harmony export */   RemoteBinaryStruct: () => (/* reexport safe */ _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__.RemoteBinaryStruct)
/* harmony export */ });
/* harmony import */ var _BinaryStructs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryStructs.js */ "../../libs/amodx/binary/dist/Struct/BinaryStructs.js");
/* harmony import */ var _Classes_RemoteBinaryStruct_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Classes/RemoteBinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/RemoteBinaryStruct.js");
/* harmony import */ var _Classes_BinaryStruct_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Classes/BinaryStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinaryStruct.js");
/* harmony import */ var _Classes_BinraryStructBase_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Classes/BinraryStructBase.js */ "../../libs/amodx/binary/dist/Struct/Classes/BinraryStructBase.js");
/* harmony import */ var _Classes_InstantiatedStruct_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Classes/InstantiatedStruct.js */ "../../libs/amodx/binary/dist/Struct/Classes/InstantiatedStruct.js");
/* harmony import */ var _Types_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Types/index.js */ "../../libs/amodx/binary/dist/Struct/Types/index.js");
/* harmony import */ var _Util_BinaryUtil_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../Util/BinaryUtil.js */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");









/***/ },

/***/ "../../libs/amodx/binary/dist/Util/BinaryArrays.js"
/*!*********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/BinaryArrays.js ***!
  \*********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryArrays: () => (/* binding */ BinaryArrays)
/* harmony export */ });
/* harmony import */ var _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./BinaryUtil */ "../../libs/amodx/binary/dist/Util/BinaryUtil.js");

class BinaryArrays {
    static getBitArrayIndexView(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, arrayBitIndex, 1);
    }
    static setBitArrayIndexView(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        data.setUint8(arrayByteIndex + byteOffset, _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, arrayBitIndex, value, 1));
    }
    static getBitArrayIndex(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data[arrayByteIndex + byteOffset];
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, arrayBitIndex, 1);
    }
    static setBitArrayIndex(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 8) >> 0;
        const arrayBitIndex = arrayIndex - arrayByteIndex * 8;
        const arrayByte = data[arrayByteIndex + byteOffset];
        data[arrayByteIndex + byteOffset] = _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, arrayBitIndex, value, 1);
    }
    static getNibbleArrayIndex(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 2) >> 0;
        const isHighNibble = arrayIndex % 2 === 0;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, isHighNibble ? 4 : 0, 4);
    }
    static setNibbleArrayIndex(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 2) >> 0;
        const isHighNibble = arrayIndex % 2 === 0;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        data.setUint8(arrayByteIndex + byteOffset, _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, isHighNibble ? 4 : 0, value, 4));
    }
    static getHalfNibbleArrayIndex(data, byteOffset, arrayIndex) {
        const arrayByteIndex = (arrayIndex / 4) >> 0;
        const nibbleIndex = arrayIndex % 4;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        return _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.getBitValue(arrayByte, nibbleIndex * 2, 2);
    }
    static setHalfNibbleArrayIndex(data, byteOffset, arrayIndex, value) {
        const arrayByteIndex = (arrayIndex / 4) >> 0;
        const nibbleIndex = arrayIndex % 4;
        const arrayByte = data.getUint8(arrayByteIndex + byteOffset);
        data.setUint8(arrayByteIndex + byteOffset, _BinaryUtil__WEBPACK_IMPORTED_MODULE_0__.BinaryUtil.setBitValue(arrayByte, nibbleIndex * 2, value, 2));
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/BinaryUtil.js"
/*!*******************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/BinaryUtil.js ***!
  \*******************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryUtil: () => (/* binding */ BinaryUtil)
/* harmony export */ });
/* harmony import */ var _ByteDataGet_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ByteDataGet.js */ "../../libs/amodx/binary/dist/Util/ByteDataGet.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_ByteDataSet_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Util/ByteDataSet.js */ "../../libs/amodx/binary/dist/Util/ByteDataSet.js");



class BinaryUtil {
    static setTypedNumber(data, index, numberType, value) {
        return _Util_ByteDataSet_js__WEBPACK_IMPORTED_MODULE_2__.ByteDataSet[numberType](data, index, value);
    }
    static getTypedNumber(data, index, numberType) {
        return _ByteDataGet_js__WEBPACK_IMPORTED_MODULE_0__.ByteDataGet[numberType](data, index);
    }
    static calculateBitsNeeded(min, max) {
        let range = max - min;
        return Math.ceil(Math.log2(range));
    }
    static getTypedSize(type) {
        return _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_1__.MappedByteCounts[type];
    }
    static getBitValue(data, bitIndex, bitSize) {
        const mask = 2 ** bitSize - 1;
        return ((mask << bitIndex) & data) >>> bitIndex;
    }
    static setBitValue(data, bitIndex, value, bitSize) {
        const mask = 2 ** bitSize - 1;
        return (data & ~(mask << bitIndex)) | ((value & mask) << bitIndex);
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/ByteDataGet.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/ByteDataGet.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ByteDataGet: () => (/* binding */ ByteDataGet)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const ByteDataGet = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: (dv, index) => dv.getInt8(index),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: (dv, index) => dv.getUint8(index),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: (dv, index) => dv.getUint8(index),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: (dv, index) => dv.getInt16(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: (dv, index) => dv.getUint16(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: (dv, index) => dv.getFloat32(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: (dv, index) => dv.getInt32(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: (dv, index) => dv.getUint32(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: (dv, index) => dv.getFloat64(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: (dv, index) => dv.getBigInt64(index, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: (dv, index) => dv.getBigUint64(index, true),
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/ByteDataSet.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/ByteDataSet.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ByteDataSet: () => (/* binding */ ByteDataSet)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const ByteDataSet = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: (dv, index, value) => dv.setInt8(index, value),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: (dv, index, value) => dv.setUint8(index, value),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: (dv, index, value) => dv.setUint8(index, value),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: (dv, index, value) => dv.setInt16(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: (dv, index, value) => dv.setUint16(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: (dv, index, value) => dv.setFloat32(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: (dv, index, value) => dv.setInt32(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: (dv, index, value) => dv.setUint32(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: (dv, index, value) => dv.setFloat64(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: (dv, index, value) => dv.setBigInt64(index, value, true),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: (dv, index, value) => dv.setBigUint64(index, value, true),
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/ByteEncoder.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/ByteEncoder.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ByteEncoder: () => (/* binding */ ByteEncoder)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _ByteDataSet_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ByteDataSet.js */ "../../libs/amodx/binary/dist/Util/ByteDataSet.js");


class ByteEncoder {
    static view = new DataView(new ArrayBuffer(8));
    static count = 0;
    static value = 0;
    static setValue(type, value) {
        this.value = value;
        _ByteDataSet_js__WEBPACK_IMPORTED_MODULE_1__.ByteDataSet[type](this.view, 0, value);
        this.count = _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.MappedByteCounts[type];
        return this;
    }
    static addBytes(data) {
        for (let i = 0; i < this.count; i++) {
            data.push(this.view.getUint8(i));
        }
    }
}


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/TypedArrayCreate.js"
/*!*************************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/TypedArrayCreate.js ***!
  \*************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedArrayCreate: () => (/* binding */ TypedArrayCreate)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const TypedArrayCreate = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: (length, sharedMemory = false) => new Int8Array(sharedMemory
        ? new SharedArrayBuffer(length * Int8Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Int8Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: (length, sharedMemory = false) => new Uint8Array(sharedMemory
        ? new SharedArrayBuffer(length * Uint8Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint8Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: (length, sharedMemory = false) => new Uint8ClampedArray(sharedMemory
        ? new SharedArrayBuffer(length * Uint8ClampedArray.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint8ClampedArray.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: (length, sharedMemory = false) => new Int16Array(sharedMemory
        ? new SharedArrayBuffer(length * Int16Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Int16Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: (length, sharedMemory = false) => new Uint16Array(sharedMemory
        ? new SharedArrayBuffer(length * Uint16Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint16Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: (length, sharedMemory = false) => new Int32Array(sharedMemory
        ? new SharedArrayBuffer(length * Int32Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Int32Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: (length, sharedMemory = false) => new Uint32Array(sharedMemory
        ? new SharedArrayBuffer(length * Uint32Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Uint32Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: (length, sharedMemory = false) => new Float32Array(sharedMemory
        ? new SharedArrayBuffer(length * Float32Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Float32Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: (length, sharedMemory = false) => new Float64Array(sharedMemory
        ? new SharedArrayBuffer(length * Float64Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * Float64Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: (length, sharedMemory = false) => new BigInt64Array(sharedMemory
        ? new SharedArrayBuffer(length * BigInt64Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * BigInt64Array.BYTES_PER_ELEMENT)),
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: (length, sharedMemory = false) => new BigUint64Array(sharedMemory
        ? new SharedArrayBuffer(length * BigUint64Array.BYTES_PER_ELEMENT)
        : new ArrayBuffer(length * BigUint64Array.BYTES_PER_ELEMENT)),
};


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js"
/*!**********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/TypedArrayMap.js ***!
  \**********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedArrayClassMap: () => (/* binding */ TypedArrayClassMap),
/* harmony export */   TypedArrayClassRecord: () => (/* binding */ TypedArrayClassRecord)
/* harmony export */ });
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");

const TypedArrayClassMap = {
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8]: Int8Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8]: Uint8Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped]: Uint8ClampedArray,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16]: Int16Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16]: Uint16Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32]: Float32Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32]: Int32Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32]: Uint32Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64]: Float64Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt]: BigInt64Array,
    [_Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint]: BigUint64Array,
};
const TypedArrayClassRecord = new Map([
    [Int8Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int8],
    [Uint8Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8],
    [Uint8ClampedArray, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint8Clamped],
    [Int16Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int16],
    [Uint16Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint16],
    [Int32Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Int32],
    [Uint32Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Uint32],
    [Float32Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float32],
    [Float64Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.Float64],
    [BigInt64Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigInt],
    [BigUint64Array, _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_0__.BinaryNumberTypes.BigUint],
]);


/***/ },

/***/ "../../libs/amodx/binary/dist/Util/TypedArrays.js"
/*!********************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/TypedArrays.js ***!
  \********************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);



/***/ },

/***/ "../../libs/amodx/binary/dist/Util/index.js"
/*!**************************************************!*\
  !*** ../../libs/amodx/binary/dist/Util/index.js ***!
  \**************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TypedArrayClassMap: () => (/* reexport safe */ _TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_1__.TypedArrayClassMap),
/* harmony export */   TypedArrayClassRecord: () => (/* reexport safe */ _TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_1__.TypedArrayClassRecord)
/* harmony export */ });
/* harmony import */ var _TypedArrays_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./TypedArrays.js */ "../../libs/amodx/binary/dist/Util/TypedArrays.js");
/* harmony import */ var _TypedArrayMap_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./TypedArrayMap.js */ "../../libs/amodx/binary/dist/Util/TypedArrayMap.js");




/***/ },

/***/ "../../libs/amodx/binary/dist/index.js"
/*!*********************************************!*\
  !*** ../../libs/amodx/binary/dist/index.js ***!
  \*********************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BinaryNumberTypes: () => (/* reexport safe */ _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__.BinaryNumberTypes),
/* harmony export */   BinaryObject: () => (/* reexport safe */ _Object_index_js__WEBPACK_IMPORTED_MODULE_0__.BinaryObject),
/* harmony export */   BinaryStruct: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinaryStruct),
/* harmony export */   BinaryTags: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinaryTags),
/* harmony export */   BinaryUtil: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinaryUtil),
/* harmony export */   BinraryStructBase: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.BinraryStructBase),
/* harmony export */   ByteCounts: () => (/* reexport safe */ _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__.ByteCounts),
/* harmony export */   InstantiatedStruct: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.InstantiatedStruct),
/* harmony export */   MappedByteCounts: () => (/* reexport safe */ _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__.MappedByteCounts),
/* harmony export */   RemoteBinaryStruct: () => (/* reexport safe */ _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__.RemoteBinaryStruct),
/* harmony export */   TypedArrayClassMap: () => (/* reexport safe */ _Util_index_js__WEBPACK_IMPORTED_MODULE_3__.TypedArrayClassMap),
/* harmony export */   TypedArrayClassRecord: () => (/* reexport safe */ _Util_index_js__WEBPACK_IMPORTED_MODULE_3__.TypedArrayClassRecord),
/* harmony export */   TypedNode: () => (/* reexport safe */ _Object_index_js__WEBPACK_IMPORTED_MODULE_0__.TypedNode),
/* harmony export */   TypedNodes: () => (/* reexport safe */ _Object_index_js__WEBPACK_IMPORTED_MODULE_0__.TypedNodes)
/* harmony export */ });
/* harmony import */ var _Object_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Object/index.js */ "../../libs/amodx/binary/dist/Object/index.js");
/* harmony import */ var _Struct_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Struct/index.js */ "../../libs/amodx/binary/dist/Struct/index.js");
/* harmony import */ var _Constants_BinaryTypes_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Constants/BinaryTypes.js */ "../../libs/amodx/binary/dist/Constants/BinaryTypes.js");
/* harmony import */ var _Util_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Util/index.js */ "../../libs/amodx/binary/dist/Util/index.js");






/***/ },

/***/ "../../libs/amodx/rng/dist/IndexedRNG/index.js"
/*!*****************************************************!*\
  !*** ../../libs/amodx/rng/dist/IndexedRNG/index.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IndexedRNG: () => (/* binding */ IndexedRNG)
/* harmony export */ });
/* harmony import */ var _seededRandom_LCG_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../seededRandom/LCG.js */ "../../libs/amodx/rng/dist/seededRandom/LCG.js");

class IndexedRNG {
    seed;
    MAX_VERTICES = 256_000;
    MAX_VERTICES_MASK = this.MAX_VERTICES - 1;
    amplitude = 1;
    scale = 1;
    r = [];
    constructor(seed) {
        this.seed = seed;
        const lcg = new _seededRandom_LCG_js__WEBPACK_IMPORTED_MODULE_0__.LCG(seed);
        for (let i = 0; i < this.MAX_VERTICES; ++i) {
            this.r.push(lcg.rand());
        }
    }
    get(x) {
        const scaledX = x * this.scale;
        const xFloor = Math.floor(scaledX);
        const t = scaledX - xFloor;
        const tRemapSmoothstep = t * t * (3 - 2 * t);
        const xMin = xFloor & this.MAX_VERTICES_MASK;
        const xMax = (xMin + 1) & this.MAX_VERTICES_MASK;
        const y = this._lerp(this.r[xMin], this.r[xMax], tRemapSmoothstep);
        return y * this.amplitude;
    }
    _lerp(a, b, t) {
        return a * (1 - t) + b * t;
    }
}


/***/ },

/***/ "../../libs/amodx/rng/dist/perlin/Perlin2d.js"
/*!****************************************************!*\
  !*** ../../libs/amodx/rng/dist/perlin/Perlin2d.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PerlinNoise2d: () => (/* binding */ PerlinNoise2d)
/* harmony export */ });
/* harmony import */ var _seededRandom_LCG_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../seededRandom/LCG.js */ "../../libs/amodx/rng/dist/seededRandom/LCG.js");

/**# Perlin Noise 2d
 * ---
 * Simplified 2D version of the previously implemented 3D Perlin noise.
 */
class PerlinNoise2d {
    PERLIN_YWRAPB = 4;
    PERLIN_YWRAP = 1 << this.PERLIN_YWRAPB;
    PERLIN_SIZE = 4095;
    SINCOS_PRECISION = 0.5;
    SINCOS_LENGTH = Math.floor(360 / this.SINCOS_PRECISION);
    cosLUT = new Array(this.SINCOS_LENGTH);
    DEG_TO_RAD = Math.PI / 180.0;
    perlin_octaves = 4; // default to medium smooth
    perlin_amp_falloff = 0.5; // 50% reduction/octave
    perlin = [];
    perlin_PI = this.SINCOS_LENGTH;
    lcg;
    constructor() {
        this.perlin_PI >>= 1;
        for (let i = 0; i < this.SINCOS_LENGTH; i++) {
            this.cosLUT[i] = Math.cos(i * this.DEG_TO_RAD * this.SINCOS_PRECISION);
        }
    }
    noiseSeed(seed) {
        const lcg = new _seededRandom_LCG_js__WEBPACK_IMPORTED_MODULE_0__.LCG(seed);
        this.lcg = lcg;
        lcg.setSeed(seed);
        this.perlin = new Array(this.PERLIN_SIZE + 1);
        for (let i = 0; i < this.PERLIN_SIZE + 1; i++) {
            this.perlin[i] = lcg.rand();
        }
        return this;
    }
    noise_fsc(i) {
        return 0.5 * (1.0 - this.cosLUT[Math.floor(i * this.perlin_PI) % this.SINCOS_LENGTH]);
    }
    get(x, y) {
        if (this.perlin == null) {
            this.noiseSeed(0); // Initialize with a default seed if not already initialized
        }
        let xi = Math.floor(x);
        let yi = Math.floor(y);
        let xf = x - xi;
        let yf = y - yi;
        let r = 0;
        let ampl = 0.5;
        let n1, n2;
        for (let o = 0; o < this.perlin_octaves; o++) {
            let of = xi + (yi << this.PERLIN_YWRAPB);
            let rxf = this.noise_fsc(xf);
            let ryf = this.noise_fsc(yf);
            n1 = this.perlin[of & this.PERLIN_SIZE];
            n1 += rxf * (this.perlin[(of + 1) & this.PERLIN_SIZE] - n1);
            n2 = this.perlin[(of + this.PERLIN_YWRAP) & this.PERLIN_SIZE];
            n2 += rxf * (this.perlin[(of + this.PERLIN_YWRAP + 1) & this.PERLIN_SIZE] - n2);
            n1 += ryf * (n2 - n1);
            r += n1 * ampl;
            ampl *= this.perlin_amp_falloff;
            xi <<= 1;
            xf *= 2;
            yi <<= 1;
            yf *= 2;
            if (xf >= 1.0) {
                xi++;
                xf--;
            }
            if (yf >= 1.0) {
                yi++;
                yf--;
            }
        }
        return r;
    }
}


/***/ },

/***/ "../../libs/amodx/rng/dist/perlin/Perlin3d.js"
/*!****************************************************!*\
  !*** ../../libs/amodx/rng/dist/perlin/Perlin3d.js ***!
  \****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PerlinNoise3d: () => (/* binding */ PerlinNoise3d)
/* harmony export */ });
/* harmony import */ var _seededRandom_LCG_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../seededRandom/LCG.js */ "../../libs/amodx/rng/dist/seededRandom/LCG.js");

/**# Perlin Noise 3d
* ---
* TypeScript version of the library found here:
* https://github.com/alterebro/perlin-noise-3d
*
* ### Orginal Comments
*
* Based on http://mrl.nyu.edu/~perlin/noise/
*
* Adapting from runemadsen/rune.noise.js
*
* Which was adapted from P5.js
*
* Which was adapted from PApplet.java
*
* which was adapted from toxi
*
* which was adapted from the german demo group farbrausch as used in their demo "art": http://www.farb-rausch.de/fr010src.zip

 */
class PerlinNoise3d {
    PERLIN_YWRAPB = 4;
    PERLIN_YWRAP = 1 << this.PERLIN_YWRAPB;
    PERLIN_ZWRAPB = 8;
    PERLIN_ZWRAP = 1 << this.PERLIN_ZWRAPB;
    PERLIN_SIZE = 4095;
    SINCOS_PRECISION = 0.5;
    SINCOS_LENGTH = Math.floor(360 / this.SINCOS_PRECISION);
    // sinLUT = new Array(this.SINCOS_LENGTH);
    cosLUT = new Array(this.SINCOS_LENGTH);
    DEG_TO_RAD = Math.PI / 180.0;
    perlin_octaves = 4; // default to medium smooth
    perlin_amp_falloff = 0.5; // 50% reduction/octave
    perlin = null;
    perlin_PI = this.SINCOS_LENGTH;
    lcg;
    constructor() {
        this.perlin_PI >>= 1;
        for (let i = 0; i < this.SINCOS_LENGTH; i++) {
            //   this.sinLUT[i] = Math.sin(i * this.DEG_TO_RAD * this.SINCOS_PRECISION);
            this.cosLUT[i] = Math.cos(i * this.DEG_TO_RAD * this.SINCOS_PRECISION);
        }
    }
    noiseSeed(seed) {
        // Linear Congruential Generator
        // Variant of a Lehman Generator
        const lcg = new _seededRandom_LCG_js__WEBPACK_IMPORTED_MODULE_0__.LCG(seed);
        this.lcg = lcg;
        lcg.setSeed(seed);
        this.perlin = new Array(this.PERLIN_SIZE + 1);
        for (let i = 0; i < this.PERLIN_SIZE + 1; i++) {
            this.perlin[i] = lcg.rand();
        }
        return this;
    }
    noise_fsc(i) {
        // using cosine lookup table
        return (0.5 *
            (1.0 - this.cosLUT[Math.floor(i * this.perlin_PI) % this.SINCOS_LENGTH]));
    }
    get(x, y, z) {
        y = y || 0;
        z = z || 0;
        if (this.perlin == null) {
            this.perlin = new Array(this.PERLIN_SIZE + 1);
            for (let i = 0; i < this.PERLIN_SIZE + 1; i++) {
                this.perlin[i] = Math.random();
            }
        }
        if (x < 0) {
            x = -x;
        }
        if (y < 0) {
            y = -y;
        }
        if (z < 0) {
            z = -z;
        }
        let xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
        let xf = x - xi;
        let yf = y - yi;
        let zf = z - zi;
        let rxf, ryf;
        let r = 0;
        let ampl = 0.5;
        let n1, n2, n3;
        for (let o = 0; o < this.perlin_octaves; o++) {
            let of = xi + (yi << this.PERLIN_YWRAPB) + (zi << this.PERLIN_ZWRAPB);
            rxf = this.noise_fsc(xf);
            ryf = this.noise_fsc(yf);
            n1 = this.perlin[of & this.PERLIN_SIZE];
            n1 += rxf * (this.perlin[(of + 1) & this.PERLIN_SIZE] - n1);
            n2 = this.perlin[(of + this.PERLIN_YWRAP) & this.PERLIN_SIZE];
            n2 +=
                rxf *
                    (this.perlin[(of + this.PERLIN_YWRAP + 1) & this.PERLIN_SIZE] - n2);
            n1 += ryf * (n2 - n1);
            of += this.PERLIN_ZWRAP;
            n2 = this.perlin[of & this.PERLIN_SIZE];
            n2 += rxf * (this.perlin[(of + 1) & this.PERLIN_SIZE] - n2);
            n3 = this.perlin[(of + this.PERLIN_YWRAP) & this.PERLIN_SIZE];
            n3 +=
                rxf *
                    (this.perlin[(of + this.PERLIN_YWRAP + 1) & this.PERLIN_SIZE] - n3);
            n2 += ryf * (n3 - n2);
            n1 += this.noise_fsc(zf) * (n2 - n1);
            r += n1 * ampl;
            ampl *= this.perlin_amp_falloff;
            xi <<= 1;
            xf *= 2;
            yi <<= 1;
            yf *= 2;
            zi <<= 1;
            zf *= 2;
            if (xf >= 1.0) {
                xi++;
                xf--;
            }
            if (yf >= 1.0) {
                yi++;
                yf--;
            }
            if (zf >= 1.0) {
                zi++;
                zf--;
            }
        }
        return r;
    }
}


/***/ },

/***/ "../../libs/amodx/rng/dist/perlin/index.js"
/*!*************************************************!*\
  !*** ../../libs/amodx/rng/dist/perlin/index.js ***!
  \*************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PerlinNoise2d: () => (/* reexport safe */ _Perlin2d__WEBPACK_IMPORTED_MODULE_1__.PerlinNoise2d),
/* harmony export */   PerlinNoise3d: () => (/* reexport safe */ _Perlin3d__WEBPACK_IMPORTED_MODULE_0__.PerlinNoise3d)
/* harmony export */ });
/* harmony import */ var _Perlin3d__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Perlin3d */ "../../libs/amodx/rng/dist/perlin/Perlin3d.js");
/* harmony import */ var _Perlin2d__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Perlin2d */ "../../libs/amodx/rng/dist/perlin/Perlin2d.js");




/***/ },

/***/ "../../libs/amodx/rng/dist/seededRandom/LCG.js"
/*!*****************************************************!*\
  !*** ../../libs/amodx/rng/dist/seededRandom/LCG.js ***!
  \*****************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LCG: () => (/* binding */ LCG)
/* harmony export */ });
class LCG {
    seed;
    m = 4294967296;
    a = 1664525;
    c = 1013904223;
    z = 0;
    constructor(seed) {
        this.seed = seed;
        this.setSeed(seed);
    }
    setSeed(val) {
        this.z = this.seed = (val == null ? Math.random() * this.m : val) >>> 0;
    }
    getSeed() {
        return this.seed;
    }
    rand() {
        this.z = (this.a * this.z + this.c) % this.m;
        return this.z / this.m;
    }
}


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

/***/ "../../packages/vlox/dist/Math/VisitAll.js"
/*!*************************************************!*\
  !*** ../../packages/vlox/dist/Math/VisitAll.js ***!
  \*************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VisitAll: () => (/* binding */ VisitAll)
/* harmony export */ });
/** # Visit All
 * ---
 * Given a starting point and an end point it will visit all voxels that are between them.
 * @param startPoint
 * @param endPoint
 * @param visitor
 * @returns an array of numbers with a stride of 3 for positions
 */
const VisitAll = (startPoint, endPoint, visitor = (x, y, z) => {
    return true;
}) => {
    const gx0 = startPoint.x;
    const gy0 = startPoint.y;
    const gz0 = startPoint.z;
    const gx1 = endPoint.x;
    const gy1 = endPoint.y;
    const gz1 = endPoint.z;
    const positons = [];
    const gx0idx = Math.floor(gx0);
    const gy0idx = Math.floor(gy0);
    const gz0idx = Math.floor(gz0);
    const gx1idx = Math.floor(gx1);
    const gy1idx = Math.floor(gy1);
    const gz1idx = Math.floor(gz1);
    const sx = gx1idx > gx0idx ? 1 : gx1idx < gx0idx ? -1 : 0;
    const sy = gy1idx > gy0idx ? 1 : gy1idx < gy0idx ? -1 : 0;
    const sz = gz1idx > gz0idx ? 1 : gz1idx < gz0idx ? -1 : 0;
    let gx = gx0idx;
    let gy = gy0idx;
    let gz = gz0idx;
    const gxp = gx0idx + (gx1idx > gx0idx ? 1 : 0);
    const gyp = gy0idx + (gy1idx > gy0idx ? 1 : 0);
    const gzp = gz0idx + (gz1idx > gz0idx ? 1 : 0);
    const vx = gx1 === gx0 ? 1 : gx1 - gx0;
    const vy = gy1 === gy0 ? 1 : gy1 - gy0;
    const vz = gz1 === gz0 ? 1 : gz1 - gz0;
    const vxvy = vx * vy;
    const vxvz = vx * vz;
    const vyvz = vy * vz;
    let errx = (gxp - gx0) * vyvz;
    let erry = (gyp - gy0) * vxvz;
    let errz = (gzp - gz0) * vxvy;
    const derrx = sx * vyvz;
    const derry = sy * vxvz;
    const derrz = sz * vxvy;
    do {
        if (!visitor(gx, gy, gz))
            break;
        positons.push(gx, gy, gz);
        if (gx === gx1idx && gy === gy1idx && gz === gz1idx)
            break;
        let xr = Math.abs(errx);
        let yr = Math.abs(erry);
        let zr = Math.abs(errz);
        if (sx !== 0 && (sy === 0 || xr < yr) && (sz === 0 || xr < zr)) {
            gx += sx;
            errx += derrx;
        }
        else if (sy !== 0 && (sz === 0 || yr < zr)) {
            gy += sy;
            erry += derry;
        }
        else if (sz !== 0) {
            gz += sz;
            errz += derrz;
        }
    } while (true);
    return positons;
};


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
/******/ 		var __webpack_exports__ = __webpack_require__.O(undefined, ["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Templates_VoxelTemplateRegister_js","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511"], () => (__webpack_require__("./src/Contexts/Generator/index.ts")))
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
/******/ 			return Promise.all(["libs_amodx_math_dist_Geometry_Bounds_BoundingBox_js-packages_vlox_dist_Contexts_Base_ThreadMa-c21023","packages_vlox_dist_Templates_VoxelTemplateRegister_js","packages_vlox_dist_Contexts_Base_Remote_InitDataSync_js-packages_vlox_dist_Tasks_TasksIds_js--9d6d33","packages_vlox_dist_Tasks_Paint_Erase_EraseVoxel_js-packages_vlox_dist_Tasks_Paint_Erase_Erase-dae511"].map(__webpack_require__.e, __webpack_require__)).then(next);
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