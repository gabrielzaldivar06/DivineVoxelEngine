# Water AAA External Research 2026-03-24

## Status

- Research
- Date: 2026-03-24
- Scope: external techniques for AAA water appearance, dynamics, wetness, evaporation, erosion, and environment coupling

## Why This Exists

The current repo already has a dedicated water pipeline, but the user explicitly asked for a broader external sweep before committing to the next architectural step.

This document captures the most useful ideas found in public engine documentation, technical articles, and hydrology references, and translates them into practical implications for DivineVoxelEngine.

## Sources Reviewed

### Rendering and engine references

- NVIDIA GPU Gems Chapter 1, Effective Water Simulation from Physical Models
- Unreal Engine Water System and Single Layer Water documentation
- Babylon.js rendering and material plugin documentation
- Horizon Forbidden West SIGGRAPH 2022 program entry for water rendering
- Nimue water shader breakdown in Unreal Engine 5
- Ubisoft La Forge HPG 2024, Making Waves in Ocean Surface Rendering using Tiling and Blending
- Crest Ocean System, Shorelines and Shallows
- Oceanology NextGen Shoreline Wetness documentation
- Unity HDRP Water Sample Scenes, including deformers and shoreline foam
- Matthias Muller et al., Real-time Breaking Waves for Shallow Water Simulations
- SIGGRAPH 2024 paper entry, Simulation and Representation of Topology-Changing Rolling Waves for Real-Time Applications
- UWA / SegmentFault water rendering practice article in Chinese, especially foam taxonomy and flow-map implementation guidance
- fxguide / Sebastien Lagarde wet-environment rendering notes for physically motivated wetness and drying

### Hydrology and environment references

- FAO Irrigation and Drainage Paper 56 on evapotranspiration
- USGS evapotranspiration overview
- CS 418 hydraulic erosion overview
- World Machine erosion documentation
- shallow-water and Saint-Venant overviews in English and Spanish

## Main Research Conclusions

The strongest external pattern is consistent across both stylized and realistic systems:

1. AAA water does not come from one monolithic surface representation.
2. Water appearance improves drastically when geometry, optical shading, interaction, and environment state are separated.
3. Water dynamics become believable when they affect nearby materials and ecosystems, not only the water mesh itself.
4. Erosion and evaporation do not need full scientific fidelity to improve the world; they need stable local budgets and visible consequences.
5. Modern high-end systems increasingly fight repetition, not only realism. Aperiodic detail synthesis and direction fields matter as much as better Fresnel.
6. Shorelines are usually treated as a guided regime with their own masks, splines, deformers, or caches, not as a generic byproduct of the main water surface.

## What High-End Water Systems Repeatedly Do

### 1. Split macro shape from micro detail

GPU Gems is still foundational here.

The recurring pattern is:

- low-frequency geometric undulation for body motion
- higher-frequency normal detail for surface richness
- independent motion layers so the water does not read as one tiled sheet

This is directly relevant to DVE because the current surface still reads too much as one repaired heightfield.

Implication for DVE:

- keep macro surface ownership in geometry
- move a larger share of perceived richness into independently moving normal, foam, and distortion layers
- do not rely on one seam-rich mesh to carry both mass continuity and fine surface detail

### 2. Use depth as a first-class render input

GPU Gems and Unreal both reinforce this.

Depth is not only for color attenuation. It controls:

- wave damping near shore
- opacity and transmission
- reflection strength
- shoreline blending
- where waves are allowed to stay energetic

Implication for DVE:

- depth must be explicit and stable in extraction, not indirectly guessed from support layers alone
- shoreline, bank contact, and shallow breakup should read from a dedicated thickness/depth field

### 3. Treat rivers, lakes, oceans, channels, and waterfalls as different visual regimes

Unreal exposes separate body concepts and wave systems. Horizon material suggests the same idea at a more advanced bespoke level.

The common lesson is not that DVE should copy Unreal's exact feature list. The lesson is that one generalized water body model is not enough.

Implication for DVE:

- water body identity must become explicit in render-state extraction
- river ribbons, shore bands, open lake surfaces, wall-contact sheets, and drop edges need different geometric and shading rules

### 4. Make intersections procedural, not hand-authored

The Nimue breakdown is useful here even though it is stylized.

Its strongest transferable ideas are:

- intersection foam built procedurally from depth and distance information
- cheap repeated noise reused across many effects
- interactive ripples written into render targets instead of hardcoded into the main wave function

Implication for DVE:

- shore foam, wall wetness, and contact ripples should be fed by procedural masks derived from water-state and terrain-state, not by a single generic seam heuristic

### 5. Build water from stable data products, not from ad hoc shader guesses

Unreal water info textures, Babylon render targets, and Horizon-style localized deformation all point the same way:

- advanced water pipelines materialize intermediate data that many systems can consume

Implication for DVE:

- the next step should not be "make the shader smarter"
- the next step should be new intermediate fields that geometry, shader, decals, particles, vegetation, and terrain can all read

## Specific Technique Buckets Worth Importing

## Bucket A: Surface Appearance

### A1. Multi-band wave model

Recommended structure:

- band 1: body-scale undulation
- band 2: mid-scale directional flow response
- band 3: short ripples and shear noise
- band 4: contact breakup near shore and obstacles

Notes:

- these bands should not all be geometric
- at least two should be primarily shading-space layers

### A2. Crest shaping without geometric overcommitment

GPU Gems shows two useful options:

- sharper wave functions
- Gerstner-style lateral displacement with steepness limits

Implication for DVE:

- use crest sharpening sparingly and only where the surface is open enough to deserve it
- do not apply aggressive crest logic to enclosed, shallow, or wall-contact regions

### A3. Distance-aware detail collapse

GPU Gems and modern engine practice both reduce expensive or noisy detail at distance.

Implication for DVE:

- distant water should simplify by dropping micro-normal intensity, foam complexity, and high-frequency optical distortion first
- this is safer than flattening the whole body visually

### A4. Localized caustics and underwater light patterns

Babylon and Nimue references both show workable real-time paths for projected or render-target-driven caustics.

Implication for DVE:

- caustics should be optional and localized to shallow, sunlit, clear water
- do not emit them globally; use thickness, clarity, and sun exposure gating

### A5. Aperiodic surface synthesis beats adding more generic noise

Ubisoft's 2024 tiling-and-blending work is important because it attacks a different failure mode than most game-water writeups: obvious repetition across large surfaces.

The practical ideas are:

- synthesize an aperiodic displacement and normal field from a smaller exemplar instead of endlessly tiling the same patch
- preserve covariance so the result still reads like coherent water rather than broken noise
- allow local wave orientation to be redirected with a flow or direction map
- filter specular response correctly across distance so anti-tiling does not degrade highlight quality

Implication for DVE:

- do not spend the whole budget on "more random normals"
- add a dedicated anti-periodicity layer for open water and broad channels
- allow patch-level direction fields so neighboring water patches can rotate and blend wave motion without visible seams

### A6. Shoreline waves usually need guidance fields, not only local depth rules

Crest and Unity HDRP sample scenes both point in the same direction:

- shoreline waves are often authored or steered with splines, deformers, or dedicated depth caches
- local water depth is necessary but insufficient on its own
- interaction textures and deformers are used to shape where foam and shore motion emerge

Implication for DVE:

- add an explicit shoreline-guidance concept instead of expecting the base surface mesher to discover every good shoreline shape from neighboring voxels alone
- the first DVE version can be generated procedurally from terrain gradients and bank distance, but it should still exist as a separate field

## Bucket B: Contact and Wetness

### B1. Wetness as a terrain/material state, not only a water visual

The user asked for water that "moje". That requires a persistence layer.

Recommended local wetness state per terrain cell or material sample:

- `surfaceWetness`
- `soilMoisture`
- `lastWetTick`
- `dryingRate`
- `drainage`

Visual outputs that should read from that state:

- darkening
- roughness reduction
- localized gloss
- temporary puddling
- vegetation response
- mud/silt buildup

This is the minimum step that makes water feel like it touches the world.

### B2. Separate wetting from submersion

Not every touched surface is underwater. Not every underwater surface dries the same way afterward.

Implication for DVE:

- keep at least two channels:
  - `submerged`
  - `wetnessResidue`

That allows shorelines, splashes, and recently drained banks to look materially different.

### B3. Obstacle-contact foam and ripples

Best imported idea:

- derive contact masks from geometry or state fields
- use them to drive foam width, breakup, and ripple emission outward from contact zones

For DVE this maps well to:

- voxel shore cells
- voxel wall-contact cells
- actor interaction cells

### B4. Wetness should have its own authorable radius, origin, and decay profile

Oceanology's shoreline wetness controls are simple, but the design pattern is strong:

- wetness is controlled independently from the main water shader
- radius, vertical origin, intensity, and blend softness are separate controls
- the wet layer changes roughness and reflectivity more than geometry

Implication for DVE:

- treat shoreline wetness as a terrain/material system with tunable spread and decay
- let wetness extend past the instantaneous waterline based on recent wave reach, not just current submersion
- separate the mask that decides where surfaces are wet from the shader logic that decides how wet surfaces look

### B5. Foam needs a taxonomy, not one mask

The Chinese TA article is useful because it explicitly separates:

- crest or whitecap foam around energetic wave tops
- edge foam at shorelines and static geometry boundaries
- dynamic-contact foam around moving actors or objects

Implication for DVE:

- replace the idea of one global `foamMask` with at least three foam classes
- different classes should use different lifetimes, advection, brightness, and placement rules
- shoreline foam should be depth and contact driven, while whitecaps should be turbulence and crest driven

### B6. Wetness drying lag is visually as important as wetting

Lagarde's wet-environment work remains one of the clearest explanations of why wet worlds feel convincing:

- drying is spatially non-uniform
- specular wetness disappears faster than diffuse darkening
- porosity and roughness modulate how much a material changes when wet
- accumulated water flattens reflection normals more than a mere damp surface does

Implication for DVE:

- terrain wetness should have at least two visible phases:
  - fresh wet, glossy, high reflectance change
  - drying dark, lower gloss, residual moisture
- porous terrain materials like dirt, sand, and rough stone should react more than polished or metallic materials

### B7. Local deformers are the bridge between gameplay and water presentation

Unity's HDRP WaterScenes repeatedly uses water deformers and custom render textures instead of baking every interaction into the core wave model.

Implication for DVE:

- keep the global water body stable, then inject local presentation events through a deformer-like field
- candidate producers include footsteps, falling blocks, splashes, impacts, boat wakes, and waterfall landing zones
- this can start as a low-resolution transient interaction atlas per section rather than a full simulation rewrite

## Bucket C: Evaporation and Atmosphere Coupling

### C1. Use evaporative demand, not only water volume

FAO and USGS references agree on the main drivers:

- available water
- temperature / energy
- humidity
- wind
- vegetation type and coverage

Implication for DVE:

- evaporation should not be a flat per-tick drain
- it should be a local demand function scaled by exposure and available moisture

Minimal practical DVE model:

- `evaporationRate = base * heat * wind * dryness * exposedSurfaceFactor`
- clamp strongly for shaded or enclosed water
- route some of this to terrain drying and some to vegetation transpiration if those systems exist

### C2. Distinguish open water evaporation from soil drying and plant transpiration

FAO's dual-coefficient framing is useful even if simplified.

For DVE this becomes:

- open-water evaporation
- soil evaporation
- vegetation transpiration

These should be different channels even if they share weather inputs.

That separation is important if the goal is not only visual realism but also nourishment and ecology.

### C3. Use moisture memory

Real landscapes do not switch instantly from wet to dry.

Implication for DVE:

- store residual moisture and decay it over time
- vegetation and soil responses should lag behind direct water contact

This one change will make the world feel much less gamey.

## Bucket D: Erosion and Deposition

### D1. Sediment transport is the right conceptual bridge

The CS 418 and World Machine references converge on the same simple model:

- water has carrying capacity
- faster or more energetic flow carries more sediment
- if over capacity, it deposits
- if under capacity, it erodes

Implication for DVE:

- start with local sediment capacity and deposition masks, not full geomorphology
- erosion does not need to be globally continuous to become visually meaningful

### D2. Expose erosion outputs as reusable masks

World Machine's most transferable idea is not the exact erosion solver. It is the output structure:

- flow mask
- wear mask
- deposition mask

Implication for DVE:

- future erosion should output reusable scalar fields that drive:
  - terrain modification
  - material choice
  - color changes
  - vegetation viability
  - turbidity and foam potential in nearby water

### D3. Use channel-preference and sinks

World Machine treats existing water paths as sinks and accelerates erosion around them.

Implication for DVE:

- repeated water flow should strengthen path preference over time
- this supports believable rills, channels, banks, and sediment fans without requiring expensive global remeshing every frame

## Bucket E: Water Nourishing the World

This was less explicit in the rendering sources, but the hydrology sources point to the right abstraction.

If the user wants water that "nutra", the engine needs a moisture-to-biome bridge.

Minimal bridge state:

- `soilMoisture`
- `nutrientAvailability`
- `vegetationStress`
- `salinity` or `waterQuality` later if needed

Suggested causal chain:

1. water presence and flow raise local moisture
2. moisture decays by drainage, evaporation, and transpiration
3. vegetation reads moisture and stress
4. vegetation cover changes local evapotranspiration and erosion resistance
5. that feeds back into future water behavior

This loop is much more important than a perfectly realistic evaporation equation.

## What DVE Should Not Copy Literally

### 1. Do not copy ocean-first solutions into voxel shore and channel cases

FFT oceans and broad Gerstner stacks are useful references, but they solve open-water wave fields better than voxel shoreline contact.

### 2. Do not try to make the shader infer all physical semantics

That is the exact trap the repo is already hitting.

### 3. Do not start with full scientific erosion or weather simulation

For DVE, the winning move is local fields with visible consequences, not maximal equations.

### 4. Do not treat wetness, erosion, and ecology as one later polish step

Those systems are what make water feel present in the world rather than pasted on top.

## Recommended Import Plan For DivineVoxelEngine

## Phase 1: New water state products

Add explicit fields for:

- thickness
- bank slope
- edge type
- contact factor
- turbulence
- foam potential
- wetness potential
- water body identity

This is the minimum architectural prerequisite.

## Phase 2: Separate render outputs by situation

Split geometry ownership into at least:

- open surface
- shore band
- wall contact
- drop edge
- thin channel ribbon

Add two supporting fields at the same time:

- shoreline guidance or wave-direction field
- foam class masks

This replaces the current seam-heavy single-owner model.

## Phase 3: Terrain wetness layer

Introduce persistent local wetness and drying.

Minimum visible outputs:

- darker banks
- glossier recently wet surfaces
- temporary shallow puddle response
- wall dampening near contact zones
- slower diffuse recovery than specular recovery on drying materials
- material-specific response driven by roughness and porosity class

## Phase 4: Interaction and contact response

Add:

- actor ripples
- obstacle contact foam
- procedural outward edge waves
- transient deformer or interaction atlas events

These should read from state fields, not from ad hoc mesh-only checks.

## Phase 5: Moisture budget

Add a simplified local moisture system:

- rainfall or source gain
- flow redistribution
- evaporation
- drainage
- transpiration later

This phase enables water to dry, soak, and nourish.

## Phase 6: Sediment and erosion masks

Add low-cost outputs:

- flow accumulation
- erosion potential
- deposition potential

Only after these masks exist should the repo decide how much actual terrain mutation to do online.

## Strategic Reading Of The Research

The research does not support continuing to tune one `WaterSurfaceMesher` until it looks AAA.

It supports a stronger statement:

The repo needs a water field architecture, not only a prettier water mesh.

The winning stack for DVE is:

1. explicit water-state extraction
2. geometry classes per visual situation
3. anti-repetition and wave-direction fields for broad surfaces
4. shader as consumer of structured state
5. persistent wetness and drying on terrain
6. local moisture and sediment budgets feeding ecosystem response

## Second-Wave Research Delta

The second browser-driven sweep changed the plan in four concrete ways.

### 1. Anti-periodicity is now a first-class requirement

The previous research already justified geometry separation. The newer Ubisoft work adds a separate requirement:

- broad water must stop reading like a repeated patch even after geometry improves

This means DVE should reserve architecture for:

- an aperiodic detail layer
- patch-level direction steering
- distance-stable specular filtering

### 2. Shorelines need explicit control fields

The new Crest, Oceanology, and Unity examples reinforce that shorelines are usually driven by dedicated depth caches, splines, deformers, or wetness masks.

DVE consequence:

- shoreline state cannot remain an incidental derivative of one mesher pass

### 3. Wetness is its own system, not a shading afterthought

The new wetness references all point toward the same outcome:

- wetness needs spread, persistence, porosity response, and drying lag

DVE consequence:

- a terrain wetness subsystem is required for any credible "agua que moje" result

### 4. Foam must be split by cause

The newer multilingual material is especially clear here:

- foam at the crest, foam at edges, and foam from impact/contact are different phenomena and should stop sharing one lifetime and one mask

DVE consequence:

- extraction and shading should expose foam classes, not just foam intensity

That is the shortest path from "animated sheet" to "water that lives in the world".