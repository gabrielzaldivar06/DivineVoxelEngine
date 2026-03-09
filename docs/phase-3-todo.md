# Fase 3 To Do

## Objetivo

Cerrar la capa de `surface overlays` y la respuesta de primer plano en el renderer clasico estable, usando la metadata de superficie de Fase 2 y manteniendo rollback inmediato por flag.

## Tareas

- [x] Activar overlays de superficie reales con `terrain.surfaceOverlays`.
- [x] Activar detalle cercano con `terrain.nearCameraHighDetail`.
- [x] Activar transicion organica con geometria real minima usando `terrain.transitionMeshes`.
- [x] Exponer un preset de demo `phase-3-preview`.
- [x] Mantener el camino clasico estable sin tocar colisiones ni la topologia voxel fuente.
- [x] Validar compilacion y preview sin regresiones de carga.

## Alcance

En el camino clasico estable, Fase 3 queda cerrada con una mezcla de shader y mesher reversible por flag. `surfaceOverlays` y `nearCameraHighDetail` siguen siendo mejoras visuales/materiales, mientras `transitionMeshes` ahora agrega caps fisicos y hombros inclinados reales sobre top faces organicas elegibles usando la misma textura base del voxel.

La fase no cambia colisiones ni sustituye la malla voxel principal; la simulacion sigue siendo la fuente de verdad y el enriquecimiento solo vive en el render/mesher.

## Flags

- `terrain-overlays`
- `terrain-transition-meshes`
- `terrain-near-detail`

## Preset De Prueba

- `?terrain-benchmark=phase-3-preview`

## Criterio De Salida

La fase queda cerrada cuando los tres flags de Fase 3 dejan de estar vacios, `transitionMeshes` aporta caps/hombros geometricos visibles en materiales organicos y el demo compila y carga correctamente en el renderer clasico estable.

## Estado

Fase 3 implementada el 2026-03-09 en el renderer clasico estable como cierre reversible de overlays + proximidad + slice geometrico minimo para superficies organicas. La siguiente fase natural queda reducida a ampliar el catalogo de piezas, el gating por distancia real y el presupuesto/LOD estructural.