import { PerlinNoise3d } from "@amodx/rng/perlin/index";
import { PaintVoxelData } from "@divinevoxel/vlox/Voxels";
import { WorldGenBrush } from "@divinevoxel/vlox/Tasks/WorldGeneration/WorldGenBrush";
import { WorldSpaces } from "@divinevoxel/vlox/World/WorldSpaces";
import { GenType } from "./GenType.interface";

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

    this.terrainNoise.noiseSeed(923401);
    this.shorelineNoise.noiseSeed(923499);
    this.rockNoise.noiseSeed(923577);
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
  }
}