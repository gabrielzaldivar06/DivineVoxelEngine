# Water AAA Sprint Plan 2026-03-24

## Status

- Superseded
- Original Date: 2026-03-24
- Superseded By: `docs/water-visible-hybrid-sprint-plan-2026-03-25.md`

## Superseded Notice

This sprint plan is no longer the active execution program because it still treats the old visible geometry path as the baseline to incrementally split and polish.

The active sprint program must now target a visible-water base change:

1. continuous patch mesh for large masses
2. GPU-local fluid layer
3. PBF-first plus SSFR visible reconstruction
4. no return to visibly grid-shaped water

Use `docs/water-visible-hybrid-sprint-plan-2026-03-25.md` as the current execution plan.
- Depends on: `docs/water-aaa-architectural-replan-2026-03-24.md`
- Depends on: `docs/water-aaa-external-research-2026-03-24.md`

## Goal

Turn the water replan into a staged execution program with bounded scope, clear deliverables, and validation gates.

This plan assumes the current repo should stop spending its main effort on local seam tuning and instead move through controlled architecture sprints.

## Delivery Rules

Each sprint must produce all of the following:

1. runtime code changes behind stable types or modules
2. at least one visual validation scene or scenario
3. before/after screenshots or short capture notes
4. explicit exit criteria, not only "looks better"

Each sprint must avoid all of the following:

1. rewriting the whole hydrology core unless the sprint explicitly calls for it
2. mixing multiple high-risk systems with no validation boundary
3. compensating missing structure with more shader camouflage

## Recommended Sprint Length

- 1 week for narrow implementation sprints
- 2 weeks for geometry or wetness sprints that touch multiple modules

## Sprint 0 — Baseline And Harness

### Objective

Freeze the current visual baseline and create the validation harness for the rest of the plan.

### Scope

- no new rendering architecture yet
- no new hydrology behavior yet
- build the scenes, captures, and metrics that later sprints must pass

### Deliverables

1. canonical validation scene list:
   - coastal shallows
   - narrow channel
   - stepped slope drainage
   - cliff-contact basin
   - waterfall lip
   - enclosed cave pool
2. screenshot checklist per scene
3. short defect matrix mapping each scene to current failures:
   - tejas
   - terraces
   - wall adhesion
   - seam-like falls
4. agreed file or folder for storing reference captures

### Exit Criteria

1. every later sprint can be judged against the same scenes
2. there is a shared definition of failure for each current artifact

### Not In Scope

- visual polish work
- new shader features

## Sprint 1 — Render-State Contracts

### Objective

Introduce the Layer B contracts so later geometry and material work stops guessing from weak local proxies.

### Scope

- types first
- extraction scaffolding second
- keep existing runtime behavior as intact as possible

### Deliverables

1. render-state type definitions for:
   - water column state
   - water edge state
   - water patch state
2. initial enums or discriminants for:
   - `edgeType`
   - `patchType`
   - `waterBodyType`
   - foam classes
3. extraction stubs or first implementation for:
   - thickness
   - bank slope
   - drop height
   - wall contact factor
   - shoreline guidance
   - wave direction
4. migration path so current meshing can read the new types even if some values are provisional

### Exit Criteria

1. `WaterSurfaceMesher` can consume structured state instead of only local ad hoc values
2. the codebase has one canonical place for render semantics

### Risks

- over-designing types before validating their consumers

### Risk Control

- prefer the minimum stable field set needed by Sprints 2 and 3

## Sprint 2 — Open Surface And Shore Band Split

### Objective

Break the monolithic surface contract at the two most visible regimes first: open surface and shoreline band.

### Scope

- geometry split only for open surface and shore band
- do not solve channels, drops, and walls in the same sprint

### Deliverables

1. `WaterOpenSurfaceMesher`
2. `WaterShoreBandMesher`
3. `WaterSurfaceComposer` routing both outputs into final section geometry
4. first use of:
   - `patchType`
   - shoreline guidance
   - thickness / depth damping
5. validation captures for coastline and shallow shore scenes

### Exit Criteria

1. coastlines stop reading like lowered side walls
2. open water surface no longer owns shoreline repair logic
3. visible shoreline behavior changes are driven by explicit state, not extra seam heuristics

### Not In Scope

- waterfalls
- enclosed pools
- broad wetness system

## Sprint 3 — Channel Ribbon And Wall Contact

### Objective

Fix the two terrain-coupled regimes that currently expose the most obvious plate and curtain artifacts.

### Scope

- narrow channels
- wall-contact water
- no full waterfall system yet

### Deliverables

1. `WaterChannelRibbonMesher`
2. `WaterWallContactMesher`
3. explicit logic consuming:
   - anisotropic flow direction
   - wall contact factor
   - edge continuity
   - wet reach near walls and cuts
4. updated validation for:
   - narrow cut channels
   - cliff-contact basin
   - stepped slope drainage

### Exit Criteria

1. channels stop reading as tiled heightfield strips
2. wall-contact water stops reading as rigid curtains
3. slope drainage visually improves without adding more global seam hacks

### Risks

- ribbon continuity across section borders
- overfitting to one demo slope

## Sprint 4 — Drop Edges, Falls, And Foam Classes

### Objective

Separate true drops from generic seams and make foam depend on cause.

### Scope

- drop-edge geometry
- waterfall or spill-lip representation
- foam class ownership

### Deliverables

1. `WaterDropEdgeMesher`
2. first drop classification using:
   - `edgeType=drop`
   - `dropHeight`
3. foam class mask support for:
   - crest foam
   - edge foam
   - impact/contact foam
4. material hooks so each class can use different motion and lifetime rules
5. validation captures for waterfall lip and landing zones

### Exit Criteria

1. waterfall faces stop reading like exposed seam repair
2. foam placement is visibly more correct because classes no longer share one mask

### Not In Scope

- global wetness persistence
- anti-periodic broad-surface synthesis

## Sprint 5 — Wetness Field And Drying

### Objective

Make water visibly affect nearby terrain and surfaces after contact.

### Scope

- persistent wetness field
- drying behavior
- material response by porosity class

### Deliverables

1. `WaterWetnessFieldBuilder`
2. wetness state fields such as:
   - `surfaceWetness`
   - `wetnessAge`
   - `dryingRate`
   - `wetReach`
   - `porosityClass`
3. terrain or material response rules for:
   - darkening
   - roughness reduction
   - localized gloss
   - fresh-wet versus drying-wet phase
4. validation captures showing recently wet banks and wall-adjacent dampness

### Exit Criteria

1. shorelines remain visibly damp after direct contact recedes
2. wet specular fades faster than diffuse darkening on drying surfaces
3. porous terrain reacts more strongly than polished or metallic materials

### Risks

- wetness expanding unrealistically far inland
- visual noise from too many damp patches

## Sprint 6 — Interaction Atlas And Local Deformers

### Objective

Introduce local water presentation events without destabilizing the base water body.

### Scope

- low-resolution interaction field per section
- local ripple or disturbance injection
- no full gameplay wake system yet

### Deliverables

1. `WaterInteractionFieldBuilder`
2. transient interaction atlas or equivalent section-local field
3. event producers for at least two interaction types:
   - actor step or impact
   - waterfall landing or object splash
4. material or geometry consumers for local disturbance energy

### Exit Criteria

1. gameplay-local disturbances no longer require hardcoding into the main wave function
2. the global water body remains stable while local events add believable energy

### Not In Scope

- full boats and wakes system
- full fluid-object coupling

## Sprint 7 — Anti-Periodicity And Broad-Surface Polish

### Objective

Remove obvious repetition from broad surfaces once the structure is already correct.

### Scope

- open surfaces and broad channels only
- no new geometry classes

### Deliverables

1. anti-periodic domain or seed support in patch state
2. aperiodic detail layer for displacement or normals, depending on cost
3. patch-level wave direction steering
4. distance-stable specular filtering for the new detail layer
5. validation captures focusing on large surfaces and long camera moves

### Exit Criteria

1. broad water stops reading like a repeated tiled patch
2. anti-repetition work improves visual scale without breaking highlight coherence

### Risks

- spending effort here too early before geometry semantics are stable

## Sprint 8 — Moisture, Sediment, And Ecology Bridge

### Objective

Connect water presence to world response beyond the mesh itself.

### Scope

- simplified local budgets only
- no full scientific weather or erosion simulation

### Deliverables

1. minimal local moisture budget:
   - open-water evaporation
   - soil evaporation
   - drainage
   - optional transpiration placeholder
2. initial erosion-related masks:
   - flow accumulation
   - erosion potential
   - deposition potential
3. first consumers for those masks in at least one of:
   - terrain material choice
   - turbidity
   - foam potential
   - vegetation stress or viability

### Exit Criteria

1. water begins to visibly nourish or reshape the world through persistent scalar fields
2. the repo gains reusable masks for future ecology and terrain work

### Not In Scope

- full online terrain destruction everywhere
- full biome rewrite

## Release Gates

The plan should not be declared successful just because all sprints were attempted.

Release readiness requires all of the following:

1. open water no longer reads as roof-tiled from normal gameplay distances
2. slopes no longer read as terraced or laminated sheets
3. wall contact no longer reads as adhesive curtains
4. waterfalls no longer read as seam repair geometry
5. shorelines visibly wet nearby terrain with decay over time
6. broad water no longer repeats obviously over long camera travel

## Priority Order If Time Is Limited

If the team cannot fund all sprints now, the highest-value order is:

1. Sprint 0
2. Sprint 1
3. Sprint 2
4. Sprint 3
5. Sprint 5
6. Sprint 4
7. Sprint 6
8. Sprint 7
9. Sprint 8

Reasoning:

- the biggest visible wins come from fixing semantics and geometry ownership first
- wetness comes earlier than anti-periodicity because "agua que moje" changes world believability more than another surface-detail pass
- moisture and sediment should come after the presentation stack is stable enough to consume them

## Minimal MVP Cut

If the immediate goal is a smaller but still meaningful milestone, the MVP release is:

1. Sprint 0
2. Sprint 1
3. Sprint 2
4. Sprint 3
5. Sprint 5

That MVP should already deliver:

1. explicit water semantics
2. split open surface versus shoreline ownership
3. improved channels and wall contact
4. terrain wetness with visible drying

This is the shortest path from the current repo state to water that looks less fake and also affects the world around it.