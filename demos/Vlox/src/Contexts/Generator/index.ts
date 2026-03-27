import { StartGenerator } from "@divinevoxel/vlox/Init/StartGenerator";
import { WorldGen } from "./WorldGen";
import { Forest } from "./Types/Forest";
import { Threads } from "@amodx/threads";
import { DreamEther } from "./Types/DreamEther";
import { DreadEther } from "./Types/DreadEther";
import { GenType } from "./Types/GenType.interface";
import { Classic } from "./Types/Classic";
import { Beach } from "./Types/Beach";
import { DreadAndDreamWorld } from "./Types/DreadAndDreamWorld";
import { Island } from "./Types/Island";
import { HydrologyScenario } from "./Types/HydrologyScenario";
import { EditorSandbox } from "./Types/EditorSandbox";
const gen = new WorldGen();
gen.init();
await StartGenerator({});

Threads.registerTask("set-gen-type", (type) => {
  let genType: GenType;
  switch (type) {
    case "forest":
      genType = new Forest();
      break;
    case "dream-ether":
      genType = new DreamEther();
      break;
    case "dread-ether":
      genType = new DreadEther();
      break;
    case "dread-and-dream-world":
      genType = new DreadAndDreamWorld();
      break;
    case "classic":
      genType = new Classic();
      break;
    case "beach":
      genType = new Beach();
      break;
    case "island":
      genType = new Island();
      break;
    case "editor":
      genType = new EditorSandbox();
      break;
    case "hydrology-well-fill":
      genType = new HydrologyScenario("well-fill");
      break;
    case "hydrology-dam-break":
      genType = new HydrologyScenario("dam-break");
      break;
    case "hydrology-cave-flood":
      genType = new HydrologyScenario("cave-flood");
      break;
    case "hydrology-waterfall-containment":
      genType = new HydrologyScenario("waterfall-containment");
      break;
    case "hydrology-mls-mpm-showcase":
      genType = new HydrologyScenario("mls-mpm-showcase");
      break;
    default:
      console.error(`Unkown gen type ${type}`);
      return;
  }
  genType.init();
  gen.setGenType(genType);
});
