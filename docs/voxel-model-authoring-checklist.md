# Voxel Model Authoring Checklist

Checklist corta para agregar o modificar Geometry, Model y `dve_model_data` sin abrir otra fuente de verdad ni romper la validacion.

## Fuente De Verdad

1. Confirmar que el cambio vive en `packages/vlox/src/Voxels/*`.
2. No usar `External/*` como implementacion activa.
3. Si existe material duplicado fuera de `packages/*`, tratarlo solo como referencia temporal.

## Geometria

4. Definir si hace falta geometria nueva o si una existente se puede reutilizar.
5. Elegir el tipo de nodo correcto: `box`, `quad`, `triangle` o `custom`.
6. Declarar argumentos reutilizables en vez de hardcodear texturas o UVs cuando el asset vaya a tener variantes.
7. Revisar si hace falta `divisor`, `cullingProcedure` o `doNotBuildRules`.

## Modelo

8. Mantener la composicion en el modelo, no en el voxel.
9. Usar `stateSchema` para orientaciones o variantes propias del voxel.
10. Usar `relationsSchema` cuando la forma dependa de vecinos.
11. Reutilizar la misma geometria con `position`, `rotation`, `scale` o `flip` antes de crear otra casi igual.

## Voxel

12. Conectar el voxel con `dve_model_data.id` correcto.
13. Pasar inputs por `dve_model_data.inputs` usando nombres claros y consistentes.
14. Confirmar que el material y las texturas usadas existen en el catalogo real.
15. Si el voxel necesita mod o state strings, verificar que coinciden exactamente con el schema compilado.

## Validacion

16. Rebuild de cualquier paquete que cambie y luego rebuild del demo que consume ese `dist`.
17. Validar al menos un caso real en escena, no solo tipos o docs.
18. Comparar Classic y PBR si el cambio toca lectura visual o materiales.
19. Si el cambio es para benchmark o preset especifico, probar la URL exacta del escenario.

## Ejemplo Actual De Referencia

Para una demostracion real de estructuras con geometria distinta dentro del flujo voxel, revisar el escenario de playa en:

- [demos/Vlox/src/Contexts/Generator/Types/Beach.ts](../demos/Vlox/src/Contexts/Generator/Types/Beach.ts)

Ese escenario ahora coloca un showcase pequeno usando:

- `dve_dream_fence`
- `dve_dread_stone_thin_panel`
- `dve_dread_stone_stair`
- `dve_dream_candle`

La idea es que el equipo tenga un punto visible para validar varias geometries y composiciones en un benchmark ya conocido.