# Hydrology + AAA Water Master Plan

## Status

- Superseded
- Original Date: 2026-03-18
- Superseded By: `docs/water-visible-hybrid-aaa-architecture-2026-03-25.md`
- Superseded By: `docs/water-visible-hybrid-sprint-plan-2026-03-25.md`

## Superseded Notice

This document remains as historical context only.

Do not use this file as the active roadmap for visible water.

The active AAA direction is now:

1. continuous patch mesh for large visible water masses
2. local GPU fluid simulation for interaction energy
3. PBF-first plus SSFR as the new visible surface base, with MLS-MPM kept only as an escalation path if PBF proves insufficient
4. explicit rejection of any plan that returns the visible water base to a column-grid or repair-seam driven look

## Objective

Define a concrete technical roadmap to evolve DivineVoxelEngine from its current voxel liquid propagation model into a layered hydrology system with:

1. editable and reactive water physics
2. stable extraction of surface state for meshing and materials
3. AAA-grade water, coast, and underwater rendering

This plan assumes the current repo already contains a valid liquid simulation foundation and should not be restarted from zero.

## Current State Summary

The repo already has three important pieces:

1. Liquid simulation logic
   - `packages/vlox/src/WorldSimulation/Voxels/Ticks/Types/LiquidVoxelUpdate.ts`
   - `packages/vlox/src/WorldSimulation/Voxels/Behaviors/Types/LiquidVoxelBehavior.ts`
   - `packages/vlox/src/Tasks/Propagation/Flow/WorldFlow.ts`

2. Surface-state extraction for water rendering
   - `packages/vlox/src/Water/Simulation/WaterStateExtractor.ts`
   - `packages/vlox/src/Water/Types/WaterTypes.ts`

3. Dedicated water render path and surface meshing work already in progress
   - `docs/water-architecture-redesign-2026-03-17.md`
   - `packages/vlox/src/Water/Surface/WaterSurfaceMesher.ts`
   - `packages/vlox-babylon/src/Matereials/PBR/DVEWaterMaterialPlugin.ts`

Conclusion:

- The project is not missing water physics entirely.
- The current solver is more than a visual trick.
- The missing step is to harden that base into a better hydrology architecture and feed richer state into the renderer.

## Target Architecture

The target system should be split into three explicit layers.

### Layer A: Hydrology Core

Authoritative simulation layer.

Responsibilities:

- water mass / fill state
- downward flow and lateral redistribution
- connected water body tracking
- local hydraulic head approximation
- source and sink semantics
- active-region scheduling
- optional future erosion and deposition coupling

This layer must not know anything about Babylon materials.

### Layer B: Surface State Extraction

Derived render-oriented representation.

Responsibilities:

- surface height
- depth
- flow direction
- flow speed
- turbulence estimate
- shore distance
- water body class
- foam potential
- wetness potential

This layer converts simulation truth into stable data for meshing and shading.

### Layer C: Water Rendering

Visual layer only.

Responsibilities:

- dedicated water mesh generation
- shallow/deep color response
- absorption and pseudo-scattering
- reflection and refraction composition
- coastline response
- foam systems
- underwater volume
- wet terrain interaction

This layer should consume extracted state, not infer physics from arbitrary shader noise.

## Technical Principles

1. Simulation is the source of truth; render interprets it.
2. Water must not be modeled as terrain with a wobble shader.
3. The solver must update only active regions, not the whole world.
4. Read and write buffers must be separated during flow resolution.
5. Coast, open surface, waterfall, and underwater states must not share a single undifferentiated visual treatment.
6. Every major feature must ship behind flags and measurable benchmarks.

## Phase 0 - Audit and Baseline

### Goal

Measure the current liquid solver precisely before rewriting any fundamentals.

### Tasks

1. Build deterministic test scenes:
   - excavated well next to a lake
   - trench opened from a river
   - broken dam
   - cave connected to sea
   - waterfall over a vertical drop
   - enclosed basin with multiple inlets

2. Record metrics for each scene:
   - time to equilibrium
   - volume before and after
   - active cells per tick
   - per-sector update count
   - frame impact
   - visual surface jitter

3. Classify current behavior:
   - works correctly
   - works with artifacts
   - not supported

### Deliverables

- hydrology benchmark scenes
- baseline numbers in `docs/benchmarks/`
- support matrix for current liquid behavior

### Exit Criteria

The team can answer exactly what the current solver already supports and where it fails.

## Phase 1 - Formal Hydrology State Model

### Goal

Replace implicit liquid semantics with explicit hydrology data.

### Additions

Introduce a formal state model for active liquid cells or columns.

Suggested fields:

- `waterMass`
- `fillFraction`
- `surfaceHeight`
- `hydraulicHead`
- `velocityX`
- `velocityY`
- `velocityZ`
- `fluxIn`
- `fluxOut`
- `waterBodyId`
- `sourceType`
- `sedimentLoad` for future use

Approximate hydraulic head can be expressed as:

`head = elevation + localDepth + pressureTerm`

The immediate goal is not full fluid dynamics. The goal is a robust hybrid model that is cheap, editable, and physically plausible.

### Tasks

1. Define the state interfaces in `packages/vlox/src/Water/Types/`.
2. Keep compatibility adapters for existing `level` and `levelState` paths.
3. Decide which fields are per-voxel and which are per-column.
4. Separate long-lived state from derived per-tick deltas.

### Exit Criteria

The codebase has a documented hydrology data model that is richer than `level` plus `levelState`.

## Phase 2 - Solver Refactor

### Goal

Turn the current local propagation logic into a more stable and explicit flow solver.

### Design

The solver should be split into three operations:

1. vertical flow
2. horizontal redistribution
3. body-level rebalance for newly connected cavities

### Required Changes

1. Prioritize gravity-driven downward transfer.
2. Use head difference for lateral flow instead of only immediate level heuristics.
3. Apply per-cell transfer caps to avoid oscillation.
4. Use a two-buffer update model:
   - current state
   - accumulated delta
   - next state
5. Restrict updates to active regions.
6. Add a fast-path for major connectivity changes such as opening a tunnel between reservoirs.

Suggested simplified lateral rule:

`flow(i->j) = k * max(0, head_i - head_j)`

where `k` is tuned by material and water class.

### Deliverables

- hydrology solver module with explicit phases
- active region scheduler
- oscillation and stability tests

### Exit Criteria

- excavated cavities fill predictably
- new channels start draining without long stalls
- no obvious infinite oscillation loops

## Phase 3 - Water Body Graph

### Goal

Track connected bodies of water as explicit entities rather than treating the world as isolated liquid cells.

### Tasks

1. Build a connectivity pass for active wet regions.
2. Assign `waterBodyId` to connected components.
3. Maintain metadata per body:
   - total volume
   - mean surface height
   - min/max elevation
   - mean velocity
   - body type
   - turbidity base
   - salinity flag if needed later
4. Classify bodies into:
   - sea
   - lake
   - river
   - flood
   - cave pool

### Why This Matters

This is the bridge between realistic simulation behavior and context-sensitive rendering. Shoreline, wave style, foam, color, and underwater response become much easier to control if the water body type is explicit.

### Exit Criteria

The renderer and extractor can ask for water-body semantics without reverse-engineering them from local cells.

## Phase 4 - Surface Extraction Interface

### Goal

Provide a stable and render-friendly interface between hydrology and the dedicated water mesher.

### Required Outputs

For each visible water column or vertex region, extract:

- `surfaceHeight`
- `surfaceNormalBase`
- `depth`
- `shoreDistance`
- `flowDir`
- `flowSpeed`
- `turbulence`
- `foamPotential`
- `wetnessPotential`
- `waterBodyType`
- `clarity`
- `sediment`

### Derived Heuristics

1. `foamPotential` should increase with:
   - velocity
   - flow collision
   - rapid depth change
   - breaking shore condition
   - waterfall state

2. `wetnessPotential` should increase with:
   - recent water contact
   - intertidal range
   - flood retreat

3. `turbulence` should increase with:
   - high velocity gradient
   - obstacle collisions
   - shallow fast flow
   - falling water

### Deliverables

- extraction API consumed by mesher and shaders
- stable section or chunk-level cache
- validation scenes for shore transitions and underwater continuity

### Exit Criteria

The render path no longer relies on weak inference from UV motion alone.

## Phase 5 - Surface Geometry for AAA Water

### Goal

Build geometry that respects hydrology categories and visual situations.

### Geometry Classes

The system should not use one identical geometry treatment for every case. Split at minimum into:

1. open surface
2. shallow shore band
3. waterfall or drop edge
4. wall-contact side surface
5. cave or enclosed-water seam

### Tasks

1. Keep simulation voxels as truth.
2. Generate dedicated water geometry from extracted surface state.
3. Support edge stitching across section boundaries.
4. Emit seams intentionally rather than as repair artifacts.
5. Add optional macro surface undulation only where body type allows it.

### Exit Criteria

The mesh stops behaving like a corrected terrain cap and starts behaving like a water surface system.

## Phase 6 - AAA Water Shading

### Goal

Upgrade water shading from a single effect stack into a layered optical model.

### Required Shader Components

1. Depth-based absorption
   - Beer-Lambert style attenuation using depth and color coefficients

2. Pseudo-volumetric scattering
   - driven by turbidity, sediment, and microbubble density

3. Stable Fresnel model
   - with underwater-safe clamping where needed

4. Refraction pipeline
   - based on depth, roughness, normal field, and thickness approximation

5. Reflection stack
   - planar if available
   - SSR if feasible
   - sky or environment fallback

6. Multi-band wave detail
   - macro shape
   - medium directional structure
   - micro normal detail

7. Foam shading as a dedicated layer
   - thickness-aware
   - breakup-driven
   - depth-sensitive
   - not a flat white overlay

### Exit Criteria

Water reads correctly from above, at grazing angles, and at shallow coastal transitions.

## Phase 7 - AAA Coastline System

### Goal

Make shorelines look like active interaction zones, not binary borders.

### Required Features

1. Wet band with hysteresis
   - gets wet quickly
   - dries slowly

2. Shore foam
   - depends on wave energy, local depth, slope, and retreat/advance

3. Coastal sediment response
   - more turbid near shore and at river mouths

4. Non-uniform contact detail
   - noise advected by flow
   - breakup by terrain slope and roughness

5. Local darkening and contact response where water touches terrain

### Exit Criteria

The water-terrain boundary becomes readable as a dynamic system.

## Phase 8 - Underwater Volume

### Goal

Use a dedicated underwater treatment instead of relying on the surface shader to fake all underwater behavior.

### Required Features

1. Depth fog
2. color shift by water class and turbidity
3. contrast loss over distance
4. suspended particles or microbubbles in turbulent zones
5. caustics in shallow regions
6. stable air-water boundary when looking upward
7. controlled distortion based on thickness and normal field

### Exit Criteria

The underwater view remains stable and legible near the surface, in shallow water, and at depth.

## Phase 9 - Wet Terrain Coupling

### Goal

Let the terrain retain evidence of recent water contact.

### Terrain State Model

Recommended states:

- `dry`
- `damp`
- `wet`
- `saturated`

Suggested inputs:

- time since last water contact
- material type
- sun exposure
- slope
- proximity to active water

### Visual Effects

- darker albedo
- lower roughness where appropriate
- stronger specular response
- mud formation for selected materials later

### Exit Criteria

Rising and falling water leaves visible temporal evidence on terrain.

## Phase 10 - Erosion and Deposition

### Goal

Add geomorphology only after the flow model and visual pipeline are stable.

### Scope

This phase should be low-frequency and partially decoupled from the real-time flow tick.

### Suggested Model

Transport capacity should depend on:

- velocity
- slope
- turbulence or local energy
- material resistance

Minimal rule set:

1. if sediment load is below transport capacity, erode
2. if sediment load is above transport capacity, deposit
3. apply thresholds per material

### Exit Criteria

Rivers and coastlines can evolve over time without destroying runtime stability.

## Validation Matrix

Every major phase should be validated against scenario tests.

Mandatory scenarios:

1. Well fill test
2. River diversion test
3. Dam break test
4. Cave flooding test
5. Waterfall stability test
6. Coastal shallows visual test
7. Underwater near-surface test
8. Wet terrain persistence test

Metrics to track:

- fps impact
- active hydrology cells per tick
- mesh build cost
- material plugin cost
- visible oscillation rate
- surface continuity failures

## Recommended Implementation Order

This is the order with the best risk-to-impact ratio.

1. Phase 0: audit and benchmarks
2. Phase 1: explicit hydrology state model
3. Phase 2: solver refactor with active-region scheduling
4. Phase 3: water body graph
5. Phase 4: extraction interface
6. Phase 5: dedicated geometry classes
7. Phase 6: AAA surface shading
8. Phase 7: coastline system
9. Phase 8: underwater volume
10. Phase 9: wet terrain coupling
11. Phase 10: erosion and deposition

## First Sprint Recommendation

The first serious sprint should not start with more shader experimentation. It should start with simulation hardening and interface quality.

Recommended sprint content:

1. build hydrology benchmark scenes
2. measure the current solver and document failures
3. define explicit hydrology state interfaces
4. refactor the solver to two-buffer active-region updates
5. expose `surfaceHeight`, `depth`, `flowDir`, `flowSpeed`, `foamPotential`, and `wetnessPotential`

This is the shortest path to both physically credible water and higher-quality rendering.

## Major Risks

1. trying to solve sea, river, lake, waterfall, and cave water with one identical mesh/material path
2. inferring foam and coast behavior only from UV animation or normal noise
3. keeping all physical semantics trapped inside `level` and `levelState`
4. using in-place solver writes instead of buffered updates
5. coupling Babylon water visuals directly to raw voxel state
6. adding erosion before flow stability is proven

## Success Criteria

The project can be considered successful when all of the following are true:

1. excavating or opening terrain causes credible water response
2. connected bodies rebalance without obvious artifacts
3. coastlines, shallow water, and underwater views are visually stable
4. water style changes correctly by context: sea, lake, river, cave, flood
5. the render path consumes structured state from hydrology instead of inventing it in shaders
