# DVE Tier 3 — Simulación Física Avanzada (Post DM-5)

## Objetivo

Extensiones de simulación física avanzada para DivineVoxelEngine que van más allá del Dissolution Mesh. Estas mejoras requieren **nuevos sistemas** (buffers de estado, autómatas celulares, BRDFs complejos) y se planifican para después de completar las 6 fases del plan principal (DM-0 a DM-5).

## Prerrequisitos

- [ ] DM-5 completado (Dissolution Mesh fases 0-5 funcionales)
- [ ] Pipeline PBR + Physics Tags estable
- [ ] Performance baseline: >60 FPS con dissolution + splats activos

## Leyenda

| Marca | Significado |
|-------|-------------|
| `[futuro]` | Planificado para post DM-5 |
| `[investigación]` | Requiere prototipo/benchmark antes de commit |

---

## T3-1 — Stress Propagation & Fatigue Visual `[futuro]`

**Objetivo**: Acumular "daño" per-voxel que se propaga a vecinos y modifica la apariencia visual (microcracks, decoloración, deformación progresiva).

### Concepto

Cada voxel mantiene un valor `stressFatigue` (0-1) que aumenta cuando:
- Recibe impactos (pre-destrucción)
- Vecinos son destruidos (stress propagation)
- Ciclos térmicos (freeze/thaw) si se implementa clima

El fatigue visual se manifiesta en:
- Microcracks: líneas de fractura visibles en la textura (normal map perturbation)
- Decoloración: materiales fatigados se aclaran/oscurecen
- Deformación: pullStrength aumenta con fatigue (material "se ablanda")
- Threshold de fractura: fatigue alto → shearStrength efectivo decrece

### Arquitectura

```
 EVENTO (impacto, destrucción vecino, ciclo térmico)
       │
       ▼
 StressAccumulator (CPU, per-voxel)
       │
       ├─ stressFatigue[voxel] += damageAmount
       │
       ├─ Propagación a vecinos (6 cardinales):
       │    neighbor.stressFatigue += source.stressFatigue * 0.15 * (1.0 / dist)
       │
       └─ Clamp a [0, 1]
       │
       ▼
 Re-mesh del sector (stressFatigue se bake en vertex data)
       │
       ▼
 Shader (fragment):
   ├─ Microcrack lines (normal perturbation alineada con stress direction)
   ├─ Albedo shift (desaturación proporcional a fatigue)
   └─ pullStrength boost (material fatigado se deforma más)
```

### Desafíos Técnicos

| Desafío | Complejidad | Notas |
|---------|-------------|-------|
| Almacenamiento per-voxel | Alta | Requiere buffer separado — no cabe en stride 28. Opciones: Map<voxelKey, float>, typed array por sector |
| Propagación | Media | BFS limitado a 3-4 vecinos de profundidad. Async para no bloquear frame |
| Re-mesh trigger | Media | Solo re-meshar cuando delta fatigue > 0.1 (evitar re-mesh por cambios mínimos) |
| Padding slot | Media | Necesita 1 padding slot para fatigue. Conflicto con slots existentes (3,7,11,17,26,27 todos asignados) → requiere encoding creativo o extensión de stride |

### GLSL Conceptual

```glsl
#ifdef DVE_STRESS_FATIGUE
  float fatigue = vStressFatigue;  // baked en vertex data
  
  // Microcracks: líneas de normal perturbation alineadas con stress tensor
  vec3 crackDir = normalize(hash33(worldPos * 5.0) * 2.0 - 1.0);
  float crackIntensity = smoothstep(0.3, 0.8, fatigue) * 0.4;
  vec3 crackPerturb = crackDir * sin(dot(worldPos, crackDir) * 30.0) * crackIntensity;
  normalUpdated = normalize(normalUpdated + crackPerturb);
  
  // Decoloración por fatiga (desaturación)
  float desatAmount = fatigue * 0.3;
  float luma = dot(finalColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  finalColor.rgb = mix(finalColor.rgb, vec3(luma), desatAmount);
#endif
```

### Estimación de Datos

- 1 float per voxel activo (~50k voxels en vista típica) = 200KB
- Propagation BFS: 6 vecinos × 3 capas = 18 lookups por evento. Manejable.
- Re-mesh: solo sectores donde fatigue cambió significativamente (delta > 0.1)

---

## T3-2 — Translocación de Sedimento (Deposición) `[futuro]`

**Objetivo**: Los splats de dissolution no solo se "evaporan" — se re-depositan. El material erosionado de un voxel se acumula como depósitos en las superficies debajo, creando sedimento visible.

### Concepto

```
 EROSION (arriba)                    DEPOSICIÓN (abajo)
 ═══════════════                     ════════════════════
 
 ┌─────────┐
 │ Dirt    │ ← dissolutionProximity alto
 │ ·  · · │ ← fragmentos se "caen"
 └────┬────┘
      │ Gravedad
      ▼
 ┌─────────┐
 │ Stone   │
 │ ░░░░░░░ │ ← sedimento depositado (splats acostados)
 └─────────┘
```

### Mecánica

1. **Fuente**: Voxels con `dissolutionProximity > 0.4` en caras superiores emiten "sedimento potencial"
2. **Raycast down**: Para cada sub-vertex emisor, raycast hacia abajo hasta encontrar superficie sólida
3. **Depósito**: Generar splat acostado (normal = up) en el punto de impacto con:
   - Color: heredado del material fuente (dirt deposits mantienen color dirt)
   - Scale: proporcional a dissolutionProximity de la fuente
   - Opacity: baja (0.1-0.3) — acumulativo con otros depósitos
4. **Acumulación**: Múltiples depósitos en la misma zona se suman (opacity stack)
5. **Budget**: Max 200 depósitos por sector. Estáticos (baked en mesher).

### Desafíos Técnicos

| Desafío | Complejidad | Notas |
|---------|-------------|-------|
| Raycast eficiente | Alta | El voxel engine ya tiene raycast. Pero hacerlo per-sub-vertex en meshing puede ser costoso → limitar a 1 ray por 4 sub-vertices |
| Cross-sector deposits | Alta | Un voxel puede depositar sedimento en un sector diferente → requiere coordinación cross-sector |
| Color blending | Media | El depósito hereda color del material fuente pero se renderiza sobre material destino → alpha blend en shader |
| Orientación del splat | Baja | Siempre normal=up (yace sobre la superficie). Variación mínima con hash. |

### Resultado Visual Esperado

- Debajo de una pared de dirt con dissolution, la roca tiene una película fina de color tierra
- Acantilados de arena depositan arena en las repisas inferiores
- El sedimento se acumula con el tiempo (más dissolution → más depósito)

---

## T3-3 — Material State Transitions (Autómata Celular Termodinámico) `[investigación]`

**Objetivo**: Implementar transiciones de estado entre materiales basadas en condiciones ambientales: temperatura, humedad, presión. Dirt + water → Mud. Mud + heat → Clay. Water + cold → Ice.

### Concepto

```
 CICLO DEL SUELO:
 
 Dirt ──[+water]──→ Mud ──[+heat]──→ Clay ──[+time]──→ Terracotta
  ↑                  │                                      │
  └──[+dry wind]─────┘           Sand ←──[+erosion]─────────┘
 
 CICLO DEL AGUA:
 
 Water ──[cold]──→ Ice ──[heat]──→ Water ──[heat+]──→ Steam (particles)
 
 CICLO DE ROCA:
 
 Rock ──[+water+acid]──→Ite ──[ + dissolution]──→ Sand ──[+pressure]──→ Sandstone→ Rock
```

### Arquitectura

```
 CellularAutomaton (tick-based, async CPU)
       │
       ├─ Per-voxel state: { materialId, temperature, humidity, age }
       │
       ├─ Neighborhood query: 6 cardinal neighbors' state
       │
       ├─ Transition rules:
       │    if (material == DIRT && humidity > 0.7):
       │      material = MUD
       │      onTransition(oldMat, newMat, position)
       │
       └─ Output: voxel material changes → trigger re-mesh
```

### Reglas de Transición (Subset Inicial)

| Material Fuente | Condición | Material Destino | Reversible |
|----------------|-----------|-----------------|------------|
| Dirt | humidity > 0.7 | Mud | Sí (dry → Dirt) |
| Mud | temperature > 40°C por >10 ticks | Clay | No |
| Water | temperature < 0°C | Ice | Sí (heat → Water) |
| Ice | temperature > 0°C | Water | Sí |
| Sand | pressure (voxels encima) > 10 | Sandstone | No |
| Flora | temperature > 60°C | Dead Flora | No |
| Dead Flora | time > 100 ticks | Dirt | No |

### Desafíos Técnicos

| Desafío | Complejidad | Notas |
|---------|-------------|-------|
| Per-voxel state storage | Muy Alta | Necesita temperature, humidity, age per voxel. Millones de voxels. Opciones: solo voxels activos en superficie, sparse map |
| Tick rate vs performance | Alta | Autómata en todos los voxels visibles cada tick es prohibitivo. Solución: solo procesar voxels de superficie con WorldContext, 1 tick cada 10 frames |
| Material swap visual | Media | Cambiar materialId = re-mesh del sector. Rate limit: max 5 swaps por sector por tick |
| Humidity/Temperature sources | Alta | Necesita sistema de clima (no existe). Alternativa inicial: derivar de worldContext (sunExposure→temperature proxy, enclosure→humidity proxy) |
| Cascading transitions | Media | Mud→Clay puede causar vecino Dirt→Mud si humidity se propaga → limitar propagación a 1 step per tick |

### Prototipo Sugerido

1. Implementar solo Dirt↔Mud (humidity threshold)
2. Humidity = enclosure × (1 - sunExposure) × rainCycle — reusar wet film data
3. Cuando humidity > 0.7 por 5 ticks consecutivos → swap dirt→mud
4. Benchmark: ¿cuántos voxels se procesan por tick sin caer debajo de 60 FPS?

---

## T3-4 — Anisotropic BRDF por Microestructura `[investigación]`

**Objetivo**: Reemplazar el BRDF isótropo estándar con un BRDF anisotrópico (Ward o GGX anisotrópico) donde la dirección de anisotropía viene del grain direction (Fase 1.7). Produce highlights elípticos que siguen la fibra del material.

### Concepto

```
 ISÓTROPO (actual)                   ANISOTRÓPICO (ward)
 ═════════════════                   ════════════════════
 
     ∗∗∗                                ═══════
   ∗∗ ∗ ∗∗                            ═══ ∗ ═══
 ∗∗   ∗   ∗∗                         ═══════════
   ∗∗ ∗ ∗∗                              specular
     ∗∗∗                                estirado en
                                        dirección del grano
 Highlight circular                  Highlight elíptico
 (misma roughness en                 (roughness diferente
 todas direcciones)                  parallel vs perpendicular al grano)
```

### Ward Anisotropic BRDF

```glsl
// Ward anisotropic specular
// T = tangent (grain direction), B = bitangent, N = normal
// alphaX = roughness paralelo al grano, alphaY = roughness perpendicular

float wardAniso(vec3 L, vec3 V, vec3 N, vec3 T, vec3 B, float alphaX, float alphaY) {
    vec3 H = normalize(L + V);
    float NdotH = max(dot(N, H), 0.0);
    float NdotL = max(dot(N, L), 0.0);
    float NdotV = max(dot(N, V), 0.0);
    
    float HdotT = dot(H, T);
    float HdotB = dot(H, B);
    
    float exponent = -2.0 * ((HdotT * HdotT) / (alphaX * alphaX) 
                            + (HdotB * HdotB) / (alphaY * alphaY)) 
                     / (1.0 + NdotH);
    
    float spec = exp(exponent) / (4.0 * 3.14159 * alphaX * alphaY 
                * sqrt(NdotL * NdotV));
    return max(spec, 0.0);
}
```

### Integración con DVE

- **Grain Direction** (ya existe en Fase 1.7): Madera=Y, piedra sedimentaria=XZ, tierra=hash(pos)
- Se necesita **tangent vector** en el vertex buffer. Opciones:
  1. Usar 1 padding slot para tangent direction encoded (2 ángulos → 1 float vía octahedral encoding)
  2. Derivar tangent en fragment shader desde grain direction + normal (cross product)
  3. Usar `dFdx/dFdy` para tangent frame (menos preciso pero gratis)
- **alphaX vs alphaY**: Ratio de anisotropía derivado del material:
  - Madera: alphaX=0.1 (liso paralelo al grano), alphaY=0.5 (rugoso perpendicular) → ratio 5:1
  - Piedra sedimentaria: alphaX=0.3, alphaY=0.5 → ratio 1.7:1
  - Tierra/arena: alphaX≈alphaY → prácticamente isótropo (sin cambio visual)
  - Default: isótropo (alphaX = alphaY = roughness)

### Desafíos Técnicos

| Desafío | Complejidad | Notas |
|---------|-------------|-------|
| Tangent vector storage | Media | No hay slot de padding libre. Opciones: derivar en shader, encoding compacto |
| Integración con Babylon PBR | Alta | Babylon usa GGX isótropo. Reemplazar el BRDF = hook profundo en `PBRMaterial`. Alternativa: solo agregar specular anisotrópico como add-on sobre el resultado PBR standard |
| Per-material anisotropy ratios | Baja | Lookup table en uniform buffer. Pocos materiales orgánicos necesitan esto |
| Correctitud energética | Media | Ward BRDF puede no conservar energía correctamente. GGX anisotrópico (Heitz 2014) es más correcto pero más costoso |

### Prototipo Sugerido

1. Solo madera inicialmente (anisotropía más obvia y necesaria)
2. Tangent = vec3(0,1,0) cross normal para madera (grano vertical)
3. Agregar Ward como término aditivo en fragment shader (no reemplazar GGX de Babylon)
4. Alpha ratio: `alphaX = roughness * 0.3, alphaY = roughness * 1.5`
5. Evaluar visualmente: ¿el highlight estirado mejora la lectura de "madera"?

---

## Resumen de Dependencias

```
 DM-5 (Fractura+Temporal) ────┐
                               │
                               ▼
                    ┌─── Tier 3 Ready ───┐
                    │                     │
                    ▼                     ▼
              T3-1 Stress          T3-4 Aniso BRDF
              & Fatigue            (investigación)
                    │
                    ▼
              T3-2 Sediment        T3-3 Cellular
              Deposition           Automaton
              (depende T3-1        (investigación)
               para triggers)
```

- **T3-1** y **T3-4** pueden desarrollarse en paralelo (sin dependencia mutua)
- **T3-2** se beneficia de T3-1 (fatigue triggers → sediment emission) pero puede implementarse sin él
- **T3-3** es el más ambicioso y requiere prototipo/benchmark antes de commit

## Notas de Implementación

- Todos estos sistemas requieren **storage per-voxel** más allá del stride 28. Considerar un buffer auxiliar (`VoxelStateBuffer`) con Map<voxelKey, StateData>.
- El impacto en performance depende de cuántos voxels activos procesan por frame. Target: <2ms CPU para T3-1/T3-2, <5ms para T3-3.
- **T3-4** es puro shader (0 costo CPU extra) pero requiere integración cuidadosa con el PBR de Babylon.
- Ninguno de estos es necesario para el gradiente Sólido→Curva→Disolución→Splats→Aire — son mejoras de fidelidad post-completion.
