#!/usr/bin/env node
/**
 * apply-voxel-tags.mjs
 * Adds radiation sources + physics tags to ExpandedVoxelData.ts
 * by parsing the file, injecting properties, and rewriting.
 */
import { readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TARGETS = [
  resolve(__dirname, "../testing/VloxShared/src/Data/ExpandedVoxelData.ts"),
  resolve(__dirname, "../testing/VloxShared/src/Data/VoxelData.ts"),
];

// ── Radiation sources ──────────────────────────────────────────────
// Voxels that emit radiation (heat, magical, nuclear).
// radiationValue: 0-15 (like light). Used by flood-fill propagation.
const RADIATION_SOURCES = {
  dve_magma:             8,   // volcanic heat
  dve_lava:              12,  // molten rock
  dve_crying_obsidian:   4,   // weak magical radiation
  dve_shroomlight:       6,   // bio-luminescent radiation
  dve_sea_lantern:       7,   // aquatic crystal radiation
  dve_netherrack:        2,   // residual nether heat
  dve_soul_sand:         1,   // faint soul energy
  dve_redstone_ore:      3,   // redstone radiation
  dve_deepslate_redstone_ore: 3,
  dve_redstone_block:    5,   // concentrated redstone
  dve_glowstone:         10,  // strong magical glow (if exists)
  dve_amethyst_block:    2,   // crystal resonance
};

// ── Physics properties by material category ────────────────────────
// Only override non-default values. Defaults: ph=7, friction=0.5,
// adhesion=0, porosity=0, shearStrength=100, albedoValue=0.3

// Helper for common profiles
const STONE_HARD = { dve_friction: 0.7, dve_shear_strength: 200, dve_porosity: 0.02, dve_adhesion: 0.08, dve_albedo_value: 0.25 };
const STONE_MEDIUM = { dve_friction: 0.65, dve_shear_strength: 150, dve_porosity: 0.05, dve_adhesion: 0.12, dve_albedo_value: 0.3 };
const DEEPSLATE = { dve_friction: 0.75, dve_shear_strength: 250, dve_porosity: 0.01, dve_albedo_value: 0.15 };
const NETHER_STONE = { dve_friction: 0.6, dve_shear_strength: 120, dve_porosity: 0.08, dve_albedo_value: 0.2 };
const ORE = { dve_friction: 0.7, dve_shear_strength: 180, dve_porosity: 0.03, dve_albedo_value: 0.22 };
const METAL_BLOCK = { dve_friction: 0.4, dve_shear_strength: 500, dve_porosity: 0, dve_adhesion: 0.1, dve_albedo_value: 0.6 };
const WOOD = { dve_friction: 0.55, dve_shear_strength: 60, dve_porosity: 0.15, dve_adhesion: 0.5, dve_albedo_value: 0.35 };
const LEAVES = { dve_friction: 0.3, dve_shear_strength: 5, dve_porosity: 0.8, dve_adhesion: 0.35, dve_albedo_value: 0.4 };
const DIRT_EARTH = { dve_friction: 0.5, dve_shear_strength: 20, dve_porosity: 0.35, dve_adhesion: 0.4, dve_albedo_value: 0.3 };
const SAND_MAT = { dve_friction: 0.4, dve_shear_strength: 10, dve_porosity: 0.4, dve_adhesion: 0.15, dve_albedo_value: 0.55 };
const WOOL = { dve_friction: 0.6, dve_shear_strength: 5, dve_porosity: 0.7, dve_adhesion: 0.05, dve_albedo_value: 0.5 };
const TERRACOTTA = { dve_friction: 0.65, dve_shear_strength: 90, dve_porosity: 0.1, dve_albedo_value: 0.35 };
const ICE = { dve_friction: 0.05, dve_shear_strength: 40, dve_porosity: 0, dve_albedo_value: 0.7 };
const GLASS_MAT = { dve_friction: 0.3, dve_shear_strength: 15, dve_porosity: 0, dve_albedo_value: 0.8 };

// Per-voxel overrides (id → physics props). Unmatched voxels get profile by material.
const SPECIFIC_OVERRIDES = {
  // Special stone types
  dve_obsidian:      { dve_friction: 0.8, dve_shear_strength: 1200, dve_porosity: 0, dve_albedo_value: 0.08 },
  dve_crying_obsidian: { dve_friction: 0.8, dve_shear_strength: 1200, dve_porosity: 0, dve_albedo_value: 0.1 },
  dve_bedrock:       { dve_friction: 0.9, dve_shear_strength: 9999, dve_porosity: 0, dve_albedo_value: 0.1 },
  dve_netherite_block: { dve_friction: 0.5, dve_shear_strength: 1500, dve_porosity: 0, dve_adhesion: 0.15, dve_albedo_value: 0.15 },
  // Copper weathering
  dve_copper_block:    { ...METAL_BLOCK, dve_albedo_value: 0.55 },
  dve_exposed_copper:  { ...METAL_BLOCK, dve_friction: 0.45, dve_albedo_value: 0.45, dve_porosity: 0.02 },
  dve_weathered_copper:{ ...METAL_BLOCK, dve_friction: 0.5, dve_albedo_value: 0.35, dve_porosity: 0.05 },
  dve_oxidized_copper: { ...METAL_BLOCK, dve_friction: 0.55, dve_albedo_value: 0.3, dve_porosity: 0.08 },
  dve_raw_copper_block:{ ...METAL_BLOCK, dve_friction: 0.5, dve_albedo_value: 0.4 },
  dve_raw_iron_block:  { ...METAL_BLOCK, dve_friction: 0.5, dve_albedo_value: 0.35 },
  dve_raw_gold_block:  { ...METAL_BLOCK, dve_friction: 0.45, dve_albedo_value: 0.65 },
  // Special earth
  dve_magma:         { dve_ph: 3, dve_friction: 0.7, dve_shear_strength: 100, dve_porosity: 0.1, dve_albedo_value: 0.15 },
  dve_soul_sand:     { dve_ph: 5, dve_friction: 0.8, dve_shear_strength: 15, dve_porosity: 0.5, dve_albedo_value: 0.2 },
  dve_netherrack:    { dve_ph: 4, dve_friction: 0.55, dve_shear_strength: 60, dve_porosity: 0.2, dve_albedo_value: 0.2 },
  dve_mud:           { dve_ph: 6, dve_friction: 0.35, dve_shear_strength: 8, dve_porosity: 0.6, dve_adhesion: 0.3, dve_albedo_value: 0.2 },
  dve_clay:          { dve_friction: 0.5, dve_shear_strength: 12, dve_porosity: 0.45, dve_adhesion: 0.2, dve_albedo_value: 0.35 },
  dve_gravel:        { dve_friction: 0.55, dve_shear_strength: 8, dve_porosity: 0.3, dve_albedo_value: 0.3 },
  dve_snow:          { dve_friction: 0.3, dve_shear_strength: 3, dve_porosity: 0.9, dve_albedo_value: 0.85 },
  dve_moss_block:    { dve_friction: 0.45, dve_shear_strength: 6, dve_porosity: 0.65, dve_albedo_value: 0.3 },
  // Sponge
  dve_sponge:        { dve_friction: 0.4, dve_shear_strength: 8, dve_porosity: 0.95, dve_albedo_value: 0.5 },
  dve_wet_sponge:    { dve_friction: 0.35, dve_shear_strength: 6, dve_porosity: 0.95, dve_adhesion: 0.1, dve_albedo_value: 0.4 },
  // Special blocks
  dve_honeycomb_block:{ dve_friction: 0.5, dve_shear_strength: 20, dve_porosity: 0.3, dve_adhesion: 0.15, dve_albedo_value: 0.45 },
  dve_bookshelf:     { ...WOOD, dve_albedo_value: 0.3 },
  dve_resin_bricks:  { dve_friction: 0.6, dve_shear_strength: 80, dve_porosity: 0.05, dve_albedo_value: 0.35 },
  // Ice specifics
  dve_ice:           { ...ICE, dve_albedo_value: 0.75 },
  dve_blue_ice:      { ...ICE, dve_friction: 0.02, dve_albedo_value: 0.65 },
  dve_packed_ice:    { ...ICE, dve_friction: 0.03, dve_albedo_value: 0.6 },
  // Glass
  dve_glass:         GLASS_MAT,
  // Gold/diamond/emerald higher albedo
  dve_gold_block:    { ...METAL_BLOCK, dve_albedo_value: 0.75 },
  dve_diamond_block: { ...METAL_BLOCK, dve_albedo_value: 0.8 },
  dve_emerald_block: { ...METAL_BLOCK, dve_albedo_value: 0.7 },
  dve_lapis_block:   { ...METAL_BLOCK, dve_albedo_value: 0.4 },
  dve_amethyst_block:{ dve_friction: 0.5, dve_shear_strength: 80, dve_porosity: 0, dve_albedo_value: 0.55 },
  // Prismarine
  dve_prismarine:      { ...STONE_MEDIUM, dve_albedo_value: 0.35, dve_porosity: 0.08 },
  dve_dark_prismarine: { ...STONE_MEDIUM, dve_albedo_value: 0.2, dve_porosity: 0.06 },
  dve_prismarine_bricks:{ ...STONE_MEDIUM, dve_albedo_value: 0.3, dve_porosity: 0.04 },
  dve_sea_lantern:   { dve_friction: 0.4, dve_shear_strength: 30, dve_porosity: 0.1, dve_albedo_value: 0.9 },
  // Sandstone
  dve_sandstone:     { dve_friction: 0.6, dve_shear_strength: 80, dve_porosity: 0.12, dve_albedo_value: 0.5 },
  dve_cut_sandstone: { dve_friction: 0.55, dve_shear_strength: 85, dve_porosity: 0.1, dve_albedo_value: 0.5 },
  dve_red_sand:      { ...SAND_MAT },
};

// Material-based fallback profiles
const MATERIAL_PROFILES = {
  stone: STONE_HARD,
  "grassy-stone": STONE_MEDIUM,
  wood: WOOD,
  dirt: DIRT_EARTH,
  sand: SAND_MAT,
  leaves: LEAVES,
};

// ── Apply tags ─────────────────────────────────────────────────────
let grandTotalRadiation = 0;
let grandTotalPhysics = 0;
let grandTotalModified = 0;

for (const TARGET of TARGETS) {
const src = readFileSync(TARGET, "utf8");

// Match each voxel block: find the properties object for each id
let output = src;
let totalRadiation = 0;
let totalPhysics = 0;

// For each voxel definition, inject tags right after dve_check_collisions or dve_voxel_material or dve_light_value
const voxelPattern = /id:\s*"(dve_[a-z_]+)"[\s\S]*?properties:\s*\{([\s\S]*?dve_model_data)/g;

let match;
const replacements = [];

while ((match = voxelPattern.exec(src)) !== null) {
  const id = match[1];
  const fullMatch = match[0];
  const propsBlock = match[2];

  const tagsToAdd = [];

  // 1. Radiation
  if (RADIATION_SOURCES[id] !== undefined) {
    // Check if already has radiation tags
    if (!propsBlock.includes("dve_is_radiation_source")) {
      tagsToAdd.push(`      dve_is_radiation_source: true,`);
      tagsToAdd.push(`      dve_radiation_value: ${RADIATION_SOURCES[id]},`);
      totalRadiation++;
    }
  }

  // 2. Physics
  const physicsProps = SPECIFIC_OVERRIDES[id];
  const material = propsBlock.match(/dve_voxel_material:\s*"([\w-]+)"/)?.[1];
  const profile = physicsProps || (material && MATERIAL_PROFILES[material]) || null;

  if (profile && !propsBlock.includes("dve_friction")) {
    for (const [key, value] of Object.entries(profile)) {
      tagsToAdd.push(`      ${key}: ${value},`);
    }
    totalPhysics++;
  }

  if (tagsToAdd.length > 0) {
    // Find insertion point: right before dve_model_data
    const insertionTag = tagsToAdd.join("\n") + "\n";
    const newBlock = fullMatch.replace(
      /(\n\s*dve_model_data)/,
      "\n" + insertionTag + "$1"
    );
    replacements.push({ from: fullMatch, to: newBlock });
  }
}

// Apply replacements in reverse order to preserve indices
for (const rep of replacements.reverse()) {
  output = output.replace(rep.from, rep.to);
}

writeFileSync(TARGET, output, "utf8");
const fileName = TARGET.split(/[/\\]/).pop();
const modified = new Set([...Object.keys(RADIATION_SOURCES), ...replacements.map(r => r.from.match(/id:\s*"(dve_[a-z_]+)"/)?.[1])].filter(Boolean)).size;
console.log(`  ${fileName}: radiation=${totalRadiation}, physics=${totalPhysics}, modified=${modified}`);
grandTotalRadiation += totalRadiation;
grandTotalPhysics += totalPhysics;
grandTotalModified += modified;
}

console.log(`\n✅ Tags applied.`);
console.log(`   Total radiation sources: ${grandTotalRadiation}`);
console.log(`   Total physics profiles:  ${grandTotalPhysics}`);
console.log(`   Total voxels modified: ${grandTotalModified}`);
