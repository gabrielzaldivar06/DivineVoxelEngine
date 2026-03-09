# Material Preview Closeout 2026-03-09

## Metadata

- Fecha: 2026-03-09
- Autor: GitHub Copilot
- Base comparada: `Docs/benchmarks/baseline-2026-03-09.md`
- Renderer validado: `classic`
- Preset validado: `material-preview`
- Metodo: validacion visual manual sobre preview local con HUD activo

## Escena: rocky-overview

- URL: `/?demo=classic&terrain-scene=rocky-overview&terrain-benchmark=material-preview&terrain-v2=1&terrain-triplanar=1&terrain-wetness=1&renderer=classic`
- Flags: `visualV2, materialTriplanar, materialWetness, surfaceMetadata`
- FPS medio: 40.45
- Frame Avg: 23.72 ms
- Frame P95: 45.77 ms
- Draw Calls: 505627
- Active Meshes: 550
- Comparacion visual: mejor lectura de relieve, bordes y separacion roca/suelo sin el sobre-tinte extremo de la pasada agresiva previa.

## Escena: forest-canopy

- URL: `/?demo=forest&terrain-scene=forest-canopy&terrain-benchmark=material-preview&terrain-v2=1&terrain-triplanar=1&terrain-wetness=1&renderer=classic`
- Flags: `visualV2, materialTriplanar, materialWetness, surfaceMetadata`
- FPS medio: 120.01
- Frame Avg: 8.37 ms
- Frame P95: 12.63 ms
- Draw Calls: 371934
- Active Meshes: 415
- Comparacion visual: se mantiene la fantasia cromatica del bioma, pero con mejor lectura de densidad, copas y separacion de planos.

## Escena: ether-valley

- URL: `/?demo=dream-ether&terrain-scene=ether-valley&terrain-benchmark=material-preview&terrain-v2=1&terrain-triplanar=1&terrain-wetness=1&renderer=classic`
- Flags: `visualV2, materialTriplanar, materialWetness, surfaceMetadata`
- FPS medio: 55.34
- Frame Avg: 12.97 ms
- Frame P95: 31.21 ms
- Draw Calls: 55961
- Active Meshes: 784
- Comparacion visual: la atmosfera exotica sigue presente, pero la roca recupera volumen y la escena deja de verse neon por accidente.

## Cierre

- Fase 1 queda cerrada en el camino clasico estable.
- La mejora principal es de lectura estructural y respuesta material, no de cambio topologico.
- El siguiente paso correcto es abrir `surface metadata` como fase estructural controlada.
- La automatizacion ya incorpora los flags de `material-preview`, pero la captura final de screenshots en Playwright sigue siendo inestable sobre escenas WebGL y queda como ajuste menor fuera del alcance de esta fase.