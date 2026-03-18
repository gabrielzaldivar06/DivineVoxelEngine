import { StartWorld } from "@divinevoxel/vlox/Init/StartWorld";
import InitDebugMapWorld from "@divinevoxel/vlox-babylon/Debug/GenMap/InitDebugMapWorld";
import { WorldSimulation } from "@divinevoxel/vlox/WorldSimulation";
import { TickInterval } from "@divinevoxel/vlox/Util/TickInterval";
import { Threads } from "@amodx/threads";

type WorldRadiusConfig = {
  renderRadius: number;
  generationRadius: number;
  maxRadius: number;
};

type StartupWorldConfig = {
  initialLoad?: Partial<WorldRadiusConfig>;
  streaming?: Partial<WorldRadiusConfig>;
};

const defaultWorldRadius: WorldRadiusConfig = {
  renderRadius: 150,
  generationRadius: 250,
  maxRadius: 300,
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

const DVEW = await StartWorld();

WorldSimulation.init({
  parent: DVEW.threads.parent,
  meshers: DVEW.threads.meshers,
  generators: DVEW.threads.generators,
});

const tickInterval = new TickInterval(() => WorldSimulation.tick(), 50);
Threads.registerTask("enable-debug-map", async () => {
  InitDebugMapWorld();
});
Threads.registerTask("start-world", async (config?: StartupWorldConfig) => {
  const position = { x: 0, y: 0, z: 0 };
  const initialLoad = resolveWorldRadiusConfig(config?.initialLoad);
  const streaming = resolveWorldRadiusConfig(config?.streaming);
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
  const generator = WorldSimulation.createGenerator({
    position,
    renderRadius: streaming.renderRadius,
    generationRadius: streaming.generationRadius,
    maxRadius: streaming.maxRadius,
  });

  WorldSimulation.addGenerator(generator);
  tickInterval.start();

  const dimension = WorldSimulation.getDimension(0);

  const brush = dimension.getBrush();
});

Threads.registerTask("world-ready", () => {});
