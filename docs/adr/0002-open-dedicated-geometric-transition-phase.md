# ADR 0002: Abrir Fase Geometrica Dedicada Para Transition Meshes Y Caps Fisicos

## Estado

- Aceptado
- Fecha: 2026-03-09

## Contexto

Las fases 1 a 3 ya cerraron el camino clasico estable con mejoras shader-first, metadata de superficie y una aproximacion visual de overlays/silueta cercana.

El siguiente salto de calidad pedido es introducir piezas geometricas reales para suavizar la lectura cubica en primer plano. Ese trabajo no cabe de forma segura dentro del mismo rollout shader-only porque cambia:

- la forma emitida por el mesher
- el presupuesto de vertices por chunk
- la complejidad de elegibilidad por material y vecindad
- la estrategia de rollback y validacion

El repositorio ya dispone de bases utiles para esta fase:

- geometria compilada por nodos
- geometria condicional en LUTs
- pipeline de meshing por chunk
- flags de terreno para `transitionMeshes` y `nearCameraHighDetail`

Pero todavia no existe una ruta geometrica dedicada, medida y separada del camino clasico estable usado hasta ahora.

## Decision

Se abre una fase geometrica dedicada para `transition meshes` reales y caps fisicos con estas reglas:

1. La geometria enriquecida sera una ruta separada del camino clasico estable shader-only.
2. La simulacion voxel seguira siendo la fuente de verdad.
3. Las piezas reales se limitaran a materiales blandos/organicos y a radio corto.
4. La roca estructural y construccion artificial seguiran cubicas por defecto en la primera iteracion.
5. El rollout requerira fallback exacto a cubo normal y presupuesto de costo por chunk.

## Alternativas Consideradas

### Alternativa A: seguir extendiendo solo shader

Pros:

- barata
- reversible
- ya integrada en el camino estable

Contras:

- no produce silueta real
- no resuelve caps fisicos ni transiciones geometricas autenticas

Decision:

- insuficiente para el objetivo nuevo

### Alternativa B: meter piezas geometricas directo en el camino estable actual

Pros:

- menos docs y menos estructura de rollout

Contras:

- mezcla deuda shader-only con deuda de mesher
- hace mas fragil el baseline estable
- complica rollback y validacion

Decision:

- descartada

### Alternativa C: abrir fase geometrica dedicada

Pros:

- separa riesgos
- permite medir meshing y draw cost de forma aislada
- respeta el camino clasico estable ya cerrado

Contras:

- agrega una fase mas al roadmap
- exige su propio preset, checklist y validacion

Decision:

- aceptada

## Consecuencias

### Positivas

- el trabajo geometrico ya no queda implícito ni mezclado con la ruta estable
- permite prototipar caps/rampas sin reabrir Fase 3
- facilita medir el costo real del enriquecimiento geometrico

### Negativas

- el roadmap gana una fase estructural adicional
- el equipo debe mantener separadas ruta visual estable y ruta geometrica experimental/controlada

## Guardrails

- no cambiar colisiones base en la primera iteracion
- no aplicar piezas geometricas globalmente
- no introducir marching cubes ni malla continua
- priorizar cap superior y rampa simple antes de cualquier catalogo grande de piezas

## Seguimiento

Documentos abiertos por esta decision:

- `Docs/phase-4-geometry-todo.md`
- actualizacion del roadmap en `Docs/terrain-hybrid-rendering-spec.md`