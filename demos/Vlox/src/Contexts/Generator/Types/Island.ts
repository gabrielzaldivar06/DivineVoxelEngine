import { PerlinNoise3d } from "@amodx/rng/perlin/index";
import { PaintVoxelData } from "@divinevoxel/vlox/Voxels";
import { WorldGenBrush } from "@divinevoxel/vlox/Tasks/WorldGeneration/WorldGenBrush";
import { WorldSpaces } from "@divinevoxel/vlox/World/WorldSpaces";
import { GenType } from "./GenType.interface";
import { GenerateTree } from "./Functions/Tree";

type RawVoxelData = [number, number, number, number];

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

export class Island implements GenType {
  voxels = {
    stone: "dve_dream_stone",
    dirt: "dve_dirt",
    sand: "dve_sand",
    water: "dve_liquid_dream_ether",
    grass: "dve_dream_grass",
    log: "dve_dream_log",
    leaves: "dve_dream_leaves",
  };

  raws: {
    grassyStone: RawVoxelData;
    stone: RawVoxelData;
    dirt: RawVoxelData;
    sand: RawVoxelData;
    grassTuft: RawVoxelData;
  };

  // Noise layers
  shapeNoise = new PerlinNoise3d();   // island silhouette warping
  heightNoise = new PerlinNoise3d();  // terrain elevation detail
  bumpNoise = new PerlinNoise3d();    // fine surface bumps
  rockNoise = new PerlinNoise3d();    // rocky outcrops

  createRawVoxel(data: { id: string; stateString?: string; modString?: string }): RawVoxelData {
    return PaintVoxelData.ToRaw(PaintVoxelData.Populate(data));
  }

  init() {
    this.raws = {
      grassyStone: this.createRawVoxel({ id: "dve_dream_stone", modString: "grassy=true" }),
      stone:       this.createRawVoxel({ id: "dve_dream_stone", modString: "grassy=false" }),
      dirt:        this.createRawVoxel({ id: "dve_dirt" }),
      sand:        this.createRawVoxel({ id: "dve_sand" }),
      grassTuft:   this.createRawVoxel({ id: "dve_dream_grass" }),
    };

    this.shapeNoise.noiseSeed(77341);
    this.heightNoise.noiseSeed(1193421);
    this.bumpNoise.noiseSeed(88231);
    this.rockNoise.noiseSeed(4412799);
  }

  /**
   * Effective island radius at (x, z), warped by noise so the
   * shoreline is organic (not a perfect circle).
   */
  getRadius(x: number, z: number): number {
    const n1 = this.shapeNoise.get(x / 60, 0.5, z / 60) * 12;   // large bulges
    const n2 = this.shapeNoise.get(x / 22, 1.3, z / 22) * 5;    // medium indent
    const n3 = this.shapeNoise.get(x / 9,  2.1, z / 9)  * 2;    // fine jitter
    return ISLAND_RADIUS + n1 + n2 + n3;
  }

  /**
   * Smooth "island dome" height at (x, z).
   * Uses a broad coastal blend instead of a hard radius cutoff.
   * This gives Surface Nets an actual slope to fuse, rather than a
   * near-vertical binary shoreline.
   */
  getTerrainHeight(x: number, z: number): number {
    const dx = x - ISLAND_CX;
    const dz = z - ISLAND_CZ;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const radius = this.getRadius(x, z);

    const shoreDistance = radius - dist;
    const normalizedCenter = Math.max(0, Math.min(1, shoreDistance / radius));
    const bell =
      normalizedCenter *
      normalizedCenter *
      normalizedCenter *
      (normalizedCenter * (normalizedCenter * 6 - 15) + 10);

    const detailA = this.heightNoise.get(x / 48, 0.4, z / 48) * 8;
    const detailB = this.heightNoise.get(x / 18, 1.1, z / 18) * 3.5;
    const bump    = this.bumpNoise.get(x / 7,   2.0, z / 7)   * 1.2;
    const rock    = this.rockNoise.get(x / 14,  0.7, z / 14);
    const shelfNoise = this.shapeNoise.get(x / 28, 2.6, z / 28) * 1.4;

    // Central rocky spire bonus
    const rockSpire = bell > 0.72 ? (bell - 0.72) * 18 * rock : 0;

    // Far offshore floor gradually drops instead of snapping at the radius.
    const offshoreDistance = Math.max(-18, Math.min(0, shoreDistance));
    const oceanFloor =
      WATER_LEVEL - 7 + offshoreDistance * 0.6 + this.bumpNoise.get(x / 16, 4.1, z / 16) * 1.1;

    // Inland terrain. Near the coast this is still low, then rises as the island thickens.
    const inlandTerrain =
      WATER_LEVEL - 2 + bell * PEAK_HEIGHT + detailA * bell + detailB + bump + rockSpire;

    // Blend across a wide coastal band, from seabed to beach to inland mass.
    const coastT = Math.max(0, Math.min(1, (shoreDistance + 14) / 22));
    const coastBlend = coastT * coastT * (3 - 2 * coastT);

    return oceanFloor * (1 - coastBlend) + (inlandTerrain + shelfNoise) * coastBlend;
  }

  /**
   * Distance from the shoreline in voxels (positive = inland, negative = ocean).
   */
  getShoreDistance(x: number, z: number): number {
    const dx = x - ISLAND_CX;
    const dz = z - ISLAND_CZ;
    const dist = Math.sqrt(dx * dx + dz * dz);
    return this.getRadius(x, z) - dist;
  }

  getOceanFloorHeight(x: number, z: number): number {
    const shoreDistance = this.getShoreDistance(x, z);
    const offshoreDistance = Math.max(-18, Math.min(0, shoreDistance));
    return (
      WATER_LEVEL - 7 +
      offshoreDistance * 0.6 +
      this.bumpNoise.get(x / 16, 4.1, z / 16) * 1.1
    );
  }

  getIslandDensity(x: number, y: number, z: number): number {
    const dx = x - ISLAND_CX;
    const dz = z - ISLAND_CZ;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const topHeight = this.getTerrainHeight(x, z);
    const floorHeight = this.getOceanFloorHeight(x, z);
    const thickness = Math.max(8, topHeight - floorHeight);
    const centerY = floorHeight + thickness * 0.46;
    const verticalRadius = thickness * 0.56;
    const baseRadius = this.getRadius(x, z);

    // Broaden the body as it goes down so the island reads as a real mass,
    // not as vertical columns under a top surface.
    const lowerBulge = Math.max(0, centerY - y) * 1.35;
    const upperPinch = Math.max(0, y - centerY) * 0.28;
    const effectiveRadius = Math.max(6, baseRadius + lowerBulge - upperPinch);

    const radial = dist / effectiveRadius;
    const vertical = (y - centerY) / verticalRadius;
    const bodyField = 1 - radial * radial - vertical * vertical;

    // Slight erosion near the coast so the silhouette is less perfect.
    const coastNoise = this.bumpNoise.get(x / 10, y / 18, z / 10) * 0.12;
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
  private bodyFieldToLevel(bodyField: number): number {
    // Deep interior — fully solid
    if (bodyField > 0.35) return 0;

    // Map bodyField ∈ [-0.5, 0.35] → level ∈ [1, 15]
    // Linear remap: t = (bodyField - (-0.5)) / (0.35 - (-0.5)) = (bodyField + 0.5) / 0.85
    const t = (bodyField + 0.5) / 0.85;
    const clamped = Math.max(0, Math.min(1, t));
    return Math.max(1, Math.min(15, Math.round(1 + clamped * 14)));
  }

  async generate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth  = WorldSpaces.sector.bounds.x;
    const sectorDepth  = WorldSpaces.sector.bounds.z;
    const sectorHeight = WorldSpaces.sector.bounds.y;
    const maxY = sy + sectorHeight;

    for (let x = sx; x < sx + sectorWidth; x++) {
      for (let z = sz; z < sz + sectorDepth; z++) {
        const terrainH      = this.getTerrainHeight(x, z);
        const tFloor        = Math.floor(terrainH);
        const shoreDistance = this.getShoreDistance(x, z);
        const beachZone     = shoreDistance < BEACH_WIDTH;
        const nearShore     = !beachZone && tFloor <= WATER_LEVEL + 4;

        for (let y = sy; y < maxY; y++) {
          const bodyField = this.getIslandDensity(x, y, z);

          // Paint solid AND sub-threshold shell voxels.
          // bodyField >  0.35 → deep interior (level 0 = fully solid)
          // bodyField ≈  0    → iso surface   (level ≈ 8)
          // bodyField > -0.5  → outer shell   (level 1-7, below threshold)
          // bodyField ≤ -0.5  → skip (air)
          if (bodyField > -0.5) {
            const level = this.bodyFieldToLevel(bodyField);
            const depthFromTop = Math.max(0, tFloor - y);
            let raw: RawVoxelData;
            if (beachZone || (nearShore && depthFromTop <= SAND_DEPTH)) {
              raw = this.raws.sand;
            } else if (depthFromTop <= DIRT_DEPTH) {
              raw = this.raws.dirt;
            } else {
              raw = this.raws.stone;
            }
            brush.setRaw(raw).setLevel(level).setXYZ(x, y, z).paint().setLevel(0);
            continue;
          }

          if (y <= WATER_LEVEL) {
            // --- Ocean / lake water above terrain ---
            brush.setId(this.voxels.water).setLevel(7).setXYZ(x, y, z).paint().setLevel(0);
          }
        }
      }
    }
  }

  async decorate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth = WorldSpaces.sector.bounds.x;
    const sectorDepth = WorldSpaces.sector.bounds.z;

    for (let x = sx; x < sx + sectorWidth; x++) {
      for (let z = sz; z < sz + sectorDepth; z++) {
        const shoreDistance = this.getShoreDistance(x, z);

        // Only decorate clearly inland areas
        if (shoreDistance < BEACH_WIDTH + 1) continue;

        const terrainH = this.getTerrainHeight(x, z);
        const tFloor   = Math.floor(terrainH);
        const surfaceBodyField = this.getIslandDensity(x, tFloor, z);
        const surfaceLevel = this.bodyFieldToLevel(surfaceBodyField);

        // Surface must be above water and not sand zone
        if (tFloor <= WATER_LEVEL) continue;

        const surfaceY = tFloor;
        if (!brush.dataCursor.inBounds(x, surfaceY, z)) continue;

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
        if (
          treeNoise > 0.68 &&
          heightFraction < 0.72 &&
          shoreDistance > BEACH_WIDTH + 8
        ) {
          GenerateTree(
            brush as any,
            x,
            surfaceY + 1,
            z,
            this.voxels.log,
            this.voxels.leaves
          );
        }
      }
    }
  }
}
