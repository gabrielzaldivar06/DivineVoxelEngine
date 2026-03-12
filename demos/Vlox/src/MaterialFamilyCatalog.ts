import type {
  TextureData,
  TextureDataBase,
} from "@divinevoxel/vlox/Textures/Texture.types";
import type { VoxelData } from "@divinevoxel/vlox/Voxels";

export const TerrainMaterialFamily = {
  Default: "default",
  Soil: "soil",
  Rock: "rock",
  Flora: "flora",
  Liquid: "liquid",
  Wood: "wood",
  Cultivated: "cultivated",
  Exotic: "exotic",
} as const;

export type TerrainMaterialFamily =
  (typeof TerrainMaterialFamily)[keyof typeof TerrainMaterialFamily];

export type TerrainMaterialClassification = {
  id: string;
  family: TerrainMaterialFamily;
  isLiquid: boolean;
  isTransparent: boolean;
  isGlow: boolean;
  isFlora: boolean;
  isRock: boolean;
  isWood: boolean;
  isSoil: boolean;
  isCultivated: boolean;
  isExotic: boolean;
};

export type ImportedMaterialCatalogManifestEntry = {
  textureId: string;
  voxelIds: string[];
  atlasTileIds?: string[];
};

export type MaterialFamilyCatalogEntry = {
  textureId: string;
  family: TerrainMaterialFamily;
  classification: TerrainMaterialClassification;
  hasTextureData: boolean;
  hasManifestEntry: boolean;
  voxelIds: string[];
  discoveredVoxelIds: string[];
  manifestVoxelIds: string[];
  voxelMaterials: string[];
  atlasTileIds: string[];
};

export type MaterialFamilyCatalog = {
  entries: MaterialFamilyCatalogEntry[];
  byTextureId: Map<string, MaterialFamilyCatalogEntry>;
};

const textureFieldPattern = /(texture|tex)$/i;

function classifyTerrainMaterial(id: string): TerrainMaterialClassification {
  const lowerId = id.toLowerCase();
  const isLiquid =
    lowerId.includes("liquid") ||
    lowerId.includes("foam") ||
    lowerId.includes("ether");
  const isTransparent = lowerId.includes("transparent");
  const isGlow = lowerId.includes("glow");
  const isFlora =
    lowerId.includes("flora") ||
    lowerId.includes("grass") ||
    lowerId.includes("leaves") ||
    lowerId.includes("vine") ||
    lowerId.includes("wheat");
  const isCultivated = lowerId.includes("farmland");
  const isSoil =
    lowerId.includes("dirt") ||
    lowerId.includes("mud") ||
    lowerId.includes("sand");
  const isWood = lowerId.includes("log") || lowerId.includes("wood");
  const isExotic = lowerId.includes("dream") || lowerId.includes("dread");
  const isRock =
    lowerId.includes("rock") ||
    lowerId.includes("stone") ||
    lowerId.includes("gravel") ||
    lowerId.includes("pillar");

  let family: TerrainMaterialFamily = TerrainMaterialFamily.Default;
  if (isLiquid) family = TerrainMaterialFamily.Liquid;
  else if (isFlora) family = TerrainMaterialFamily.Flora;
  else if (isCultivated) family = TerrainMaterialFamily.Cultivated;
  else if (isSoil) family = TerrainMaterialFamily.Soil;
  else if (isWood) family = TerrainMaterialFamily.Wood;
  else if (isExotic) family = TerrainMaterialFamily.Exotic;
  else if (isRock) family = TerrainMaterialFamily.Rock;

  return {
    id,
    family,
    isLiquid,
    isTransparent,
    isGlow,
    isFlora,
    isRock,
    isWood,
    isSoil,
    isCultivated,
    isExotic,
  };
}

function normalizeTextureId(value: string) {
  return value.split(":")[0];
}

function sortUnique(values: Iterable<string>) {
  return [...new Set(values)].sort();
}

function collectTextureIdsFromValue(
  value: unknown,
  keyName = "",
  refs = new Set<string>()
): Set<string> {
  if (typeof value === "string") {
    if (textureFieldPattern.test(keyName) && value.startsWith("dve_")) {
      refs.add(normalizeTextureId(value));
    }
    return refs;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      collectTextureIdsFromValue(item, keyName, refs);
    }
    return refs;
  }

  if (!value || typeof value !== "object") {
    return refs;
  }

  for (const [childKey, childValue] of Object.entries(value)) {
    collectTextureIdsFromValue(childValue, childKey, refs);
  }

  return refs;
}

function getVoxelMaterialId(voxel: VoxelData) {
  const materialId = voxel.properties?.dve_voxel_material;
  return typeof materialId === "string" ? materialId : null;
}

function getTextureAtlasTileIds(texture?: TextureDataBase | null) {
  if (!texture?.atlas) {
    return [];
  }

  const tileIds = new Set<string>(["default"]);
  for (const tile of texture.atlas.namedTiles ?? []) {
    tileIds.add(tile.id);
  }

  return sortUnique(tileIds);
}

export function collectVoxelTextureIds(voxel: VoxelData) {
  const inputs = voxel.properties?.dve_model_data?.inputs;
  return sortUnique(collectTextureIdsFromValue(inputs));
}

export function createMaterialFamilyCatalog(
  textures: TextureData[],
  voxels: VoxelData[],
  manifestEntries: ImportedMaterialCatalogManifestEntry[] = []
): MaterialFamilyCatalog {
  const orderedTextureIds: string[] = [];
  const knownTextureIds = new Set<string>();
  const textureMap = new Map<string, TextureData>();
  const discoveredVoxelIds = new Map<string, Set<string>>();
  const manifestVoxelIds = new Map<string, Set<string>>();
  const voxelMaterials = new Map<string, Set<string>>();
  const manifestTileIds = new Map<string, Set<string>>();

  const ensureTextureId = (textureId: string) => {
    if (knownTextureIds.has(textureId)) {
      return;
    }
    knownTextureIds.add(textureId);
    orderedTextureIds.push(textureId);
  };

  for (const texture of textures) {
    textureMap.set(texture.id, texture);
    ensureTextureId(texture.id);
  }

  for (const voxel of voxels) {
    const refs = collectVoxelTextureIds(voxel);
    const voxelMaterial = getVoxelMaterialId(voxel);

    for (const textureId of refs) {
      ensureTextureId(textureId);
      let ids = discoveredVoxelIds.get(textureId);
      if (!ids) {
        ids = new Set<string>();
        discoveredVoxelIds.set(textureId, ids);
      }
      ids.add(voxel.id);

      if (voxelMaterial) {
        let materials = voxelMaterials.get(textureId);
        if (!materials) {
          materials = new Set<string>();
          voxelMaterials.set(textureId, materials);
        }
        materials.add(voxelMaterial);
      }
    }
  }

  for (const entry of manifestEntries) {
    ensureTextureId(entry.textureId);

    let ids = manifestVoxelIds.get(entry.textureId);
    if (!ids) {
      ids = new Set<string>();
      manifestVoxelIds.set(entry.textureId, ids);
    }
    for (const voxelId of entry.voxelIds) {
      ids.add(voxelId);
    }

    if (entry.atlasTileIds?.length) {
      let tiles = manifestTileIds.get(entry.textureId);
      if (!tiles) {
        tiles = new Set<string>();
        manifestTileIds.set(entry.textureId, tiles);
      }
      for (const tileId of entry.atlasTileIds) {
        tiles.add(tileId);
      }
    }
  }

  const entries = orderedTextureIds.map((textureId) => {
    const texture = textureMap.get(textureId);
    const textureTileIds = getTextureAtlasTileIds(texture);
    const mergedTileIds = sortUnique([
      ...textureTileIds,
      ...(manifestTileIds.get(textureId) ?? []),
    ]);
    const classification = classifyTerrainMaterial(textureId);
    const entry: MaterialFamilyCatalogEntry = {
      textureId,
      family: classification.family,
      classification,
      hasTextureData: textureMap.has(textureId),
      hasManifestEntry: manifestVoxelIds.has(textureId),
      voxelIds: sortUnique([
        ...(discoveredVoxelIds.get(textureId) ?? []),
        ...(manifestVoxelIds.get(textureId) ?? []),
      ]),
      discoveredVoxelIds: sortUnique(discoveredVoxelIds.get(textureId) ?? []),
      manifestVoxelIds: sortUnique(manifestVoxelIds.get(textureId) ?? []),
      voxelMaterials: sortUnique(voxelMaterials.get(textureId) ?? []),
      atlasTileIds: mergedTileIds,
    };

    return entry;
  });

  return {
    entries,
    byTextureId: new Map(entries.map((entry) => [entry.textureId, entry])),
  };
}

export type MaterialFamilyCatalogJSON = {
  version: 1;
  generatedAt: string;
  entries: Omit<MaterialFamilyCatalogEntry, "classification">[];
};

export function exportCatalogToJSON(
  catalog: MaterialFamilyCatalog
): MaterialFamilyCatalogJSON {
  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    entries: catalog.entries.map(
      ({ classification: _classification, ...rest }) => rest
    ),
  };
}

export function importCatalogFromJSON(
  json: MaterialFamilyCatalogJSON
): MaterialFamilyCatalog {
  const entries: MaterialFamilyCatalogEntry[] = json.entries.map((entry) => ({
    ...entry,
    classification: classifyTerrainMaterial(entry.textureId),
  }));

  return {
    entries,
    byTextureId: new Map(entries.map((e) => [e.textureId, e])),
  };
}