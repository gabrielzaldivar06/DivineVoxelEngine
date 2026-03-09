# Fase 0 To Do

## Objetivo

Preparar el terreno para la evolucion visual del sistema sin introducir todavia deuda alta ni cambios irreversibles en el mesher.

## Tareas

- [x] Definir la especificacion tecnica inicial.
- [x] Crear un punto unico de configuracion para flags de terreno en `EngineSettings`.
- [x] Añadir activacion por URL para presets y flags de benchmark en el demo `demos/Vlox`.
- [x] Exponer la configuracion activa en runtime para inspeccion rapida.
- [x] Crear 3 escenas canonicas para benchmark visual y de rendimiento.
- [ ] Medir baseline de FPS, frame time p95, draw calls y memoria aproximada.
- [x] Crear estructura documental en `Docs/benchmarks/` para registrar baselines.
- [x] Crear ADR inicial para la capa hibrida de superficie.
- [ ] Preparar snapshots visuales reproducibles para las escenas canonicas.
- [ ] Definir presupuestos de rendimiento por preset.

## Flags Iniciales

- `terrain-v2`
- `terrain-triplanar`
- `terrain-wetness`
- `terrain-surface-metadata`
- `terrain-overlays`
- `terrain-transition-meshes`
- `terrain-near-detail`
- `terrain-benchmark=baseline|material-preview`

## Uso Inicial En Demo

Ejemplos:

- `?terrain-benchmark=baseline`
- `?terrain-benchmark=material-preview`
- `?terrain-v2=1&terrain-triplanar=1&terrain-wetness=1`
- `?demo=classic&terrain-scene=rocky-overview&terrain-benchmark=baseline`
- `?demo=forest&terrain-scene=forest-canopy&terrain-benchmark=baseline`
- `?demo=dream-ether&terrain-scene=ether-valley&terrain-benchmark=baseline`

## Estado

La instrumentacion base ya existe. El siguiente bloque activo es Fase 1: tuning global del pipeline PBR y materiales detras de flags, sin cambiar todavia el mesher.

