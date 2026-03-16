import { TextureData } from "@divinevoxel/vlox/Textures/Texture.types";
export const Textures: TextureData[] = [
  {
    id: "dve_debug_box",
    atlas: {
      tiles: [2, 3],
      namedTiles: [
        {
          id: "top",
          index: [0, 0],
        },
        {
          id: "bottom",
          index: [1, 0],
        },
        {
          id: "north",
          index: [0, 1],
        },
        {
          id: "south",
          index: [1, 1],
        },
        {
          id: "east",
          index: [0, 2],
        },
        {
          id: "west",
          index: [1, 2],
        },
      ],
    },
  },
  {
    id: "dve_dirt",
  },
  {
    id: "dve_sand",
  },
  {
    id: "dve_farmland",
  },
  {
    id: "dve_farmland_moist",
  },
  {
    id: "dve_wheat",
    atlas: {
      tiles: [4, 2],
      namedTiles: [
        {
          id: "1",
          index: [0, 0],
        },
        {
          id: "2",
          index: [1, 0],
        },
        {
          id: "3",
          index: [2, 0],
        },
        {
          id: "4",
          index: [3, 0],
        },
        {
          id: "5",
          index: [0, 1],
        },
        {
          id: "6",
          index: [1, 1],
        },
        {
          id: "7",
          index: [2, 1],
        },
        {
          id: "8",
          index: [3, 1],
        },
      ],
    },
  },
  {
    id: "dve_candle",
    atlas: {
      tiles: [2, 2],
      namedTiles: [
        {
          id: "default",
          index: [0, 0],
        },
        {
          id: "lit",
          index: [1, 0],
        },
      ],
    },
  },
  {
    id: "dve_dream_stone",
    atlas: {
      tiles: [2, 2],
      namedTiles: [
        {
          id: "default",
          index: [0, 0],
        },
        {
          id: "grassy-side",
          index: [1, 0],
        },
        {
          id: "grassy-top",
          index: [0, 1],
        },
      ],
    },
  },
  {
    id: "dve_lever",
  },
  {
    id: "dve_dread_stone",
    atlas: {
      tiles: [2, 2],
      namedTiles: [
        {
          id: "default",
          index: [0, 0],
        },
        {
          id: "grassy-side",
          index: [1, 0],
        },
        {
          id: "grassy-top",
          index: [0, 1],
        },
      ],
    },
  },
  {
    id: "dve_data_holder",
    atlas: {
      tiles: [2, 2],
      namedTiles: [
        {
          id: "default",
          index: [0, 0],
        },
        {
          id: "font",
          index: [1, 0],
        },
      ],
    },
  },
  {
    id: "dve_dream_grass_block",
  },
  {
    id: "dve_dream_stone_pillar",
    atlas: {
      tiles: [2, 2],
      namedTiles: [
        {
          id: "top",
          index: [0, 0],
        },
        {
          id: "side-connected",
          index: [1, 0],
        },
        {
          id: "side-up",
          index: [0, 1],
        },
        {
          id: "side-down",
          index: [1, 1],
        },
      ],
    },
  },
  {
    id: "dve_dread_stone_pillar",
    atlas: {
      tiles: [2, 2],
      namedTiles: [
        {
          id: "top",
          index: [0, 0],
        },
        {
          id: "side-connected",
          index: [1, 0],
        },
        {
          id: "side-up",
          index: [0, 1],
        },
        {
          id: "side-down",
          index: [1, 1],
        },
      ],
    },
  },
  {
    id: "dve_dream_lamp",
  },
  {
    id: "dve_dread_lamp",
  },
  {
    id: "dve_dream_log",
  },
  {
    id: "dve_dream_grass",
  },
  {
    id: "dve_dread_grass",
  },
  {
    id: "dve_dream_vine",
  },
  {
    id: "dve_dream_leaves",
  },
  {
    id: "dve_liquid_dream_ether",
    variations: [
      {
        id: "still",
        atlas: {
          tiles: [1, 6],
        },
        animated: {
          frameTime: 100,
          pingPong: true,
        },
      },
    ],
  },
  {
    id: "dve_liquid_dread_ether",

    variations: [
      {
        id: "still",
        atlas: {
          tiles: [1, 6],
        },
        animated: {
          frameTime: 100,
          pingPong: true,
        },
      },
    ],
  },
  {
    id: "dve_foam",
    atlas: {
      tiles: [4, 3],
      namedTiles: [
        {
          id: "top",
          index: [0, 0],
        },
        {
          id: "corner-top-right",
          index: [1, 0],
        },
        {
          id: "corner-top-left",
          index: [2, 0],
        },
        {
          id: "corner-top-left-top-right",
          index: [3, 0],
        },
        {
          id: "bottom",
          index: [0, 1],
        },
        {
          id: "corner-bottom-right",
          index: [1, 1],
        },
        {
          id: "corner-bottom-left",
          index: [2, 1],
        },
        {
          id: "corner-bottom-left-bottom-right",
          index: [3, 1],
        },
        {
          id: "right",
          index: [0, 2],
        },
        {
          id: "left",
          index: [1, 2],
        },
      ],
    },
  },
  // ══════════════════════════════════════════════════════════════
  // EXPANDED PALETTE — auto-generated by expand-voxel-palette.mjs
  // ══════════════════════════════════════════════════════════════
  // ── Stones & Construction ─────────────────────────────────────
  { id: "dve_stone" },
  { id: "dve_cobblestone" },
  { id: "dve_mossy_cobblestone" },
  { id: "dve_andesite" },
  { id: "dve_polished_andesite" },
  { id: "dve_diorite" },
  { id: "dve_polished_diorite" },
  { id: "dve_polished_granite" },
  { id: "dve_bricks" },
  { id: "dve_obsidian" },
  { id: "dve_crying_obsidian" },
  { id: "dve_end_stone" },
  { id: "dve_end_stone_bricks" },
  { id: "dve_nether_bricks" },
  { id: "dve_red_nether_bricks" },
  { id: "dve_quartz_bricks" },
  { id: "dve_smooth_stone" },
  { id: "dve_tuff" },
  { id: "dve_calcite" },
  { id: "dve_dripstone" },
  { id: "dve_mud_bricks" },
  { id: "dve_cobbled_deepslate" },
  { id: "dve_blackstone" },
  { id: "dve_polished_blackstone" },
  { id: "dve_polished_blackstone_bricks" },
  { id: "dve_stone_bricks" },
  { id: "dve_mossy_stone_bricks" },
  { id: "dve_cracked_stone_bricks" },
  { id: "dve_chiseled_stone_bricks" },
  { id: "dve_deepslate_bricks" },
  { id: "dve_deepslate_tiles" },
  { id: "dve_prismarine" },
  { id: "dve_dark_prismarine" },
  { id: "dve_prismarine_bricks" },
  { id: "dve_bedrock" },
  { id: "dve_sandstone" },
  { id: "dve_cut_sandstone" },
  { id: "dve_granite" },
  // ── Ores ──────────────────────────────────────────────────────
  { id: "dve_coal_ore" },
  { id: "dve_iron_ore" },
  { id: "dve_gold_ore" },
  { id: "dve_diamond_ore" },
  { id: "dve_emerald_ore" },
  { id: "dve_lapis_ore" },
  { id: "dve_redstone_ore" },
  { id: "dve_copper_ore" },
  { id: "dve_deepslate_coal_ore" },
  { id: "dve_deepslate_iron_ore" },
  { id: "dve_deepslate_gold_ore" },
  { id: "dve_deepslate_diamond_ore" },
  { id: "dve_deepslate_emerald_ore" },
  { id: "dve_deepslate_lapis_ore" },
  { id: "dve_deepslate_redstone_ore" },
  { id: "dve_deepslate_copper_ore" },
  { id: "dve_nether_gold_ore" },
  { id: "dve_nether_quartz_ore" },
  // ── Metal & Mineral Blocks ────────────────────────────────────
  { id: "dve_iron_block" },
  { id: "dve_gold_block" },
  { id: "dve_diamond_block" },
  { id: "dve_emerald_block" },
  { id: "dve_lapis_block" },
  { id: "dve_redstone_block" },
  { id: "dve_netherite_block" },
  { id: "dve_copper_block" },
  { id: "dve_raw_copper_block" },
  { id: "dve_raw_iron_block" },
  { id: "dve_raw_gold_block" },
  { id: "dve_amethyst_block" },
  { id: "dve_exposed_copper" },
  { id: "dve_weathered_copper" },
  { id: "dve_oxidized_copper" },
  // ── Wood Planks ───────────────────────────────────────────────
  { id: "dve_oak_planks" },
  { id: "dve_birch_planks" },
  { id: "dve_spruce_planks" },
  { id: "dve_jungle_planks" },
  { id: "dve_acacia_planks" },
  { id: "dve_dark_oak_planks" },
  { id: "dve_cherry_planks" },
  { id: "dve_mangrove_planks" },
  { id: "dve_crimson_planks" },
  { id: "dve_warped_planks" },
  { id: "dve_bamboo_planks" },
  { id: "dve_bamboo_mosaic" },
  // ── Earth & Nature ────────────────────────────────────────────
  { id: "dve_clay" },
  { id: "dve_gravel" },
  { id: "dve_coarse_dirt" },
  { id: "dve_mud" },
  { id: "dve_snow" },
  { id: "dve_red_sand" },
  { id: "dve_moss_block" },
  { id: "dve_soul_sand" },
  // ── Nether & End ──────────────────────────────────────────────
  { id: "dve_netherrack" },
  { id: "dve_magma" },
  { id: "dve_nether_wart_block" },
  { id: "dve_warped_wart_block" },
  { id: "dve_shroomlight" },
  { id: "dve_crimson_nylium" },
  { id: "dve_warped_nylium" },
  { id: "dve_gilded_blackstone" },
  // ── Ice & Glass ───────────────────────────────────────────────
  { id: "dve_blue_ice" },
  { id: "dve_packed_ice" },
  { id: "dve_ice" },
  { id: "dve_glass" },
  // ── Decorative & Misc ─────────────────────────────────────────
  { id: "dve_bookshelf" },
  { id: "dve_honeycomb_block" },
  { id: "dve_sea_lantern" },
  { id: "dve_sponge" },
  { id: "dve_wet_sponge" },
  { id: "dve_slime_block" },
  { id: "dve_resin_bricks" },
  // ── Wool ──────────────────────────────────────────────────────
  { id: "dve_white_wool" },
  { id: "dve_orange_wool" },
  { id: "dve_magenta_wool" },
  { id: "dve_light_blue_wool" },
  { id: "dve_yellow_wool" },
  { id: "dve_lime_wool" },
  { id: "dve_pink_wool" },
  { id: "dve_gray_wool" },
  { id: "dve_light_gray_wool" },
  { id: "dve_cyan_wool" },
  { id: "dve_purple_wool" },
  { id: "dve_blue_wool" },
  { id: "dve_brown_wool" },
  { id: "dve_green_wool" },
  { id: "dve_red_wool" },
  { id: "dve_black_wool" },
  // ── Terracotta ────────────────────────────────────────────────
  { id: "dve_white_terracotta" },
  { id: "dve_white_glazed_terracotta" },
  { id: "dve_orange_glazed_terracotta" },
  { id: "dve_cyan_glazed_terracotta" },
  { id: "dve_blue_glazed_terracotta" },
  { id: "dve_gray_glazed_terracotta" },
  { id: "dve_green_glazed_terracotta" },
  { id: "dve_magenta_glazed_terracotta" },
  { id: "dve_yellow_glazed_terracotta" },
  { id: "dve_light_gray_glazed_terracotta" },
  // ── Leaves (flora) ────────────────────────────────────────────
  { id: "dve_birch_leaves" },
  { id: "dve_spruce_leaves" },
  { id: "dve_jungle_leaves" },
  { id: "dve_acacia_leaves" },
  { id: "dve_dark_oak_leaves" },
  { id: "dve_cherry_leaves" },
  { id: "dve_mangrove_leaves" },
  { id: "dve_azalea_leaves" },
  { id: "dve_flowering_azalea_leaves" },
  // ── Log sides + tops ──────────────────────────────────────────
  { id: "dve_oak_log_side" },
  { id: "dve_oak_log_top" },
  { id: "dve_birch_log_side" },
  { id: "dve_birch_log_top" },
  { id: "dve_spruce_log_side" },
  { id: "dve_spruce_log_top" },
  { id: "dve_jungle_log_side" },
  { id: "dve_jungle_log_top" },
  { id: "dve_acacia_log_side" },
  { id: "dve_acacia_log_top" },
  { id: "dve_dark_oak_log_side" },
  { id: "dve_dark_oak_log_top" },
  { id: "dve_cherry_log_side" },
  { id: "dve_cherry_log_top" },
  { id: "dve_mangrove_log_side" },
  { id: "dve_mangrove_log_top" },
  { id: "dve_crimson_stem_side" },
  { id: "dve_crimson_stem_top" },
  { id: "dve_warped_stem_side" },
  { id: "dve_warped_stem_top" },
  { id: "dve_bamboo_log_side" },
  { id: "dve_bamboo_log_top" },
  // ── Stripped log sides + tops ─────────────────────────────────
  { id: "dve_stripped_oak_log_side" },
  { id: "dve_stripped_oak_log_top" },
  { id: "dve_stripped_birch_log_side" },
  { id: "dve_stripped_birch_log_top" },
  { id: "dve_stripped_spruce_log_side" },
  { id: "dve_stripped_spruce_log_top" },
  { id: "dve_stripped_dark_oak_log_side" },
  { id: "dve_stripped_dark_oak_log_top" },
  { id: "dve_stripped_cherry_log_side" },
  { id: "dve_stripped_cherry_log_top" },
  { id: "dve_stripped_jungle_log_side" },
  { id: "dve_stripped_jungle_log_top" },
  { id: "dve_stripped_acacia_log_side" },
  { id: "dve_stripped_acacia_log_top" },
  { id: "dve_stripped_mangrove_log_side" },
  { id: "dve_stripped_mangrove_log_top" },
];
