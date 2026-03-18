import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";

export type TerrainBenchmarkSceneId =
  | "rocky-overview"
  | "forest-canopy"
  | "ether-valley"
  | "sunlit-beach"
  | "material-showcase"
  | "organic-hollow"
  | "island";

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
    cameraPosition: [30, 34, 54],
    cameraTarget: [-34, 24, 62],
    notes: "Costa abierta para validar agua, horizonte, reflejos rasantes y lectura de materiales cerca del shoreline.",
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
  "island": {
    id: "island",
    title: "Island",
    demo: "island",
    cameraPosition: [-55, 38, 0],
    cameraTarget: [10, 28, 0],
    notes: "Isla central circular (ISLAND_CX=0, ISLAND_CZ=0, radius=38) rodeada de agua. Vista lateral costanera. Valida Surface Nets, transiciones sand/dirt/grassy-stone, arboles y shoreline.",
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