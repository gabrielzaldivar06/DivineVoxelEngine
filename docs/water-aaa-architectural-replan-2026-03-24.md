# Water AAA Architectural Replan 2026-03-24

## Status

- Superseded
- Original Date: 2026-03-24
- Superseded By: `docs/water-visible-hybrid-aaa-architecture-2026-03-25.md`

## Superseded Notice

This replan is no longer the active target because it still assumes a staged evolution from the existing visible mesher/column structure.

The active architecture must not regress to:

1. monolithic water heightfield ownership
2. seam-repair driven visible continuity
3. column/grid readability in the final water presentation
4. shader camouflage as the main answer to structural artifacts

Use `docs/water-visible-hybrid-aaa-architecture-2026-03-25.md` as the current source of truth.
- Replaces: incremental mesher-only tuning as the primary strategy
- Execution plan: `docs/water-aaa-sprint-plan-2026-03-24.md`

## Why This Replan Exists

The current water path has crossed the point where additional local tuning is the right move.

Recent work improved the dedicated water path substantially:

- Surface Nets water emission remains retired
- dedicated water surface extraction exists
- a dedicated water shader path exists
- adaptive top-surface subdivision exists
- exposed seam emission exists
- flow-aware optical motion exists

But the visible result is still failing the target in the exact ways the user is flagging:

- roof-tile look on the surface
- visible vertical stratification on slopes
- unnatural adhesion to walls and cuts
- local curtain or plate artifacts instead of continuous water mass

That means the bottleneck is no longer best described as “missing a small visual fix”.

The bottleneck is architectural:

1. the current extraction contract is still too column-oriented
2. the current mesher still tries to solve too many visual situations inside one geometry system
3. the shader is still compensating for incomplete geometric semantics

This document defines the replacement strategy.

## Core Diagnosis

The current runtime path is still effectively:

1. extract one dominant water column per `(x, z)`
2. derive a relaxed top heightfield
3. repair exposed transitions with seam geometry
4. use shader logic to hide the remaining discontinuities

This architecture guarantees recurring artifacts because it collapses different water situations into one mesh contract.

The following visual situations are not the same problem and must stop sharing one undifferentiated geometry path:

1. open surface
2. shallow shore band
3. wall-contact side surface
4. drop edge / waterfall lip
5. enclosed or cave water seam
6. thin channel ribbon flow

As long as these remain collapsed into one `WaterSurfaceMesher` contract, the renderer will continue to produce:

- tejas
- terraces
- false lamination
- wall-clinging sheets
- over-visible repair geometry

## What Separates The Repo From The Original AAA Plan

The original master plan and redesign docs already implied a richer target than the current runtime has reached.

The missing pieces are now explicit.

### Gap 1: Extraction still describes columns, not render situations

Current extraction mainly provides:

- filled
- surfaceY / renderSurfaceY
- fill
- supportDepth / supportLayers
- shoreDistance
- flow direction / flow strength
- waterClass

That is useful, but it is not yet a robust render-state interface.

The renderer still lacks first-class signals for:

- local thickness
- bank slope
- open-surface continuity
- edge type
- drop height
- wall contact factor
- enclosure factor
- turbulence
- foam potential
- foam class
- wetness potential
- wetness age
- porosity response class
- clarity / turbidity
- wave direction field
- anti-periodicity domain id
- interaction or deformer influence
- water body identity and body semantics

Without those signals, geometry and shading have to infer too much from weak proxies.

### Gap 2: Geometry is still one mesher with heuristics

`WaterSurfaceMesher` is still the owner of almost every visible water case.

Even with adaptive subdivision and better seams, it still acts as:

- top-surface mesher
- side-seam builder
- transition repair system
- local classification system

That is exactly the kind of ownership collapse the original redesign was trying to escape.

### Gap 3: The shader is still partly compensatory

The dedicated water plugin is now legitimate and useful, but it is still forced to soften missing structural information with:

- foam masks
- shoreline attenuation
- optical depth cues
- boundary factors
- motion damping
- flow-biased normal drift

Those are correct features for Layer C, but they should refine a correct geometry contract, not camouflage an incomplete one.

### Gap 4: Water bodies are not yet represented as coherent visual entities

The plan called for water body semantics.

The current path still shades mostly from local samples plus a coarse `waterClass` blend.

That is not enough to distinguish:

- sea sheet behavior
- lake calmness
- river ribbon behavior
- flooded cavity behavior
- cave pool behavior

## New Target Architecture

The replacement target remains a 3-layer system, but Layer B and Layer C must now be split more aggressively.

## Layer A — Hydrology Core

Keep the simulation as the source of truth.

Responsibilities:

- mass / fill state
- vertical transfer
- lateral redistribution
- connectivity changes
- source / sink behavior
- active-region scheduling
- optional future sediment coupling

This layer should not be redesigned for visuals first.

The main architectural replan is not to restart simulation. It is to stop forcing rendering to live on top of a too-thin representation.

## Layer B — Water Render-State Extraction 2.0

This is the main missing layer.

The current extractor should be replaced or wrapped by a richer contract that describes render situations rather than only per-column data.

### New extraction outputs

At minimum, extraction must produce three explicit families of data.

#### 1. Water column state

Still needed, but richer:

- `surfaceHeight`
- `bottomHeight`
- `thickness`
- `fillFraction`
- `flowDir`
- `flowSpeed`
- `shoreDistance`
- `bankSlope`
- `turbulence`
- `clarity`
- `foamPotential`
- `foamClassMask`
- `wetnessPotential`
- `wetnessAge`
- `porosityClass`
- `waterBodyId`
- `waterBodyType`
- `waveDirection`
- `antiPeriodicityDomain`

#### 2. Water edge state

New explicit contract:

- `edgeType`
  - `shore`
  - `wallContact`
  - `drop`
  - `enclosed`
  - `thinChannel`
- `dropHeight`
- `terrainContactNormal`
- `edgeVisibility`
- `edgeContinuity`
- `edgeFoamPotential`
- `edgeWaveDamping`
- `shorelineGuidance`
- `wetReach`
- `interactionInfluence`

#### 3. Water patch state

New aggregation layer above columns:

- `patchId`
- `waterBodyId`
- `patchType`
  - `openSurface`
  - `shoreBand`
  - `channelRibbon`
  - `dropFace`
  - `enclosedPatch`
- `surfaceBounds`
- `meanSurfaceHeight`
- `meanThickness`
- `meanFlow`
- `meanTurbulence`
- `connectivityMask`
- `dominantWaveDirection`
- `antiPeriodicitySeed`
- `shoreInfluenceField`

### New extraction modules

Recommended module split:

- `WaterColumnStateExtractor`
- `WaterEdgeClassifier`
- `WaterPatchBuilder`
- `WaterBodyVisualClassifier`
- `WaterWetnessFieldBuilder`
- `WaterInteractionFieldBuilder`

### Architectural rule

`WaterSurfaceMesher` must stop deciding edge semantics ad hoc from a small set of local heuristics.

Those semantics must arrive already classified from extraction.

## Layer C — Water Geometry System 2.0

Replace the one-mesher-for-all-cases model with explicit geometry classes.

### Required geometry classes

#### 1. Open Surface Mesher

Owns:

- coherent primary surface of lakes and seas
- patch-level continuity
- macro undulation eligibility
- broad normal-friendly topology

Must not own shoreline repair.

#### 2. Shore Band Mesher

Owns:

- shallow coastal band
- damping near banks
- contact breakup zone
- non-wall-like transition to terrain
- guided shoreline wave orientation

This geometry should look like a shoreline zone, not a lowered side wall.

#### 3. Channel Ribbon Mesher

Owns:

- narrow rivers and channels
- anisotropic flow-shaped strips
- reduced plate behavior on slopes
- continuity through thin paths

This is critical because the current column-heightfield treatment makes channels look tiled fastest.

#### 4. Drop Edge Mesher

Owns:

- waterfalls
- spill lips
- vertical or near-vertical falling water surfaces
- drop foam injection zones

This must not be simulated by a generic exposed seam.

#### 5. Wall Contact Mesher

Owns:

- water touching cliffs, excavation walls, and basin cuts
- wall-hugging contact regions
- compressed side faces that should read as liquid contact, not a curtain
- damp transition cues for recently wetted nearby terrain

#### 6. Enclosed Water Mesher

Owns:

- cave pools
- overhang transitions
- enclosed seams
- under-rock contact continuity

### Geometry composition rule

The final visible water for a section should be composed from multiple explicit geometry classes, not emitted from one monolithic mesher plus repair seams.

## Layer C — Water Material And Composition 2.0

The existing dedicated water plugin remains valid, but its role must narrow.

### Shader responsibilities that remain valid

- depth absorption
- pseudo-scattering
- Fresnel response
- fallback reflection stack
- scene-depth driven thickness cues
- macro/micro normal composition
- anti-periodic detail synthesis
- foam shading
- underwater response

### Shader responsibilities that must be reduced

The shader should no longer be expected to invent:

- whether an edge is shore or wall contact
- whether a vertical surface is a drop or a seam repair
- whether a patch is channel-like or open-surface-like
- whether a region should read as rigid edge versus liquid transition
- where wetness should persist after direct contact is gone
- which foam class should dominate a region

Those semantics must arrive from Layer B and geometry class ownership.

## What The Second Research Sweep Added

The newer browser-driven research materially sharpens the architecture in four places.

### 1. Broad surfaces need anti-periodicity infrastructure

Even a correct open-surface mesher will still fail visually if the resulting motion and highlights repeat too obviously.

Architectural consequence:

- Layer B must expose patch-level direction and anti-periodicity domains
- Layer C materials must support an aperiodic detail path for open water and wide channels

### 2. Shorelines need explicit guidance fields

The current plan already separated shore-band geometry. The new research shows that high-end systems usually also steer shore behavior with splines, caches, deformers, or dedicated masks.

Architectural consequence:

- `WaterEdgeClassifier` should not output only `shoreDistance`
- it should also output a shoreline-guidance value or vector field derived from terrain gradient, bank contour, or later authoring tools

### 3. Wetness needs to graduate into its own field

The current replan mentions wetness potential. The newer references make that too weak.

Architectural consequence:

- add a dedicated wetness-field stage with persistence, spread, and drying
- terrain presentation should distinguish fresh wet, drying wet, and fully dry states

### 4. Foam needs class ownership

The previous plan treated foam mostly as scalar intensity. The newer multilingual references make that insufficient.

Architectural consequence:

- extraction should expose foam classes for crest, edge, and impact/contact behavior
- shading and particles should consume those classes with different motion and lifetime rules

## Kill List

The following must stop being the main strategy.

1. adding more local seam heuristics inside `WaterSurfaceMesher`
2. stacking more support-layer rules to fake volume
3. hiding geometry failures with extra shoreline foam
4. using crest displacement to disguise broken patch semantics
5. relying on one surface mesh to represent all water cases

These can still exist as implementation details, but no longer as the primary roadmap.

## Proposed Runtime Module Split

Recommended new runtime structure:

- `packages/vlox/src/Water/Simulation/`
  - `WaterColumnStateExtractor.ts`
  - `WaterEdgeClassifier.ts`
  - `WaterPatchBuilder.ts`
  - `WaterBodyVisualClassifier.ts`
  - `WaterWetnessFieldBuilder.ts`
  - `WaterInteractionFieldBuilder.ts`

- `packages/vlox/src/Water/Types/`
  - `WaterRenderState.types.ts`
  - `WaterEdgeState.types.ts`
  - `WaterPatchState.types.ts`
  - `WaterWetnessState.types.ts`
  - `WaterInteractionState.types.ts`

- `packages/vlox/src/Water/Surface/`
  - `WaterOpenSurfaceMesher.ts`
  - `WaterShoreBandMesher.ts`
  - `WaterChannelRibbonMesher.ts`
  - `WaterDropEdgeMesher.ts`
  - `WaterWallContactMesher.ts`
  - `WaterEnclosedMesher.ts`
  - `WaterSurfaceComposer.ts`

- `packages/vlox-babylon/src/Matereials/PBR/`
  - keep `DVEWaterMaterialPlugin.ts`
  - extend it to consume explicit geometry and edge semantics

## Implementation Program

## Track 1 — Extraction Rebuild

### Goal

Replace column-only render inference with explicit render-state extraction.

### Deliverables

1. new render-state types
2. edge classifier
3. patch builder
4. water-body visual classifier

### Exit criteria

The mesher can ask for `edgeType`, `patchType`, `thickness`, `dropHeight`, and `wallContactFactor` directly.

## Track 2 — Geometry Split

### Goal

Break `WaterSurfaceMesher` into composable meshers.

### Deliverables

1. open surface mesher
2. shore band mesher
3. channel ribbon mesher
4. drop edge mesher
5. wall contact mesher
6. composer

### Exit criteria

No single mesher owns all cases anymore.

## Track 3 — Visual Semantics

### Goal

Make shading consume the new render-state rather than compensate for missing structure.

### Deliverables

1. foam driven by `foamPotential` and `foamClassMask`
2. clarity/turbidity driven by extracted state
3. water-body presets driven by `waterBodyType`
4. edge shading controlled by `edgeType`
5. anti-periodic broad-surface detail for open water patches

### Exit criteria

The shader no longer needs broad heuristic boundary camouflage to keep the water readable.

## Track 4 — Wetness And Interaction Fields

### Goal

Make water visibly affect nearby terrain and local interaction zones without burdening the core hydrology loop with presentation-only logic.

### Deliverables

1. persistent terrain wetness field
2. drying model with at least fresh-wet versus drying-wet phases
3. low-resolution interaction or deformer atlas per section
4. material response gates driven by porosity class

### Exit criteria

Shorelines, banks, and wall-contact zones remain visibly damp after contact, and local disturbances can inject presentation energy without rewriting the whole water simulation.

## Track 5 — Validation Infrastructure

### Goal

Stop validating only by “does it look slightly better”.

### Required scenes

1. coastal shallows
2. narrow cut channels
3. stepped slope drainage
4. cliff contact basin
5. waterfall lip
6. cave pool under overhang

### Required visual checks

1. no roof-tile breakup on open surface
2. no artificial stratified curtains on slopes
3. no false wall adhesion in cut banks
4. no seam-like waterfall faces
5. no patch discontinuity at section boundaries

## Recommended Order Of Execution

This is the highest-impact order.

1. freeze more mesher-only tuning as the main roadmap
2. define new render-state types
3. implement `WaterEdgeClassifier`
4. implement `WaterPatchBuilder`
5. implement wetness and interaction fields
6. split `WaterSurfaceMesher` into open surface + shore band + channel ribbon first
7. add drop edge and wall contact meshers
8. retune the water shader to consume explicit semantics
9. only then resume polish tuning

## First Serious Sprint

The first serious sprint after this replan should contain exactly this:

1. define the new render-state contracts
2. implement edge classification
3. implement patch classification
4. introduce a minimal wetness field with persistence
5. introduce `WaterOpenSurfaceMesher`
6. introduce `WaterShoreBandMesher`
7. route the current runtime through a small `WaterSurfaceComposer`
8. validate against slope, coastline, and channel scenes before adding any new polish

## Strategic Rule Going Forward

Do not ask a single water heightfield mesh plus repair seams to fake:

- ocean sheet
- shoreline band
- river ribbon
- waterfall face
- cliff contact
- cave seam

That is the architectural mistake.

The ambitious path is not “more clever seams”.

The ambitious path is:

1. richer extracted semantics
2. separated geometry classes
3. shader as interpreter, not camouflage

## Success Criteria

This replan succeeds only when all of the following are true:

1. the open water surface no longer reads as tiled by column
2. sloped water no longer reads as terraced or laminated
3. wall contact no longer reads as adhesive curtains
4. waterfalls and drop edges stop reading like exposed seams
5. the water material uses explicit state from extraction instead of broad heuristic repair
6. `WaterSurfaceMesher` is no longer a monolithic owner of all visible water situations