import { PerlinNoise3d } from "@amodx/rng/perlin/index";
import { PaintVoxelData } from "@divinevoxel/vlox/Voxels";
import { WorldGenBrush } from "@divinevoxel/vlox/Tasks/WorldGeneration/WorldGenBrush";
import { WorldSpaces } from "@divinevoxel/vlox/World/WorldSpaces";
import { GenType } from "./GenType.interface";

type RawVoxelData = [number, number, number, number];

export class Beach implements GenType {
  voxels = {
    stone: "dve_dream_stone",
    grass: "dve_dream_grass",
    sand: "dve_sand",
    water: "dve_liquid_dream_ether",
  };

  waterLevel = 24;
  beachLineBase = 20;
  inlandRise = 0.28;
  grassDreamStone: number;
  showcaseRaws: {
    dreamStone: RawVoxelData;
    grassyStone: RawVoxelData;
    dirt: RawVoxelData;
    sand: RawVoxelData;
    grassTuft: RawVoxelData;
    dreamFence: RawVoxelData;
    beachChain: RawVoxelData;
    beachDiamond: RawVoxelData;
    beachShade: RawVoxelData;
    dreamCandle: RawVoxelData;
    panelNorth: RawVoxelData;
    panelEast: RawVoxelData;
    panelSouth: RawVoxelData;
    stair0: RawVoxelData;
    stair90: RawVoxelData;
    stair180: RawVoxelData;
    stair270: RawVoxelData;
  };
  terrainNoise = new PerlinNoise3d();
  shorelineNoise = new PerlinNoise3d();
  rockNoise = new PerlinNoise3d();

  init() {
    this.grassDreamStone = PaintVoxelData.ToRaw(
      PaintVoxelData.Populate({
        id: "dve_dream_stone",
        modString: "grassy=true",
      })
    )[0];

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

  createRawVoxel(data: { id: string; stateString?: string; modString?: string }) {
    return PaintVoxelData.ToRaw(PaintVoxelData.Populate(data));
  }

  paintRawVoxel(brush: WorldGenBrush, x: number, y: number, z: number, raw: RawVoxelData) {
    if (!brush.dataCursor.inBounds(x, y, z)) return;
    brush.setRaw(raw).setXYZ(x, y, z).paint();
  }

  paintPad(
    brush: WorldGenBrush,
    startX: number,
    startY: number,
    startZ: number,
    width: number,
    depth: number
  ) {
    for (let x = 0; x < width; x++) {
      for (let z = 0; z < depth; z++) {
        this.paintRawVoxel(
          brush,
          startX + x,
          startY,
          startZ + z,
          this.showcaseRaws.dreamStone
        );
      }
    }
  }

  paintPrism(
    brush: WorldGenBrush,
    startX: number,
    startY: number,
    startZ: number,
    width: number,
    height: number,
    depth: number,
    raw: RawVoxelData
  ) {
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        for (let z = 0; z < depth; z++) {
          this.paintRawVoxel(brush, startX + x, startY + y, startZ + z, raw);
        }
      }
    }
  }

  placeMaterialShowcase(brush: WorldGenBrush, anchorX: number, anchorZ: number) {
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

  placeGeometryShowcase(brush: WorldGenBrush, anchorX: number, anchorZ: number) {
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
    this.paintRawVoxel(
      brush,
      padStartX + 6,
      baseY + 1,
      padStartZ + 6,
      this.showcaseRaws.dreamCandle
    );
  }

  placeShowcaseStructures(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth = WorldSpaces.sector.bounds.x;
    const sectorDepth = WorldSpaces.sector.bounds.z;
    const sectorHeight = WorldSpaces.sector.bounds.y;
    const maxX = sx + sectorWidth - 1;
    const maxY = sy + sectorHeight - 1;
    const maxZ = sz + sectorDepth - 1;
    const anchors: Array<[number, number]> = [
      [40, 60],
      [52, 68],
    ];

    for (const [anchorX, anchorZ] of anchors) {
      const baseY = Math.max(this.waterLevel + 2, Math.floor(this.getTerrainHeight(anchorX, anchorZ)) + 1);
      if (anchorX < sx - 8 || anchorX > maxX + 8) continue;
      if (anchorZ < sz - 8 || anchorZ > maxZ + 8) continue;
      if (baseY < sy - 4 || baseY > maxY + 6) continue;
      this.placeGeometryShowcase(brush, anchorX, anchorZ);
    }
  }

  placeMaterialShowcaseStructures(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth = WorldSpaces.sector.bounds.x;
    const sectorDepth = WorldSpaces.sector.bounds.z;
    const sectorHeight = WorldSpaces.sector.bounds.y;
    const maxX = sx + sectorWidth - 1;
    const maxY = sy + sectorHeight - 1;
    const maxZ = sz + sectorDepth - 1;
    const anchors: Array<[number, number]> = [[0, 62]];

    for (const [anchorX, anchorZ] of anchors) {
      const baseY = Math.max(this.waterLevel + 2, Math.floor(this.getTerrainHeight(anchorX, anchorZ)) + 1);
      if (anchorX < sx - 14 || anchorX > maxX + 14) continue;
      if (anchorZ < sz - 14 || anchorZ > maxZ + 14) continue;
      if (baseY < sy - 4 || baseY > maxY + 8) continue;
      this.placeMaterialShowcase(brush, anchorX, anchorZ);
    }
  }

  getBeachLine(z: number) {
    const large = this.shorelineNoise.get(z / 180, 0.15, 0.25) * 18;
    const medium = this.shorelineNoise.get(z / 72, 0.42, 0.6) * 7;
    const micro = this.shorelineNoise.get(z / 24, 0.83, 0.92) * 2.4;
    return this.beachLineBase + large + medium + micro;
  }

  getCoastDistance(x: number, z: number) {
    return x - this.getBeachLine(z);
  }

  isSandBand(coastDistance: number, terrainHeight: number) {
    return coastDistance >= -10 && coastDistance <= 24 && terrainHeight <= this.waterLevel + 8;
  }

  getSandDepth(coastDistance: number, terrainHeight: number) {
    if (!this.isSandBand(coastDistance, terrainHeight)) return 0;
    if (coastDistance <= 4) return 4;
    if (coastDistance <= 12) return 3;
    return 2;
  }

  getTerrainHeight(x: number, z: number) {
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

  async generate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth = WorldSpaces.sector.bounds.x;
    const sectorDepth = WorldSpaces.sector.bounds.z;
    const sectorHeight = WorldSpaces.sector.bounds.y;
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

  async decorate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth = WorldSpaces.sector.bounds.x;
    const sectorDepth = WorldSpaces.sector.bounds.z;
    const sectorHeight = WorldSpaces.sector.bounds.y;
    const cursor = brush.dataCursor;

    for (let x = sx; x < sx + sectorWidth; x++) {
      for (let z = sz; z < sz + sectorDepth; z++) {
        const coastDistance = this.getCoastDistance(x, z);
        for (let y = sy; y < sy + sectorHeight; y++) {
          const voxel = cursor.getVoxel(x, y, z);
          if (!voxel) continue;

          const above = cursor.getVoxel(x, y + 1, z);
          if (!above?.isAir()) continue;

          if (voxel.getStringId() === this.voxels.sand) {
            const duneGrassNoise = this.terrainNoise.get(x / 11, 1.7, z / 11);
            const rockNoise = this.rockNoise.get(x / 8, 0.27, z / 8);

            if (
              y >= this.waterLevel + 3 &&
              coastDistance >= 8 &&
              coastDistance <= 22 &&
              duneGrassNoise > 0.58
            ) {
              brush.setId(this.voxels.grass).setXYZ(x, y + 1, z).paint();
              continue;
            }

            if (
              y >= this.waterLevel - 1 &&
              y <= this.waterLevel + 3 &&
              coastDistance >= -2 &&
              coastDistance <= 14 &&
              rockNoise > 0.68
            ) {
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

          if (voxel.getStringId() !== this.voxels.stone) continue;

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