# Fase 2 To Do

## Objetivo

Introducir `surface metadata` real en el pipeline estable para que el renderer clasico consuma datos derivados de superficie desde el mesher, sin cambiar topologia voxel ni romper rollback por flag.

## Tareas

- [x] Reservar layout de vertex para metadata de superficie.
- [x] Emitir metadata por vertice desde el mesher voxel.
- [x] Propagar metadata a los buffers Babylon multi y single buffer.
- [x] Consumir metadata en el shader clasico estable.
- [x] Mantener rollback inmediato con `terrain.surfaceMetadata`.
- [x] Documentar el payload inicial de metadata y dejar abierta la siguiente fase.

## Payload Inicial

- `metadata.x`: top exposure derivada de la normal del vertice.
- `metadata.y`: slope derivado de la normal del vertice.
- `metadata.z`: cavity aproximada derivada del AO por vertice.
- `metadata.w`: marca simple de cara superior reservada para futuras capas.

## Alcance

Esta fase sigue sin cambiar colisiones ni topologia voxel. El objetivo es abrir un canal de datos de superficie estable entre mesher y shader para preparar overlays, erosion y humedad persistente sin rehacer el pipeline.

## Criterio De Salida

La fase queda cerrada cuando `terrain.surfaceMetadata` deja de ser un flag vacio, afecta el resultado del shader clasico estable y compila sin romper el camino actual.

## Estado

Fase 2 implementada el 2026-03-09 en el renderer clasico estable. La siguiente fase natural es `surface overlays` o metadatos mas ricos por chunk/vecindad.