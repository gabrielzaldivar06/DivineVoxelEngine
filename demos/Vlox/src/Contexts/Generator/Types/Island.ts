import { PerlinNoise3d } from "@amodx/rng/perlin/index";
import { PaintVoxelData } from "@divinevoxel/vlox/Voxels";
import { WorldGenBrush } from "@divinevoxel/vlox/Tasks/WorldGeneration/WorldGenBrush";
import { WorldSpaces } from "@divinevoxel/vlox/World/WorldSpaces";
import { GenType } from "./GenType.interface";
import { GenerateTree } from "./Functions/Tree";
import {
  ErosionMap,
  ErosionParams,
  DEFAULT_EROSION_PARAMS,
  simulateErosion,
} from "./HydraulicErosion";

type RawVoxelData = [number, number, number, number];
type SmoothedErosionField = {
  map: ErosionMap;
  smoothedDeltas: Float32Array;
};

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
  /** Enable/disable hydraulic erosion during generation (feature flag). */
  hydraulicErosion = true;
  /** Override erosion parameters for tuning. */
  erosionParams: ErosionParams = {
    ...DEFAULT_EROSION_PARAMS,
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

  raws: {
    grassyStone: RawVoxelData;
    stone: RawVoxelData;
    dirt: RawVoxelData;
    sand: RawVoxelData;
    grassTuft: RawVoxelData;
  };

  private erosionFieldCache = new Map<string, SmoothedErosionField>();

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
    this.erosionFieldCache.clear();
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

  private smoothstep(edge0: number, edge1: number, value: number): number {
    const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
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

    const coastDetailFade =
      this.smoothstep(-8, 2, shoreDistance) *
      (1 - this.smoothstep(10, 24, shoreDistance));

    const detailA = this.heightNoise.get(x / 48, 0.4, z / 48) * 8;
    const detailB = this.heightNoise.get(x / 18, 1.1, z / 18) * 3.5 * (1 - coastDetailFade * 0.45);
    const bump    = this.bumpNoise.get(x / 7,   2.0, z / 7)   * 1.2 * (1 - coastDetailFade * 0.8);
    const rock    = this.rockNoise.get(x / 14,  0.7, z / 14);
    const shelfNoise = this.shapeNoise.get(x / 28, 2.6, z / 28) * 1.4 * (1 - coastDetailFade * 0.7);

    // Central rocky spire bonus
    const rockSpire = bell > 0.72 ? (bell - 0.72) * 18 * rock : 0;

    // Far offshore floor gradually drops instead of snapping at the radius.
    const offshoreDistance = Math.max(-18, Math.min(0, shoreDistance));
    const oceanFloor =
      WATER_LEVEL - 7 + offshoreDistance * 0.6 + this.bumpNoise.get(x / 16, 4.1, z / 16) * 1.1;

    // Inland terrain. Near the coast this is still low, then rises as the island thickens.
    const inlandTerrain =
      WATER_LEVEL - 2 + bell * PEAK_HEIGHT + detailA * bell + detailB + bump + rockSpire;

    // Lift the beach band so the shoreline actually meets sea level instead of
    // resolving several voxels below it.
    const coastalLift =
      this.smoothstep(-5, 4, shoreDistance) *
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

  /**
   * Returns the amount of near-surface shell that should be treated as visual
   * smoothing support rather than physical coastline mass.
   */
  private getPhysicalCoastShellDepth(shoreDistance: number): number {
    return (
      this.smoothstep(-4, 3, shoreDistance) *
      (1 - this.smoothstep(8, 20, shoreDistance)) *
      1.8
    );
  }

  private getBasePhysicalTerrainHeight(x: number, z: number): number {
    const shoreDistance = this.getShoreDistance(x, z);
    return this.getTerrainHeight(x, z) - this.getPhysicalCoastShellDepth(shoreDistance);
  }

  /**
   * Physical coastline surface used by world generation, water fill, and
   * decoration. This excludes the extra outer shell that is useful for smooth
   * rendering but should not block shoreline contact in the logical world.
   */
  getPhysicalTerrainHeight(x: number, z: number): number {
    const shoreDistance = this.getShoreDistance(x, z);
    const physicalHeight = this.getBasePhysicalTerrainHeight(x, z);
    const shoreAnchorMask =
      this.smoothstep(-5, 2, shoreDistance) *
      (1 - this.smoothstep(5, 12, shoreDistance));
    const shoreAnchorHeight =
      WATER_LEVEL +
      0.9 +
      this.bumpNoise.get(x / 18, 3.3, z / 18) * 0.2;

    let resolvedHeight = Math.max(
      physicalHeight,
      physicalHeight * (1 - shoreAnchorMask) + shoreAnchorHeight * shoreAnchorMask,
    );

    const shoreContinuityMask =
      this.smoothstep(-4, 1.5, shoreDistance) *
      (1 - this.smoothstep(6, 14, shoreDistance));

    if (shoreContinuityMask > 0.001) {
      const continuityAverage =
        (physicalHeight +
          this.getBasePhysicalTerrainHeight(x - 1, z) +
          this.getBasePhysicalTerrainHeight(x + 1, z) +
          this.getBasePhysicalTerrainHeight(x, z - 1) +
          this.getBasePhysicalTerrainHeight(x, z + 1)) /
        5;
      const continuityHeight = continuityAverage - 0.1;
      resolvedHeight = Math.max(
        resolvedHeight,
        resolvedHeight * (1 - shoreContinuityMask) + continuityHeight * shoreContinuityMask,
      );
    }

    return resolvedHeight;
  }

  private getEffectivePhysicalTerrainHeight(
    x: number,
    z: number,
    erosionDelta: number,
  ): number {
    const shoreDistance = this.getShoreDistance(x, z);
    const erodedHeight = this.getPhysicalTerrainHeight(x, z) + erosionDelta;
    const shorelineContactMask =
      this.smoothstep(-6, 2, shoreDistance) *
      (1 - this.smoothstep(6, 14, shoreDistance));

    if (shorelineContactMask <= 0.001) {
      return erodedHeight;
    }

    const localCoastalHeight = this.getCoastalHeightAverage(x, z) - 0.35;
    const waterContactHeight =
      WATER_LEVEL - 0.05 + this.bumpNoise.get(x / 18, 5.3, z / 18) * 0.08;
    const minimumContactHeight = Math.max(waterContactHeight, localCoastalHeight);

    return Math.max(
      erodedHeight,
      erodedHeight * (1 - shorelineContactMask) + minimumContactHeight * shorelineContactMask,
    );
  }

  /**
   * Physical occupancy field. Starts from the full island body field and then
   * removes a shallow coastal shell near the visible surface so the world truth
   * matches the intended shoreline contact.
   */
  getPhysicalOccupancyField(x: number, y: number, z: number): number {
    const bodyField = this.getIslandDensity(x, y, z);
    const shoreDistance = this.getShoreDistance(x, z);
    const physicalTopHeight = this.getPhysicalTerrainHeight(x, z);
    const depthBelowPhysicalTop = Math.max(0, physicalTopHeight - y);
    const coastBand =
      this.smoothstep(-4, 4, shoreDistance) *
      (1 - this.smoothstep(6, 18, shoreDistance));
    const nearSurface = 1 - this.smoothstep(0.5, 4.5, depthBelowPhysicalTop);
    const shellBias = coastBand * nearSurface * 0.55;
    const detachedNoiseBias = coastBand * nearSurface * 0.16;
    return bodyField - shellBias - detachedNoiseBias;
  }

  private isPhysicalSolidField(bodyField: number): boolean {
    return bodyField > -0.5;
  }

  private getCoastalHeightAverage(x: number, z: number): number {
    return (
      this.getPhysicalTerrainHeight(x, z) +
      this.getPhysicalTerrainHeight(x - 1, z) +
      this.getPhysicalTerrainHeight(x + 1, z) +
      this.getPhysicalTerrainHeight(x, z - 1) +
      this.getPhysicalTerrainHeight(x, z + 1)
    ) / 5;
  }

  private shouldCullWeakCoastalSurface(
    x: number,
    y: number,
    bodyField: number,
    effectiveH: number,
    effectiveFloor: number,
    z: number,
    shoreDistance: number,
  ): boolean {
    if (y !== effectiveFloor) return false;
    if (y > WATER_LEVEL + 1) return false;

    const coastRecoveryBand =
      this.smoothstep(-4, 2, shoreDistance) *
      (1 - this.smoothstep(5, 11, shoreDistance));

    if (coastRecoveryBand <= 0.001) return false;

    const coastalHeightAverage = this.getCoastalHeightAverage(x, z);
    const blendedCoastalHeight = effectiveH * 0.45 + coastalHeightAverage * 0.55;
    const heightBelowSea = WATER_LEVEL + 0.8 - blendedCoastalHeight;
    if (heightBelowSea <= 0) return false;

    const weakSurfaceBias = -0.02 + coastRecoveryBand * 0.14 + heightBelowSea * 0.05;
    return bodyField < weakSurfaceBias;
  }

  private shouldFillWater(
    y: number,
    isPhysicalSolid: boolean,
    effectiveFloor: number,
    erosionDelta: number,
    shoreDistance: number = Infinity,
  ): boolean {
    // Allow water up to 1 voxel above WATER_LEVEL in the coastal band so the
    // surface mesh can close the gap between terrain top and ocean volume.
    const coastalWaterCeiling =
      shoreDistance < 12 && shoreDistance > -8
        ? WATER_LEVEL + 1
        : WATER_LEVEL;
    if (y > coastalWaterCeiling) return false;
    if (!isPhysicalSolid) return true;
    if (erosionDelta < -0.5 && y > effectiveFloor) return true;
    return false;
  }

  private shouldUseCoastalHeightfieldMode(shoreDistance: number, effectiveH: number): boolean {
    const coastModeBand =
      this.smoothstep(-8, 4, shoreDistance) *
      (1 - this.smoothstep(10, 20, shoreDistance));
    if (coastModeBand <= 0.001) return false;
    return effectiveH <= WATER_LEVEL + 8.5;
  }

  private hasDepositionalSupport(
    previousFilledY: number,
    y: number,
    originalFloor: number,
  ): boolean {
    if (y <= originalFloor + 1) return true;
    return previousFilledY === y - 1;
  }

  private getDepositedSurfaceLevel(y: number, effectiveH: number, effectiveFloor: number): number {
    if (y !== effectiveFloor) return 0;
    const frac = effectiveH - effectiveFloor;
    return Math.max(9, Math.min(15, Math.round(9 + frac * 6)));
  }

  getIslandDensity(x: number, y: number, z: number): number {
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
    const lowerBulgeStrength =
      inlandBulgeStrength * ((1 - coastBulgeFade) + coastBulgeFade * coastBulgeScale);
    const lowerBulge = Math.max(0, centerY - y) * lowerBulgeStrength;
    const upperPinch = Math.max(0, y - centerY) * 0.28;
    const effectiveRadius = Math.max(6, baseRadius + lowerBulge - upperPinch);

    const radial = dist / effectiveRadius;
    const vertical = (y - centerY) / verticalRadius;
    const bodyField = 1 - radial * radial - vertical * vertical;

    // Slight erosion near the coast so the silhouette is less perfect.
    const coastNoiseFade =
      this.smoothstep(-6, 2, shoreDistance) *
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
  private bodyFieldToLevel(bodyField: number): number {
    // Deep interior — fully solid
    if (bodyField > 0.35) return 0;

    // Map bodyField ∈ [-0.5, 0.35] → level ∈ [9, 15]
    // All levels ≥ 9 → density ≥ 9/15 = 0.6, above iso-threshold 8/15 ≈ 0.533.
    // Old range [1,15] wasted half its levels below the threshold, creating
    // invisible voxels that Surface Nets treated as air → holes/floating quads.
    const t = (bodyField + 0.5) / 0.85;
    const clamped = Math.max(0, Math.min(1, t));
    return Math.max(9, Math.min(15, Math.round(9 + clamped * 6)));
  }

  private getErosionCacheKey(sx: number, sz: number): string {
    return `${sx}:${sz}`;
  }

  private buildErosionField(
    sx: number,
    sz: number,
    sectorWidth: number,
    sectorDepth: number,
  ): SmoothedErosionField | null {
    const scx = sx + sectorWidth / 2 - ISLAND_CX;
    const scz = sz + sectorDepth / 2 - ISLAND_CZ;
    const sectorDist = Math.sqrt(scx * scx + scz * scz);
    const maxIslandReach = ISLAND_RADIUS + 30;

    if (sectorDist >= maxIslandReach) return null;

    const pad = this.erosionParams.brushRadius + 2;
    const map = new ErosionMap(
      sectorWidth,
      sectorDepth,
      pad,
      sx - pad,
      sz - pad,
    );

    for (let lz = 0; lz < map.depth; lz++) {
      for (let lx = 0; lx < map.width; lx++) {
        const wx = map.originX + lx;
        const wz = map.originZ + lz;
        map.setHeight(lx, lz, this.getPhysicalTerrainHeight(wx, wz));
      }
    }

    const seed = ((sx * 73856093) ^ (sz * 19349663)) | 0;
    simulateErosion(map, this.erosionParams, seed);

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
              const sampleWeight =
                dx === 0 && dz === 0 ? 2 : (Math.abs(dx) + Math.abs(dz) === 1 ? 1 : 0.707);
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

  private getSharedErosionField(
    sx: number,
    sz: number,
    sectorWidth: number,
    sectorDepth: number,
  ): SmoothedErosionField | null {
    if (!this.hydraulicErosion) return null;

    const key = this.getErosionCacheKey(sx, sz);
    const cached = this.erosionFieldCache.get(key);
    if (cached) return cached;

    const field = this.buildErosionField(sx, sz, sectorWidth, sectorDepth);
    if (!field) return null;

    this.erosionFieldCache.set(key, field);
    if (this.erosionFieldCache.size > 64) {
      const oldestKey = this.erosionFieldCache.keys().next().value;
      if (oldestKey) this.erosionFieldCache.delete(oldestKey);
    }

    return field;
  }

  async generate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth  = WorldSpaces.sector.bounds.x;
    const sectorDepth  = WorldSpaces.sector.bounds.z;
    const sectorHeight = WorldSpaces.sector.bounds.y;
    const maxY = sy + sectorHeight;

    const erosionField = this.getSharedErosionField(sx, sz, sectorWidth, sectorDepth);
    const erosionMap = erosionField?.map ?? null;
    const smoothedDeltas = erosionField?.smoothedDeltas ?? null;

    for (let x = sx; x < sx + sectorWidth; x++) {
      for (let z = sz; z < sz + sectorDepth; z++) {
        const terrainH      = this.getPhysicalTerrainHeight(x, z);
        const tFloor        = Math.floor(terrainH);
        const shoreDistance = this.getShoreDistance(x, z);
        const beachZone     = shoreDistance < BEACH_WIDTH;
        const nearShore     = !beachZone && tFloor <= WATER_LEVEL + 4;

        // Erosion height delta for this column (0 when disabled).
        let erosionDelta = 0;
        if (smoothedDeltas && erosionMap) {
          const lx = x - erosionMap.originX;
          const lz = z - erosionMap.originZ;
          erosionDelta = smoothedDeltas[lz * erosionMap.width + lx];
          // Sprint 2: Reduce erosion on beaches so material bands stay readable.
          if (beachZone) erosionDelta *= 0.3;
        }

        // Effective terrain height after erosion (used for material depth).
        const effectiveH = this.getEffectivePhysicalTerrainHeight(x, z, erosionDelta);
        const effectiveFloor = Math.floor(effectiveH);
        const useCoastalHeightfieldMode = this.shouldUseCoastalHeightfieldMode(
          shoreDistance,
          effectiveH,
        );
        let previousFilledY = Number.NEGATIVE_INFINITY;

        for (let y = sy; y < maxY; y++) {
          const bodyField = this.getPhysicalOccupancyField(x, y, z);
          const isHeightfieldSurface = y <= effectiveFloor;
          const isPhysicalSolid = useCoastalHeightfieldMode
            ? isHeightfieldSurface && bodyField > -0.5
            : this.isPhysicalSolidField(bodyField) &&
              !this.shouldCullWeakCoastalSurface(
                x,
                y,
                bodyField,
                effectiveH,
                effectiveFloor,
                z,
                shoreDistance,
              );

          if (y > effectiveFloor) {
            if (this.shouldFillWater(y, false, effectiveFloor, erosionDelta, shoreDistance)) {
              brush.setId(this.voxels.water).setLevel(7).setXYZ(x, y, z).paint().setLevel(0);
            }
            continue;
          }

          if (isPhysicalSolid) {
            // Voxel is solid per density field.
            let level: number;
            if (useCoastalHeightfieldMode) {
              // Monotonically increasing density from surface to depth.
              // All levels ≥ 9 → density ≥ 0.6, always above iso 0.533.
              const depthBelowSurface = effectiveH - y;
              if (depthBelowSurface > 2) {
                level = 0; // deep inside → cache 15 → density 1.0
              } else {
                const t = Math.max(0, Math.min(1, depthBelowSurface / 2));
                level = Math.max(9, Math.min(15, Math.round(9 + t * 6)));
              }
            } else {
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
            let raw: RawVoxelData;
            if (beachZone || (nearShore && depthFromTop <= SAND_DEPTH)) {
              raw = this.raws.sand;
            } else if (depthFromTop <= DIRT_DEPTH) {
              raw = this.raws.dirt;
            } else {
              raw = this.raws.stone;
            }
            brush.setRaw(raw).setLevel(level).setXYZ(x, y, z).paint().setLevel(0);
            previousFilledY = y;
            continue;
          }

          // Deposition: fill air voxels between original top and deposited top.
          if (erosionDelta > 0.5 && y <= effectiveFloor && y > tFloor) {
            if (!this.hasDepositionalSupport(previousFilledY, y, tFloor)) continue;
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

  async decorate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth = WorldSpaces.sector.bounds.x;
    const sectorDepth = WorldSpaces.sector.bounds.z;

    const erosionField = this.getSharedErosionField(sx, sz, sectorWidth, sectorDepth);
    const erosionMap = erosionField?.map ?? null;
    const smoothedDeltas = erosionField?.smoothedDeltas ?? null;

    for (let x = sx; x < sx + sectorWidth; x++) {
      for (let z = sz; z < sz + sectorDepth; z++) {
        const shoreDistance = this.getShoreDistance(x, z);

        // Only decorate clearly inland areas
        if (shoreDistance < BEACH_WIDTH + 1) continue;

        const terrainH = this.getPhysicalTerrainHeight(x, z);
        const tFloor = Math.floor(terrainH);

        let erosionDelta = 0;
        if (erosionMap && smoothedDeltas) {
          const lx = x - erosionMap.originX;
          const lz = z - erosionMap.originZ;
          if (lx >= 0 && lx < erosionMap.width && lz >= 0 && lz < erosionMap.depth) {
            erosionDelta = smoothedDeltas[lz * erosionMap.width + lx];
            if (shoreDistance < BEACH_WIDTH) erosionDelta *= 0.3;
          }
        }

        const effectiveH = this.getEffectivePhysicalTerrainHeight(x, z, erosionDelta);
        const effectiveFloor = Math.floor(effectiveH);
        const useCoastalHeightfieldMode = this.shouldUseCoastalHeightfieldMode(
          shoreDistance,
          effectiveH,
        );

        // Skip decoration on columns that remained materially eroded after the
        // same smoothing pass used by generate().
        if (erosionMap && smoothedDeltas) {
          const lx = x - erosionMap.originX;
          const lz = z - erosionMap.originZ;
          if (lx >= 0 && lx < erosionMap.width && lz >= 0 && lz < erosionMap.depth) {
            const delta = smoothedDeltas[lz * erosionMap.width + lx];
            if (delta < -0.5) continue;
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
        if (effectiveFloor <= WATER_LEVEL) continue;

        const surfaceY = effectiveFloor;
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
