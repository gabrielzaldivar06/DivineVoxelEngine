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

Threads.registerTask("world-ready", () => {});
