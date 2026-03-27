import { PaintVoxelData } from "@divinevoxel/vlox/Voxels";
import { WorldGenBrush } from "@divinevoxel/vlox/Tasks/WorldGeneration/WorldGenBrush";
import { WorldSpaces } from "@divinevoxel/vlox/World/WorldSpaces";
import { GenType } from "./GenType.interface";

type ScenarioId =
  | "well-fill"
  | "dam-break"
  | "cave-flood"
  | "waterfall-containment"
  | "mls-mpm-showcase";

type Box = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
};

export class HydrologyScenario implements GenType {
  private stone = "dve_dream_stone";
  private dirt = "dve_dirt";
  private sand = "dve_sand";
  private water = "dve_liquid_dream_ether";
  private grassyStoneRaw: [number, number, number, number];

  constructor(private scenario: ScenarioId) {}

  init() {
    this.grassyStoneRaw = PaintVoxelData.ToRaw(
      PaintVoxelData.Populate({
        id: this.stone,
        modString: "grassy=true",
      }),
    );
  }

  async generate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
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
      case "mls-mpm-showcase":
        this.generateMlsMpmShowcase(sx, sy, sz, brush);
        break;
    }
  }

  async decorate(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
    if (this.scenario === "well-fill") {
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -48, maxX: -43, minY: 27, maxY: 27, minZ: -18, maxZ: 18 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -11, maxX: 7, minY: 27, maxY: 27, minZ: -18, maxZ: 18 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: 23, maxX: 28, minY: 27, maxY: 27, minZ: -18, maxZ: 18 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -48, maxX: -43, minY: 25, maxY: 25, minZ: -14, maxZ: 14 },
        "sand",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -11, maxX: -9, minY: 25, maxY: 25, minZ: -14, maxZ: 14 },
        "sand",
      );
    }

    if (this.scenario === "dam-break") {
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -48, maxX: -43, minY: 29, maxY: 29, minZ: -20, maxZ: 20 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -7, maxX: 40, minY: 29, maxY: 29, minZ: -20, maxZ: -17 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -7, maxX: 40, minY: 29, maxY: 29, minZ: 17, maxZ: 20 },
        "grass",
      );
    }

    if (this.scenario === "cave-flood") {
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -12, maxX: 5, minY: 31, maxY: 31, minZ: -20, maxZ: 20 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: 35, maxX: 40, minY: 31, maxY: 31, minZ: -20, maxZ: 20 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: 6, maxX: 34, minY: 31, maxY: 31, minZ: 11, maxZ: 20 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -42, maxX: -12, minY: 5, maxY: 5, minZ: -12, maxZ: 12 },
        "sand",
      );
    }

    if (this.scenario === "mls-mpm-showcase") {
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -68, maxX: 68, minY: 7, maxY: 7, minZ: -52, maxZ: 52 },
        "sand",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -62, maxX: -32, minY: 29, maxY: 29, minZ: -14, maxZ: 14 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: 32, maxX: 62, minY: 27, maxY: 27, minZ: -14, maxZ: 14 },
        "grass",
      );
      this.paintSurfaceCap(
        brush,
        sx,
        sy,
        sz,
        { minX: -12, maxX: 12, minY: 25, maxY: 25, minZ: -46, maxZ: -24 },
        "grass",
      );
    }
  }

  private sectorBounds(sx: number, sy: number, sz: number) {
    return {
      minX: sx,
      maxX: sx + WorldSpaces.sector.bounds.x - 1,
      minY: sy,
      maxY: sy + WorldSpaces.sector.bounds.y - 1,
      minZ: sz,
      maxZ: sz + WorldSpaces.sector.bounds.z - 1,
    };
  }

  private intersectBox(sx: number, sy: number, sz: number, box: Box) {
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

  private forEachInBox(
    sx: number,
    sy: number,
    sz: number,
    box: Box,
    visit: (x: number, y: number, z: number) => void,
  ) {
    const bounded = this.intersectBox(sx, sy, sz, box);
    if (
      bounded.minX > bounded.maxX ||
      bounded.minY > bounded.maxY ||
      bounded.minZ > bounded.maxZ
    ) {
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

  private paintSolidBox(
    brush: WorldGenBrush,
    sx: number,
    sy: number,
    sz: number,
    box: Box,
    voxelId: string,
  ) {
    this.forEachInBox(sx, sy, sz, box, (x, y, z) => {
      brush.setXYZ(x, y, z).setId(voxelId).setLevel(0).paint().setLevel(0);
    });
  }

  private eraseBox(
    brush: WorldGenBrush,
    sx: number,
    sy: number,
    sz: number,
    box: Box,
  ) {
    this.forEachInBox(sx, sy, sz, box, (x, y, z) => {
      brush.setXYZ(x, y, z).erase();
    });
  }

  private fillLiquidBox(
    brush: WorldGenBrush,
    sx: number,
    sy: number,
    sz: number,
    box: Box,
    source = false,
  ) {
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

  private paintSurfaceCap(
    brush: WorldGenBrush,
    sx: number,
    sy: number,
    sz: number,
    box: Box,
    type: "grass" | "sand",
  ) {
    this.forEachInBox(sx, sy, sz, box, (x, y, z) => {
      brush.setXYZ(x, y, z);
      if (type === "grass") {
        brush.setRaw(this.grassyStoneRaw).setLevel(0).paint().setLevel(0);
      } else {
        brush.setId(this.sand).setLevel(0).paint().setLevel(0);
      }
    });
  }

  private generateWellFill(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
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

  private generateDamBreak(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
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

  private generateCaveFlood(sx: number, sy: number, sz: number, brush: WorldGenBrush) {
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
  private generateWaterfallContainment(
    sx: number,
    sy: number,
    sz: number,
    brush: WorldGenBrush,
  ) {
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

  /**
   * MLS-MPM showcase arena:
   * - three elevated source basins discharge continuously into one broad bowl
   * - impacts happen from multiple directions so the GPU local-fluid layer gets
   *   persistent injection, foam and velocity structure over a readable area
   * - the main bowl has an outlet so the flow never fully settles
   */
  private generateMlsMpmShowcase(
    sx: number,
    sy: number,
    sz: number,
    brush: WorldGenBrush,
  ) {
    this.paintSolidBox(brush, sx, sy, sz, {
      minX: -72, maxX: 72, minY: 0, maxY: 5, minZ: -56, maxZ: 56,
    }, this.stone);
    this.paintSolidBox(brush, sx, sy, sz, {
      minX: -72, maxX: 72, minY: 6, maxY: 7, minZ: -56, maxZ: 56,
    }, this.dirt);

    this.paintSolidBox(brush, sx, sy, sz, {
      minX: -30, maxX: 30, minY: 8, maxY: 18, minZ: -24, maxZ: 24,
    }, this.stone);
    this.eraseBox(brush, sx, sy, sz, {
      minX: -26, maxX: 26, minY: 9, maxY: 18, minZ: -20, maxZ: 20,
    });

    this.eraseBox(brush, sx, sy, sz, {
      minX: 26, maxX: 30, minY: 12, maxY: 13, minZ: -3, maxZ: 3,
    });
    this.paintSolidBox(brush, sx, sy, sz, {
      minX: 30, maxX: 58, minY: 8, maxY: 11, minZ: -7, maxZ: 7,
    }, this.stone);
    this.paintSolidBox(brush, sx, sy, sz, {
      minX: 30, maxX: 58, minY: 11, maxY: 13, minZ: -7, maxZ: -6,
    }, this.stone);
    this.paintSolidBox(brush, sx, sy, sz, {
      minX: 30, maxX: 58, minY: 11, maxY: 13, minZ: 6, maxZ: 7,
    }, this.stone);

    this.paintSolidBox(brush, sx, sy, sz, {
      minX: -64, maxX: -28, minY: 8, maxY: 30, minZ: -16, maxZ: 16,
    }, this.stone);
    this.eraseBox(brush, sx, sy, sz, {
      minX: -60, maxX: -34, minY: 24, maxY: 29, minZ: -12, maxZ: 12,
    });
    this.eraseBox(brush, sx, sy, sz, {
      minX: -34, maxX: -28, minY: 22, maxY: 24, minZ: -4, maxZ: 4,
    });
    this.fillLiquidBox(brush, sx, sy, sz, {
      minX: -59, maxX: -35, minY: 24, maxY: 28, minZ: -11, maxZ: 11,
    }, true);

    this.paintSolidBox(brush, sx, sy, sz, {
      minX: 28, maxX: 64, minY: 8, maxY: 28, minZ: -16, maxZ: 16,
    }, this.stone);
    this.eraseBox(brush, sx, sy, sz, {
      minX: 34, maxX: 60, minY: 22, maxY: 27, minZ: -12, maxZ: 12,
    });
    this.eraseBox(brush, sx, sy, sz, {
      minX: 28, maxX: 34, minY: 20, maxY: 22, minZ: -3, maxZ: 3,
    });
    this.fillLiquidBox(brush, sx, sy, sz, {
      minX: 35, maxX: 59, minY: 22, maxY: 26, minZ: -11, maxZ: 11,
    }, true);

    this.paintSolidBox(brush, sx, sy, sz, {
      minX: -16, maxX: 16, minY: 8, maxY: 26, minZ: -52, maxZ: -20,
    }, this.stone);
    this.eraseBox(brush, sx, sy, sz, {
      minX: -12, maxX: 12, minY: 20, maxY: 25, minZ: -46, maxZ: -24,
    });
    this.eraseBox(brush, sx, sy, sz, {
      minX: -3, maxX: 3, minY: 18, maxY: 20, minZ: -24, maxZ: -20,
    });
    this.fillLiquidBox(brush, sx, sy, sz, {
      minX: -11, maxX: 11, minY: 20, maxY: 24, minZ: -45, maxZ: -25,
    }, true);

    this.paintSolidBox(brush, sx, sy, sz, {
      minX: -5, maxX: 5, minY: 8, maxY: 12, minZ: -5, maxZ: 5,
    }, this.stone);
    this.eraseBox(brush, sx, sy, sz, {
      minX: -2, maxX: 2, minY: 8, maxY: 12, minZ: -2, maxZ: 2,
    });
  }
}