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

/** Tunable erosion parameters. */
export interface ErosionParams {
  /** Number of droplets spawned per sector tile. */
  dropletsPerSector: number;
  /** Maximum steps a droplet can take before dying. */
  maxDropletLifetime: number;
  /** How much terrain a droplet can erode per step. */
  erosionRate: number;
  /** How much sediment a droplet deposits per step when slowing. */
  depositionRate: number;
  /** Maximum sediment a droplet can carry (relative to its speed). */
  sedimentCapacityFactor: number;
  /** Minimum slope below which deposition always happens. */
  minSlope: number;
  /** Droplet inertia — blends old direction with gradient (0 = pure gradient). */
  inertia: number;
  /** Gravity constant for velocity accumulation. */
  gravity: number;
  /** Fraction of water lost per step to evaporation. */
  evaporationRate: number;
  /** Radius of erosion/deposition brush in voxels. */
  brushRadius: number;
  /** Maximum absolute delta per cell (prevents terrain collapse). */
  maxDelta: number;
  /** Minimum height floor — erosion stops above this Y (e.g. water level). */
  minHeightFloor: number;
}

/** Calibrated defaults for a 16×16 sector. */
export const DEFAULT_EROSION_PARAMS: Readonly<ErosionParams> = {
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
  private state: number;
  constructor(seed: number) {
    this.state = seed | 0 || 1;
  }
  /** Returns a float in [0, 1). */
  next(): number {
    this.state = (this.state * 1664525 + 1013904223) | 0;
    return (this.state >>> 0) / 4294967296;
  }
}

/** Holds a padded 2D heightmap and the erosion delta grid. */
export class ErosionMap {
  /** Heights including border padding (width = sectorW + 2*pad). */
  readonly heights: Float32Array;
  /** Accumulated erosion / deposition deltas (same size as heights). */
  readonly deltas: Float32Array;
  /** Padded grid width. */
  readonly width: number;
  /** Padded grid depth. */
  readonly depth: number;
  /** Border padding in voxels. */
  readonly pad: number;
  /** World X of the (0,0) cell in the padded grid. */
  readonly originX: number;
  /** World Z of the (0,0) cell in the padded grid. */
  readonly originZ: number;

  constructor(
    sectorW: number,
    sectorD: number,
    pad: number,
    originX: number,
    originZ: number,
  ) {
    this.pad = pad;
    this.width = sectorW + pad * 2;
    this.depth = sectorD + pad * 2;
    this.originX = originX;
    this.originZ = originZ;
    this.heights = new Float32Array(this.width * this.depth);
    this.deltas = new Float32Array(this.width * this.depth);
  }

  idx(lx: number, lz: number): number {
    return lz * this.width + lx;
  }

  getHeight(lx: number, lz: number): number {
    return this.heights[this.idx(lx, lz)];
  }

  setHeight(lx: number, lz: number, h: number): void {
    this.heights[this.idx(lx, lz)] = h;
  }

  getDelta(lx: number, lz: number): number {
    return this.deltas[this.idx(lx, lz)];
  }

  addDelta(lx: number, lz: number, d: number): void {
    this.deltas[this.idx(lx, lz)] += d;
  }

  /** Bilinear interpolated height at fractional local coords. */
  sampleHeight(fx: number, fz: number): number {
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
    return (
      h00 * (1 - tx) * (1 - tz) +
      h10 * tx * (1 - tz) +
      h01 * (1 - tx) * tz +
      h11 * tx * tz
    );
  }

  /** Gradient at fractional local coords (returns [gx, gz]). */
  sampleGradient(
    fx: number,
    fz: number,
  ): [number, number] {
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
function buildBrushWeights(radius: number): { offsets: Int8Array; weights: Float32Array } {
  const cells: { dx: number; dz: number; w: number }[] = [];
  let total = 0;
  for (let dz = -radius; dz <= radius; dz++) {
    for (let dx = -radius; dx <= radius; dx++) {
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > radius) continue;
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
export function simulateErosion(
  map: ErosionMap,
  params: ErosionParams,
  seed: number,
): void {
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
  if (spanX <= 0 || spanZ <= 0) return;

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
      if (cellX < 1 || cellX >= map.width - 2 || cellZ < 1 || cellZ >= map.depth - 2) break;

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
      } else {
        dirX /= len;
        dirZ /= len;
      }

      // Move droplet by one unit.
      const newPosX = posX + dirX;
      const newPosZ = posZ + dirZ;

      // New position out of safe zone — stop.
      if (newPosX < 1 || newPosX >= map.width - 2 || newPosZ < 1 || newPosZ >= map.depth - 2) break;

      const newHeight = map.sampleHeight(newPosX, newPosZ);
      const heightDiff = newHeight - oldHeight;

      // Sediment capacity — higher speed and water → more carrying power.
      const sedimentCapacity =
        Math.max(-heightDiff, params.minSlope) *
        speed *
        water *
        params.sedimentCapacityFactor;

      if (sediment > sedimentCapacity || heightDiff > 0) {
        // -- DEPOSIT --
        // Going uphill or over-saturated: drop sediment.
        let depositAmount =
          heightDiff > 0
            ? Math.min(sediment, heightDiff)
            : (sediment - sedimentCapacity) * params.depositionRate;

        // Guard against NaN / negative.
        if (!(depositAmount > 0)) depositAmount = 0;

        sediment -= depositAmount;

        // Deposit with brush kernel.
        for (let b = 0; b < numBrushCells; b++) {
          const bx = cellX + brush.offsets[b * 2];
          const bz = cellZ + brush.offsets[b * 2 + 1];
          if (bx >= 0 && bx < map.width && bz >= 0 && bz < map.depth) {
            const delta = depositAmount * brush.weights[b];
            const newDelta = map.getDelta(bx, bz) + delta;
            // Clamp cumulative delta.
            if (newDelta > maxDelta) continue;
            map.heights[map.idx(bx, bz)] += delta;
            map.addDelta(bx, bz, delta);
          }
        }
      } else {
        // -- ERODE --
        let erodeAmount = Math.min(
          (sedimentCapacity - sediment) * params.erosionRate,
          -heightDiff, // don't erode more than the drop
        );

        // Guard against NaN / negative.
        if (!(erodeAmount > 0)) erodeAmount = 0;

        for (let b = 0; b < numBrushCells; b++) {
          const bx = cellX + brush.offsets[b * 2];
          const bz = cellZ + brush.offsets[b * 2 + 1];
          if (bx >= 0 && bx < map.width && bz >= 0 && bz < map.depth) {
            // Don't erode below height floor.
            const curH = map.heights[map.idx(bx, bz)];
            if (curH <= minFloor) continue;

            const delta = erodeAmount * brush.weights[b];
            const clamped = Math.min(delta, curH - minFloor);
            const newDelta = map.getDelta(bx, bz) - clamped;
            // Clamp cumulative delta.
            if (newDelta < -maxDelta) continue;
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
