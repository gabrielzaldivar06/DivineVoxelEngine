import { createMaterialFamilyCatalog } from "./MaterialFamilyCatalog";
import type {
  ImportedMaterialCatalogManifestEntry,
  MaterialFamilyCatalog,
} from "./MaterialFamilyCatalog";
import type {
  TextureData,
  TextureDataBase,
} from "@divinevoxel/vlox/Textures/Texture.types";
import type { VoxelData } from "@divinevoxel/vlox/Voxels";

type ImportedMaterialChannel = "albedo" | "normal" | "material";

type ImportedMaterialChannelTextures = Record<ImportedMaterialChannel, TextureData[]>;

type ImportedMaterialBenchmarkValidationArgs = {
  baseTextures: TextureData[];
  voxels: VoxelData[];
  manifestEntries: ImportedMaterialCatalogManifestEntry[];
  channelTextures: ImportedMaterialChannelTextures;
};

type ComparableTextureBaseShape = {
  id: string;
  atlas: null | {
    tiles: [number, number];
    namedTiles: { id: string; index: number | [number, number] }[];
  };
  animated: null | {
    frameTime: number;
    pingPong: boolean;
    interpolate: boolean;
    frames: (number | { index: number; time: number })[];
  };
};

type ComparableTextureShape = ComparableTextureBaseShape & {
  variations: ComparableTextureBaseShape[];
};

const expectedChannelTypes: Partial<Record<ImportedMaterialChannel, string>> = {
  normal: "dve_voxel_normal",
  material: "dve_voxel_material",
};

function compareIndices(
  a: number | [number, number],
  b: number | [number, number]
) {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a[0] - b[0] || a[1] - b[1];
  }
  if (Array.isArray(a)) return 1;
  if (Array.isArray(b)) return -1;
  return a - b;
}

function toComparableTextureBaseShape(
  texture: TextureData | TextureDataBase | string
): ComparableTextureBaseShape {
  if (typeof texture === "string") {
    return {
      id: texture,
      atlas: null,
      animated: null,
    };
  }

  return {
    id: texture.id,
    atlas: texture.atlas
      ? {
          tiles: [...texture.atlas.tiles] as [number, number],
          namedTiles: [...(texture.atlas.namedTiles ?? [])].sort((left, right) => {
            return left.id.localeCompare(right.id) || compareIndices(left.index, right.index);
          }),
        }
      : null,
    animated: texture.animated
      ? {
          frameTime: texture.animated.frameTime,
          pingPong: Boolean(texture.animated.pingPong),
          interpolate: Boolean(texture.animated.interpolate),
          frames: [...(texture.animated.frames ?? [])],
        }
      : null,
  };
}

function toComparableTextureShape(texture: TextureData): ComparableTextureShape {
  return {
    ...toComparableTextureBaseShape(texture),
    variations: (texture.variations ?? []).map((variation) =>
      toComparableTextureBaseShape(variation)
    ),
  };
}

function getManifestTileIds(entry: ImportedMaterialCatalogManifestEntry) {
  return [...new Set(entry.atlasTileIds ?? [])].sort();
}

function assertChannelTextureAlignment(
  channelTextures: ImportedMaterialChannelTextures,
  errors: string[]
) {
  const { albedo, normal, material } = channelTextures;

  if (albedo.length !== normal.length || albedo.length !== material.length) {
    errors.push(
      `Imported material arrays are misaligned: albedo=${albedo.length}, normal=${normal.length}, material=${material.length}.`
    );
    return;
  }

  for (let index = 0; index < albedo.length; index++) {
    const reference = albedo[index];
    const expectedShape = JSON.stringify(toComparableTextureShape(reference));

    for (const channel of ["normal", "material"] as const) {
      const candidate = channelTextures[channel][index];
      const expectedType = expectedChannelTypes[channel];

      if (candidate.id !== reference.id) {
        errors.push(
          `Imported material arrays diverged at index ${index}: expected ${reference.id} in ${channel}, received ${candidate.id}.`
        );
      }

      if (expectedType && candidate.type !== expectedType) {
        errors.push(
          `Imported material array ${channel} expected type ${expectedType} for ${candidate.id}, received ${candidate.type ?? "dve_voxel"}.`
        );
      }

      const candidateShape = JSON.stringify(toComparableTextureShape(candidate));
      if (candidateShape !== expectedShape) {
        errors.push(
          `Imported material array ${channel} does not mirror the albedo layout for ${reference.id}.`
        );
      }
    }
  }
}

function assertManifestCoverage(
  catalog: MaterialFamilyCatalog,
  baseTextures: TextureData[],
  voxels: VoxelData[],
  manifestEntries: ImportedMaterialCatalogManifestEntry[],
  errors: string[]
) {
  const baseTextureIds = new Set(baseTextures.map((texture) => texture.id));
  const voxelIds = new Set(voxels.map((voxel) => voxel.id));

  for (const entry of manifestEntries) {
    const catalogEntry = catalog.byTextureId.get(entry.textureId);
    if (!catalogEntry) {
      errors.push(`Manifest texture ${entry.textureId} is missing from the material family catalog.`);
      continue;
    }

    const missingVoxelIds = entry.voxelIds.filter((voxelId) => !voxelIds.has(voxelId));
    if (missingVoxelIds.length) {
      errors.push(
        `Manifest texture ${entry.textureId} references missing voxels: ${missingVoxelIds.join(", ")}.`
      );
    }

    const missingCatalogVoxelIds = entry.voxelIds.filter(
      (voxelId: string) => !catalogEntry.voxelIds.includes(voxelId)
    );
    if (missingCatalogVoxelIds.length) {
      errors.push(
        `Material family catalog did not retain manifest voxel mappings for ${entry.textureId}: ${missingCatalogVoxelIds.join(", ")}.`
      );
    }

    const manifestTileIds = getManifestTileIds(entry);
    const missingTileIds = manifestTileIds.filter(
      (tileId: string) => !catalogEntry.atlasTileIds.includes(tileId)
    );
    if (missingTileIds.length) {
      errors.push(
        `Manifest atlas tiles for ${entry.textureId} are missing from the benchmark texture layout: ${missingTileIds.join(", ")}.`
      );
    }

    if (!baseTextureIds.has(entry.textureId) && !catalogEntry.hasManifestEntry) {
      errors.push(
        `Synthetic imported texture ${entry.textureId} was not preserved in the material family catalog.`
      );
    }
  }
}

export function assertValidImportedMaterialBenchmarkAssets({
  baseTextures,
  voxels,
  manifestEntries,
  channelTextures,
}: ImportedMaterialBenchmarkValidationArgs) {
  const errors: string[] = [];
  assertChannelTextureAlignment(channelTextures, errors);

  const catalog = createMaterialFamilyCatalog(baseTextures, voxels, manifestEntries);
  assertManifestCoverage(catalog, baseTextures, voxels, manifestEntries, errors);

  if (errors.length) {
    throw new Error(
      `Imported material benchmark validation failed.\n- ${errors.join("\n- ")}`
    );
  }

  console.info(
    `[material-import] validated ${catalog.entries.length} material families across ${channelTextures.albedo.length} texture layers.`
  );

  return catalog;
}