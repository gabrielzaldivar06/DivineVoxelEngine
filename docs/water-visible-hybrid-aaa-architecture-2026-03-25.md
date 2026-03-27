# Water Visible Hybrid AAA Architecture 2026-03-25

## Status

- Active
- Date: 2026-03-25
- Replaces as active visible-water architecture:
  - `docs/hydrology-aaa-master-plan.md`
  - `docs/water-aaa-architectural-replan-2026-03-24.md`
  - `docs/water-aaa-sprint-plan-2026-03-24.md`

## Directive

The visible water base must no longer evolve from any architecture that preserves the readability of a column grid, tiled water heightfield, or seam-repair mesh as the final on-screen truth.

The project now targets an AAA hybrid visible-water stack built around:

1. continuous patch mesh for large visible water masses
2. advanced shader and material composition for open-water scale and coherence
3. local GPU fluid simulation for impacts, splashes, shore disturbance, and deformer energy
4. SSFR as the visible surface base for local fluid presentation
5. MLS-MPM preferred when WebGPU is available, with PBF retained as the compatibility fallback when GPU startup fails or WebGPU is unavailable

## Non-Negotiable Kill Rules

The following must not remain part of the active visible-water roadmap:

1. any plan that accepts a visibly cuadriculada water surface as an intermediate destination
2. monolithic `WaterSurfaceMesher` ownership as the final visible architecture
3. seam geometry as the main continuity answer for waterfalls, shore bands, or wall contact
4. relying on shader camouflage to hide structural grid artifacts instead of replacing the visible base
5. treating the old per-column surface as the long-term visible representation for large bodies of water

## Target Architecture

The architecture is split into four visible-water layers.

## Layer A — Editable World Hydrology Truth

This remains the gameplay-authoritative world simulation.

Responsibilities:

1. editable voxel/column hydrology state
2. sources, sinks, connectivity, drainage, and water-body identity
3. coarse mass conservation and redistribution
4. active-region scheduling and compatibility with the current world model

This layer is not the final visible surface.

## Layer B — Water Visual State Extraction

This layer converts world hydrology into a render contract that is no longer tied to the visible grid.

Required outputs:

1. water-body identity and type
2. shoreline guidance and contact classification
3. patch continuity and patch ownership
4. depth, thickness, turbidity, and foam class semantics
5. local disturbance injection fields
6. large-mass patch seeds for anti-periodicity and wave steering

This layer may still sample columns internally, but it must not expose those columns as the final visible structure.

## Layer C — Continuous Patch Mesh For Large Masses

This is the new large-body visible base.

Responsibilities:

1. represent oceans, lakes, broad rivers, and calm basins as continuous water patches
2. preserve continuity across section boundaries without visible cell ownership
3. carry large-scale wave steering, calmness zones, and patch-level direction fields
4. provide stable geometry for advanced reflection, refraction, and broad-surface shading

Rules:

1. patch topology must not read as a voxel grid during normal gameplay distances
2. patch ownership must be water-body oriented, not column-tile oriented
3. open-water coherence has higher priority than preserving old mesher assumptions

## Layer D — GPU Local Fluid Presentation

This is the new local high-energy visible layer.

Responsibilities:

1. impacts
2. local splashes
3. waterfall landings
4. actor or object disturbance
5. shoreline break energy
6. deformation where local fluid motion must exceed what the patch mesh can present alone

### Solver Decision

The visible local-fluid layer should prefer MLS-MPM when the runtime can acquire WebGPU, and should fall back to PBF when it cannot.

Reasons:

1. MLS-MPM now provides the richer event-driven particle transport path when the browser supports WebGPU
2. it still fits the same particle-to-surface SSFR reconstruction path already planned for visible local fluid events
3. PBF remains the lower-risk compatibility fallback and preserves the same bridge contract
4. both runtimes can coexist against the same editable world hydrology truth and hybrid bridge transport

PBF remains the reserved fallback path when the project cannot acquire a stable WebGPU device or when GPU startup fails in a target environment.

## Layer E — SSFR Surface Reconstruction

SSFR becomes the new visible-surface reconstruction path for local GPU fluid events.

Responsibilities:

1. screen-space thickness accumulation
2. smooth surface reconstruction from local fluid particles
3. specular and refractive coherence under fast local motion
4. blending with the continuous patch mesh base without visible seams

Rules:

1. SSFR is not an optional polish effect; it is the visible reconstruction base for local GPU fluids
2. local fluid energy must not collapse back into billboard or foam-only hacks as the long-term solution

## Composition Model

The final visible water stack composes as follows:

1. continuous patch mesh provides the stable large-mass base (Layer C)
2. SSFR local-fluid layer adds local high-frequency motion and event-driven deformation (Layer E)
3. advanced water shader uses **energy-conserving spatial blend weights** to compose both layers into a single coherent surface — `dveGetPatchBaseWeight` and `dveGetSSFREventWeight` determine per-fragment layer presence, normalized by `dveGetCompositionBlend` so combined influence never exceeds 1.0
4. **foam ownership is split**: body-scale foam (coastal, crest, intersection) is owned by the patch layer; event-scale foam (impact, drop, local-fluid pressure) is owned by the SSFR layer; unified foam is `max(body, event) + soft overlap`
5. **depth/refraction handoff**: SSFR thickness modulates refraction on top of the patch base instead of replacing it
6. **normal composition**: energy-weighted blending where SSFR normals carry more influence as local-fluid thickness rises, but never completely override the patch base normal
7. shoreline wetness and contact shading are derived from explicit fields, not from guessing off the old grid

## Transitional Rule

The current clipmap bridge, flow textures, pressure textures, interaction atlases, and Voronoi foam work are transitional infrastructure, not the final base architecture.

They remain valid only insofar as they help bootstrap:

1. patch ownership
2. large-mass continuity
3. local GPU disturbance injection
4. the later SSFR composition path

They must not be used to justify keeping the old visible grid as the main presentation base.

## Required Module Direction

Recommended new or re-scoped ownership:

1. `WaterPatchMeshSystem`
2. `WaterPatchComposer`
3. `WaterLargeBodyFieldBuilder`
4. `WaterLocalFluidSystem`
5. `WaterSSFRRenderer`
6. `WaterPatchSSFRComposer`
7. `WaterShoreInteractionEmitter`
8. `WaterWetnessFieldBuilder`

## Acceptance Criteria

The new architecture is only successful when all of the following are true:

1. large bodies of water no longer read as a tiled or column-owned surface
2. long camera travel does not reveal a repeating patch-grid structure
3. local splashes and disturbances are generated by a GPU local-fluid path, not only by shader masks
4. waterfall landing and shoreline impact zones can inject real local fluid energy
5. the visible surface for local events is reconstructed through SSFR, not just faked with foam and normals
6. no active roadmap document still frames the old grid-shaped visible water as the target to preserve

## Strategic Conclusion

The new ambitious path is not:

1. smarter seams
2. softer grid artifacts
3. more complex camouflage on top of a visible tiled base

The new ambitious path is:

1. continuous patch mesh for large masses
2. local GPU fluid simulation
3. GPU local fluid plus SSFR as visible reconstruction
4. advanced unified shader on top of that structure

## Official Alignment Update 2026-03-25

Current code alignment must be interpreted as follows:

1. Layer A and Layer B are partially established and already produce explicit patch-level contracts
2. the Babylon hybrid bridge is valid as transitional infrastructure and may keep evolving only if it helps bootstrap the patch-mesh and SSFR path
3. the current large-body visible presentation is still not aligned with the target architecture while `WaterSurfaceMesher` remains the primary visible generator for broad water masses

The most important near-term rule is:

1. do not spend the next sprint making the old visible water grid more decorative
2. spend the next sprint creating the first real bypass path away from `WaterSurfaceMesher` for large masses

## Official Next Sprint Priorities

These are now the official implementation priorities for the next sprint:

1. `WaterPatchMeshSystem` as the first real large-mass visible bypass
2. `WaterLargeBodyFieldBuilder` as a dedicated extraction layer for large-mass coherence, separate from the legacy mesher path
3. `LargeWaterVisibleMode` or equivalent feature gate so validation scenes can switch between legacy and new large-mass presentation paths without destabilizing the rest of the runtime