import { FreeCamera } from "@babylonjs/core/Cameras/freeCamera";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";

export type TerrainBenchmarkSceneId =
  | "rocky-overview"
  | "forest-canopy"
  | "ether-valley";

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
    cameraPosition: [42, 102, 42],
    cameraTarget: [70, 48, 70],
    notes: "Escena para densidad visual, lectura de vegetacion y variacion de superficie.",
  },
  "ether-valley": {
    id: "ether-valley",
    title: "Ether Valley",
    demo: "dream-ether",
    cameraPosition: [-18, 104, 22],
    cameraTarget: [26, 42, 82],
    notes: "Escena de contraste fuerte para profundidad, atmosfera y lectura de materiales exoticos.",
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
  const requested =
    (params.get("terrain-scene") as TerrainBenchmarkSceneId) ||
    "rocky-overview";
  const scene = benchmarkScenes[requested] || benchmarkScenes["rocky-overview"];

  if (!params.has("demo")) {
    params.set("demo", scene.demo);
  }

  applyCameraPose(camera, scene.cameraPosition, scene.cameraTarget);
  return scene;
}

export function getTerrainBenchmarkScenes() {
  return Object.values(benchmarkScenes);
}