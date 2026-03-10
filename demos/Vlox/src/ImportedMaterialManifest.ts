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

const importedMaterialEntries: ImportedMaterialManifestEntry[] = [
  {
    textureId: "dve_dirt",
    voxelIds: ["dve_dirt"],
    source: {
      albedo: "dirt.png",
      normal: "dirt_n.png",
      material: "dirt_s.png",
    },
  },
  {
    textureId: "dve_sand",
    voxelIds: ["dve_sand"],
    source: {
      albedo: "sand.png",
      normal: "sand_n.png",
      material: "sand_s.png",
    },
  },
  {
    textureId: "dve_dread_stone",
    voxelIds: ["dve_dread_stone"],
    atlas: {
      default: {
        albedo: "stone.png",
        normal: "stone_n.png",
        material: "stone_s.png",
      },
      "grassy-top": {
        albedo: "grass_block_top.png",
        normal: "grass_block_top_n.png",
        material: "grass_block_top_s.png",
      },
      "grassy-side": {
        albedo: "grass_block_side.png",
        normal: "grass_block_side_n.png",
        material: "grass_block_side_s.png",
      },
    },
  },
];

export const importedMaterialManifest = {
  source: "Optimum Realism R3.5.1 128x",
  sourceRoot: "assets/textures/imported-materials/optimum-realism",
  materials: importedMaterialEntries,
};

export type ImportedMaterialManifestData = typeof importedMaterialManifest;

export const importedMaterialManifestByTextureId = new Map(
  importedMaterialManifest.materials.map((entry) => [entry.textureId, entry])
);