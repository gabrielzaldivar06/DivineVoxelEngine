import type {
  TextureData,
  TextureDataBase,
} from "@divinevoxel/vlox/Textures/Texture.types";
import type { VoxelData } from "@divinevoxel/vlox/Voxels";
import { importedMaterialManifestByTextureId, importedMaterialManifest } from "./ImportedMaterialManifest";
import type { TerrainBenchmarkPreset } from "./TerrainPhase0";
import { Textures } from "@dvetesting/vlox/Data/TextureData";
import { DVEVoxelData } from "@dvetesting/vlox/Data/VoxelData";
import { assertValidImportedMaterialBenchmarkAssets } from "./ValidateImportedMaterialBenchmark";

type ImportedMaterialChannel = "albedo" | "normal" | "material";

type BenchmarkAssets = {
  textures: TextureData[];
  voxels: VoxelData[];
};

type ImportedBenchmarkTextureChannels = Record<ImportedMaterialChannel, TextureData[]>;

const channelTextureTypes: Partial<Record<ImportedMaterialChannel, string>> = {
  normal: "dve_voxel_normal",
  material: "dve_voxel_material",
};

const placeholderCache = new Map<string, string>();
const atlasCache = new Map<string, Promise<string>>();

const placeholderColors: Record<ImportedMaterialChannel, [number, number, number, number]> = {
  albedo: [128, 128, 128, 255],
  normal: [128, 128, 255, 255],
  material: [96, 110, 128, 255],
};

export function getImportedMaterialSourceRoot(textureUpscale = 1) {
  if (textureUpscale > 1) {
    return `assets/textures-upscaled/x${textureUpscale}/imported-materials/optimum-realism`;
  }

  return importedMaterialManifest.sourceRoot;
}

function cloneTextureBase<T extends TextureDataBase>(texture: T): T {
  return {
    ...texture,
    atlas: texture.atlas
      ? {
          tiles: [...texture.atlas.tiles] as [number, number],
          namedTiles: texture.atlas.namedTiles?.map((tile) => ({
            id: tile.id,
            index: Array.isArray(tile.index) ? [...tile.index] as [number, number] : tile.index,
          })),
        }
      : undefined,
    animated: texture.animated
      ? {
          ...texture.animated,
          frames: texture.animated.frames?.map((frame) =>
            typeof frame === "number" ? frame : { ...frame }
          ),
        }
      : undefined,
  };
}

function stripSourceFields<T extends TextureDataBase>(texture: T): T {
  const next = cloneTextureBase(texture);
  delete next.base64;
  delete next.basePath;
  delete next.path;
  return next;
}

function getTextureTypeForChannel(channel: ImportedMaterialChannel, texture: TextureData) {
  return channelTextureTypes[channel] || texture.type;
}

function getPlaceholderKey(channel: ImportedMaterialChannel, tilesX: number, tilesY: number) {
  return `${channel}:${tilesX}x${tilesY}`;
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Could not create 2D canvas context for imported material benchmark.");
  }
  context.imageSmoothingEnabled = false;
  return { canvas, context };
}

function paintSolidTile(
  context: CanvasRenderingContext2D,
  color: [number, number, number, number],
  x: number,
  y: number,
  width: number,
  height: number
) {
  context.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3] / 255})`;
  context.fillRect(x, y, width, height);
}

function createPlaceholderDataUrl(
  channel: ImportedMaterialChannel,
  tilesX = 1,
  tilesY = 1,
  tileWidth = 16,
  tileHeight = 16
) {
  const cacheKey = getPlaceholderKey(channel, tilesX, tilesY);
  const cached = placeholderCache.get(cacheKey);
  if (cached) return cached;

  const { canvas, context } = createCanvas(tileWidth * tilesX, tileHeight * tilesY);
  const color = placeholderColors[channel];
  for (let y = 0; y < tilesY; y++) {
    for (let x = 0; x < tilesX; x++) {
      paintSolidTile(context, color, x * tileWidth, y * tileHeight, tileWidth, tileHeight);
    }
  }

  const dataUrl = canvas.toDataURL("image/png");
  placeholderCache.set(cacheKey, dataUrl);
  return dataUrl;
}

function loadImage(source: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load imported benchmark texture: ${source}`));
    image.src = source;
  });
}

function getTileCoordinates(base: TextureDataBase, tileId: string) {
  const atlas = base.atlas;
  if (!atlas) return [0, 0] as const;
  if (tileId === "default") return [0, 0] as const;
  const tile = atlas.namedTiles?.find((namedTile) => namedTile.id === tileId);
  if (!tile) return [0, 0] as const;
  if (Array.isArray(tile.index)) {
    return tile.index;
  }
  return [tile.index % atlas.tiles[0], Math.floor(tile.index / atlas.tiles[0])] as const;
}

async function createAtlasDataUrl(
  base: TextureDataBase,
  channel: ImportedMaterialChannel,
  sourceRoot: string
) {
  const atlas = base.atlas;
  if (!atlas) {
    return createPlaceholderDataUrl(channel);
  }

  const manifestEntry = importedMaterialManifestByTextureId.get(base.id);
  const cacheKey = `${sourceRoot}:${base.id}:${channel}:${atlas.tiles[0]}x${atlas.tiles[1]}`;
  const cached = atlasCache.get(cacheKey);
  if (cached) return cached;

  const pending = (async () => {
    const atlasSources = manifestEntry?.atlas;
    const tilesX = atlas.tiles[0];
    const tilesY = atlas.tiles[1];
    const tileEntries = atlasSources ? Object.entries(atlasSources) : [];
    const results = await Promise.allSettled(
      tileEntries.map(async ([tileId, source]) => {
        const path = source[channel];
        return [tileId, await loadImage(`${sourceRoot}/${path}`)] as const;
      })
    );
    const loadedImages = results
      .filter((r): r is PromiseFulfilledResult<readonly [string, HTMLImageElement]> => r.status === "fulfilled")
      .map((r) => r.value);

    const failedTiles = results
      .filter((r): r is PromiseRejectedResult => r.status === "rejected")
      .map((r) => r.reason?.message || String(r.reason));

    if (failedTiles.length > 0) {
      console.warn(
        `[material-import] Atlas ${base.id}/${channel}: ${failedTiles.length}/${tileEntries.length} tiles failed to load.`,
        failedTiles
      );
    }

    if (loadedImages.length === 0 && tileEntries.length > 0) {
      console.error(
        `[material-import] Atlas ${base.id}/${channel}: ALL ${tileEntries.length} tiles failed. Using placeholder.`
      );
    }

    const tileWidth = loadedImages[0]?.[1].width || 16;
    const tileHeight = loadedImages[0]?.[1].height || 16;
    const { canvas, context } = createCanvas(tileWidth * tilesX, tileHeight * tilesY);
    const placeholder = placeholderColors[channel];

    for (let y = 0; y < tilesY; y++) {
      for (let x = 0; x < tilesX; x++) {
        paintSolidTile(context, placeholder, x * tileWidth, y * tileHeight, tileWidth, tileHeight);
      }
    }

    const paintedPositions = new Set<string>();
    for (const [tileId, image] of loadedImages) {
      const [tileX, tileY] = getTileCoordinates(base, tileId);
      context.drawImage(image, tileX * tileWidth, tileY * tileHeight, tileWidth, tileHeight);
      paintedPositions.add(`${tileX},${tileY}`);
    }

    if (loadedImages.length > 0) {
      const fallbackImage = loadedImages[0][1];
      for (let y = 0; y < tilesY; y++) {
        for (let x = 0; x < tilesX; x++) {
          if (!paintedPositions.has(`${x},${y}`)) {
            context.drawImage(fallbackImage, x * tileWidth, y * tileHeight, tileWidth, tileHeight);
          }
        }
      }
    }

    return canvas.toDataURL("image/png");
  })();

  atlasCache.set(cacheKey, pending);
  return pending;
}

function createBaseTextureSource(
  base: TextureDataBase,
  channel: ImportedMaterialChannel,
  sourceRoot: string,
  type?: string
) {
  const clonedBase = stripSourceFields(base);
  const manifestEntry = importedMaterialManifestByTextureId.get(base.id);

  if (channel === "albedo" && !manifestEntry) {
    return {
      ...cloneTextureBase(base),
      ...(type ? { type } : {}),
    };
  }

  if (base.atlas) {
    return createAtlasDataUrl(base, channel, sourceRoot).then((base64) => ({
      ...clonedBase,
      ...(type ? { type } : {}),
      base64,
    }));
  }

  if (manifestEntry?.source) {
    const channelPath = manifestEntry.source[channel];
    if (channelPath) {
      return {
        ...clonedBase,
        ...(type ? { type } : {}),
        path: `${sourceRoot}/${channelPath}`,
      };
    }
    console.warn(
      `[material-import] ${base.id}/${channel}: manifest source entry missing channel path. Using placeholder.`
    );
  }

  if (channel === "albedo" && !manifestEntry?.atlas) {
    console.warn(
      `[material-import] ${base.id}: albedo placeholder triggered (no source/atlas). Falling back to original texture.`
    );
    return {
      ...cloneTextureBase(base),
      ...(type ? { type } : {}),
    };
  }

  return {
    ...clonedBase,
    ...(type ? { type } : {}),
    base64: createPlaceholderDataUrl(channel),
  };
}

async function buildTextureVariant(
  texture: TextureData,
  channel: ImportedMaterialChannel,
  sourceRoot: string
) {
  const type = getTextureTypeForChannel(channel, texture);
  if (!texture.variations?.length) {
    return await createBaseTextureSource(texture, channel, sourceRoot, type);
  }

  const clonedTexture = stripSourceFields(texture);
  const variations = await Promise.all(
    texture.variations.map(async (variation) => {
      if (typeof variation === "string") {
        const placeholderBase: TextureDataBase = {
          id: variation,
        };
        return await createBaseTextureSource(placeholderBase, channel, sourceRoot);
      }

      return await createBaseTextureSource(variation, channel, sourceRoot);
    })
  );

  if (channel === "albedo" && !importedMaterialManifestByTextureId.has(texture.id)) {
    return {
      ...cloneTextureBase(texture),
      ...(type ? { type } : {}),
    };
  }

  return {
    ...clonedTexture,
    ...(type ? { type } : {}),
    variations,
  };
}

function getBenchmarkTextureBases(textures: TextureData[]) {
  const benchmarkTextures = [...textures];
  const existingIds = new Set(textures.map((texture) => texture.id));

  for (const entry of importedMaterialManifest.materials) {
    if (existingIds.has(entry.textureId)) continue;
    benchmarkTextures.push({ id: entry.textureId });
  }

  return benchmarkTextures;
}

function validateManifestEntries() {
  for (const entry of importedMaterialManifest.materials) {
    if (!entry.atlas && !entry.source) {
      console.error(
        `[material-import] Manifest entry "${entry.textureId}" has neither atlas nor source. This will produce placeholder textures.`
      );
    }
    if (entry.source) {
      for (const ch of ["albedo", "normal", "material"] as const) {
        if (!entry.source[ch]) {
          console.warn(
            `[material-import] Manifest entry "${entry.textureId}" source missing "${ch}" channel.`
          );
        }
      }
    }
    if (entry.atlas) {
      for (const [tileId, tileSources] of Object.entries(entry.atlas)) {
        for (const ch of ["albedo", "normal", "material"] as const) {
          if (!(tileSources as any)[ch]) {
            console.warn(
              `[material-import] Manifest entry "${entry.textureId}" atlas tile "${tileId}" missing "${ch}" channel.`
            );
          }
        }
      }
    }
  }
}

async function createImportedBenchmarkTextures(
  textures: TextureData[],
  textureUpscale = 1
): Promise<ImportedBenchmarkTextureChannels> {
  validateManifestEntries();
  const benchmarkTextures = getBenchmarkTextureBases(textures);
  const sourceRoot = getImportedMaterialSourceRoot(textureUpscale);
  const [albedo, normal, material] = await Promise.all([
    Promise.all(
      benchmarkTextures.map((texture) =>
        buildTextureVariant(texture, "albedo", sourceRoot)
      )
    ),
    Promise.all(
      benchmarkTextures.map((texture) =>
        buildTextureVariant(texture, "normal", sourceRoot)
      )
    ),
    Promise.all(
      benchmarkTextures.map((texture) =>
        buildTextureVariant(texture, "material", sourceRoot)
      )
    ),
  ]);
  return { albedo, normal, material };
}

function createImportedBenchmarkVoxels(voxels: VoxelData[]) {
  const clonedVoxels = structuredClone(voxels) as VoxelData[];
  const sand = clonedVoxels.find((voxel) => voxel.id === "dve_sand");
  const sandTextureInputs = sand?.properties?.dve_model_data?.inputs?.["*"];
  if (sandTextureInputs && typeof sandTextureInputs === "object" && "texture" in sandTextureInputs) {
    sandTextureInputs.texture = "dve_sand";
  }
  return clonedVoxels;
}

const presetsWithImportedMaps: readonly TerrainBenchmarkPreset[] = [
  "material-import",
  "optimum-inspired",
  "universalis-inspired",
  "pbr-premium-v2",
  "definitivo",
];

function shouldLoadImportedMaps(preset: TerrainBenchmarkPreset) {
  return presetsWithImportedMaps.includes(preset);
}

export async function getBenchmarkAssets(
  benchmarkPreset: TerrainBenchmarkPreset,
  textureUpscale = 1
): Promise<BenchmarkAssets> {
  if (!shouldLoadImportedMaps(benchmarkPreset)) {
    return {
      textures: Textures,
      voxels: DVEVoxelData,
    };
  }

  const voxels = createImportedBenchmarkVoxels(DVEVoxelData);
  const channelTextures = await createImportedBenchmarkTextures(Textures, textureUpscale);

  const manifestEntries = importedMaterialManifest.materials.map((entry) => ({
    textureId: entry.textureId,
    voxelIds: entry.voxelIds,
    atlasTileIds: entry.atlas ? Object.keys(entry.atlas) : [],
  }));

  assertValidImportedMaterialBenchmarkAssets({
    baseTextures: Textures,
    voxels,
    manifestEntries,
    channelTextures,
  });

  const importedCount = importedMaterialManifest.materials.length;
  const totalLayers = channelTextures.albedo.length;
  const placeholderCount = totalLayers - importedCount;
  console.info(
    `[material-import] ${benchmarkPreset}: loaded ${importedCount} imported materials (${totalLayers} layers, ${placeholderCount} placeholders).`
  );

  return {
    textures: [
      ...channelTextures.albedo,
      ...channelTextures.normal,
      ...channelTextures.material,
    ],
    voxels,
  };
}