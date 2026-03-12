#!/usr/bin/env node
/**
 * expand-voxel-palette.mjs
 *
 * Expands the DVE voxel palette by:
 *   1. Copying PBR textures from an external pack to imported-materials
 *   2. Copying albedo textures as base textures for atlas building
 *   3. Generating new TextureData entries (for TextureData.ts)
 *   4. Generating new VoxelData entries (for VoxelData.ts)
 *   5. Updating the mapping JSON
 *
 * Usage:
 *   node scripts/expand-voxel-palette.mjs [--dry-run]
 *
 * After running:
 *   1. Paste generated code into TextureData.ts and VoxelData.ts
 *   2. Navigate to demo with ?compact-textures to rebuild atlas
 *   3. Run generate-material-manifest.mjs to regenerate manifest
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const EXTERNAL_BLOCK_DIR = path.join(
  ROOT,
  "External",
  "Optimum Realism R3.5.1 128x [Kappa, BSL,etc] WIP",
  "assets",
  "minecraft",
  "textures",
  "block"
);
const IMPORTED_DIR = path.join(ROOT, "static", "assets", "textures", "imported-materials", "optimum-realism");
const BASE_TEX_DIR = path.join(ROOT, "static", "assets", "textures");
const UPSCALE_DIRS = ["x2", "x3", "x5"].map((x) =>
  path.join(ROOT, "static", "assets", "textures-upscaled", x)
);
const MAPPING_FILE = path.join(ROOT, "static", "assets", "imported-materials", "optimum-realism-mapping.json");

const DRY_RUN = process.argv.includes("--dry-run");

// ═══════════════════════════════════════════════════════════════════
// BLOCK DEFINITIONS — curated list of high-impact blocks
// ═══════════════════════════════════════════════════════════════════

/**
 * @typedef {Object} BlockDef
 * @property {string} external - External texture name (filename without .png)
 * @property {string} dveId - DVE texture/voxel ID
 * @property {string} material - Material family for PBR classification
 * @property {string} [category] - Organizational category
 * @property {boolean} [isLightSource] - If true, emits light
 * @property {number[]} [lightValue] - [r, g, b] light emission
 * @property {boolean} [isTransparent] - If true, mesh is transparent
 */

/** @type {BlockDef[]} */
const SIMPLE_CUBES = [
  // ── Stones & Construction ──────────────────────────────────────
  { external: "stone", dveId: "dve_stone", material: "stone", category: "stone" },
  { external: "cobblestone", dveId: "dve_cobblestone", material: "stone", category: "stone" },
  { external: "mossy_cobblestone", dveId: "dve_mossy_cobblestone", material: "stone", category: "stone" },
  { external: "andesite", dveId: "dve_andesite", material: "stone", category: "stone" },
  { external: "polished_andesite", dveId: "dve_polished_andesite", material: "stone", category: "stone" },
  { external: "diorite", dveId: "dve_diorite", material: "stone", category: "stone" },
  { external: "polished_diorite", dveId: "dve_polished_diorite", material: "stone", category: "stone" },
  { external: "polished_granite", dveId: "dve_polished_granite", material: "stone", category: "stone" },
  { external: "bricks", dveId: "dve_bricks", material: "stone", category: "stone" },
  { external: "obsidian", dveId: "dve_obsidian", material: "stone", category: "stone" },
  { external: "crying_obsidian", dveId: "dve_crying_obsidian", material: "stone", category: "stone", isLightSource: true, lightValue: [10, 0, 10] },
  { external: "end_stone", dveId: "dve_end_stone", material: "stone", category: "stone" },
  { external: "end_stone_bricks", dveId: "dve_end_stone_bricks", material: "stone", category: "stone" },
  { external: "nether_bricks", dveId: "dve_nether_bricks", material: "stone", category: "stone" },
  { external: "red_nether_bricks", dveId: "dve_red_nether_bricks", material: "stone", category: "stone" },
  { external: "quartz_bricks", dveId: "dve_quartz_bricks", material: "stone", category: "stone" },
  { external: "smooth_stone", dveId: "dve_smooth_stone", material: "stone", category: "stone" },
  { external: "tuff", dveId: "dve_tuff", material: "stone", category: "stone" },
  { external: "calcite", dveId: "dve_calcite", material: "stone", category: "stone" },
  { external: "dripstone_block", dveId: "dve_dripstone", material: "stone", category: "stone" },
  { external: "mud_bricks", dveId: "dve_mud_bricks", material: "stone", category: "stone" },
  { external: "cobbled_deepslate", dveId: "dve_cobbled_deepslate", material: "stone", category: "stone" },
  { external: "blackstone", dveId: "dve_blackstone", material: "stone", category: "stone" },
  { external: "polished_blackstone", dveId: "dve_polished_blackstone", material: "stone", category: "stone" },
  { external: "polished_blackstone_bricks", dveId: "dve_polished_blackstone_bricks", material: "stone", category: "stone" },
  { external: "stone_bricks", dveId: "dve_stone_bricks", material: "stone", category: "stone" },
  { external: "mossy_stone_bricks", dveId: "dve_mossy_stone_bricks", material: "stone", category: "stone" },
  { external: "cracked_stone_bricks", dveId: "dve_cracked_stone_bricks", material: "stone", category: "stone" },
  { external: "chiseled_stone_bricks", dveId: "dve_chiseled_stone_bricks", material: "stone", category: "stone" },
  { external: "deepslate_bricks", dveId: "dve_deepslate_bricks", material: "stone", category: "stone" },
  { external: "deepslate_tiles", dveId: "dve_deepslate_tiles", material: "stone", category: "stone" },
  { external: "prismarine", dveId: "dve_prismarine", material: "stone", category: "stone" },
  { external: "dark_prismarine", dveId: "dve_dark_prismarine", material: "stone", category: "stone" },
  { external: "prismarine_bricks", dveId: "dve_prismarine_bricks", material: "stone", category: "stone" },
  { external: "bedrock", dveId: "dve_bedrock", material: "stone", category: "stone" },
  { external: "sandstone", dveId: "dve_sandstone", material: "stone", category: "stone" },
  { external: "cut_sandstone", dveId: "dve_cut_sandstone", material: "stone", category: "stone" },
  { external: "granite", dveId: "dve_granite", material: "stone", category: "stone" },

  // ── Ores ───────────────────────────────────────────────────────
  { external: "coal_ore", dveId: "dve_coal_ore", material: "stone", category: "ore" },
  { external: "iron_ore", dveId: "dve_iron_ore", material: "stone", category: "ore" },
  { external: "gold_ore", dveId: "dve_gold_ore", material: "stone", category: "ore" },
  { external: "diamond_ore", dveId: "dve_diamond_ore", material: "stone", category: "ore" },
  { external: "emerald_ore", dveId: "dve_emerald_ore", material: "stone", category: "ore" },
  { external: "lapis_ore", dveId: "dve_lapis_ore", material: "stone", category: "ore" },
  { external: "redstone_ore", dveId: "dve_redstone_ore", material: "stone", category: "ore" },
  { external: "copper_ore", dveId: "dve_copper_ore", material: "stone", category: "ore" },
  { external: "deepslate_coal_ore", dveId: "dve_deepslate_coal_ore", material: "stone", category: "ore" },
  { external: "deepslate_iron_ore", dveId: "dve_deepslate_iron_ore", material: "stone", category: "ore" },
  { external: "deepslate_gold_ore", dveId: "dve_deepslate_gold_ore", material: "stone", category: "ore" },
  { external: "deepslate_diamond_ore", dveId: "dve_deepslate_diamond_ore", material: "stone", category: "ore" },
  { external: "deepslate_emerald_ore", dveId: "dve_deepslate_emerald_ore", material: "stone", category: "ore" },
  { external: "deepslate_lapis_ore", dveId: "dve_deepslate_lapis_ore", material: "stone", category: "ore" },
  { external: "deepslate_redstone_ore", dveId: "dve_deepslate_redstone_ore", material: "stone", category: "ore" },
  { external: "deepslate_copper_ore", dveId: "dve_deepslate_copper_ore", material: "stone", category: "ore" },
  { external: "nether_gold_ore", dveId: "dve_nether_gold_ore", material: "stone", category: "ore" },
  { external: "nether_quartz_ore", dveId: "dve_nether_quartz_ore", material: "stone", category: "ore" },

  // ── Metal & Mineral Blocks ─────────────────────────────────────
  { external: "iron_block", dveId: "dve_iron_block", material: "stone", category: "metal" },
  { external: "gold_block", dveId: "dve_gold_block", material: "stone", category: "metal" },
  { external: "diamond_block", dveId: "dve_diamond_block", material: "stone", category: "metal" },
  { external: "emerald_block", dveId: "dve_emerald_block", material: "stone", category: "metal" },
  { external: "lapis_block", dveId: "dve_lapis_block", material: "stone", category: "metal" },
  { external: "redstone_block", dveId: "dve_redstone_block", material: "stone", category: "metal" },
  { external: "netherite_block", dveId: "dve_netherite_block", material: "stone", category: "metal" },
  { external: "copper_block", dveId: "dve_copper_block", material: "stone", category: "metal" },
  { external: "raw_copper_block", dveId: "dve_raw_copper_block", material: "stone", category: "metal" },
  { external: "raw_iron_block", dveId: "dve_raw_iron_block", material: "stone", category: "metal" },
  { external: "raw_gold_block", dveId: "dve_raw_gold_block", material: "stone", category: "metal" },
  { external: "amethyst_block", dveId: "dve_amethyst_block", material: "stone", category: "metal" },
  { external: "exposed_copper", dveId: "dve_exposed_copper", material: "stone", category: "metal" },
  { external: "weathered_copper", dveId: "dve_weathered_copper", material: "stone", category: "metal" },
  { external: "oxidized_copper", dveId: "dve_oxidized_copper", material: "stone", category: "metal" },

  // ── Wood Planks ────────────────────────────────────────────────
  { external: "oak_planks", dveId: "dve_oak_planks", material: "wood", category: "wood" },
  { external: "birch_planks", dveId: "dve_birch_planks", material: "wood", category: "wood" },
  { external: "spruce_planks", dveId: "dve_spruce_planks", material: "wood", category: "wood" },
  { external: "jungle_planks", dveId: "dve_jungle_planks", material: "wood", category: "wood" },
  { external: "acacia_planks", dveId: "dve_acacia_planks", material: "wood", category: "wood" },
  { external: "dark_oak_planks", dveId: "dve_dark_oak_planks", material: "wood", category: "wood" },
  { external: "cherry_planks", dveId: "dve_cherry_planks", material: "wood", category: "wood" },
  { external: "mangrove_planks", dveId: "dve_mangrove_planks", material: "wood", category: "wood" },
  { external: "crimson_planks", dveId: "dve_crimson_planks", material: "wood", category: "wood" },
  { external: "warped_planks", dveId: "dve_warped_planks", material: "wood", category: "wood" },
  { external: "bamboo_planks", dveId: "dve_bamboo_planks", material: "wood", category: "wood" },
  { external: "bamboo_mosaic", dveId: "dve_bamboo_mosaic", material: "wood", category: "wood" },

  // ── Earth & Nature ─────────────────────────────────────────────
  { external: "clay", dveId: "dve_clay", material: "dirt", category: "earth" },
  { external: "gravel", dveId: "dve_gravel", material: "dirt", category: "earth" },
  { external: "coarse_dirt", dveId: "dve_coarse_dirt", material: "dirt", category: "earth" },
  { external: "mud", dveId: "dve_mud", material: "dirt", category: "earth" },
  { external: "snow", dveId: "dve_snow", material: "dirt", category: "earth" },
  { external: "red_sand", dveId: "dve_red_sand", material: "sand", category: "earth" },
  { external: "moss_block", dveId: "dve_moss_block", material: "dirt", category: "earth" },
  { external: "soul_sand", dveId: "dve_soul_sand", material: "dirt", category: "earth" },

  // ── Nether & End ───────────────────────────────────────────────
  { external: "netherrack", dveId: "dve_netherrack", material: "stone", category: "nether" },
  { external: "magma", dveId: "dve_magma", material: "stone", category: "nether", isLightSource: true, lightValue: [3, 1, 0] },
  { external: "nether_wart_block", dveId: "dve_nether_wart_block", material: "dirt", category: "nether" },
  { external: "warped_wart_block", dveId: "dve_warped_wart_block", material: "dirt", category: "nether" },
  { external: "shroomlight", dveId: "dve_shroomlight", material: "dirt", category: "nether", isLightSource: true, lightValue: [15, 12, 8] },
  { external: "crimson_nylium", dveId: "dve_crimson_nylium", material: "stone", category: "nether" },
  { external: "warped_nylium", dveId: "dve_warped_nylium", material: "stone", category: "nether" },
  { external: "gilded_blackstone", dveId: "dve_gilded_blackstone", material: "stone", category: "nether" },

  // ── Ice & Glass ────────────────────────────────────────────────
  { external: "blue_ice", dveId: "dve_blue_ice", material: "stone", category: "ice" },
  { external: "packed_ice", dveId: "dve_packed_ice", material: "stone", category: "ice" },
  { external: "ice", dveId: "dve_ice", material: "stone", category: "ice", isTransparent: true },
  { external: "glass", dveId: "dve_glass", material: "stone", category: "glass", isTransparent: true },

  // ── Decorative & Misc ──────────────────────────────────────────
  { external: "bookshelf", dveId: "dve_bookshelf", material: "wood", category: "decorative" },
  { external: "honeycomb_block", dveId: "dve_honeycomb_block", material: "dirt", category: "decorative" },
  { external: "sea_lantern", dveId: "dve_sea_lantern", material: "stone", category: "decorative", isLightSource: true, lightValue: [15, 15, 15] },
  { external: "sponge", dveId: "dve_sponge", material: "dirt", category: "decorative" },
  { external: "wet_sponge", dveId: "dve_wet_sponge", material: "dirt", category: "decorative" },
  { external: "slime_block", dveId: "dve_slime_block", material: "dirt", category: "decorative", isTransparent: true },
  { external: "resin_bricks", dveId: "dve_resin_bricks", material: "stone", category: "decorative" },

  // ── Wool ───────────────────────────────────────────────────────
  { external: "white_wool", dveId: "dve_white_wool", material: "dirt", category: "wool" },
  { external: "orange_wool", dveId: "dve_orange_wool", material: "dirt", category: "wool" },
  { external: "magenta_wool", dveId: "dve_magenta_wool", material: "dirt", category: "wool" },
  { external: "light_blue_wool", dveId: "dve_light_blue_wool", material: "dirt", category: "wool" },
  { external: "yellow_wool", dveId: "dve_yellow_wool", material: "dirt", category: "wool" },
  { external: "lime_wool", dveId: "dve_lime_wool", material: "dirt", category: "wool" },
  { external: "pink_wool", dveId: "dve_pink_wool", material: "dirt", category: "wool" },
  { external: "gray_wool", dveId: "dve_gray_wool", material: "dirt", category: "wool" },
  { external: "light_gray_wool", dveId: "dve_light_gray_wool", material: "dirt", category: "wool" },
  { external: "cyan_wool", dveId: "dve_cyan_wool", material: "dirt", category: "wool" },
  { external: "purple_wool", dveId: "dve_purple_wool", material: "dirt", category: "wool" },
  { external: "blue_wool", dveId: "dve_blue_wool", material: "dirt", category: "wool" },
  { external: "brown_wool", dveId: "dve_brown_wool", material: "dirt", category: "wool" },
  { external: "green_wool", dveId: "dve_green_wool", material: "dirt", category: "wool" },
  { external: "red_wool", dveId: "dve_red_wool", material: "dirt", category: "wool" },
  { external: "black_wool", dveId: "dve_black_wool", material: "dirt", category: "wool" },

  // ── Terracotta & Glazed ────────────────────────────────────────
  { external: "white_terracotta", dveId: "dve_white_terracotta", material: "stone", category: "terracotta" },
  { external: "white_glazed_terracotta", dveId: "dve_white_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "orange_glazed_terracotta", dveId: "dve_orange_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "cyan_glazed_terracotta", dveId: "dve_cyan_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "blue_glazed_terracotta", dveId: "dve_blue_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "gray_glazed_terracotta", dveId: "dve_gray_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "green_glazed_terracotta", dveId: "dve_green_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "magenta_glazed_terracotta", dveId: "dve_magenta_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "yellow_glazed_terracotta", dveId: "dve_yellow_glazed_terracotta", material: "stone", category: "terracotta" },
  { external: "light_gray_glazed_terracotta", dveId: "dve_light_gray_glazed_terracotta", material: "stone", category: "terracotta" },

  // ── Leaves (flora) ─────────────────────────────────────────────
  { external: "birch_leaves", dveId: "dve_birch_leaves", material: "leaves", category: "flora" },
  { external: "spruce_leaves", dveId: "dve_spruce_leaves", material: "leaves", category: "flora" },
  { external: "jungle_leaves", dveId: "dve_jungle_leaves", material: "leaves", category: "flora" },
  { external: "acacia_leaves", dveId: "dve_acacia_leaves", material: "leaves", category: "flora" },
  { external: "dark_oak_leaves", dveId: "dve_dark_oak_leaves", material: "leaves", category: "flora" },
  { external: "cherry_leaves", dveId: "dve_cherry_leaves", material: "leaves", category: "flora" },
  { external: "mangrove_leaves", dveId: "dve_mangrove_leaves", material: "leaves", category: "flora" },
  { external: "azalea_leaves", dveId: "dve_azalea_leaves", material: "leaves", category: "flora" },
  { external: "flowering_azalea_leaves", dveId: "dve_flowering_azalea_leaves", material: "leaves", category: "flora" },
];

/**
 * Log blocks: side + top textures → full_texture_cube model
 * @typedef {Object} LogDef
 * @property {string} sideExternal
 * @property {string} topExternal
 * @property {string} dveId
 * @property {string} sideTexId - DVE texture ID for side
 * @property {string} topTexId - DVE texture ID for top
 */

/** @type {LogDef[]} */
const LOG_BLOCKS = [
  { sideExternal: "oak_log", topExternal: "oak_log_top", dveId: "dve_oak_log", sideTexId: "dve_oak_log_side", topTexId: "dve_oak_log_top" },
  { sideExternal: "birch_log", topExternal: "birch_log_top", dveId: "dve_birch_log", sideTexId: "dve_birch_log_side", topTexId: "dve_birch_log_top" },
  { sideExternal: "spruce_log", topExternal: "spruce_log_top", dveId: "dve_spruce_log", sideTexId: "dve_spruce_log_side", topTexId: "dve_spruce_log_top" },
  { sideExternal: "jungle_log", topExternal: "jungle_log_top", dveId: "dve_jungle_log", sideTexId: "dve_jungle_log_side", topTexId: "dve_jungle_log_top" },
  { sideExternal: "acacia_log", topExternal: "acacia_log_top", dveId: "dve_acacia_log", sideTexId: "dve_acacia_log_side", topTexId: "dve_acacia_log_top" },
  { sideExternal: "dark_oak_log", topExternal: "dark_oak_log_top", dveId: "dve_dark_oak_log", sideTexId: "dve_dark_oak_log_side", topTexId: "dve_dark_oak_log_top" },
  { sideExternal: "cherry_log", topExternal: "cherry_log_top", dveId: "dve_cherry_log", sideTexId: "dve_cherry_log_side", topTexId: "dve_cherry_log_top" },
  { sideExternal: "mangrove_log", topExternal: "mangrove_log_top", dveId: "dve_mangrove_log", sideTexId: "dve_mangrove_log_side", topTexId: "dve_mangrove_log_top" },
  { sideExternal: "crimson_stem", topExternal: "crimson_stem_top", dveId: "dve_crimson_stem", sideTexId: "dve_crimson_stem_side", topTexId: "dve_crimson_stem_top" },
  { sideExternal: "warped_stem", topExternal: "warped_stem_top", dveId: "dve_warped_stem", sideTexId: "dve_warped_stem_side", topTexId: "dve_warped_stem_top" },
  { sideExternal: "bamboo_block", topExternal: "bamboo_block_top", dveId: "dve_bamboo_log", sideTexId: "dve_bamboo_log_side", topTexId: "dve_bamboo_log_top" },
];

// Also add stripped log variants
const STRIPPED_LOG_BLOCKS = [
  { sideExternal: "stripped_oak_log", topExternal: "stripped_oak_log_top", dveId: "dve_stripped_oak_log", sideTexId: "dve_stripped_oak_log_side", topTexId: "dve_stripped_oak_log_top" },
  { sideExternal: "stripped_birch_log", topExternal: "stripped_birch_log_top", dveId: "dve_stripped_birch_log", sideTexId: "dve_stripped_birch_log_side", topTexId: "dve_stripped_birch_log_top" },
  { sideExternal: "stripped_spruce_log", topExternal: "stripped_spruce_log_top", dveId: "dve_stripped_spruce_log", sideTexId: "dve_stripped_spruce_log_side", topTexId: "dve_stripped_spruce_log_top" },
  { sideExternal: "stripped_dark_oak_log", topExternal: "stripped_dark_oak_log_top", dveId: "dve_stripped_dark_oak_log", sideTexId: "dve_stripped_dark_oak_log_side", topTexId: "dve_stripped_dark_oak_log_top" },
  { sideExternal: "stripped_cherry_log", topExternal: "stripped_cherry_log_top", dveId: "dve_stripped_cherry_log", sideTexId: "dve_stripped_cherry_log_side", topTexId: "dve_stripped_cherry_log_top" },
  { sideExternal: "stripped_jungle_log", topExternal: "stripped_jungle_log_top", dveId: "dve_stripped_jungle_log", sideTexId: "dve_stripped_jungle_log_side", topTexId: "dve_stripped_jungle_log_top" },
  { sideExternal: "stripped_acacia_log", topExternal: "stripped_acacia_log_top", dveId: "dve_stripped_acacia_log", sideTexId: "dve_stripped_acacia_log_side", topTexId: "dve_stripped_acacia_log_top" },
  { sideExternal: "stripped_mangrove_log", topExternal: "stripped_mangrove_log_top", dveId: "dve_stripped_mangrove_log", sideTexId: "dve_stripped_mangrove_log_side", topTexId: "dve_stripped_mangrove_log_top" },
];

const ALL_LOGS = [...LOG_BLOCKS, ...STRIPPED_LOG_BLOCKS];

// ═══════════════════════════════════════════════════════════════════
// TEXTURE COPY
// ═══════════════════════════════════════════════════════════════════

function copyFile(src, dst) {
  if (DRY_RUN) {
    console.log(`  [dry-run] ${path.basename(src)} → ${path.relative(ROOT, dst)}`);
    return true;
  }
  try {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
    return true;
  } catch (e) {
    console.warn(`  ⚠ Failed to copy ${path.basename(src)}: ${e.message}`);
    return false;
  }
}

function copyExternalTexture(externalName) {
  const channels = ["", "_n", "_s"];
  let copied = 0;
  let skipped = 0;

  for (const suffix of channels) {
    const srcFile = path.join(EXTERNAL_BLOCK_DIR, `${externalName}${suffix}.png`);
    if (!fs.existsSync(srcFile)) {
      skipped++;
      continue;
    }

    // Copy to imported-materials (PBR)
    const importedDst = path.join(IMPORTED_DIR, `${externalName}${suffix}.png`);
    if (!fs.existsSync(importedDst)) {
      copyFile(srcFile, importedDst);
    }

    // Copy to upscaled directories (same 128x source — upscaled dirs hold imported-materials copies)
    for (const upDir of UPSCALE_DIRS) {
      const upImportedDir = path.join(upDir, "imported-materials", "optimum-realism");
      const upDst = path.join(upImportedDir, `${externalName}${suffix}.png`);
      if (!fs.existsSync(upDst)) {
        copyFile(srcFile, upDst);
      }
    }

    copied++;
  }

  return { copied, skipped };
}

function copyBaseTexture(externalName, dveId) {
  // Copy albedo from external pack as base texture for atlas building
  const srcFile = path.join(EXTERNAL_BLOCK_DIR, `${externalName}.png`);
  if (!fs.existsSync(srcFile)) {
    console.warn(`  ⚠ No base albedo for ${externalName}`);
    return false;
  }

  const baseDst = path.join(BASE_TEX_DIR, `${dveId}.png`);
  if (!fs.existsSync(baseDst)) {
    copyFile(srcFile, baseDst);
  }

  // Copy to upscaled base dirs too
  for (const upDir of UPSCALE_DIRS) {
    const upDst = path.join(upDir, `${dveId}.png`);
    if (!fs.existsSync(upDst)) {
      copyFile(srcFile, upDst);
    }
  }

  return true;
}

// ═══════════════════════════════════════════════════════════════════
// CODEGEN
// ═══════════════════════════════════════════════════════════════════

function genTextureDataEntries() {
  const entries = [];

  // Simple cubes: 1 texture entry each
  for (const block of SIMPLE_CUBES) {
    entries.push(`  {\n    id: "${block.dveId}",\n  },`);
  }

  // Logs: 2 texture entries each (side + top)
  for (const log of ALL_LOGS) {
    entries.push(`  {\n    id: "${log.sideTexId}",\n  },`);
    entries.push(`  {\n    id: "${log.topTexId}",\n  },`);
  }

  return entries.join("\n");
}

function genVoxelDataEntries() {
  const entries = [];

  // Simple cubes
  for (const block of SIMPLE_CUBES) {
    const isFlora = block.material === "leaves";
    const substance = isFlora ? "dve_flora" : "dve_solid";
    const renderedMaterial = isFlora ? "dve_flora" : "dve_solid";
    const modelId = isFlora ? "dve_simple_crossed_panels" : "dve_simple_cube";

    let props = `      dve_substance: "${substance}",
      dve_rendered_material: "${renderedMaterial}",
      dve_collider_id: "dve_cube",
      dve_check_collisions: true,
      dve_voxel_material: "${block.material}",`;

    if (block.isTransparent) {
      props += `\n      dve_is_transparent: true,`;
    }
    if (block.isLightSource) {
      props += `\n      dve_is_light_source: true,`;
      props += `\n      dve_light_value: [${block.lightValue.join(", ")}],`;
    }

    let inputs;
    if (isFlora) {
      inputs = `          "*": {\n            texture: "${block.dveId}",\n            doubleSided: true,\n          },`;
    } else {
      inputs = `          "*": {\n            texture: "${block.dveId}",\n          },`;
    }

    entries.push(`  {
    id: "${block.dveId}",
    properties: {
${props}
      dve_model_data: {
        id: "${modelId}",
        inputs: {
${inputs}
        },
      },
    },
  },`);
  }

  // Logs — using dve_full_texture_cube with side/top textures
  for (const log of ALL_LOGS) {
    entries.push(`  {
    id: "${log.dveId}",
    properties: {
      dve_substance: "dve_solid",
      dve_rendered_material: "dve_solid",
      dve_collider_id: "dve_cube",
      dve_check_collisions: true,
      dve_voxel_material: "wood",
      dve_model_data: {
        id: "dve_full_texture_cube",
        modSchema: [],
        modRelationSchema: [],
        inputs: {
          "*": {
            upTex: "${log.topTexId}",
            downTex: "${log.topTexId}",
            northTex: "${log.sideTexId}",
            southTex: "${log.sideTexId}",
            westTex: "${log.sideTexId}",
            eastTex: "${log.sideTexId}",
          },
        },
      },
    },
  },`);
  }

  return entries.join("\n");
}

function genMappingEntries() {
  const mapping = {};

  // Simple cubes: 1:1 mapping
  for (const block of SIMPLE_CUBES) {
    mapping[block.external] = {
      textureId: block.dveId,
      voxelIds: [block.dveId],
    };
  }

  // Logs: side and top mapped separately
  for (const log of ALL_LOGS) {
    mapping[log.sideExternal] = {
      textureId: log.sideTexId,
      voxelIds: [log.dveId],
    };
    mapping[log.topExternal] = {
      textureId: log.topTexId,
      voxelIds: [log.dveId],
    };
  }

  return mapping;
}

// ═══════════════════════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════════════════════

function main() {
  console.log("═══════════════════════════════════════════════════════");
  console.log("  DVE Voxel Palette Expansion");
  console.log("═══════════════════════════════════════════════════════");
  console.log(`  Mode: ${DRY_RUN ? "DRY RUN" : "LIVE"}`);
  console.log(`  Simple cubes: ${SIMPLE_CUBES.length}`);
  console.log(`  Log types: ${ALL_LOGS.length} (${ALL_LOGS.length * 2} textures)`);
  console.log(`  Total new textures: ${SIMPLE_CUBES.length + ALL_LOGS.length * 2}`);
  console.log(`  Total new voxels: ${SIMPLE_CUBES.length + ALL_LOGS.length}`);
  console.log();

  // Validate external pack exists
  if (!fs.existsSync(EXTERNAL_BLOCK_DIR)) {
    console.error(`✗ External pack not found: ${EXTERNAL_BLOCK_DIR}`);
    process.exit(1);
  }

  // ── Step 1: Check which external textures exist ──
  console.log("── Step 1: Validating external textures ──");
  const allExternals = new Set();
  for (const b of SIMPLE_CUBES) allExternals.add(b.external);
  for (const l of ALL_LOGS) {
    allExternals.add(l.sideExternal);
    allExternals.add(l.topExternal);
  }

  let missing = 0;
  for (const ext of allExternals) {
    const f = path.join(EXTERNAL_BLOCK_DIR, `${ext}.png`);
    if (!fs.existsSync(f)) {
      console.warn(`  ⚠ Missing: ${ext}.png`);
      missing++;
    }
  }
  console.log(`  ${allExternals.size - missing}/${allExternals.size} external textures found`);
  console.log();

  // ── Step 2: Copy textures ──
  console.log("── Step 2: Copying textures ──");
  let totalCopied = 0;

  // Simple cubes
  for (const block of SIMPLE_CUBES) {
    const result = copyExternalTexture(block.external);
    totalCopied += result.copied;
    copyBaseTexture(block.external, block.dveId);
  }

  // Logs — side and top
  for (const log of ALL_LOGS) {
    copyExternalTexture(log.sideExternal);
    copyExternalTexture(log.topExternal);
    copyBaseTexture(log.sideExternal, log.sideTexId);
    copyBaseTexture(log.topExternal, log.topTexId);
    totalCopied += 6; // 3 channels × 2 textures
  }

  console.log(`  Texture copy complete.`);
  console.log();

  // ── Step 3: Generate code ──
  console.log("── Step 3: Generating code ──");

  const textureCode = genTextureDataEntries();
  const voxelCode = genVoxelDataEntries();

  // Write generated code to files for easy copy-paste
  const outDir = path.join(ROOT, "scripts", "generated");
  if (!DRY_RUN) {
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, "new-texture-data.ts"), `// Add these entries to TextureData.ts Textures array:\n\n${textureCode}\n`);
    fs.writeFileSync(path.join(outDir, "new-voxel-data.ts"), `// Add these entries to VoxelData.ts DVEVoxelData array:\n\n${voxelCode}\n`);
    console.log(`  Written to scripts/generated/new-texture-data.ts`);
    console.log(`  Written to scripts/generated/new-voxel-data.ts`);
  }

  // ── Step 4: Update mapping JSON ──
  console.log("── Step 4: Updating mapping JSON ──");
  const existingMapping = JSON.parse(fs.readFileSync(MAPPING_FILE, "utf-8"));
  const newEntries = genMappingEntries();
  const mergedMappings = { ...existingMapping.mappings, ...newEntries };
  const updatedMapping = { mappings: mergedMappings };

  if (!DRY_RUN) {
    fs.writeFileSync(MAPPING_FILE, JSON.stringify(updatedMapping, null, 2) + "\n");
    console.log(`  Updated mapping: ${Object.keys(mergedMappings).length} entries (was ${Object.keys(existingMapping.mappings).length})`);
  } else {
    console.log(`  [dry-run] Would update mapping to ${Object.keys(mergedMappings).length} entries`);
  }
  console.log();

  // ── Summary ──
  const categories = {};
  for (const b of SIMPLE_CUBES) {
    categories[b.category || "other"] = (categories[b.category || "other"] || 0) + 1;
  }
  for (const l of ALL_LOGS) {
    categories["logs"] = (categories["logs"] || 0) + 1;
  }
  for (const l of STRIPPED_LOG_BLOCKS) {
    categories["stripped_logs"] = (categories["stripped_logs"] || 0) + 1;
  }

  console.log("═══════════════════════════════════════════════════════");
  console.log("  SUMMARY");
  console.log("═══════════════════════════════════════════════════════");
  console.log(`  New texture entries: ${SIMPLE_CUBES.length + ALL_LOGS.length * 2}`);
  console.log(`  New voxel entries:   ${SIMPLE_CUBES.length + ALL_LOGS.length}`);
  console.log(`  Atlas tiles (total): ${75 + SIMPLE_CUBES.length + ALL_LOGS.length * 2}`);
  const totalTiles = 75 + SIMPLE_CUBES.length + ALL_LOGS.length * 2;
  const gridSize = Math.ceil(Math.sqrt(totalTiles));
  console.log(`  Atlas grid:          ${gridSize}×${gridSize} (${gridSize * 16}×${gridSize * 16}px)`);
  console.log();
  console.log("  By category:");
  for (const [cat, count] of Object.entries(categories).sort((a, b) => b[1] - a[1])) {
    console.log(`    ${cat}: ${count}`);
  }
  console.log();
  console.log("  NEXT STEPS:");
  console.log("  1. Copy new-texture-data.ts entries into TextureData.ts");
  console.log("  2. Copy new-voxel-data.ts entries into VoxelData.ts");
  console.log("  3. Run: node scripts/generate-material-manifest.mjs \\");
  console.log("       --source static/assets/textures/imported-materials/optimum-realism \\");
  console.log("       --mapping static/assets/imported-materials/optimum-realism-mapping.json \\");
  console.log("       --atlas-json static/assets/compacted/dve_voxel.json");
  console.log("  4. Navigate to demo with ?compact-textures to rebuild atlas");
  console.log("  5. Test with ?read-compact-textures");
  console.log();
}

main();
