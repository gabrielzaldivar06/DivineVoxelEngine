import { Scene } from "@babylonjs/core/scene";
import { Texture } from "@babylonjs/core/Materials/Textures/texture";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import { Color3 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { CreatePlane } from "@babylonjs/core/Meshes/Builders/planeBuilder";
import { Mesh } from "@babylonjs/core/Meshes/mesh";
import "@babylonjs/core/Meshes/instancedMesh";
import type { InstancedMesh } from "@babylonjs/core/Meshes/instancedMesh";
import type { TerrainBenchmarkScene } from "./TerrainBenchmarkScenes";

type OverlayKind = "dream-grass" | "dread-grass" | "dream-leaves";

type OverlaySample = {
  kind: OverlayKind;
  position: Vector3;
  rotationY: number;
  scale: Vector3;
};

function hashNoise(x: number, z: number, seed: number) {
  const value = Math.sin(x * 12.9898 + z * 78.233 + seed * 37.719) * 43758.5453;
  return value - Math.floor(value);
}

function buildCrossMesh(
  scene: Scene,
  name: string,
  width: number,
  height: number,
  material: StandardMaterial
) {
  const planes: Mesh[] = [];
  const rotations = [0, Math.PI / 3, (Math.PI * 2) / 3];
  for (let index = 0; index < rotations.length; index++) {
    const plane = CreatePlane(`${name}-${index}`, { width, height }, scene);
    plane.position.y = height * 0.5;
    plane.rotation.y = rotations[index];
    planes.push(plane);
  }

  const mesh = Mesh.MergeMeshes(planes, true, true, undefined, false, true)!;
  mesh.name = name;
  mesh.material = material;
  mesh.isVisible = false;
  mesh.isPickable = false;
  mesh.doNotSyncBoundingInfo = true;
  mesh.renderingGroupId = 1;
  return mesh;
}

function createOverlayMaterial(
  scene: Scene,
  id: string,
  texturePath: string,
  emissive: Color3,
  diffuse: Color3
) {
  const material = new StandardMaterial(id, scene);
  const texture = new Texture(texturePath, scene, false, false, Texture.TRILINEAR_SAMPLINGMODE);
  texture.hasAlpha = true;
  material.diffuseTexture = texture;
  material.opacityTexture = texture;
  material.useAlphaFromDiffuseTexture = true;
  material.backFaceCulling = false;
  material.specularColor.set(0, 0, 0);
  material.emissiveColor = emissive;
  material.diffuseColor = diffuse;
  material.ambientColor = diffuse.scale(0.6);
  material.alphaCutOff = 0.28;
  return material;
}

function getTextureAssetPath(relativePath: string) {
  const textureAssetRoot = (window as any).__DVE_TEXTURE_ASSET_ROOT__;
  if (typeof textureAssetRoot === "string" && textureAssetRoot.length > 0) {
    return `${textureAssetRoot}/${relativePath}`;
  }
  return `assets/textures/${relativePath}`;
}

export class DecorativeFoliageOverlay {
  static async init(scene: Scene, benchmarkScene: TerrainBenchmarkScene, enabled = true) {
    if (!enabled) return null;
    const overlay = new DecorativeFoliageOverlay(scene, benchmarkScene);
    await overlay.initialize();
    return overlay;
  }

  private pools = new Map<OverlayKind, InstancedMesh[]>();
  private sourceMeshes = new Map<OverlayKind, Mesh>();
  private disposed = false;

  constructor(
    private scene: Scene,
    private benchmarkScene: TerrainBenchmarkScene
  ) {}

  private async initialize() {
    const dreamGrassMaterial = createOverlayMaterial(
      this.scene,
      "dream-grass-overlay",
      getTextureAssetPath("dve_dream_grass.png"),
      new Color3(0.26, 0.34, 0.16),
      new Color3(0.82, 0.94, 0.62)
    );
    const dreadGrassMaterial = createOverlayMaterial(
      this.scene,
      "dread-grass-overlay",
      getTextureAssetPath("dve_dread_grass.png"),
      new Color3(0.24, 0.18, 0.15),
      new Color3(0.72, 0.66, 0.5)
    );
    const leavesMaterial = createOverlayMaterial(
      this.scene,
      "dream-leaves-overlay",
      getTextureAssetPath("dve_dream_leaves.png"),
      new Color3(0.24, 0.32, 0.2),
      new Color3(0.72, 0.86, 0.64)
    );

    this.sourceMeshes.set(
      "dream-grass",
      buildCrossMesh(this.scene, "dream-grass-overlay-source", 1.45, 1.8, dreamGrassMaterial)
    );
    this.sourceMeshes.set(
      "dread-grass",
      buildCrossMesh(this.scene, "dread-grass-overlay-source", 1.35, 1.65, dreadGrassMaterial)
    );
    this.sourceMeshes.set(
      "dream-leaves",
      buildCrossMesh(this.scene, "dream-leaves-overlay-source", 2.8, 2.4, leavesMaterial)
    );

    this.createPool("dream-grass", 120);
    this.createPool("dread-grass", 80);
    this.createPool("dream-leaves", 64);

    this.applySamples(this.seedSamples());
  }

  private createPool(kind: OverlayKind, count: number) {
    const source = this.sourceMeshes.get(kind)!;
    const pool: InstancedMesh[] = [];
    for (let index = 0; index < count; index++) {
      const instance = source.createInstance(`${kind}-${index}`);
      instance.isVisible = false;
      instance.isPickable = false;
      pool.push(instance);
    }
    this.pools.set(kind, pool);
  }

  private seedSamples() {
    const center = new Vector3(
      this.benchmarkScene.cameraTarget[0],
      this.benchmarkScene.cameraTarget[1],
      this.benchmarkScene.cameraTarget[2]
    );
    if (this.benchmarkScene.id === "sunlit-beach") {
      center.x += 18;
      center.y += 3;
      center.z -= 4;
    }
    const results: OverlaySample[] = [];
    const configs: Array<{ kind: OverlayKind; count: number; radius: number; height: number }> =
      this.benchmarkScene.id === "forest-canopy"
        ? [
            { kind: "dream-grass", count: 120, radius: 24, height: 1.3 },
            { kind: "dream-leaves", count: 42, radius: 22, height: 12 },
          ]
        : this.benchmarkScene.id === "ether-valley"
          ? [
              { kind: "dread-grass", count: 80, radius: 26, height: 1.2 },
              { kind: "dream-leaves", count: 28, radius: 20, height: 10 },
            ]
          : this.benchmarkScene.id === "sunlit-beach"
            ? [{ kind: "dream-grass", count: 18, radius: 15, height: 0.75 }]
          : [{ kind: "dream-grass", count: 28, radius: 12, height: 0.9 }];

    for (const config of configs) {
      for (let index = 0; index < config.count; index++) {
        const seed = index + config.radius * 7;
        const angle = hashNoise(seed, config.count, 1) * Math.PI * 2;
        const distance = Math.sqrt(hashNoise(seed, config.count, 2)) * config.radius;
        const jitterY = (hashNoise(seed, config.count, 3) - 0.5) * (config.kind === "dream-leaves" ? 5 : 0.6);
        const scaleBase = config.kind === "dream-leaves" ? 0.95 : 0.72;
        const scaleVariance = config.kind === "dream-leaves" ? 0.5 : 0.42;
        const scale = scaleBase + hashNoise(seed, config.count, 4) * scaleVariance;
        results.push({
          kind: config.kind,
          position: new Vector3(
            center.x + Math.cos(angle) * distance,
            center.y + config.height + jitterY,
            center.z + Math.sin(angle) * distance
          ),
          rotationY: hashNoise(seed, config.count, 5) * Math.PI * 2,
          scale: new Vector3(scale, scale * (config.kind === "dream-leaves" ? 0.95 : 1), scale),
        });
      }
    }

    return results;
  }

  private applySamples(samples: OverlaySample[]) {
    const grouped = new Map<OverlayKind, OverlaySample[]>([
      ["dream-grass", []],
      ["dread-grass", []],
      ["dream-leaves", []],
    ]);

    for (const sample of samples) {
      grouped.get(sample.kind)!.push(sample);
    }

    for (const [kind, pool] of this.pools) {
      const items = grouped.get(kind)!;
      for (let index = 0; index < pool.length; index++) {
        const instance = pool[index];
        const sample = items[index];
        if (!sample) {
          instance.isVisible = false;
          continue;
        }
        instance.isVisible = true;
        instance.position.copyFrom(sample.position);
        instance.rotation.set(0, sample.rotationY, 0);
        instance.scaling.copyFrom(sample.scale);
      }
    }
  }

  dispose() {
    this.disposed = true;
    for (const pool of this.pools.values()) {
      for (const instance of pool) {
        instance.dispose();
      }
    }
    for (const mesh of this.sourceMeshes.values()) {
      mesh.dispose(false, true);
    }
  }
}