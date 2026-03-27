import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";

export type TerrainBenchmarkSceneId =
  | "rocky-overview"
  | "forest-canopy"
  | "ether-valley"
  | "sunlit-beach"
  | "material-showcase"
  | "organic-hollow"
  | "editor-sandbox"
  | "island"
  | "hydrology-well-fill"
  | "hydrology-dam-break"
  | "hydrology-cave-flood"
  | "hydrology-waterfall-containment"
  | "hydrology-mls-mpm-showcase";

export type TerrainBenchmarkScene = {
  id: TerrainBenchmarkSceneId;
  title: string;
  demo: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  notes: string;
};

const benchmarkScenes: Record<TerrainBenchmarkSceneId, TerrainBenchmarkScene> = {
  "rocky-overview": {
    id: "rocky-overview",
    title: "Rocky Overview",
    demo: "classic",
    cameraPosition: [-30, 96, -30],
    cameraTarget: [32, 38, 32],
    notes: "Exterior baseline para relieve general, horizonte y materiales de roca/suelo.",
  },
  "forest-canopy": {
    id: "forest-canopy",
    title: "Forest Canopy",
    demo: "forest",
    cameraPosition: [14, 104, 8],
    cameraTarget: [52, 34, 52],
    notes: "Encuadre mas abierto para leer hombros, transiciones y culling sin perder densidad del bosque.",
  },
  "ether-valley": {
    id: "ether-valley",
    title: "Ether Valley",
    demo: "dream-ether",
    cameraPosition: [-32, 98, 18],
    cameraTarget: [40, 35, 100],
    notes: "Vista cinematica para amplitud, atmosfera y contraste exotico con lectura comercial del prototipo.",
  },
  "sunlit-beach": {
    id: "sunlit-beach",
    title: "Sunlit Beach",
    demo: "beach",
    cameraPosition: [72, 62, 92],
    cameraTarget: [18, 20, 54],
    notes: "Costa abierta con encuadre alto sobre shoreline y lamina extensa para validar lectura real del agua, continuidad de masas grandes y exposicion de cuadriculado residual.",
  },
  "material-showcase": {
    id: "material-showcase",
    title: "Material Showcase",
    demo: "classic",
    cameraPosition: [24, 88, -28],
    cameraTarget: [24, 85, 18],
    notes: "Encuadre de inspeccion cercano y diagonal para leer grass, dirt, sand y rock sobre el showcase elevado sin depender del framing atmosferico del benchmark.",
  },
  "organic-hollow": {
    id: "organic-hollow",
    title: "Organic Hollow",
    demo: "forest",
    cameraPosition: [36, 36, 24],
    cameraTarget: [52, 28, 44],
    notes: "Encuadre rasante a nivel de suelo sobre bloque organico deformado para validar: pillow displacement de SubdivisionBuilder, dveMicroAO en transiciones dirt/rock/grass, dissolution LOD morph y ausencia de seams en bordes expuestos.",
  },
  "editor-sandbox": {
    id: "editor-sandbox",
    title: "Editor Sandbox",
    demo: "editor",
    cameraPosition: [-42, 34, -42],
    cameraTarget: [0, 22, 8],
    notes: "Isla circular compacta (r=30) con features hidrologicos: reservorio elevado, canal con pendiente, poza de retencion y dren al oceano. PBR+definitivo. Flujo de agua activo. Valida edicion, flujo y rendering sin forzar classic.",
  },
  "island": {
    id: "island",
    title: "Island",
    demo: "island",
    cameraPosition: [-55, 38, 0],
    cameraTarget: [10, 28, 0],
    notes: "Isla central circular (ISLAND_CX=0, ISLAND_CZ=0, radius=38) rodeada de agua. Vista lateral costanera. Valida Surface Nets, transiciones sand/dirt/grassy-stone, arboles y shoreline.",
  },
  "hydrology-well-fill": {
    id: "hydrology-well-fill",
    title: "Hydrology Well Fill",
    demo: "hydrology-well-fill",
    cameraPosition: [-32, 30, -32],
    cameraTarget: [-10, 15, 0],
    notes: "Reservorio abierto conectado a pozo por canal con corte frontal visible. Debe leerse la lamina de agua y el llenado progresivo del pozo.",
  },
  "hydrology-dam-break": {
    id: "hydrology-dam-break",
    title: "Hydrology Dam Break",
    demo: "hydrology-dam-break",
    cameraPosition: [-26, 30, -38],
    cameraTarget: [-2, 14, -2],
    notes: "Represa rota con techo retirado y breach visible hacia el canal. Debe verse la descarga aguas abajo y la caida del volumen retenido.",
  },
  "hydrology-cave-flood": {
    id: "hydrology-cave-flood",
    title: "Hydrology Cave Flood",
    demo: "hydrology-cave-flood",
    cameraPosition: [-28, 26, -38],
    cameraTarget: [12, 12, -10],
    notes: "Cueva inundable con mar abierto y techo recortado sobre la camara. Debe verse el frente de agua entrando por el tunel y ocupando la cavidad.",
  },
  "hydrology-waterfall-containment": {
    id: "hydrology-waterfall-containment",
    title: "Hydrology Waterfall Containment",
    demo: "hydrology-waterfall-containment",
    cameraPosition: [22, 20, -20],
    cameraTarget: [4, 12, 0],
    notes: "Cascada desde acantilado cae en cubo abierto de roca. Agujero de fuga a 3 voxeles de altura. El agua debe llenar el contenedor y escapar por el punto de fuga al alcanzar ese nivel.",
  },
  "hydrology-mls-mpm-showcase": {
    id: "hydrology-mls-mpm-showcase",
    title: "Hydrology MLS-MPM Showcase",
    demo: "hydrology-mls-mpm-showcase",
    cameraPosition: [-58, 34, -34],
    cameraTarget: [0, 16, 0],
    notes: "Arena de validacion para el solver local GPU: varias descargas elevadas impactan una poza abierta amplia con salida lateral. Debe verse energia local, foam y perturbacion sostenida sobre el cuerpo de agua.",
  },
};

function applyCameraPose(
  camera: FreeCamera,
  position: [number, number, number],
  target: [number, number, number]
) {
  camera.position.set(position[0], position[1], position[2]);
  camera.setTarget(new Vector3(target[0], target[1], target[2]));
}

export function applyTerrainBenchmarkSceneFromURL(
  params: URLSearchParams,
  camera: FreeCamera
): TerrainBenchmarkScene {
  const hasRequestedScene = params.has("terrain-scene");
  const requested =
    (params.get("terrain-scene") as TerrainBenchmarkSceneId) ||
    "rocky-overview";
  const scene = benchmarkScenes[requested] || benchmarkScenes["rocky-overview"];

  if (hasRequestedScene) {
    params.set("demo", scene.demo);
  } else if (!params.has("demo")) {
    params.set("demo", scene.demo);
  }

  applyCameraPose(camera, scene.cameraPosition, scene.cameraTarget);
  return scene;
}

export function getTerrainBenchmarkScenes() {
  return Object.values(benchmarkScenes);
}