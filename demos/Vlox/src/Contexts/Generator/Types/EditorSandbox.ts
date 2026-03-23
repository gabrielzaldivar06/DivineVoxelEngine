import { PaintVoxelData } from "@divinevoxel/vlox/Voxels";
import { WorldGenBrush } from "@divinevoxel/vlox/Tasks/WorldGeneration/WorldGenBrush";
import { WorldSpaces } from "@divinevoxel/vlox/World/WorldSpaces";
import { GenType } from "./GenType.interface";
import { PerlinNoise3d } from "@amodx/rng/perlin/index";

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

export class EditorSandbox implements GenType {
  private stone = "dve_dream_stone";
  private dirt = "dve_dirt";
  private sand = "dve_sand";
  private water = "dve_liquid_dream_ether";
  private grassyStoneRaw: [number, number, number, number];

  private shapeNoise = new PerlinNoise3d();
  private heightNoise = new PerlinNoise3d();
  private bumpNoise = new PerlinNoise3d();

  init() {
    this.grassyStoneRaw = PaintVoxelData.ToRaw(
      PaintVoxelData.Populate({
        id: this.stone,
        modString: "grassy=true",
      }),
    );
    this.shapeNoise.noiseSeed(55123);
    this.heightNoise.noiseSeed(88712);
    this.bumpNoise.noiseSeed(33401);
  }

  // ── Island shape helpers ────────────────────────────────────────────────

  private getRadius(x: number, z: number): number {
    const n1 = this.shapeNoise.get(x / 50, 0.5, z / 50) * 8;
    const n2 = this.shapeNoise.get(x / 18, 1.3, z / 18) * 3;
    return ISLAND_RADIUS + n1 + n2;
  }

  private getShoreDistance(x: number, z: number): number {
    const dx = x - CX;
    const dz = z - CZ;
    return this.getRadius(x, z) - Math.sqrt(dx * dx + dz * dz);
  }

  private getTerrainHeight(x: number, z: number): number {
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

    const oceanFloor =
      WATER_LEVEL -
      5 +
      Math.max(-12, Math.min(0, shoreDistance)) * 0.4 +
      this.bumpNoise.get(x / 14, 4.1, z / 14) * 0.8;

    const inland = WATER_LEVEL - 1 + bell * PEAK_HEIGHT + detail + bump;

    return oceanFloor * (1 - coastBlend) + inland * coastBlend;
  }

  // ── Hydrology feature carving ──────────────────────────────────────────

  private isInsideReservoir(x: number, y: number, z: number): boolean {
    const r = RESERVOIR;
    if (x < r.minX || x > r.maxX || z < r.minZ || z > r.maxZ) return false;
    const isWall =
      x === r.minX || x === r.maxX || z === r.minZ || z === r.maxZ;
    if (isWall) return y > r.floorY + r.wallHeight;
    return y > r.floorY;
  }

  private isInsideChannel(x: number, y: number, z: number): boolean {
    const c = CHANNEL;
    if (x < c.minX || x > c.maxX || z < c.minZ || z > c.maxZ) return false;
    const progress = (z - c.minZ) / (c.maxZ - c.minZ);
    const floorAtZ = c.floorY - progress * (c.floorY - POOL.floorY);
    return y > floorAtZ && y <= floorAtZ + c.depth;
  }

  private isInsidePool(x: number, y: number, z: number): boolean {
    const p = POOL;
    if (x < p.minX || x > p.maxX || z < p.minZ || z > p.maxZ) return false;
    const isWall =
      x === p.minX || x === p.maxX || z === p.minZ || z === p.maxZ;
    if (isWall) return y > p.floorY + p.depth;
    return y > p.floorY;
  }

  private isInsideDrain(x: number, y: number, z: number): boolean {
    const d = DRAIN;
    if (x < d.minX || x > d.maxX || z < d.minZ || z > d.maxZ) return false;
    return y > d.floorY && y <= d.floorY + d.depth;
  }

  private isCarved(x: number, y: number, z: number): boolean {
    return (
      this.isInsideReservoir(x, y, z) ||
      this.isInsideChannel(x, y, z) ||
      this.isInsidePool(x, y, z) ||
      this.isInsideDrain(x, y, z)
    );
  }

  private shouldFillCarvedWater(x: number, y: number, z: number): boolean {
    // Seed the reservoir with 2 layers of water
    return (
      x >= RESERVOIR.minX + 1 &&
      x <= RESERVOIR.maxX - 1 &&
      z >= RESERVOIR.minZ + 1 &&
      z <= RESERVOIR.maxZ - 1 &&
      y > RESERVOIR.floorY &&
      y <= RESERVOIR.floorY + 2
    );
  }

  // ── Generation ─────────────────────────────────────────────────────────

  async generate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    const sectorWidth = WorldSpaces.sector.bounds.x;
    const sectorDepth = WorldSpaces.sector.bounds.z;
    const sectorHeight = WorldSpaces.sector.bounds.y;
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
            } else if (depthFromSurface < DIRT_DEPTH && isLand) {
              brush.setXYZ(x, y, z).setId(this.dirt).setLevel(0).paint().setLevel(0);
            } else {
              brush.setXYZ(x, y, z).setId(this.stone).setLevel(0).paint().setLevel(0);
            }
          } else if (y <= WATER_LEVEL && !isLand) {
            // Ocean water
            brush
              .setXYZ(x, y, z)
              .setId(this.water)
              .setLevel(7)
              .setLevelState(0)
              .paint()
              .setLevel(0)
              .setLevelState(0);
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
        const terrainH = this.getTerrainHeight(x, z);
        const tFloor = Math.floor(terrainH);
        const shoreDistance = this.getShoreDistance(x, z);
        const beachZone = shoreDistance > 0 && shoreDistance < BEACH_WIDTH;

        if (shoreDistance <= 0) continue;
        if (this.isCarved(x, tFloor, z)) continue;

        const y = tFloor;
        if (y < sy || y >= sy + WorldSpaces.sector.bounds.y) continue;

        if (beachZone) {
          brush.setXYZ(x, y, z).setId(this.sand).setLevel(0).paint().setLevel(0);
        } else if (shoreDistance > BEACH_WIDTH + 2) {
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
