# ADR 0001: Adoptar Estrategia Hibrida De Superficie Para Terreno

## Estado

- Aceptado
- Fecha: 2026-03-08

## Contexto

El motor necesita mejorar el aspecto del terreno, reducir la lectura cubica en primer plano y habilitar modificaciones futuras por organismos autonomos sin sacrificar:

- rendimiento por chunks
- arquitectura basada en workers
- edicion voxel discreta
- mantenibilidad del mesher y del pipeline de render

Las alternativas de mayor realismo geometrico, como marching cubes global o subvoxels globales, incrementan demasiado el coste tecnico y operativo para la etapa actual.

El analisis del repositorio muestra que el sistema ya separa razonablemente bien:

- simulacion voxel
- meshing
- materiales
- renderers

Eso hace viable una mejora fuerte apoyada en materiales, metadatos de superficie y geometria hibrida localizada.

## Decision

Se adopta una estrategia hibrida de terreno con estas reglas:

1. El mundo voxel sigue siendo la fuente de verdad para simulacion, IA, persistencia y colisiones.
2. Se introduce una capa derivada de metadatos de superficie por chunk.
3. La primera mejora visual se hace en materiales y shaders, no en geometria global.
4. La mejora de silueta se limita a materiales organicos y zonas cercanas a camara.
5. Todo cambio entra detras de feature flags y con presupuestos de rendimiento.

## Alternativas Consideradas

### Alternativa A: Reducir tamaño global de voxel

Pros:

- mejora geometrica directa

Contras:

- coste alto de memoria
- mas coste de meshing y updates
- mas complejidad para simulacion y herramientas

Decision:

- descartada para primera etapa

### Alternativa B: Marching cubes global

Pros:

- silueta muy natural

Contras:

- complejidad alta en colisiones y edicion
- coste de mantenimiento alto
- peor compatibilidad con simulacion discreta actual

Decision:

- descartada para primera etapa

### Alternativa C: Capa hibrida de superficie

Pros:

- alto impacto visual por coste moderado
- conserva el modelo voxel actual
- compatible con rollout incremental y rollback rapido

Contras:

- requiere disciplina con flags y deuda tecnica
- exige medir rendimiento por fases

Decision:

- aceptada

## Consecuencias

### Positivas

- permite mejorar visuales sin reescribir el engine
- deja espacio para integrar erosion, humedad y organismos autonomos
- favorece una evolucion segura con fallbacks rapidos

### Negativas

- introduce mas configuracion y posibles flags temporales
- exige benchmarks y snapshots para evitar regresiones silenciosas

## Guardrails

- no introducir geometria enriquecida global por defecto
- no romper el presupuesto de frame time para activar una fase por defecto
- centralizar flags y decisiones de rollout
- registrar decisiones grandes en ADRs posteriores

## Seguimiento

ADRs esperados a continuacion:

- ADR de feature flags de terreno
- ADR de metadatos de superficie
- ADR de piezas de transicion cercanas a camara
