import { StartWorld } from "@divinevoxel/vlox/Init/StartWorld";
import InitDebugMapWorld from "@divinevoxel/vlox-babylon/Debug/GenMap/InitDebugMapWorld";
import { WorldSimulation } from "@divinevoxel/vlox/WorldSimulation";
import { TickInterval } from "@divinevoxel/vlox/Util/TickInterval";
import { EngineSettings } from "@divinevoxel/vlox/Settings/EngineSettings";
import { InitTasks as InitBuilderWorldTasks } from "@divinevoxel/vlox/Builder/World/InitTasks";
import { Threads } from "@amodx/threads";
import {
  beginHydrologyDebugTick,
  endHydrologyDebugTick,
  getHydrologyDebugMetricsSnapshot,
  resetHydrologyDebugMetrics,
  setHydrologyDebugWorldStart,
} from "@divinevoxel/vlox/WorldSimulation/Hydrology/HydrologyDebugMetrics";

type WorldRadiusConfig = {
  renderRadius: number;
  generationRadius: number;
  maxRadius: number;
};

type StartupWorldConfig = {
  initialLoad?: Partial<WorldRadiusConfig>;
  streaming?: Partial<WorldRadiusConfig>;
  origin?: {
    x: number;
    y: number;
    z: number;
  };
};

const defaultWorldRadius: WorldRadiusConfig = {
  renderRadius: 150,
  generationRadius: 250,
  maxRadius: 300,
};

type WorldSimulationState = {
  simulationPaused: boolean;
  flowEnabled: boolean;
};

function resolveWorldRadiusConfig(
  config?: Partial<WorldRadiusConfig>,
): WorldRadiusConfig {
  return {
    renderRadius: config?.renderRadius ?? defaultWorldRadius.renderRadius,
    generationRadius:
      config?.generationRadius ?? defaultWorldRadius.generationRadius,
    maxRadius: config?.maxRadius ?? defaultWorldRadius.maxRadius,
  };
}

function getWorldSimulationState(): WorldSimulationState {
  return {
    simulationPaused: !WorldSimulation.doTickUpdates,
    flowEnabled: EngineSettings.doFlow,
  };
}

const DVEW = await StartWorld();

WorldSimulation.init({
  parent: DVEW.threads.parent,
  meshers: DVEW.threads.meshers,
  generators: DVEW.threads.generators,
});
InitBuilderWorldTasks();

const tickInterval = new TickInterval(() => {
  const now = performance.now();
  beginHydrologyDebugTick(now);
  const pendingVoxelUpdates = WorldSimulation.tick() ?? 0;
  endHydrologyDebugTick(performance.now(), pendingVoxelUpdates);
}, 50);
Threads.registerTask("enable-debug-map", async () => {
  InitDebugMapWorld();
});
Threads.registerTask("start-world", async (config?: StartupWorldConfig) => {
  const position = {
    x: config?.origin?.x ?? 0,
    y: config?.origin?.y ?? 0,
    z: config?.origin?.z ?? 0,
  };
  const initialLoad = resolveWorldRadiusConfig(config?.initialLoad);
  const streaming = resolveWorldRadiusConfig(config?.streaming);
  resetHydrologyDebugMetrics(EngineSettings.doFlow);
  WorldSimulation.doTickUpdates = false;
  await WorldSimulation.Procedures.InitalLoad({
    //  logTasks: true,
    genData: {
      position,
      renderRadius: initialLoad.renderRadius,
      generationRadius: initialLoad.generationRadius,
      maxRadius: initialLoad.maxRadius,
    },
  });
  await WorldSimulation.Procedures.InitalLoad({
    buildOnly: true,
    genData: {
      position,
      renderRadius: initialLoad.renderRadius,
      generationRadius: initialLoad.generationRadius,
      maxRadius: initialLoad.maxRadius,
    },
  });
  const generator = WorldSimulation.createGenerator({
    position,
    renderRadius: streaming.renderRadius,
    generationRadius: streaming.generationRadius,
    maxRadius: streaming.maxRadius,
  });

  WorldSimulation.addGenerator(generator);
  WorldSimulation.doTickUpdates = true;
  setHydrologyDebugWorldStart(performance.now(), EngineSettings.doFlow);
  tickInterval.start();

  const dimension = WorldSimulation.getDimension(0);

  const brush = dimension.getBrush();
});

Threads.registerTask(
  "set-simulation-paused",
  (data?: { paused?: boolean }) => {
    WorldSimulation.doTickUpdates = !(data?.paused ?? false);
    return [getWorldSimulationState()];
  },
);

Threads.registerTask("get-simulation-state", () => {
  return [getWorldSimulationState()];
});

Threads.registerTask("get-hydrology-stats", () => {
  return [
    {
      ...getHydrologyDebugMetricsSnapshot(),
      simulationPaused: !WorldSimulation.doTickUpdates,
    },
  ];
});

import { VoxelTickUpdateRegister } from "@divinevoxel/vlox/WorldSimulation/Voxels/Ticks/VoxelTickUpdateRegister";
import { VoxelBehaviorsRegister } from "@divinevoxel/vlox/WorldSimulation/Voxels/Behaviors/VoxelBehaviorsRegister";
import { VoxelTagsRegister } from "@divinevoxel/vlox/Voxels/Data/VoxelTagsRegister";
import { VoxelLUT } from "@divinevoxel/vlox/Voxels/Data/VoxelLUT";

Threads.registerTask("check-gravity-enabled", (pos?: [number, number, number]) => {
  const dimension = WorldSimulation.getDimension(0);
  const activeSectorCount = dimension
    ? dimension.activeSectors._sectors.length
    : -1;
  const tickingCount = dimension
    ? dimension.activeSectors._sectors.filter((s: any) => s.ticking).length
    : -1;
  const currentTick = dimension ? dimension.getTick() : -1;
  let sectorAtPos = "no-pos";
  let sectorTicking = false;
  let sectorTickQueueSize = -1;
  let allTickQueueEntries: any[] = [];
  let voxelAtPos: any = null;
  let voxelBelow: any = null;
  let genAllDone = false;
  let fullNeighbors = false;
  let sectorCheckedOut = false;
  if (pos && dimension) {
    const active = dimension.activeSectors.get(pos[0], pos[1], pos[2]);
    sectorAtPos = active ? "found" : "null";
    if (active) {
      sectorTicking = active.ticking;
      sectorTickQueueSize = active.tickQueue.getTotalTicks();
      genAllDone = active._genAllDone;
      fullNeighbors = active.fullNeighbors;
      sectorCheckedOut = active.sector?.isCheckedOut() ?? false;
      // Dump ALL entries in tick queue
      for (const [tick, updates] of active.tickQueue.ticks) {
        allTickQueueEntries.push({
          tick,
          count: updates.length,
          types: updates.map((u: any) => u.type),
        });
      }
    }
    // Read voxel at pos using simulation cursor
    try {
      const v = dimension.simulation.nDataCursor.getVoxel(pos[0], pos[1], pos[2]);
      voxelAtPos = v
        ? { id: v.getVoxelId(), stringId: v.getStringId(), isAir: v.isAir() }
        : null;
    } catch (e: any) {
      voxelAtPos = { error: e.message };
    }
    // Read voxel below
    try {
      const v = dimension.simulation.nDataCursor.getVoxel(pos[0], pos[1] - 1, pos[2]);
      voxelBelow = v
        ? {
            id: v.getVoxelId(),
            stringId: v.getStringId(),
            isAir: v.isAir(),
            isLiquid: v.substanceTags?.["dve_is_liquid"] ?? false,
          }
        : null;
    } catch (e: any) {
      voxelBelow = { error: e.message };
    }
  }
  // Check if gravity types are registered
  let gravityUpdateRegistered = false;
  let granularBehaviorRegistered = false;
  try {
    VoxelTickUpdateRegister.getUpdateType("dve_gravity");
    gravityUpdateRegistered = true;
  } catch {}
  try {
    VoxelBehaviorsRegister.get("dve_granular");
    granularBehaviorRegistered = true;
  } catch {}

  return [
    {
      doGravity: EngineSettings.doGravity,
      doTickUpdates: WorldSimulation.doTickUpdates,
      activeSectorCount,
      tickingCount,
      currentTick,
      sectorAtPos,
      sectorTicking,
      sectorTickQueueSize,
      allTickQueueEntries,
      voxelAtPos,
      voxelBelow,
      genAllDone,
      fullNeighbors,
      sectorCheckedOut,
      gravityUpdateRegistered,
      granularBehaviorRegistered,
    },
  ];
});

Threads.registerTask("force-gravity-step", (pos: [number, number, number]) => {
  const dimension = WorldSimulation.getDimension(0);
  if (!dimension) return [{ error: "no-dimension" }];

  const [x, y, z] = pos;
  const sim = dimension.simulation;
  const results: any = {};

  // Step 1: Read voxel at position using getVoxelForUpdate
  try {
    sim.setOrigin(x, y, z);
    const voxel = sim.getVoxelForUpdate(x, y, z);
    results.cursorVoxel = voxel
      ? { id: voxel.getVoxelId(), stringId: voxel.getStringId(), isAir: voxel.isAir() }
      : null;
  } catch (e: any) {
    results.cursorVoxelError = e.message;
  }

  // Step 2: Read voxel using nDataCursor
  try {
    sim.nDataCursor.setFocalPoint(0, x, y, z);
    const nVoxel = sim.nDataCursor.getVoxel(x, y, z);
    results.nDataVoxel = nVoxel
      ? { id: nVoxel.getVoxelId(), stringId: nVoxel.getStringId(), isAir: nVoxel.isAir() }
      : null;
  } catch (e: any) {
    results.nDataVoxelError = e.message;
  }

  // Step 3: Read voxel below using nDataCursor
  try {
    const below = sim.nDataCursor.getVoxel(x, y - 1, z);
    results.belowVoxel = below
      ? { id: below.getVoxelId(), stringId: below.getStringId(), isAir: below.isAir() }
      : null;
  } catch (e: any) {
    results.belowVoxelError = e.message;
  }

  // Step 4: Try to manually run the gravity update
  try {
    const updateType = VoxelTickUpdateRegister.getUpdateType("dve_gravity");
    const voxel = sim.getVoxelForUpdate(x, y, z);
    results.getVoxelForUpdateResult = voxel
      ? { id: voxel.getVoxelId(), stringId: voxel.getStringId(), isAir: voxel.isAir() }
      : null;
    if (voxel && !voxel.isAir()) {
      const update = { type: "dve_gravity", x, y, z, data: null };
      updateType.run(sim, update as any);
      results.gravityRunResult = "executed";
    } else {
      results.gravityRunResult = "skipped-air-or-null";
    }
  } catch (e: any) {
    results.gravityRunError = e.message;
  }

  // Step 5: Check voxel state AFTER the gravity run
  try {
    // Reset cursor
    sim.nDataCursor.setFocalPoint(0, x, y, z);
    const afterOrig = sim.nDataCursor.getVoxel(x, y, z);
    results.afterOriginal = afterOrig
      ? { id: afterOrig.getVoxelId(), stringId: afterOrig.getStringId(), isAir: afterOrig.isAir() }
      : null;
    const afterBelow = sim.nDataCursor.getVoxel(x, y - 1, z);
    results.afterBelow = afterBelow
      ? { id: afterBelow.getVoxelId(), stringId: afterBelow.getStringId(), isAir: afterBelow.isAir() }
      : null;
  } catch (e: any) {
    results.afterError = e.message;
  }

  return [results];
});

Threads.registerTask("world-ready", () => {});

Threads.registerTask("paint-and-check-ticks", (args: {pos: [number, number, number], voxelId: string}) => {
  const dimension = WorldSimulation.getDimension(0);
  if (!dimension) return [{ error: "no-dimension" }];

  const { pos, voxelId } = args;
  const [x, y, z] = pos;
  const results: any = {};

  // Get active sector BEFORE paint
  const activeBefore = dimension.activeSectors.get(x, y, z);
  results.activeSectorBefore = activeBefore ? "found" : "null";

  // Read tick queue BEFORE paint
  if (activeBefore) {
    const entriesBefore: any[] = [];
    for (const [tick, updates] of activeBefore.tickQueue.ticks) {
      entriesBefore.push({ tick, count: updates.length, types: updates.map((u: any) => u.type) });
    }
    results.tickQueueBefore = entriesBefore;
    results.currentTickBefore = dimension.getTick();
  }

  // Now do EXACTLY what paint-voxel does (synchronous portion)
  const brush = dimension.getBrush();
  results.brushType = typeof brush;
  results.brushPaintType = typeof brush.paint;

  // Check tag lookup
  try {
    const numId = VoxelLUT.voxelIds.getNumberId(voxelId);
    results.numericId = numId;
    const tags = VoxelTagsRegister.VoxelTags[numId];
    results.tagsFound = !!tags;
    results.simBehaviorTag = tags?.["dve_simulation_behavior"] ?? "NOT_FOUND";
    const behaviorKey = tags?.["dve_simulation_behavior"] || "default";
    results.behaviorKey = behaviorKey;
    try {
      const behavior = VoxelBehaviorsRegister.get(behaviorKey);
      results.behaviorType = (behavior as any)?.type ?? "unknown";
      results.hasOnPaint = typeof behavior?.onPaint === "function";
    } catch (e: any) {
      results.behaviorError = e.message;
    }
  } catch (e: any) {
    results.tagLookupError = e.message;
  }

  // Actually paint
  try {
    brush.setXYZ(x, y, z);
    brush.setId(voxelId);
    brush.paint();
    results.paintResult = "success";
  } catch (e: any) {
    results.paintError = e.message;
  }

  // Read tick queue AFTER paint
  const activeAfter = dimension.activeSectors.get(x, y, z);
  results.activeSectorAfter = activeAfter ? "found" : "null";
  if (activeAfter) {
    const entriesAfter: any[] = [];
    for (const [tick, updates] of activeAfter.tickQueue.ticks) {
      entriesAfter.push({ tick, count: updates.length, types: updates.map((u: any) => u.type) });
    }
    results.tickQueueAfter = entriesAfter;
    results.currentTickAfter = dimension.getTick();
  }

  return [results];
});
