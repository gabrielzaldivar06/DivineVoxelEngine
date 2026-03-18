# Water Architecture Redesign 2026-03-17

## Status

**Phase 1 & 2: IMPLEMENTED** (2026-03-17)

Replacement architecture for water in DivineVoxelEngine.
Phases 1 and 2 are complete. Surface Nets fluid emission is fully disabled.
Dedicated water surface mesh is now generated per section.

This document intentionally stops further patching of the current Surface Nets water path. The present issue is architectural, not a missing micro-fix.

## Executive Summary

The current water renderer is structurally mis-modeled for the visual target.

Today, water is primarily being forced through the terrain meshing path, especially `packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts`, with additional motion and shading layered afterward in `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`. That creates a rigid-sheet failure mode:

- the water surface is derived from terrain cell topology instead of from a dedicated water surface model
- shoreline behavior is reconstructed after the fact with caps, skirts, and corner repair logic
- wave motion is mostly shader wobble on top of already-wrong geometry
- visual quality breaks exactly where water matters most: coastlines, shallow transitions, overlaps with terrain, and partial fills

The replacement direction is:

1. Keep liquid voxels for simulation and gameplay state.
2. Remove water rendering responsibility from Surface Nets.
3. Build a dedicated water surface system that samples simulation data and terrain depth, then renders water in its own pass and mesh path.
4. Split ocean/lake surface, shoreline band, and local interaction into separate layers.

This matches the broad structure seen in modern production water systems. Public evidence is strongest for Horizon Forbidden West, Unreal Single Layer Water, GPU Gems, and Valve's water model. Public material for Red Dead Redemption 2, Sea of Thieves, and Hydrophobia is weaker or more indirect, but it still points in the same direction: dedicated water rendering, layered detail, shoreline-specific handling, and decoupling from terrain topology.

## Current Root Cause In This Repo

### Hard evidence from the current implementation

- `packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts` currently contains fluid-specific thresholds, fluid vertex generation, coastal fill reconstruction, and closure geometry.
- `packages/vlox/src/Mesher/Voxels/Models/VoxelGeometryBuilderCacheSpace.ts` and related cache logic had to grow liquid-specific state to distinguish real fluid from transparent non-liquid voxels.
- `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts` contains liquid-specific deformation and shading logic that compensates for geometric artifacts instead of driving a correct surface model.
- `packages/vlox/src/Mesher/Voxels/Models/Nodes/Custom/Liquid/LiquidGeometryNode.ts` is conceptually cleaner than the Surface Nets fluid path because it treats liquid as its own geometry problem, but it is still voxel-face oriented and not sufficient as the final large-scale surface solution.
- `packages/vlox/src/WorldSimulation/Voxels/Ticks/Types/LiquidVoxelUpdate.ts`, `packages/vlox/src/WorldSimulation/Voxels/Behaviors/Types/LiquidVoxelBehavior.ts`, and `packages/vlox/src/Tasks/Propagation/Flow/WorldFlow.ts` indicate the repo already has a separate gameplay liquid model that can be preserved.

### Why the current model keeps failing

Surface Nets is solving the wrong problem for water.

Surface Nets is good at reconstructing a smooth solid boundary from a density field. Water in this project needs something else:

- a continuous top surface that is visually coherent over many cells
- stable shoreline attenuation based on depth and distance to land
- separate handling for top surface, edge transitions, shallow water, and underwater appearance
- optional response to flow direction and local disturbances

When water is embedded into terrain iso-surface extraction, the renderer inherits terrain constraints that water should not have:

- cell-by-cell topological discontinuities
- dependency on neighboring solid density classification
- coastal gaps and skirts when terrain and fluid disagree in Y
- rigid planar behavior because the mesh logic is basically a corrected cap, not a water body

## External Reference Synthesis

## 1. Horizon Forbidden West

Strong public source: `Rendering Water in Horizon Forbidden West`, Advances in Real-Time Rendering / SIGGRAPH 2022.

Applicable takeaways:

- water is treated as a dedicated rendering domain, not as terrain geometry with a wobble shader
- multiple water situations are layered: large bodies, shore interaction, foam, and local detail
- shading is volumetric or pseudo-volumetric, with attention to scattering, absorption, refraction, and reflection balance
- shoreline quality is handled explicitly, not left to generic mesh extraction

What applies here:

- separate the water pass from terrain meshing
- drive appearance from depth, distance-to-shore, and water class
- treat shoreline foam and shallow-water behavior as first-class systems

## 2. Half-Life 2 / Source

Strong public source: Valve Developer Community `Water (shader)` plus the established Source water model.

Applicable takeaways:

- water rendering is a specialized shader/material path
- reflections and refractions are core to the look
- the surface is a dedicated renderable with its own parameters, not terrain geometry pretending to be water

What applies here:

- keep water in a dedicated material and render pass
- use separate reflection/refraction logic from regular terrain shading

## 3. GPU Gems Chapter 1

Strong public source: `Effective Water Simulation from Physical Models`.

Applicable takeaways:

- split water into geometric undulation plus finer normal-map waves
- use different frequency bands for geometry and surface detail
- modulate wave amplitude by depth near shore
- choose wave model intentionally, usually directional or Gerstner-like, instead of random shader noise

What applies here:

- do not try to get all motion from one layer
- use coarse mesh displacement for macro form and scrolling normal/detail layers for fine motion
- attenuate waves in shallows and near banks

## 4. Unreal Single Layer Water

Strong public source: official UE documentation.

Applicable takeaways:

- water uses a dedicated pass after the main scene buffers exist
- the system reads depth and scene color below the surface
- scattering, absorption, reflection, and refraction are treated as water-specific shading concerns

What applies here:

- Babylon water should become a dedicated water material path with scene/depth-aware composition
- the renderer should not rely on the generic terrain PBR path for water behavior

## 5. Red Dead Redemption 2

Public evidence here is weaker. The strongest accessible material found is external frame analysis, not a direct water talk. Even so, the consistent signal is:

- water reflections are layered, using SSR plus environment sources
- water is rendered in a dedicated forward/translucent domain
- the world already maintains reflection infrastructure that water reuses

What applies here:

- combine SSR-like reflections with fallback environment reflections when possible
- do not let water quality depend entirely on one reflection source

## 6. Sea of Thieves

The accessible public material found in this investigation was mostly secondary analysis and technical-art discussion rather than a primary paper. The usable signal is still clear:

- the appeal comes from layered motion, stylized shading control, horizon-scale coherence, and shoreline/event detail
- the water look is authored and layered, not a single generic liquid mesh

What applies here:

- the system needs distinct art controls for ocean swell, surface chop, foam, and stylized color response

## 7. Hydrophobia

Public documentation is also limited, but the historically relevant lesson is different from the ocean renderers above.

- Hydrophobia emphasized dynamic water simulation and environment interaction
- the important idea is preserving water state as simulation, then rendering from that state

What applies here:

- keep voxel liquid simulation semantics for gameplay
- expose simulation outputs to the renderer instead of making the renderer infer fluid from terrain meshing

## 8. DrainSim

No strong authoritative public technical source was confirmed in this investigation.

Conclusion:

- do not anchor the redesign on DrainSim-specific assumptions
- proceed from the stronger references above and from the repo's own constraints

## Target Architecture

The replacement should be a 3-layer system.

### Layer A: Liquid Simulation State

Purpose:

- own which cells contain water
- own fill level, flow direction, and connectivity
- remain authoritative for gameplay

Keep:

- liquid voxel data
- world propagation / flow logic
- liquid level semantics

Add:

- an extraction interface that can answer, per chunk or region:
  - water presence mask
  - surface height field
  - local fill fraction
  - dominant flow direction
  - water body class or flags if available

This layer should not know anything about Babylon materials or Surface Nets.

### Layer B: Water Surface Extraction

Purpose:

- convert simulation data into dedicated renderable water surfaces
- own the geometry contract for top surfaces, banks, seams, and underwater continuity

Core rule:

This layer replaces water rendering inside `MeshSectionSurfaceNets.ts`.

Recommended model:

- generate one dedicated water mesh per chunk or per connected water region
- build from water occupancy and surface-height sampling, not terrain density iso-extraction
- treat the water top surface as the primary surface
- derive shoreline attenuation from sampled terrain depth and neighbor occupancy
- emit side walls or seam skirts only as a controlled boundary feature of the water system, not as emergency repair geometry from terrain meshing

Sub-components:

1. Surface Grid Builder
   - samples liquid state into a regular surface grid
   - outputs top vertices at water surface height
   - can smooth or relax heights across neighboring water cells

2. Shoreline Analyzer
   - computes distance-to-land or bank proximity
   - computes shallow-depth attenuation
   - tags vertices or tiles for foam, wave damping, and clarity changes

3. Seam Builder
   - handles waterfalls, cut edges, chunk boundaries, and hidden side surfaces
   - only emits seam geometry where actually visible

4. Water Body Classifier
   - optional but desirable
   - distinguishes ocean, lake, pond, river, canal, flooded cavity
   - feeds wave spectra and shading presets

For this project's first redesign phase, a chunk-local surface grid with shared edge stitching is sufficient.

### Layer C: Water Shading And Composition

Purpose:

- render water with the optical behavior of water rather than the optical behavior of terrain

Responsibilities:

- depth-based color and absorption
- reflection stack
- refraction or pseudo-refraction
- macro wave normals plus micro detail normals
- shoreline foam and shallow breakup
- underwater fade and turbidity

Recommended stack:

1. Base optical model
   - shallow color and deep color
   - absorption by estimated water depth
   - Fresnel-driven reflection ratio

2. Reflection model
   - SSR if available and stable
   - fallback environment reflection
   - optional planar reflection only for special hero cases

3. Wave model
   - macro displacement: 2 to 4 directional/Gerstner components
   - mid-frequency normal layer: scrolling normal pairs
   - high-frequency detail: noise or tiled detail normal

4. Shoreline model
   - damp macro waves as depth approaches zero
   - increase foam and breakup near shore
   - use distance-to-land or bank factor to avoid rigid sheet edges

5. Flow response
   - use simulation flow direction to bias normal scrolling or foam streaks
   - rivers should not move like ocean water

## What Must Be Removed From The Current Path

The following responsibility should be retired from Surface Nets water handling:

- fluid iso-threshold logic in terrain meshing
- coastal cap reconstruction inside terrain extraction
- fluid corner repair as a primary water-shape mechanism
- closure skirts used to repair terrain-water disagreement
- liquid appearance driven mainly by terrain PBR hooks

Concretely, the long-term target is:

- `packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts`
  - no longer emits primary water surface geometry
- `packages/vlox-babylon/src/Matereials/PBR/DVEPBRMaterialPlugin.ts`
  - no longer treats water as an adapted branch of the terrain material

## What Should Be Preserved

Do not throw away the gameplay liquid model unless it is proven insufficient.

Preserve:

- water voxel occupancy and levels
- existing flow propagation semantics
- interactions with the rest of the world simulation
- liquid classification tags such as `dve_is_liquid`

Rationale:

The simulation already stores useful state. The rendering architecture is what is wrong.

## Proposed New Runtime Modules

Suggested initial module split:

- `packages/vlox/src/Water/Simulation/`
  - extraction adapters over existing liquid world state
- `packages/vlox/src/Water/Surface/`
  - `WaterSurfaceExtractor.ts`
  - `WaterSurfaceChunk.ts`
  - `WaterShoreAnalyzer.ts`
  - `WaterSurfaceStitcher.ts`
- `packages/vlox/src/Water/Types/`
  - shared contracts for sampled water cells, per-vertex water attributes, shoreline metrics
- `packages/vlox-babylon/src/Water/`
  - `DVEWaterMaterial.ts`
  - `DVEWaterMaterialPlugin.ts`
  - `WaterReflectionSupport.ts`

These names are directional, not mandatory.

## Data Contract Between Simulation And Renderer

Minimum per-sample data:

- `filled: boolean`
- `surfaceHeight: number`
- `depthBelowSurface: number`
- `fill: number` in `[0,1]`
- `flowX: number`
- `flowZ: number`
- `shoreDistance: number` or `bankFactor: number`
- `waterClass: enum` optional

Minimum per-vertex data for shading:

- world position
- water depth estimate
- shore factor
- flow direction
- water class / material class

## First Practical Version For This Repo

Phase 1 should not attempt an ocean simulator.

It should deliver:

1. Dedicated chunk water top-surface meshes.
2. Stable shoreline depth attenuation.
3. Dedicated Babylon water material.
4. Macro plus micro waves.
5. Foam only near shore and only from explicit shore metrics.
6. No water generation in Surface Nets.

That is enough to eliminate the current rigid-sheet architecture.

## Migration Plan

### Phase 0: Freeze legacy water growth

- stop adding new water fixes inside `MeshSectionSurfaceNets.ts`
- stop tuning shoreline quality through more cap/skirt logic
- keep current code only as temporary baseline until replacement is ready

### Phase 1: Extract water state API ✅ DONE

- added a read-only extraction API over existing liquid simulation
- defined chunk-level sampled water surface data
- validated build against current island demo

Deliverable:

- `packages/vlox/src/Water/Types/WaterTypes.ts` — data contracts: `WaterColumnSample`, `WaterSectionGrid`
- `packages/vlox/src/Water/Simulation/WaterStateExtractor.ts` — `extractWaterState()` reads liquid voxels from section, fills `WaterSectionGrid` with per-column data (filled, surfaceY, fill fraction, level, levelState, voxelId, shoreDistance)
- Shore distance computed via Manhattan-distance scan (±2 voxels) including cross-section boundary lookups

Implementation notes:

- Uses `worldCursor.getVoxel()` + `voxel.substanceTags["dve_is_liquid"]` for liquid detection
- Per-column top-down scan finds topmost liquid surface voxel
- Level/levelState semantics: level 0-6 partial fill, 7 = full; levelState 1 = source (always full)
- Surface Y = wy + (level/7) * (6/7) for partial, wy + 6/7 for full
- Reusable grid object (no allocation per section)

### Phase 2: Dedicated water surface mesh ✅ DONE

- built top-surface water mesh per chunk via `WaterSurfaceMesher`
- integrated into both `MeshSectionBase` and `MeshSectionSurfaceNets` paths
- disabled all Surface Nets fluid phases (Phase 0 fluid grid, Phase 0.5 coastal cap, Phase 1b fluid vertices, Phase 2b fluid quads + closure strips)
- liquid voxels excluded from `MeshSectionBase` normal geometry loop
- renders with flat shading (double-sided quads, full light, no AO)

Deliverable:

- `packages/vlox/src/Water/Surface/WaterSurfaceMesher.ts` — `meshWaterSurface()` writes top-surface quads directly to `"dve_liquid"` material builder's ProtoMesh
- Modified `packages/vlox/src/Mesher/Voxels/Base/MeshSectionBase.ts` — imports water modules, skips liquid voxels, calls water mesher before compaction
- Modified `packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts` — imports water modules, disabled fluid Phases 0/0.5/1b/2b, calls water mesher before Phase 3 compaction
- Both Phase 3 compaction paths updated to handle water builder bounds (no BVH, mesh-direct bounds)

Implementation notes:

- Water texture resolved via `VoxelLUT.geometryInputsIndex` → `GeometryLUT.geometryInputs` → `stillTexture` (once per section, from first liquid voxel found)
- Vertices written directly to ProtoMesh buffer (28-float vertex format): position, up normal (0,1,0), texture index, UV, full-light voxelData, water metadata, shore distance in offset 27
- Double-sided quads (12 indices per quad: 6 front + 6 back) for underwater visibility
- Bounds tracked directly on ProtoMesh (not BVH) — Phase 3 detects this via isFinite check on BVH root

Files created:

- `packages/vlox/src/Water/Types/WaterTypes.ts`
- `packages/vlox/src/Water/Simulation/WaterStateExtractor.ts`
- `packages/vlox/src/Water/Surface/WaterSurfaceMesher.ts`

Files modified:

- `packages/vlox/src/Mesher/Voxels/Base/MeshSectionBase.ts`
- `packages/vlox/src/Mesher/Voxels/Base/MeshSectionSurfaceNets.ts`

Current limitations (to address in Phase 3+):

- No side walls / seam geometry at water edges (only top surface)
- No wave displacement (flat surface, shader-only motion expected)
- No dedicated water material (still uses existing `dve_liquid` PBR material)
- Shore distance written to vertex offset 27 but not yet consumed by shader
- No chunk-edge stitching (adjacent sections may have slight Y discontinuities at partial-fill boundaries)

### Phase 2 Realignment Note (2026-03-18)

During post-implementation debugging, a shoreline apron experiment was added into
`packages/vlox/src/Water/Surface/WaterSurfaceMesher.ts` to hide voxel-aligned
water edges. That was a regression against the architecture in this document.

The apron logic has been removed again.

Phase 2 is back to the intended contract:

- dedicated water mesh emits only the primary top surface
- shoreline transition repair is not allowed inside the top-surface mesher
- any future seam or bank geometry must live in an explicit shoreline/seam
   subsystem, not as implicit repair quads attached to every exposed edge

This keeps the ownership boundaries aligned with the plan:

- `WaterSurfaceMesher` owns the water surface sheet
- shoreline transition handling belongs to a later dedicated system
- Surface Nets remains retired from primary water-shape reconstruction

### Phase 2.5: Visual Validation & Bug Fixes (2026-03-17)

**Browser-based visual validation** performed against island demo
(`http://localhost:9002/?demo=island&terrain-scene=island&terrain-benchmark=definitivo`).

#### Confirmed working

- Water meshes render correctly: 85-116 liquid meshes per load, 78K-107K vertices
- `dve_liquid` material active: alpha=0.82, roughness=0.02, backFaceCulling=off, renderingGroupId=1
- Terrain rendering intact: surfaceNets, 170-230 active meshes, 400-590 draw calls
- FPS stable: 37-60 FPS with water enabled (benchmark-grade performance)
- No water-specific console errors (only pre-existing wool texture 404s)
- Surface Y at correct water level (~29.86 for WATER_LEVEL=30)

#### Bug found & fixed: Cursor aliasing in WaterStateExtractor

**Root cause:** `WorldCursor.getVoxel()` returns a shared `WorldVoxelCursor` object
per `SectorCursor`. When the extractor checks the voxel ABOVE the current water
voxel (`worldCursor.getVoxel(wx, wy+1, wz)`), the cursor state for the original
water voxel is clobbered. Reading `voxel.getLevel()`, `voxel.getLevelState()`,
`voxel.getVoxelId()` after the above-check returned the ABOVE voxel's data
instead of the water voxel's data.

**Fix:** Save level, levelState, and voxelId BEFORE the above-check clobbers the
shared cursor.

**Impact:** Corrects surface Y calculation and texture resolution for all water
surfaces where the above voxel is in the same sector (which is the common case
since sectors are 16×256×16).

#### Phase 2.5 note: vertical extraction guard retired (2026-03-18)

The earlier ocean-only safety rail that clamped dedicated water extraction and
quad emission to `terrain.seaLevel ± 2` has been removed.

Reason:

- it incorrectly suppressed valid non-ocean water surfaces that live outside the global sea-level band
- it turned an ocean-specific cleanup into a functional rendering gap for caves, elevated lakes, and other local water bodies

Current rule:

- `extractWaterState()` scans the whole section and returns the topmost liquid surface per `(x, z)` column
- `meshWaterSurface()` emits those surfaces without a global sea-level clamp

This preserves the dedicated water path for ocean benchmarks while restoring
correct rendering coverage for water that does not happen to sit near the world sea level.

#### High-priority fix applied: section-local water mesh coordinates

The remaining high-altitude phantom water patches were traced to a coordinate
space contract violation between the new water mesher and Babylon section mesh
placement.

Root cause:

- `WaterSurfaceMesher.ts` was writing water vertices and bounds in world space
- `CompactVoxelSectionMesh` stores those values as section mesh-local data
- `DVEBRSectionMeshesMultiBuffer` then places the Babylon mesh again at the
   section origin

That caused the section transform to be applied twice for water meshes. In
sections with origin `Y=16`, a correct ocean surface around `Y≈29.86` could be
presented around `Y≈45.86-46.86`, which matched the previously observed phantom
patches.

Fix:

- water vertices are now emitted in section-local space
- water bounds are now tracked in the same local space
- the mesher derives `localSurfaceY = worldSurfaceY - grid.originY` before
   writing vertex positions

Result:

- the earlier high-altitude phantom water issue is now explained by geometry
   transform mismatch rather than an unresolved simulation race
- subsequent runtime inspection no longer showed active `dve_liquid` meshes at
   elevated Y in the fresh validation run

Notes:

- the guard is configurable at the call site, not hardcoded inside the extractor
- it is appropriate for the current island/ocean pipeline where the intended
   rendered water sheet stays tightly centered around sea level
- future non-ocean water systems (waterfalls, elevated reservoirs, flowing rivers)
   should widen or disable this band when Phase 5 introduces flow-aware meshing

#### Known issues (pre-existing, not introduced by Phase 1-2)

1. **Underwater overhang surfaces**: The island's `lowerBulge` density field
   creates terrain overhangs at depth. Water pockets under these overhangs
   generate legitimate but undesirable water surface quads at Y≈12-16.
   (~15 meshes, ~5K verts). Need overhang-aware culling in a future pass.

2. **Fresh-reload validation can be underpopulated**: Some page reloads reached a
   state with only a handful of active scene meshes, making water validation from
   that specific run inconclusive. This affected validation confidence, not the
   geometry fix itself. When validating future water changes, confirm the island
   scene is actually populated before trusting mesh counts.

### Phase 2.6: Baseline Recovery & Realignment (2026-03-18)

After the post-Phase-2 water regressions, the repo was brought back to a
validated visible-water baseline before continuing the roadmap.

What was validated in runtime:

- the dedicated water surface geometry still exists and is being submitted
   correctly
- the invisible-water failure was in the liquid PBR shading branch, not in the
   water mesher itself
- forcing `dve_solid` onto liquid meshes made the water surface immediately
   visible, which isolated the regression to Layer C / material logic
- a temporary simplified liquid shading branch restored visible ocean water in
   the island benchmark without reintroducing Surface Nets water generation
- startup for `island + definitivo` was also reduced so the benchmark reaches a
   visible world state earlier, improving validation turnaround

What this baseline is NOT:

- not the final dedicated water material from Phase 3
- not the final shoreline solution from Phase 4
- not permission to keep adding more fixes into the terrain PBR branch as if that
   were the target architecture

Realignment rule from this point forward:

- treat the current visible-water branch as a temporary validation baseline only
- do not add shoreline repair geometry into `WaterSurfaceMesher`
- do not resume Surface Nets water emission
- do not stack more speculative liquid shader tricks into `DVEPBRMaterialPlugin`
   without validating them against the island benchmark first

Next allowed steps, in order:

1. keep the baseline visible and stable
2. move water-specific shading responsibility toward a dedicated material/plugin
3. fix shoreline seams as explicit surface/seam work, not material camouflage
4. reintroduce wave/detail layers incrementally, validating each step

### Phase 3: Dedicated water material

- create Babylon-specific water material/plugin
- add shallow/deep absorption, Fresnel, SSR fallback environment reflections
- add two-band normal motion

### Phase 3A: Dedicated water plugin baseline (2026-03-18)

The first Phase 3 extraction step is now in place.

Completed in this step:

- liquid materials no longer depend on the generic terrain `DVEPBRMaterialPlugin`
- `DVEBRPBRMaterial` now routes liquid materials through a dedicated
   `DVEWaterMaterialPlugin`
- the legacy liquid samplers and `DVE_dve_liquid` shader branches were removed
   from the generic terrain plugin so `DVEPBRMaterialPlugin` is no longer an
   active owner of water shading behavior
- the dedicated water plugin owns the current baseline water shading inputs:
   water albedo sampling, shore-factor aware color response, static detail-normal
   perturbation, foam-mask contribution, and the current stable opaque render path
- the generic terrain plugin remains the owner of terrain-only PBR logic

Validated baseline after extraction:

- island benchmark reached a populated state again (`~194` active meshes,
   `~99` liquid meshes)
- visible ocean water remained present after the plugin split
- measured water mesh bounds stayed static across repeated samples
- no shoreline repair geometry was added to achieve this step

This is still not the final water material. It is the first real ownership split
required by Phase 3, preserving the current stable baseline while moving water
responsibility out of the terrain plugin.

### Phase 3B: Base optical model baseline (2026-03-18)

The dedicated water plugin now owns a first stable optical baseline for the
ocean surface.

Completed in this step:

- shallow, mid, and deep absorption colors are now blended explicitly in the
   water plugin instead of relying on a flatter single-color response
- a stable Fresnel term now controls the balance between transmission and
   reflection lift at grazing angles
- shore factor is now used only for optical response, not for geometry repair:
   shallows stay brighter and foam tint remains coastal-biased
- microsurface and reflectivity are now derived from view angle and shore/open
   water context so the water reads as reflective without reintroducing motion

Validated baseline after 3B:

- build completed cleanly
- island benchmark still reached a stable populated world state after reload
- visible `dve_liquid` meshes remained present
- sampled liquid bounds remained static across repeated measurements

This is still intentionally below the later Phase 3 goals:

- no SSR-specific water path yet
- no pseudo-refraction composition yet
- no restored wave animation yet

### Phase 3C: Clean reflection fallback (2026-03-18)

The dedicated water material now has an explicit non-SSR reflection fallback.

Completed in this step:

- liquid materials now bind the scene environment HDR as their explicit
   reflection fallback texture
- the liquid PBR material calibration was updated for fallback reflections:
   lower roughness, stronger environment response, stronger reflectivity, and
   radiance/irradiance handling enabled for the water path
- this keeps water reflections coherent even before introducing any dedicated
   SSR water composition path

Validated baseline after 3C:

- build completed cleanly
- island benchmark reached a populated stable state again (`~201` active meshes,
   `~117` liquid meshes)
- runtime inspection confirmed the liquid material had fallback reflection active
   (`reflectionTexture=true`, `environmentIntensity=1.28`, `roughness=0.02`)
- water geometry remained stable while this reflection fallback was added

This remains a fallback-only step:

- no water-specific SSR routing yet
- no refraction composition yet
- no wave-motion reintroduction yet

### Phase 3E: Static two-band detail normals (2026-03-18)

The dedicated water plugin now uses separate macro and micro normal bands for
surface detail while keeping the water surface fully static.

Completed in this step:

- the water normal map is now sampled as two distinct detail bands instead of a
   single undifferentiated sample
- a lower-frequency macro band shapes the broad surface response while a higher-
   frequency micro band adds tighter breakup
- the two bands are combined only in the water shading path, with no vertex
   displacement and no geometry contract changes

Validated baseline after 3E:

- build completed cleanly
- island benchmark reached a stable populated state again (`~117` active meshes,
   `~35` liquid meshes)
- repeated runtime sampling confirmed liquid bounds stayed static during the new
   normal-band composition

This still remained intentionally static:

- no scrolling or time-based wave motion yet
- no geometry displacement or shoreline deformation

### Phase 3F: Consume extracted water context (2026-03-18)

The dedicated water plugin now consumes more of the extracted water-context data
already present in the mesh vertices.

Completed in this step:

- `worldContext.x` now biases sun-exposed lift in the water optical model
- `worldContext.y` now sharpens shallow/coastal response without changing the
   mesh contract
- `worldContext.z` now influences boundary versus open-water behavior for foam,
   reflectivity, and color shaping
- these signals are consumed only by the water material path, keeping terrain
   shading and geometry responsibilities separate

Validated baseline after 3F:

- build completed cleanly
- island benchmark reached a stable world state again (`~82` active meshes,
   `~14` liquid meshes in the validated run)
- repeated runtime sampling confirmed liquid bounds remained static after the
   context-driven shading update

This still remained below the next step:

- no reintroduced time-varying motion yet
- no geometry displacement

### Phase 3G: Minimal optical motion reintroduction (2026-03-18)

The dedicated water plugin now reintroduces minimal motion through optical-only
detail drift, while keeping the water mesh itself static.

Completed in this step:

- macro and micro normal bands now scroll slowly in different directions using
   the dedicated water time uniform
- foam/detail drift is now lightly animated so open water reads as alive even
   before any larger shoreline or flow-aware motion work
- motion strength is damped near shore and reduced away from stable boundary
   regions using the extracted water context already present in the mesh
- no vertex displacement, cap wobble, or shoreline repair geometry was restored

Validated baseline after 3G:

- build completed cleanly
- island benchmark reached a stable world state again after reload
- repeated runtime sampling confirmed liquid bounds remained static while the
   optical motion layer was reintroduced

This is still intentionally conservative:

- no macro geometry waves yet
- no flow-direction-specific motion yet

### Phase 3H: Hardening and cleanup (2026-03-18)

The dedicated water plugin has now been cleaned up and hardened without
changing the validated water contract.

Completed in this step:

- repeated shader logic for water-context clamping, wave attenuation, and
   motion vectors was consolidated into shared GLSL helpers inside the water
   plugin
- dead intermediate drift variables from the earlier motion pass were removed
   so the optical motion layer is simpler and easier to tune
- water depth and screen-size uniforms now receive safe fallback values even if
   the bind path executes without an active camera
- scene depth maps are now cached per scene/camera in the plugin bind path to
   avoid re-requesting the depth renderer on every bind call

Validated baseline after 3H:

- build completed cleanly
- island benchmark still reached a stable world state after reload
- repeated runtime sampling confirmed liquid bounds remained static after the
   hardening pass

This step intentionally changed structure, not scope:

- no new geometry behavior
- no new wave model
- no flow-aware motion yet

### Phase 3D: Depth response and pseudo-refraction cues (2026-03-18)

The dedicated water plugin now consumes the depth texture for water-specific
depth response.

Completed in this step:

- the water shader now samples the existing scene depth texture in screen space
- screen-space depth is linearized against the active camera near/far planes to
   estimate water thickness below the surface
- that thickness is now used to modulate transmission color, shallow clarity,
   and view-angle darkening for a pseudo-refraction effect without requiring
   scene-color composition yet
- the refraction cue is still optical only: it changes water response, not the
   water geometry contract

Validated baseline after 3D:

- build completed cleanly
- island benchmark again reached a populated stable state (`~130-141` active
   meshes, `~53-64` liquid meshes in the validated run)
- runtime checks confirmed liquid bounds stayed static after the depth-response
   update
- fallback reflection from Phase 3C remained active during the 3D validation

This is still below the later material target:

- no scene-color refraction composition yet
- no water-specific SSR routing yet
- no motion reintroduced yet

Deliverable:

- water looks coherent even before shoreline foam work

### Phase 4: Shoreline system

- compute shore distance / shallow factor
- damp waves near banks
- add foam and breakup only from shore metrics
- tune island coastline specifically

Deliverable:

- coastlines no longer read as a rigid cap or halo strip

### Phase 4A: Formalize shoreline metrics (2026-03-18)

The water path now uses an explicit shoreline metric contract rather than
overloading ambiguous context channels.

Completed in this step:

- the water surface mesher now formalizes shoreline factor and normalized shore
   distance as explicit encoded signals for the dedicated water path
- the water shader now consumes normalized shoreline distance directly instead
   of inferring everything from a single coastal factor
- shoreline-driven response is now based on named water metrics, not terrain-
   flavored semantic leftovers

Validated baseline after 4A:

- build completed cleanly
- island benchmark reached a populated stable state again (`~229` active meshes,
   `~122` liquid meshes in the validated run)
- repeated runtime sampling confirmed liquid bounds remained static after the
   shoreline-metric formalization

### Phase 4B: Shore motion damping (2026-03-18)

The water shader now damps optical motion explicitly as water approaches shore.

Completed in this step:

- shoreline distance now attenuates wave/detail motion in the dedicated water
   shader
- near-bank water now reads calmer than open water without changing the surface
   mesh contract
- this damping affects optical motion only: no vertex displacement or shoreline
   geometry edits were introduced

Validated baseline after 4B:

- build completed cleanly
- island benchmark again reached a populated stable state (`~203` active meshes,
   `~103` liquid meshes in the validated run)
- repeated runtime sampling confirmed liquid bounds remained static while shore
   damping was introduced

### Phase 4C: Minimal shoreline foam band (2026-03-18)

The water shader now adds a controlled shoreline foam band driven by explicit
shore metrics.

Completed in this step:

- a dedicated coastal foam band is now computed from shoreline distance and edge
   openness rather than from broad global foam boosting
- the foam response remains intentionally narrow to avoid reading as a continuous
   white halo around the island
- open-water foam contribution remains secondary relative to coastal activation

Validated baseline after 4C:

- build completed cleanly
- island benchmark reached a populated stable state again (`~174` active meshes,
   `~89` liquid meshes in the validated run)
- repeated runtime sampling confirmed liquid bounds remained static after the
   shoreline foam band was introduced

### Phase 4D: Shallow-water breakup (2026-03-18)

The water shader now separates shallow water visually from offshore water with a
more explicit breakup response.

Completed in this step:

- shallow clarity, shoreline band, and partial fill now contribute to a unified
   shallow-water breakup factor
- that breakup factor now drives brighter and more varied shallow-water optical
   response without changing geometry
- shallow coastal water is now more visually distinct from deeper offshore water

Validated baseline after 4D:

- build completed cleanly
- island benchmark again reached a stable world state (`~111` active meshes,
   `~27` liquid meshes in the validated run)
- repeated runtime sampling confirmed liquid bounds remained static after the
   shallow-water breakup pass

### Phase 4E: Island coastline tuning (2026-03-18)

The shoreline response was then tuned specifically for the island benchmark.

Completed in this step:

- coastal foam thresholds and intensities were narrowed to reduce shoreline halo
   risk on the island scene
- shallow-water breakup response was softened slightly so coastal separation stays
   readable without washing out the full water body
- transmission and coastal highlight balance were tuned specifically against the
   benchmark's side-on shoreline framing

Validated baseline after 4E:

- build completed cleanly
- island benchmark reached a populated stable state again (`~305` active meshes,
   `~182` liquid meshes in the validated run)
- repeated runtime sampling confirmed liquid bounds remained static after the
   island-specific shoreline tuning

### Phase 4F: Shoreline hardening and cleanup (2026-03-18)

The shoreline pass has now been hardened cautiously in structure only, with
validation after each accepted substep.

Completed in this step:

- `4F1` extracted shoreline and shallow-water threshold literals into named GLSL
   constants inside the dedicated water plugin without changing formulas,
   thresholds, or stage ownership
- `4F2` consolidated the repeated shoreline-damped wave response formula into a
   single helper so the same attenuation logic is reused consistently across
   albedo, microsurface, and normal-detail paths
- `4F3` consolidated repeated water view-dot and surface-facing calculations
   into dedicated helpers so the same view-response inputs are reused across the
   albedo, microsurface, and final-color stages
- `4F4` consolidated repeated water normal and view-direction normalization into
   dedicated helpers so all downstream view-response inputs originate from the
   same local helper path
- `4F5` consolidated the repeated fixed-power water Fresnel response into a
   dedicated helper so all shader stages reuse the same Fresnel entry point
- no shoreline geometry, cap behavior, depth contract, or optical tuning values
   were changed in this hardening pass

Validated baseline after 4F:

- build completed cleanly after each accepted substep
- island benchmark reached populated stable states again during validation,
   including accepted runs around (`~179` active meshes, `~99` liquid meshes)
   after `4F2` and (`~145-197` active meshes, `~50` liquid meshes) after `4F3`
- an additional accepted run after `4F4` reached roughly (`~151` active meshes,
   `~56` liquid meshes)
- an additional accepted run after `4F5` reached roughly (`~123-124` active
   meshes, `~36` liquid meshes)
- runtime inspection confirmed liquid meshes and liquid vertex volume remained
   present after the cleanup-only changes

This step intentionally remained structural:

- no new shoreline effect
- no new wave model
- no change to the validated coastal tuning from 4E

### Phase 4G: Visible transition seams (2026-03-18)

The dedicated water system now emits a minimal explicit seam pass for exposed
height transitions, instead of leaving those cases to missing geometry or
shader camouflage.

Completed in this step:

- `WaterSurfaceMesher` now emits dedicated boundary quads only for exposed
   intra-section edges where a filled water column borders an empty local column
- those seams connect the existing top-surface edge down to the current top
   liquid voxel base, which closes the previously observed vertical/oblique gaps
   at localized shoreline height transitions
- `extractWaterState()` now also samples an immediate one-column neighbor ring
   around the section so the top-surface mesher no longer treats chunk borders as
   implicit empty space during corner smoothing and exposed-edge decisions
- this is not a return to the old shoreline apron experiment: the top surface
   sheet remains unchanged, and the seam pass is an explicit boundary stage with
   its own ownership inside the dedicated water system
- section-border seams are still conservative: the padded neighbor ring informs
   smoothing and edge exposure, but we still do not fabricate broad blind repair
   walls across chunk boundaries

Validated baseline after 4G:

- build completed cleanly
- island benchmark reached a populated stable state again (`~193` active meshes,
   `~108` liquid meshes in the validated run)
- runtime inspection confirmed water geometry remained present with the explicit
   seam pass active (`~102,952` liquid vertices in the validated run)
- the transition fix stayed inside the dedicated water system without
   reintroducing Surface Nets water geometry or broad repair skirts

### Phase 5: Flow-aware local behavior

- bias rivers and drains by flow direction
- add optional interaction ripples or disturbance injection
- add water class presets

Deliverable:

- river, lake, and sea water no longer all move the same way

### Phase 5 Session 1: flow metadata contract + extractor (2026-03-18)

Completed in this step:

- `WaterColumnSample` now carries the minimum Phase 5 contract needed by the
   dedicated water path: `flowX`, `flowZ`, `flowStrength`, and `waterClass`
- the extractor now derives those values directly from existing liquid
   simulation state instead of inventing a separate authoring path or pushing
   temporary logic into the shader
- flow direction is currently estimated conservatively from local cardinal
   surface-drop and level-drop comparisons, with a small outward bias for source
   columns (`levelState === 1`)
- `waterClass` is currently a renderer-facing heuristic derived from local flow
   strength plus 2-voxel neighborhood openness:
   - stronger directional bias => `river`
   - broad low-flow open neighborhood => `sea`
   - otherwise => `lake`
- the padded immediate-neighbor ring introduced in Phase 4G is reused so this
   first flow contract stays chunk-border aware at the same local continuity
   level as the current water mesher

Intentional limits of Session 1:

- no shader/material behavior changes yet
- no disturbance injection yet
- no promise yet that the initial `river/lake/sea` heuristic is final gameplay
   semantics; for now it is a stable dedicated-water rendering contract

Validated baseline after Session 1:

- TypeScript checks for the updated water types and extractor passed cleanly
- Session 1 stayed inside the dedicated water system and did not reintroduce
   Surface Nets ownership for liquid behavior

### Phase 5 Session 2: shader handoff + initial directional bias (2026-03-18)

Completed in this step:

- the dedicated water mesher now writes the Session 1 flow payload into the
   water vertex `metadata` channel so the renderer can consume it without adding
   a second parallel mesh format
- the Babylon water plugin now reads that metadata and derives:
   - normalized local flow direction
   - flow strength
   - coarse class weights for `river`, `lake`, and `sea`
- macro motion, micro motion, and foam drift now receive an additional
   directional component driven by that payload
- the class response is intentionally conservative in this first visual pass:
   - `river` receives the strongest directional bias
   - `lake` remains calmer and less laterally noisy
   - `sea` keeps broader, more isotropic motion with only limited directional pull

Intentional limits of Session 2:

- no disturbance/ripple injection yet
- no claim yet that class colors or motion tuning are final art direction
- no replacement yet for deeper class-specific material profiles; this is the
   first visible flow-aware handoff only

Validated baseline after Session 2:

- root workspace build completed cleanly after the mesher + shader handoff
- the dedicated path still owns the entire water flow handoff from extraction to
   shading
- no new TypeScript errors remained in the touched water mesher or material
   plugin files

### Phase 5 Session 3: bank attenuation + clearer class response (2026-03-18)

Completed in this step:

- the water shader now applies a stronger bank-aware damping curve so motion
   energy falls off more aggressively near shore and shallow/bank-adjacent water
   no longer carries the same surface energy as open water
- this damping remains derived from explicit shore metrics already owned by the
   dedicated water path; no shoreline repair geometry or cap logic was added
- `river`, `lake`, and `sea` now separate more clearly in the current visual
   pass:
   - `river` keeps the strongest directional pull and lower lateral drift
   - `lake` stays calmer and visually more restrained
   - `sea` retains the broadest motion and the strongest open-water response
- class-specific response now also influences foam weight, reflective mix, and
   motion gloss so the distinction is not limited to UV drift only

Intentional limits of Session 3:

- no ripple/disturbance injection yet
- class tuning is still conservative and aimed at readability first, not final
   art polish
- this session still does not introduce a separate authored preset table per
   water class; it refines the current class-driven response inside the existing
   material path

Validated baseline after Session 3:

- root workspace build completed cleanly after the bank-damping refinement
- no new TypeScript errors remained in the touched water material plugin file
- benchmark remained stable in a fresh `definitivo` load with water still
   present after the new damping and class-legibility pass

### Phase 5 Session 4A: safe class surface presets (2026-03-18)

Completed in this step:

- the water material now introduces a first explicit class-preset helper for
   `river`, `lake`, and `sea`, but only in the safest renderer-side surfaces
   that do not alter UV transport, alpha, or color blending
- this first Session 4 substep currently drives:
   - macro normal amplitude
   - micro normal amplitude
   - a small gloss / reflectivity bias
- `river` now keeps a tighter, less glossy profile, `lake` stays calmer and
   smoother, and `sea` receives the broadest surface amplitude without changing
   the underlying flow transport path introduced in Sessions 1-3

Intentional limits of Session 4A:

- no procedural disturbance injection yet
- no new UV offsets yet
- no albedo, transmission, foam-mask, or alpha-path changes yet
- this substep exists specifically to isolate the previous Session 4 regression
   and reintroduce class presets through the lowest-risk shader surfaces first

Validated baseline after Session 4A:

- root workspace build completed cleanly after adding the new class-preset
   helper
- no new TypeScript errors remained in the touched water material plugin file
- benchmark remained stable in a fresh `definitivo` load with water present and
   visible after the Session 4A shader pass

### Phase 5 Session 4B: local shimmer without UV transport changes (2026-03-18)

Completed in this step:

- the second Session 4 substep now adds only a very small world-anchored local
   shimmer term to microsurface and reflectivity response
- unlike the rejected earlier 4B attempt, this variant does not modify macro or
   micro normal UV transport, and it does not touch albedo, transmission, foam,
   or alpha
- shimmer strength remains damped by the same dedicated-water signals already in
   use elsewhere: local flow strength, shore distance, boundary openness, and
   class weighting

Intentional limits of Session 4B:

- no UV perturbation of normal sampling
- no color-path changes
- no gameplay-authored interaction ripples
- the purpose of this substep is only to add a slight local liveliness without
   risking water visibility

Validated baseline after Session 4B:

- root workspace build completed cleanly after the local shimmer pass
- no new TypeScript errors remained in the touched water material plugin file
- benchmark remained stable in a fresh `definitivo` load and water stayed
   visually present in the viewport after explicit screenshot validation
- a follow-up tuning pass then widened class separation conservatively:
   - `river` reduced macro/micro amplitude and lower gloss bias
   - `lake` reduced shimmer further and stayed the calmest surface class
   - `sea` increased macro/micro amplitude and retained the broadest response
   while still passing the same explicit visual validation gate

### Post-Session Horizontal Tuning Pass (2026-03-18)

Completed in this pass:

- tuned shallow/deep water color separation toward a more authored AAA-style
   depth response using stronger shallow lift, darker deep absorption, and a
   slightly more reflection-forward balance
- rebalanced `river`, `lake`, and `sea` so they diverge more clearly through
   wave scale, directional bias, calmness, foam response, gloss bias, and
   detail-normal amplitude instead of relying on one control only
- strengthened shoreline foam and shallow breakup so coastal water reads more
   intentionally in island and beach benchmark views
- raised dedicated water microsurface and reflectivity contrast to avoid the
   flatter previous look at grazing angles while preserving the safe Session 4
   limits around UV transport and alpha
- tightened extractor-side class heuristics by making `river` classification a
   little easier to reach and `sea` classification slightly stricter, so broad
   open water remains ocean-like while stronger directional flow resolves as
   river more often

Validated state after the horizontal tuning pass:

- root workspace build completed cleanly after the shader and extractor tuning
- `definitivo` remained stable in fresh `island` and `sunlit-beach` loads
- dedicated liquid diagnostics continued to report visible water meshes in the
   benchmark HUD after the tuning pass
- screenshots from both benchmark views showed improved shallow/deep contrast,
   stronger shoreline reading, and a more authored reflective surface without
   reintroducing the earlier invisibility regression

## Acceptance Criteria

The redesign is successful when all of the following are true:

- water can be turned on while Surface Nets water emission is disabled
- coastlines do not require repair skirts or synthetic cap closure
- shallow water visibly differs from deep water
- wave amplitude naturally dies near banks
- reflections use a dedicated water path
- water remains visually continuous across chunk borders
- gameplay liquid simulation still works independently of the renderer

## Explicit Non-Goals For V1

- full volumetric fluid simulation
- true CFD-style breaking waves
- ship-scale ocean interaction system
- perfect underwater caustics
- one unified solution for every future liquid type

V1 should solve architectural correctness first.

## Recommendation

Proceed with a replacement, not another patch cycle.

The correct strategy for this repo is:

- preserve simulation
- replace rendering
- separate shoreline analysis from terrain meshing
- build a dedicated water material and surface extractor

Trying to salvage the current Surface Nets water path into a modern shoreline-capable system will continue to consume time while keeping the wrong ownership boundaries.
