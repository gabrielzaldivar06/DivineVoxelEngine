# Fase 1 To Do

## Objetivo

Cerrar la primera mejora visual de terreno sobre el renderer clasico estable con cambios reversibles, iteracion rapida y benchmark minimo.

## Tareas

- [x] Identificar el punto de insercion mas seguro en el renderer estable.
- [x] Aplicar un perfil visual global detras de `terrain.visualV2`.
- [x] Aplicar tuning material global detras de `terrain.materialTriplanar` y `terrain.materialWetness`.
- [x] Migrar la ruta visible al renderer clasico estable.
- [x] Introducir diferenciacion por clase de material en shader clasico.
- [x] Hacer una iteracion agresiva final de shader para pendiente, borde y lectura superficial.
- [x] Validar diferencias visuales claras en las 3 escenas canonicas.
- [x] Registrar una sola comparacion contra baseline al cierre de la fase.
- [x] Cerrar Fase 1 y abrir `surface metadata` como siguiente fase estructural.

## Alcance

Esta fase no modifica el mesher ni la topologia voxel. Solo ajusta shader y respuesta material del camino clasico estable.

## Flags

- `terrain-v2`
- `terrain-triplanar`
- `terrain-wetness`

## Criterio De Salida

La fase queda cerrada cuando las escenas canonicas muestren una mejora visual perceptible con impacto de rendimiento pequeno y rollback inmediato por flag.

## Estado

Fase 1 cerrada el 2026-03-09 sobre el renderer clasico estable. Referencia de cierre: `Docs/benchmarks/material-preview-2026-03-09.md`.