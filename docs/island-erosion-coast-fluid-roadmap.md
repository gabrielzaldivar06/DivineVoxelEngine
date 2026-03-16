# Island Erosion, Realistic Coasts, and Volumetric Fluids Roadmap

## Status

- Proposed
- Date: 2026-03-15

## Objective

Define a three-layer implementation plan for the `island` benchmark that builds progressively on the current Vlox architecture:

1. Hydraulic erosion inside world generation
2. More realistic coastlines using generator shaping plus shader features that already exist
3. Volumetric fluids as a new simulation/task pipeline

The key architectural advantage is already present: Surface Nets consumes voxel `level` data directly. Any system that modifies `level` values changes the rendered organic geometry automatically without replacing the mesher.

## Executive Summary

The natural order is `Layer 1 -> Layer 2 -> Layer 3`.

- Layer 1 is the cheapest and safest. It stays inside the island generator path and does not require new threads, renderer APIs, or task registration.
- Layer 2 is mostly generator tuning plus wiring values into shader logic that already exists in the Babylon PBR stack. The repo already contains shore wetness and foam logic in the dissolution plugin.
- Layer 3 is the only layer that requires new engine architecture. It needs a dedicated world-simulation task, a fluid simulator, rebuild triggers, and scheduling rules.

## Why This Fits The Current Architecture

### Existing generator structure

The `island` benchmark already centralizes terrain shaping in [demos/Vlox/src/Contexts/Generator/Types/Island.ts](demos/Vlox/src/Contexts/Generator/Types/Island.ts).

- `getRadius(x, z)` controls shoreline silhouette.
- `getTerrainHeight(x, z)` already blends seabed, beach band, and inland mass.
- `getIslandDensity(x, y, z)` produces the signed field consumed by Surface Nets.
- `bodyFieldToLevel(bodyField)` converts density to voxel `level`, which is exactly the hook all three layers should exploit.

### Existing task/thread structure

The current world task model is split between generator and mesher pools.

- Task ids are declared in [packages/vlox/src/Tasks/TasksIds.ts](packages/vlox/src/Tasks/TasksIds.ts).
- World generation tasks are registered in [packages/vlox/src/Tasks/WorldGeneration/InitTasks.ts](packages/vlox/src/Tasks/WorldGeneration/InitTasks.ts).
- Generator-facing dispatch lives in [packages/vlox/src/Tools/Tasks/TasksTool.ts](packages/vlox/src/Tools/Tasks/TasksTool.ts).
- World threads currently expose `meshers`, `generators`, `parent`, and `nexus` in [packages/vlox/src/Contexts/World/WorldThreads.ts](packages/vlox/src/Contexts/World/WorldThreads.ts).

Today there is no dedicated `SimulateFluid` task. That is why layer 3 must be treated as a real engine feature, not as a small generator tweak.

### Existing shader support already in repo

The Babylon PBR path already has partial shore support in [packages/vlox-babylon/src/Matereials/PBR/DVEDissolutionPlugin.ts](packages/vlox-babylon/src/Matereials/PBR/DVEDissolutionPlugin.ts).

Already present:

- `dve_seaLevel` uniform binding
- wet sand darkening near sea level
- foam ring at the shoreline
- shore gloss for sand near water

That means Layer 2 should reuse and formalize these hooks rather than invent another shoreline shading system.

## Design Principles

- Simulation changes should modify voxel state first, not mesh output directly.
- Generator-only improvements should land before new engine systems.
- Surface Nets remains the geometry consumer, not the logic owner.
- New tasks are introduced only when the feature cannot live inside generation or decoration.
- Every layer must preserve rollback: disable a feature flag and return to current behavior.
- Deliverables must be benchmarked specifically on the `island` scene.

## Layer Stack

## Layer 1 - Hydraulic Erosion

### Goal

Add visible hydraulic erosion to the island using only generator-time logic. This produces more believable slopes, beach transitions, and sediment pockets before any runtime fluid simulation exists.

### Core idea

After painting the terrain mass in `Island.generate()`, run a small hydraulic erosion simulator over the sector or an expanded local working set. The simulator does not place meshes. It only adjusts voxel `level` values for surface solids before Surface Nets builds geometry.

### Proposed files

- New: `demos/Vlox/src/Contexts/Generator/Types/HydraulicErosion.ts`
- Update: [demos/Vlox/src/Contexts/Generator/Types/Island.ts](demos/Vlox/src/Contexts/Generator/Types/Island.ts)

### Responsibilities

`HydraulicErosion.ts`:

- own the particle or droplet simulation loop
- sample terrain gradient using `getIslandDensity()` or a cached height field
- track carried sediment
- erode exposed voxels by reducing their local `level`
- deposit sediment in lower-energy cells by increasing `level` or shifting top material choice

`Island.ts`:

- build base island as it does now
- assemble erosion input buffers after terrain fill
- run `N` erosion iterations per generated sector
- re-apply final `level` values before generation completes

### Recommended implementation shape

1. Build a temporary height/density cache for the sector plus one-cell border.
2. Spawn a bounded number of droplets per sector.
3. Each droplet:
   - samples downhill direction from density or height delta
   - moves along the gradient
   - picks up sediment on steeper exposed faces
   - loses sediment when velocity decreases or basin slope flattens
4. Convert erosion/deposition totals into voxel `level` deltas.
5. Clamp results so no voxel leaves valid Surface Nets input range.

### Why this layer is safe

- No changes to thread topology
- No task registration changes
- No renderer dependency
- No new material contracts
- Direct visible payoff in Surface Nets because the mesher already consumes `level`

### Deliverables

- `HydraulicErosion.ts` prototype running inside the island generator
- tunable constants for droplet count, sediment capacity, erosion rate, deposition rate
- visible smoothing and small-channel breakup on island slopes
- screenshot baseline before/after on `terrain-scene=island`

### Acceptance criteria

- Coastline and slopes look less binary than current output
- No generator crashes or invalid level writes
- No regressions in tree placement and inland decoration
- Generation time increase stays bounded and measurable

## Layer 2 - Realistic Coasts

### Goal

Convert the island shoreline from a simple beach ring into a more believable coastal band with wet sand, foam, irregular edge breakup, and a visible underwater talus.

### Scope split

Layer 2 is half generator, half shader wiring.

#### Generator side

Update [demos/Vlox/src/Contexts/Generator/Types/Island.ts](demos/Vlox/src/Contexts/Generator/Types/Island.ts) to make the coast itself more interesting before shading:

- widen the coastal decision band around `WATER_LEVEL`
- vary shoreline erosion with temporal or seeded noise
- create an irregular beach edge instead of a uniform ring
- extend underwater density below sea level to form a smoother submerged slope
- bias sand and dirt placement according to `shoreDistance`, slope, and erosion output

#### Shader side

Formalize the shoreline look using the existing logic in [packages/vlox-babylon/src/Matereials/PBR/DVEDissolutionPlugin.ts](packages/vlox-babylon/src/Matereials/PBR/DVEDissolutionPlugin.ts):

- drive `dve_seaLevel` explicitly for the island benchmark
- confirm shoreline darkening only applies where intended
- tune foam width and gloss to match the new beach profile
- optionally expose a small set of terrain settings for shoreline art direction

### Concrete opportunities already visible in repo

The shader already contains:

- shore proximity from `vPositionW.y` against `dve_seaLevel`
- wet sand darkening under `DVE_FAMILY_SAND`
- a foam line near the water transition
- glossy shoreline microSurface

So the required work is not "invent shoreline shading". The work is:

1. make the island geometry produce a better coast band
2. feed the correct sea-level value consistently
3. calibrate the existing shader math against the new geometry

### Proposed generator updates

#### 2.1 Shore band rewrite

Replace the current mostly radial beach logic with a richer coastal classifier:

- `deepOcean`
- `submergedSlope`
- `waveImpactBand`
- `wetBeach`
- `dryBeach`
- `inlandShelf`

These states can still be derived from the same primitives already present:

- `shoreDistance`
- `terrainH`
- `WATER_LEVEL`
- slope from local height samples
- noise terms already seeded in `Island`

#### 2.2 Underwater slope

Extend `getTerrainHeight()` and `getOceanFloorHeight()` so the seabed under the coastline reads like a real shelf rather than an abrupt base support. This is important because Surface Nets will show that slope through the water.

#### 2.3 Irregular edge erosion

Use erosion output and additional noise to notch or soften the shoreline so the island border is not a perfect smooth ring. This should be constrained to the outer coastal band and should not destabilize the whole island silhouette.

### Deliverables

- revised coast classifier in `Island.ts`
- explicit benchmark config for sea level alignment
- tuned shoreline wet sand and foam behavior
- underwater slope visible through the water surface
- side-by-side screenshots for `island` and `sunlit-beach`

### Acceptance criteria

- Beach edge no longer reads as a fixed-width procedural ring
- Sand near the waterline visibly darkens and glints
- Foam reads as a shoreline accent, not as a flat white stripe everywhere
- Underwater slope is legible through the liquid surface

## Layer 3 - Volumetric Fluids

### Goal

Introduce a true world-simulation system for pressure-based, non-cubic fluids that modify voxel water levels over time and rebuild only when needed.

### Why this is a separate layer

This cannot stay in generator code because it is runtime stateful simulation. The current task system exposes generation, paint, erase, sun, and propagation, but not fluid simulation. This layer requires a new task family and a world-side system to own updates.

### Proposed files

- New: `packages/vlox/src/WorldSimulation/Fluids/FluidSimulator.ts`
- New: `packages/vlox/src/Tasks/Simulation/Fluid/SimulateFluid.ts`
- New or update: `packages/vlox/src/Tasks/Simulation/InitTasks.ts`
- Update: [packages/vlox/src/Tasks/TasksIds.ts](packages/vlox/src/Tasks/TasksIds.ts)
- Update: [packages/vlox/src/Tools/Tasks/TasksTool.ts](packages/vlox/src/Tools/Tasks/TasksTool.ts)
- Update: world-thread init wiring where simulation tasks are registered
- Optional later: targeted liquid meshing refinements if variable-level columns need dedicated handling

### Architectural model

The correct ownership is the world side, not the generator side:

- generator creates initial fluid bodies
- world simulation updates pressure and levels
- mesher consumes resulting voxel levels
- renderer remains mostly unchanged except for polish

### Minimal viable simulation

Represent each water voxel with a scalar level or pressure value in `[0..15]`.

Per simulation step:

1. read current fluid level
2. inspect six cardinal neighbors
3. compute allowed flow using gravity, pressure difference, and occupancy
4. move mass to neighbors
5. mark touched sections dirty
6. rebuild only affected sections/sectors

### Why Surface Nets helps here

If vertical fluid columns use different `level` values through depth, Surface Nets can turn those scalar changes into sloped water surfaces and more organic fills, instead of requiring a totally new liquid mesher from scratch. That is the leverage point that makes this plan viable.

### New task system requirements

#### Task id

Add a new task id, for example:

- `SimulateFluid`

#### Registration

Register it in the same style as other engine tasks, but under simulation/world ownership rather than world generation.

#### Tooling exposure

Extend `TaskTool.simulation` so the runtime can enqueue fluid simulation requests just as it does for generation and build requests.

### Dirty-region strategy

Do not rebuild everything every tick.

- accumulate modified voxel positions
- resolve touched sections
- enqueue `BuildSection` only for sections whose fluid state changed materially
- throttle repeated updates when pressure oscillates without visible change

### Deliverables

- new fluid simulation task id and registration path
- first world-owned fluid simulator with scalar levels
- dirty-section rebuild routing
- benchmark scene or debug toggle for fluid stepping
- performance baseline on island and one cavity/crack test scene

### Acceptance criteria

- water redistributes over time instead of remaining purely static
- only changed sections rebuild
- runtime remains stable under repeated updates
- fluid levels remain valid and do not corrupt solid voxel data

## Cross-Layer Dependencies

### Layer 1 -> Layer 2

Hydraulic erosion should feed the coast classifier.

- erosion output changes slope and sediment
- coastline pass reads those values to place sand, wet beach, and shelf transitions
- shader then amplifies the visual read with wetness and foam

### Layer 2 -> Layer 3

Coastline shading should become the fallback or base look for runtime fluids.

- `dve_seaLevel` support becomes a generalized shoreline control
- foam logic can later evolve from height-proxy to true water-intersection or fluid-state-aware logic
- the beach material treatment remains valid even when water becomes dynamic

### Shared invariants

- voxel `level` is the core geometry contract
- Surface Nets remains the geometry consumer for all three layers
- no layer should hard-code mesh patches that bypass voxel state as source of truth

## Sprint Plan

## Sprint 0 - Alignment and Instrumentation

### Goals

- freeze target files and ownership
- capture island benchmark screenshots and timing baseline
- expose sea level as benchmark config if not already centralized

### Deliverables

- baseline measurements
- list of toggles/constants for island tuning
- explicit owners for generator, shader, and simulation work

## Sprint 1 - Hydraulic Erosion Prototype

### Goals

- implement `HydraulicErosion.ts`
- run it from `Island.generate()` after base terrain fill
- convert erosion output to voxel `level` deltas

### Deliverables

- first erosion pass visible in Surface Nets
- tunable iteration count and rates
- before/after captures and notes

## Sprint 2 - Productionize Erosion

### Goals

- stabilize erosion rules
- keep beaches readable
- prevent interior collapse or over-eroded ridges

### Deliverables

- tuned erosion constants
- regression notes for generation time
- documentation of failure cases and clamps

## Sprint 3 - Realistic Coast Generator Pass

### Goals

- rewrite coastal classification in `Island.ts`
- shape underwater slope and beach irregularity
- align generator sea level with shader sea level

### Deliverables

- new coast band states
- improved shoreline silhouette
- underwater shelf visible in benchmark

## Sprint 4 - Shore Shader Calibration

### Goals

- tune wet sand darkening, foam width, gloss, and thresholds
- validate both `island` and `sunlit-beach`
- optionally expose shoreline tuning settings in terrain config

### Deliverables

- art-tuned shoreline pass
- documented parameter defaults
- screenshots under multiple camera angles

## Sprint 5 - Fluid Task Skeleton

### Goals

- add `SimulateFluid` task id
- register simulation task
- extend task tool surface to enqueue fluid work

### Deliverables

- task plumbing merged
- no-op or debug simulator callable from runtime

## Sprint 6 - Volumetric Fluid MVP

### Goals

- implement scalar fluid pressure/level propagation
- mark dirty sections and rebuild selectively
- validate that runtime fluid state stays consistent

### Deliverables

- first runtime fluid simulation
- performance notes
- stress test on water-filled cavities and island coastline

## Sprint 7 - Fluid/Coast Integration

### Goals

- connect dynamic fluid levels to shoreline visuals
- verify beach response, foam read, and underwater transitions
- decide whether additional liquid-specific meshing polish is needed

### Deliverables

- integrated demo scenario
- remaining issue list
- go/no-go decision for further fluid rendering work

## Risks And Mitigations

| Risk | Layer | Impact | Mitigation |
|------|-------|--------|------------|
| Generator-time erosion becomes too expensive | 1 | Medium | Cache heights, cap droplets, keep local working sets |
| Shoreline becomes noisy and unreadable | 2 | Medium | Separate macro silhouette noise from micro erosion noise |
| Shader foam reads fake because it is sea-level based, not intersection based | 2 | Low/Medium | Accept as milestone behavior; later upgrade to depth/intersection-aware foam |
| Runtime fluid oscillation causes rebuild thrash | 3 | High | Dirty-thresholding, rebuild debounce, per-section change masks |
| Fluid state conflicts with existing liquid assumptions | 3 | High | Start with isolated scenes and feature flags before broad rollout |

## Feature Flags

Recommended flags for staged rollout:

- `terrain.hydraulicErosion`
- `terrain.realisticCoasts`
- `terrain.shorelineFoam`
- `terrain.fluidSimulation`

Optional tuning values:

- `terrain.seaLevel`
- `terrain.erosionIterations`
- `terrain.erosionStrength`
- `terrain.shoreFoamWidth`
- `terrain.fluidTickRate`
- `terrain.fluidRebuildThreshold`

## Work Breakdown By File

### Generator-owned

- [demos/Vlox/src/Contexts/Generator/Types/Island.ts](demos/Vlox/src/Contexts/Generator/Types/Island.ts)
- new `HydraulicErosion.ts`

### Existing shader-owned

- [packages/vlox-babylon/src/Matereials/PBR/DVEDissolutionPlugin.ts](packages/vlox-babylon/src/Matereials/PBR/DVEDissolutionPlugin.ts)

### Engine/task-owned

- [packages/vlox/src/Tasks/TasksIds.ts](packages/vlox/src/Tasks/TasksIds.ts)
- [packages/vlox/src/Tasks/WorldGeneration/InitTasks.ts](packages/vlox/src/Tasks/WorldGeneration/InitTasks.ts)
- [packages/vlox/src/Tools/Tasks/TasksTool.ts](packages/vlox/src/Tools/Tasks/TasksTool.ts)
- [packages/vlox/src/Contexts/World/WorldThreads.ts](packages/vlox/src/Contexts/World/WorldThreads.ts)
- new simulation fluid files under `packages/vlox/src/Tasks` and `packages/vlox/src/WorldSimulation`

## Recommended Implementation Order

1. Land Layer 1 fully before touching runtime tasks.
2. Use Layer 2 to improve the benchmark visually with minimal engine risk.
3. Add Layer 3 only after the island benchmark becomes a stable visual target.
4. Do not mix runtime fluid simulation and shoreline art tuning in the same sprint.

## Definition Of Done

The roadmap is complete when:

- island generation shows erosion-driven terrain variation
- shorelines read as wet, irregular, and intentionally shaped
- the repo has a world-owned fluid task capable of updating liquid levels over time
- all three layers continue to use voxel `level` as the geometry contract consumed by Surface Nets