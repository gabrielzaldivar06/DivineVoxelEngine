# Benchmarks De Terreno

Este directorio guarda mediciones reproducibles de la Fase 0.

## Corridas Hidrologicas

Para Fase 0 de hidrologia se reutiliza la misma infraestructura de benchmark, pero con escenas centradas en agua y costa.

Escenas recomendadas:

- `sunlit-beach`
- `island`
- `hydrology-well-fill`
- `hydrology-dam-break`
- `hydrology-cave-flood`
- `hydrology-waterfall-containment`
- `hydrology-cascade-basin`

URLs base sugeridas:

- `?demo=beach&terrain-scene=sunlit-beach&terrain-benchmark=baseline&terrain-label=hydrology-phase0`
- `?demo=island&terrain-scene=island&terrain-benchmark=baseline&terrain-label=hydrology-phase0`
- `?demo=hydrology-well-fill&terrain-scene=hydrology-well-fill&terrain-benchmark=baseline&terrain-label=hydrology-phase0`
- `?demo=hydrology-dam-break&terrain-scene=hydrology-dam-break&terrain-benchmark=baseline&terrain-label=hydrology-phase0`
- `?demo=hydrology-cave-flood&terrain-scene=hydrology-cave-flood&terrain-benchmark=baseline&terrain-label=hydrology-phase0`
- `?demo=hydrology-waterfall-containment&terrain-scene=hydrology-waterfall-containment&terrain-benchmark=baseline&terrain-label=hydrology-phase0`
- `?demo=hydrology-cascade-basin&terrain-scene=hydrology-cascade-basin&terrain-benchmark=baseline&terrain-label=hydrology-phase0`

Metricas adicionales a registrar en corridas hidrologicas:

- liquid meshes visibles / totales
- liquid vertices
- hydrology pending updates
- hydrology liquid runs por tick
- hydrology liquid schedules por tick
- hydrology world flow activations
- hydrology tick ms promedio
- hydrology age ms
- hydrology settled / equilibrium ms
- estabilidad de superficie visible
- continuidad costa-agua
- legibilidad underwater
- artefactos al ras del agua

## Escenas Canonicas

- `rocky-overview`
- `forest-canopy`
- `ether-valley`

## URLs Base

- `?demo=classic&terrain-scene=rocky-overview&terrain-benchmark=baseline`
- `?demo=forest&terrain-scene=forest-canopy&terrain-benchmark=baseline`
- `?demo=dream-ether&terrain-scene=ether-valley&terrain-benchmark=baseline`

## Metricas A Registrar

- FPS medio
- frame time promedio
- frame time p95
- draw calls
- active meshes
- notas visuales
- preset activo
- flags activas
- fecha
- hardware
- navegador

## Convencion

Crear un archivo por corrida importante, por ejemplo:

- `baseline-2026-03-08.md`
- `material-preview-2026-03-08.md`
- `hydrology-phase0-2026-03-18.md`
