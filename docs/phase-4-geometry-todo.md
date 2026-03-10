# Fase 4 To Do

## Objetivo

Ampliar la ruta geometrica de superficie ya abierta en Fase 3 para cubrir un catalogo mas rico de piezas, mejor gating por distancia y presupuesto medible.

## Principio Rector

La simulacion voxel sigue siendo la fuente de verdad. Esta fase solo enriquece la geometria renderizada en primer plano y bajo presupuesto estricto.

## Alcance

- piezas de transicion adicionales para materiales blandos y organicos
- esquinas convexas/concavas y variantes de rampa mas precisas
- activacion por proximidad real y material
- fallback inmediato a cubo normal cuando el flag este apagado

## Fuera De Alcance

- marching cubes global
- cambio de colisiones base
- reemplazo del pipeline clasico estable
- rollout por defecto en todos los chunks sin LOD ni presupuesto

## Tareas

- [x] Definir un conjunto minimo inicial de piezas: cap y hombro/rampa simple.
- [x] Elegir un punto de insercion inicial en mesher para top faces organicas.
- [x] Definir criterios base de elegibilidad por material, cara y vecindad.
- [x] Expandir el conjunto de piezas a esquina convexa y esquina concava dedicadas.
- [x] Refinar la vecindad para evitar sobregeometria en casos mixtos.
- [ ] Limitar la generacion a chunks cercanos a camara.
- [ ] Mantener fallback exacto a cubo normal fuera del radio objetivo.
- [x] Añadir flags y preset de prueba dedicados para la ruta geometrica.
- [x] Crear validacion visual separada del camino shader-only.
- [ ] Medir costo de vertex count, draw calls y tiempo de meshing solo al cierre de la fase.

## Progreso Reciente

- preset dedicado `phase-4-geometry` abierto en demo
- setting compartido `transitionMeshMaxDistance` abierto para gating real
- hook de culling preparado para apagar meshes marcados como `transitionGeometry` fuera del radio objetivo
- geometria de transicion separada del mesh base mediante canal/material id dedicado para que el gating por distancia actue de forma selectiva
- refinada la vecindad del mesher: hombros y convex corners ahora solo se emiten contra hueco real; diagonales renderables no opacas se excluyen para evitar piezas mixtas ruidosas
- validacion manual en navegador ejecutada con el mismo preset y tres radios: `0`, `96`, `999`
- el HUD mostro tres escalones claros al variar solo `terrain-transition-max-distance`:
	- `0` -> `Draw Calls: 167581`, `Active Meshes: 415`
	- `96` -> `Draw Calls: 451818`, `Active Meshes: 487`
	- `999` -> `Draw Calls: 900819`, `Active Meshes: 720`
- las capturas siguen siendo algo ruidosas durante la generacion inicial del mundo, pero la señal cuantitativa confirma que el gating ya afecta de forma selectiva al canal de transicion
- segunda pasada de validacion tras refinar vecindad: el mismo preset siguio respondiendo por radio (`0` -> `160` draw calls, `96` -> `599`, `999` -> `2200`), confirmando que el gating selectivo sigue vivo con reglas de vecindad mas conservadoras
- tercera pasada de limpieza visual ejecutada sobre el preset geometrico: `addVoxelQuad` ya actualiza indices/vertices en el builder objetivo correcto, los materiales `__transition` solo se registran para materiales organicos, y caps/hombros/esquinas volvieron a una emision de una sola piel para recortar sobregeometria
- el preset `phase-4-geometry` ahora trabaja con una ventana mas corta y limpia (`transitionMeshMinDistance = 24`, `transitionMeshMaxDistance = 48`) para concentrar las piezas geometricas solo en primer plano
- el sampler de atlas conserva upscale cuando `textureSize > 16`, reduce anisotropy a `2` con `transitionMeshes`, y baja a `1` cuando el upscale llega a `3x` para no sobre-filtrar piezas finas
- validacion manual posterior en `rocky-overview` con `terrain-transition-max-distance=64`: sin errores de consola, con una lectura warm-up dependiente entre ~`32504` y `357848` draw calls y `143` a `397` meshes activas; la variacion confirma que el mundo aun necesita madurar antes de medir fino, pero el coste ya no vuelve al estado explosivo anterior y la escena muestra menos cards negros/flotantes
- el estado visual mejora pero no queda cerrado: aun persisten relieve tosco y clutter geometrico en laderas, asi que la siguiente iteracion debe limpiar piezas internas y pulir la silueta antes de reabrir radio o densidad
- nueva pasada de refinamiento aplicada: el mesher deja de emitir hombros/esquinas cuando las diagonales quedan bloqueadas por materiales incompatibles, la silueta gana caps mas insetados y pockets concavos mas profundos, el shader clasico reduce edge wear/microvariation/wetness agresivos, y el preset geometrico sube a `texture upscale = 3` con `camera fov = 62`
- el HUD de benchmark ahora exporta `window.__DVE_TERRAIN_BENCHMARK__`, muestra `Samples`, `Warmup` y `Stable`, y el script `benchmark-baseline.mjs` consume esa señal para esperar una captura mas estable en lugar de depender solo del DOM
- validacion manual actual en `rocky-overview` con `demo=classic&terrain-benchmark=phase-4-geometry`: preset activo, `upscale = 3`, `fov = 62`, `transitionMeshMinDistance = 24`, `transitionMeshMaxDistance = 48`, HUD estable en `240` samples, y una lectura de referencia de ~`96 FPS`, `10.09 ms` frame avg y `1338` draw calls
- nueva pasada paralela de rendimiento/realismo: `DVEBRMeshCuller` ahora usa distance-squared para transition geometry y añade culling sectorial opcional por cono de visión y horizonte; los flags viven en terrain settings (`viewConeCulling`, `viewConeThreshold`, `horizonCulling`, `horizonExtraHeight`) y el preset `phase-4-geometry` los activa por defecto con umbrales conservadores
- el shader clasico suma un rim light muy ligero en bordes verticales, reduce oscurecimiento excesivo por cavity y refuerza desgaste por pendiente para dar lectura mas mineral sin cambiar geometría base
- validacion posterior en `rocky-overview` con los nuevos flags activos: sin errores de consola, HUD estable, `~69.80 FPS`, `9.29 ms` frame avg, `17.61 ms` P95 y `1189` draw calls; es una mejora cuantitativa frente a la iteración previa en draw calls, aunque la ganancia de FPS no debe tomarse como benchmark cerrado por sensibilidad al warm-up y a la posición exacta de cámara

## Pieza Minima RecomendadA

- cap superior suave para suelo/flora/cultivado
- hombro/rampa simple para pendientes blandas
- nada para roca estructural o materiales artificiales en la primera iteracion

## Guardrails

- no mezclar esta fase con la ruta clasica estable por defecto
- no introducir piezas fuera de radio corto
- no romper edicion voxel ni rebuild incremental por chunk
- cada pieza debe poder desactivarse por flag

## Criterio De Salida

La fase queda cerrada cuando el slice geometrico inicial de Fase 3 evoluciona a un set mas completo de piezas reales con gating por distancia autentico y presupuesto medible.

## Estado

Fase abierta el 2026-03-09 y reencuadrada tras completar en Fase 3 un slice geometrico minimo de caps, hombros y una primera pasada de esquinas convexas/concavas reales para top faces organicas.