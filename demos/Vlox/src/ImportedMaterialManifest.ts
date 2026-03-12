import manifestData from "../../../static/assets/imported-materials-manifest.json";

export type ImportedMaterialChannelSource = {
  albedo: string;
  normal: string;
  material: string;
};

export type ImportedMaterialAtlasSource = Record<
  string,
  ImportedMaterialChannelSource
>;

export type ImportedMaterialManifestEntry = {
  textureId: string;
  voxelIds: string[];
  source?: ImportedMaterialChannelSource;
  atlas?: ImportedMaterialAtlasSource;
};

export type ImportedMaterialManifestData = {
  source: string;
  sourceRoot: string;
  materials: ImportedMaterialManifestEntry[];
};

export const importedMaterialManifest: ImportedMaterialManifestData =
  manifestData as ImportedMaterialManifestData;

export const importedMaterialManifestByTextureId = new Map(
  importedMaterialManifest.materials.map((entry) => [entry.textureId, entry])
);