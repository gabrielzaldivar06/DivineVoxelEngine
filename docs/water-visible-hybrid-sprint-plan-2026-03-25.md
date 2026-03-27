# Water Visible Hybrid Sprint Plan 2026-03-25

## Status

- Active
- Date: 2026-03-25
- Depends on: `docs/water-visible-hybrid-aaa-architecture-2026-03-25.md`

## Goal

Replace the old visible-water execution order with a plan that explicitly drives toward:

1. continuous patch mesh for large visible masses
2. local GPU fluid simulation
3. PBF-first plus SSFR as the new visible surface base
4. elimination of references that preserve a visibly cuadriculada water presentation

## Delivery Rules

Every sprint must satisfy all of the following:

1. produce runtime code, not only notes
2. include at least one validation scene or capture note
3. state what old-grid dependency was removed or weakened
4. avoid presenting shader camouflage as the main success metric

## Sprint 0 — Deprecation And Baseline Reset

### Objective

Freeze the visual baseline while formally deprecating the old visible-grid roadmap.

### Deliverables

1. updated active architecture docs
2. superseded notices in old water-plan docs
3. validation scenes for:
   - open sea sheet
   - wide lake
   - broad river bend
   - shoreline break zone
   - waterfall landing
4. failure checklist for:
   - visible cuadricula
   - patch repetition
   - seam-owned falls
   - foam-only fake disturbance

### Exit Criteria

The repo has one active visible-water roadmap and it no longer treats the old grid-shaped presentation as acceptable.

## Sprint 1 — Patch Mesh Contracts

### Objective

Define the contracts required for continuous large-body patch ownership.

### Deliverables

1. patch-level render-state contracts for large masses
2. water-body driven patch ownership
3. wave steering and anti-periodicity seeds per patch
4. extraction fields that do not expose the old visible grid as final ownership

### Exit Criteria

Large visible masses can be reasoned about as patches and bodies, not as visible columns.

## Sprint 2 — Continuous Patch Mesh Base

### Objective

Introduce the continuous patch mesh as the new large-mass visible base.

### Official Priority Update 2026-03-25

Sprint 2 is now officially sequenced as:

1. create `WaterLargeBodyFieldBuilder` so the new path reads dedicated large-mass coherence data rather than inferring everything from the legacy visible surface path
2. create the first `WaterPatchMeshSystem` path for broad `openSurface` style water masses
3. add `LargeWaterVisibleMode` or an equivalent gate so target scenes can explicitly bypass the legacy large-mass path during validation

### Implementation Update 2026-03-25

The sprint now has an initial runtime split in code:

1. `WaterLargeBodyFieldBuilder` already feeds a dedicated large-mass coherence signal into extraction and transport
2. `largeWaterVisibleMode` now gates whether broad `openSurface` masses use the new patch-driven preview route or stay fully legacy
3. broad `openSurface` patches can now be routed through `WaterPatchMeshSystem` selection while `shoreBand`, `channelRibbon`, `wallContact`, and `dropEdge` remain on the legacy path
4. small or non-eligible `openSurface` areas still fall back to the legacy path so validation can isolate large-mass routing changes without destabilizing shoreline behavior
5. the `patch-preview` path now applies a dedicated stitch context at section boundaries so padded neighbor samples are compatibility-filtered and use a stable open-surface profile/direction instead of blindly mixing adjacent-section patch profiles
6. large open-surface patches now also carry a world-derived `continuitySignature`, giving the stitching path a stable cross-section identity stronger than section-local `patchId` values
7. `WaterContinuousPatchMesher` now owns large-mass top-surface topology emission for `continuous-patch` mode instead of routing that ownership through the monolithic subset emitter in `WaterSurfaceMesher`
8. continuous-patch cell preparation and continuous seam emission were moved into `WaterContinuousPatchMesher`, so the large-mass bypass no longer depends on `prepareWaterCellRenderData(...)` or `emitVisibleWaterSeams(...)`
9. `WaterSurfaceRuntimeComposer` now owns the visible-mode split, reducing the need to keep expanding large-mass routing logic inside `WaterSurfaceMesher`

### Legacy Dependency Removed 2026-03-25

The most important legacy dependency removed during Sprint 2 closeout is:

1. large-mass continuous rendering no longer depends on legacy cell preparation or legacy seam emission owned by `WaterSurfaceMesher`

What still remains intentionally legacy at this stage:

1. small open-surface fallback coverage
2. shoreline, channel, wall-contact, and drop-edge production paths

Why this matters:

1. the large-mass route can now evolve toward AAA without every geometry change re-entering the old visible-grid ownership model

### Visual Validation Note 2026-03-25

Embedded-browser validation was run against `Sunlit Beach` after waiting for the scene to settle (`Warmup: ready`, `Stable: yes`).

Observed result:

1. the original benchmark camera did not provide a useful water read, so the validation framing was corrected in code
2. with the corrected high shoreline framing, the scene still shows a strongly readable striped/grid-owned water surface over the broad beach mass
3. this means Sprint 2 remains only partially aligned with the AAA target: the new bypass and stitching work are real, but Layer C still fails the core visual acceptance rule for large masses

Immediate consequence:

1. do not interpret the current `patch-preview` path as a visual success yet
2. use the corrected `Sunlit Beach` framing as the baseline scene for future large-mass validation until `WaterPatchMeshSystem` stops reading as a tiled surface

### Deliverables

1. initial `WaterPatchMeshSystem`
2. patch stitching across section boundaries
3. body-scale continuity for oceans, lakes, and wide rivers
4. compatibility path so old water mesh can be bypassed for targeted validation scenes
5. dedicated `WaterLargeBodyFieldBuilder` outputs feeding patch ownership, calmness, and anti-periodic steering for large masses

### Exit Criteria

Large visible masses no longer read as a tiled water heightfield in the target scenes.

## Sprint 3 — Advanced Large-Mass Shader Integration

### Objective

Bind the patch mesh to a shader path that is explicitly designed for large bodies.

### Kickoff Update 2026-03-25

Sprint 3 now starts from a stricter baseline than the one originally written:

1. the continuous large-mass mesh path is real and no longer delegates top emission, cell preparation, or continuous seams back into the legacy mesher
2. the next blocker is shader coherence across broad travel, not another round of legacy seam heuristics
3. the first implementation cut in Sprint 3 should consume the existing large-body coherence signal already carried through extraction and the Babylon hybrid bridge, but only for body-scale steering and anti-periodicity, not as a return to visually dominant clipmap modulation

### Implementation Update 2026-03-25

The sprint now has an initial shader-side integration step:

1. the water material reads the existing large-mass coherence signal from the hybrid base mask to derive a low-frequency open-water body signal
2. that signal now biases resolved large-mass flow steering, macro variation stability, anti-periodic detail UVs, and long-travel highlight coherence on broad open water
3. this weakens a remaining legacy dependency where broad-water shading still relied too heavily on world-position pattern warp alone
4. `DVEWaterMaterialPlugin` now suppresses open-water pattern warp as the large-body signal rises instead of letting positional warp remain the dominant coherence source
5. the same large-body signal now feeds gloss and normal detail reconstruction so long camera travel does not fall back to purely positional shimmer logic
6. `DVEWaterHybridBridge` now exposes `patchFlow` explicitly through the dynamic mask alpha channel instead of keeping that signal trapped only inside bridge-side packing
7. the shader now consumes that explicit patch-flow signal for steering strength, anti-periodic detail advection, and broad-water direction coherence

### Legacy Dependency Removed 2026-03-25

The first shader-side legacy dependency removed during Sprint 3 is:

1. broad open-water coherence no longer depends only on position-derived macro warp and local shimmer patterns to look non-repetitive
2. broad-water steering no longer depends only on inferred clip-flow response when an explicit patch-level flow contract is already available

Why this matters:

1. the shader now consumes body-scale coherence already produced by Layer B instead of asking legacy spatial noise to fake large-mass continuity
2. patch-aware steering is now backed by an explicit transported signal, which is closer to the intended patch-owned material contract

### Deliverables

1. patch-aware wave direction steering
2. patch-scale anti-periodic detail
3. stable long-travel highlight coherence
4. advanced absorption/reflection/refraction tuned for large mass presentation

### Exit Criteria

Open-water travel no longer reveals the old repeating grid signature.

## Sprint 4 — Local GPU Fluid Solver Foundation

### Objective

Introduce the first real local GPU fluid layer.

### Kickoff Update 2026-03-25

Sprint 4 now starts with an explicit runtime pivot instead of keeping MLS-MPM hard-wired:

1. the hybrid bridge no longer assumes a single fixed local-fluid backend
2. a new local-fluid solver gate now selects the backend explicitly, with `mls-mpm` preferred when WebGPU is available and `pbf` retained as the compatibility fallback
3. a first `DVEWaterPBFSimulation` backend now exists and consumes the same particle seed contract already exported by Layer B

### Implementation Update 2026-03-25

The sprint now has an initial runtime foundation:

1. `DVEWaterLocalFluidSystem` now owns solver selection instead of binding the bridge directly to MLS-MPM
2. `DVEWaterHybridBridge` now boots the local-fluid layer through that explicit solver gate
3. `DVEWaterPBFSimulation` provides the compatibility particle backend using the existing per-section particle seed buffer
4. `DVEWaterGPUSimulation` now resumes the preferred runtime role on WebGPU and falls back to PBF only if GPU startup fails

### Consolidation Update 2026-03-25

Sprint 4 is now more mature than the first kickoff cut:

1. the local-fluid bridge lifecycle is now cleaned up across reset and dispose instead of leaving backend state hanging around
2. the PBF-first runtime now consumes the transported interaction field rather than ignoring Layer B event energy
3. the interaction field now emits explicit shoreline-break, waterfall-landing, and impact-class events instead of relying only on a generic turbulence pulse
4. the MLS-MPM backend now reseeds from both transported particles and interaction hotspots so the GPU path reacts to local event energy instead of behaving like a dormant showcase

### Expanded Expectations 2026-03-25

What Sprint 4 must now be expected to guarantee:

1. local fluid runtime must react to at least shoreline break, waterfall landing, and impact-class disturbances as separate energy sources
2. bridge reset and scene disposal must not leak solver state or retain stale section registration
3. if WebGPU is available, the GPU solver should be the preferred runtime path instead of a manual escalation-only option
4. broad visual acceptance is still blocked on final event-driven validation and capture review, so this sprint should be treated as implemented runtime work, not yet final visual closure

### Legacy Dependency Removed 2026-03-25

The first Sprint 4 legacy dependency removed is:

1. local-fluid runtime startup no longer assumes that MLS-MPM is the only valid solver path

Why this matters:

1. the codebase is now aligned with the plan's solver decision instead of being structurally biased toward the fallback technology

### Deliverables

1. particle-based local fluid runtime
2. explicit solver selection gate
3. GPU-first runtime target on WebGPU
4. compatibility fallback notes documenting when PBF is required
5. event injection for at least:
   - shoreline break
   - waterfall landing
   - object or actor impact

### Exit Criteria

Local disturbance energy is no longer represented only by masks, flow textures, or foam impulses.

## Sprint 5 — SSFR Visible Reconstruction

### Objective

Make local GPU fluid events visible through SSFR rather than through foam-only hacks.

### Kickoff Update 2026-03-25

Sprint 5 now starts from the real current state of the renderer:

1. local-fluid energy already reaches the water material through the hybrid bridge as fill, agitation, flow, and pressure masks
2. there is still no dedicated SSFR particle surface pass yet, so the first aligned cut must reconstruct a local event surface from those transported fields instead of pretending Sprint 5 already exists
3. this sprint must therefore begin by making local-fluid events visibly deform the shaded water surface itself, not only the foam and highlight masks

### Implementation Update 2026-03-25

The first Sprint 5 reconstruction cut now exists in the water shader:

1. the material derives a local-fluid event signal from the transported dynamic and flow masks
2. it reconstructs a smoothed local thickness field directly from the hybrid clip textures
3. it reconstructs a local event normal from that thickness field and composites it with the continuous patch base normal stack
4. local-fluid thickness now also participates in refraction darkening and event-scale color lifting so impact zones read as surface deformation rather than foam-only overlays

### Consolidation Update 2026-03-25

Sprint 5 now has a safer first reconstruction baseline:

1. local-fluid compositing no longer collapses too aggressively in open water when real local event energy is present
2. the reconstruction path still remains shader-side, but it now behaves more like a visible local-fluid layer and less like a shoreline-only overlay

### Expanded Expectations 2026-03-25

What Sprint 5 should now be expected to deliver before it can be called complete:

1. local event reconstruction must remain visible for fast impacts in both shoreline and open-water contexts
2. reconstruction must continue to compose with the continuous patch base instead of replacing it with a separate visual regime
3. a later cut still needs a dedicated thickness accumulation path and validation captures before final closure

### Legacy Dependency Removed 2026-03-25

The first Sprint 5 legacy dependency removed is:

1. local disturbance visibility no longer depends only on foam masks, crest masks, and pressure-tinted shading tricks

Why this matters:

1. local fluid events now perturb the visible shaded surface through a reconstruction path instead of staying trapped as decal-like energy masks

### Deliverables

1. thickness accumulation path
2. local fluid surface smoothing and normal reconstruction
3. compositing with the continuous patch base
4. validation captures for fast local impacts and landing zones

### Exit Criteria

Local fluid events have a reconstructed visible surface and do not collapse back into texture tricks.

## Sprint 6 — Patch + SSFR Composition

### Objective

Merge the two visible layers into one coherent water presentation stack.

### Kickoff Update 2026-03-25

Sprint 6 starts from the real state of the renderer after Sprints 4–5:

1. Layer C (continuous patch mesh) provides stable large-mass visual base with flow steering, anti-periodicity, and body-scale coherence
2. Layer E (SSFR local-fluid reconstruction) derives thickness, normals, and event signal from the hybrid bridge textures and composites them into the fragment shader
3. the two layers were composed through a simple `mix(base, ssfr, compositeFactor)` binary crossfade — this is the dependency Sprint 6 removes

### Implementation Update 2026-03-25

The sprint now has the full unified composition stack in `DVEWaterMaterialPlugin`:

1. **Spatial blend weights**: `dveGetPatchBaseWeight()` and `dveGetSSFREventWeight()` compute per-fragment spatial presence for each layer — patch dominates in calm/open/large-body regions, SSFR rises with local event energy and thickness
2. **Energy-conserving normalization**: `dveGetCompositionBlend()` normalizes both weights so their combined influence never exceeds 1.0, with continuity smoothing in the overlap zone (event signal 0.1–0.5) to prevent harsh visual boundaries
3. **Unified depth/refraction handoff**: `dveGetUnifiedRefractionDarkening()` and `dveGetUnifiedThicknessFactor()` layer SSFR thickness modulation on top of the patch base refraction instead of treating them as separate systems
4. **Foam ownership split**: `DVEFoamLayers` struct and `dveGetFoamOwnership()` separate body-scale foam (coastal, crest, intersection — owned by patch layer) from event-scale foam (drop, impact, local-fluid pressure — owned by SSFR layer), compositing them with energy-aware max + soft overlap
5. **Layered colour composition**: `dveComposeWaterColor()` replaces the old binary crossfade with additive composition where both layers contribute their characteristic colour shift simultaneously, with a residual zone where only base absorption colours apply
6. **Unified normal composition**: `dveComposeWaterNormal()` energy-weights normal blending — SSFR normals carry more influence as local-fluid thickness rises, but never completely override the patch base normal
7. **Microsurface response**: the microsurface (gloss) stage now uses the same unified composition weights instead of the legacy binary crossfade factor

### Legacy Dependency Removed 2026-03-25

The primary legacy dependency removed during Sprint 6 is:

1. the old `dveGetLocalFluidCompositeFactor` binary crossfade is no longer the composition model — it is retained only as a backward-compatible wrapper that delegates to `dveGetSSFREventWeight`
2. foam application no longer uses a single `clamp(coastalFoam + crestFoam + dropFoam + ...)` additive pile — body-scale and event-scale foam are now tracked and owned separately before unification
3. refraction darkening no longer has a separate `dveLocalFluidThickness * dveLocalFluidComposite * 0.14` bolt-on — it flows through the unified depth/refraction handoff

Why this matters:

1. the viewer no longer sees a "base layer + obvious overlay trickery" because both layers contribute to colour, normals, foam, and refraction simultaneously through an energy-conserving model
2. future layering work (wetness, gameplay integration) can extend the composition without needing to modify the two-layer blend weights

### Deliverables

1. patch/SSFR blending rules
2. continuity rules between calm large masses and high-energy local events
3. depth/refraction handoff between layers
4. foam ownership split between body-scale and event-scale response

### Exit Criteria

The viewer reads one coherent water system, not a separate base layer plus obvious overlay tricks.

## Sprint 7 — Shoreline Wetness And Contact Persistence

### Objective

Restore world response after the visible base has been changed.

### Kickoff Update 2026-03-26

Sprint 7 starts from a split state across simulation and rendering:

1. `packages/vlox/src/Water/Simulation/WaterWetnessFieldBuilder.ts` already computes explicit wetness terms, drying rate, porosity class, and damp reach from the extracted water section state
2. `DVEPBRMaterialPlugin` still treated terrain wetness primarily as a local heuristic driven by `dveWorldContext.z`, which only guessed nearby liquid influence and did not consume the visible hybrid bridge state
3. the hybrid bridge already carried persistent clip-space fields derived from `waterUpdate` section data, including fill, pressure, agitation, flow, and large-body continuity

The sprint therefore is not about inventing another wetness system.

It is about making the explicit wetness/contact state affect the world render path again.

### Implementation Update 2026-03-26

Sprint 7 is now wired into the terrain PBR path as follows:

1. `InitDVEBRPBR.ts` now binds the hybrid bridge textures (`dve_water_hybrid_base`, `dve_water_hybrid_dynamic`, `dve_water_hybrid_flow`) to all PBR materials instead of limiting them to the liquid shader path
2. `DVEPBRMaterialPlugin.ts` now receives the hybrid clip transform uniform and samples the hybrid bridge directly from world position
3. terrain wetness now derives explicit hydrology fields from the bridge textures instead of only from the old nearby-liquid heuristic:
4. persistent wetness comes from bridge fill plus neighbor fill support
5. fresh contact response comes from explicit pressure, agitation, foam, and dynamic-flow energy already carried by the bridge
6. drying persistence is derived separately so terrain can remain damp after the initial contact spike falls away
7. wall-contact persistence is biased by lateral surface orientation plus neighboring water presence, so steep banks and wall-adjacent faces retain dampness longer than flat exposed surfaces
8. the wetness albedo, microsurface, and final-diffuse stages all now consume those explicit hydrology terms, keeping porosity-based response in the terrain shader instead of collapsing back to a single scalar mask

### Legacy Dependency Removed 2026-03-26

The primary legacy dependency removed during Sprint 7 is:

1. terrain wetness no longer depends only on `dveWorldContext.z` as a guessed "is there liquid nearby" proxy
2. shoreline/world damp response is now driven by explicit fields already generated by the visible hybrid water stack and transported through the bridge

Why this matters:

1. the water upgrade now affects the surrounding world visually instead of improving only the water surface itself
2. the terrain response uses the same hybrid clip-space state that already drives the visible water stack, which keeps Sprint 7 aligned with the architecture rule that shoreline wetness must come from explicit fields

### Deliverables

1. persistent wetness field
2. drying phases
3. porosity-based terrain response
4. shoreline and wall-contact damp persistence

### Exit Criteria

The new water base visibly affects the world around it instead of only looking better in isolation.

## Sprint 8 — Expanded Local Fluid Gameplay Integration

### Objective

Scale the local-fluid layer beyond the first three event types.

### Deliverables

1. moving actor wake hooks
2. heavier object impact coupling
3. tunable disturbance emitters
4. budget controls for local fluid activity

### Exit Criteria

Gameplay-local water motion can be authored and tuned without reworking the base patch system.

## Priority Order

The highest-value execution order is:

1. Sprint 0
2. Sprint 1
3. Sprint 2
4. Sprint 3
5. Sprint 4
6. Sprint 5
7. Sprint 6
8. Sprint 7
9. Sprint 8

## Release Gates

The plan is not successful unless all of the following are true:

1. large masses no longer read as a visible grid
2. long-travel shots no longer reveal tiled water ownership
3. local fluid events are generated by a GPU local-fluid system
4. SSFR is visibly responsible for local fluid reconstruction
5. old seam-repair geometry is no longer carrying the visual burden of waterfalls and impacts
6. no active plan document still frames the old visible structure as acceptable

## Strategic Rule

If a proposed change improves water while preserving the readability of the old visible grid, it is not enough.

The target is not better camouflage.

The target is a new visible base.