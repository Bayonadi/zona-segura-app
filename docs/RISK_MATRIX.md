# ⚠️ Matriz de Riesgos — Zona Segura

**Responsable:** Wilfran Betancourt (Director de Proyecto)  
**Última actualización:** Junio 2025

---

## 📊 Escala de Evaluación

### Probabilidad
| Nivel | Valor | Descripción |
|-------|-------|-------------|
| Muy Baja | 1 | Poco probable que ocurra (< 10%) |
| Baja | 2 | Podría ocurrir en algunos casos (10–30%) |
| Media | 3 | Podría ocurrir (30–50%) |
| Alta | 4 | Es probable que ocurra (50–70%) |
| Muy Alta | 5 | Casi seguro que ocurrirá (> 70%) |

### Impacto
| Nivel | Valor | Descripción |
|-------|-------|-------------|
| Muy Bajo | 1 | Impacto mínimo, no afecta entregables |
| Bajo | 2 | Pequeño retraso o ajuste menor |
| Medio | 3 | Retraso significativo o funcionalidad reducida |
| Alto | 4 | Falla de un módulo importante |
| Muy Alto | 5 | Falla total del proyecto |

### Nivel de Riesgo = Probabilidad × Impacto
| Rango | Nivel | Color |
|-------|-------|-------|
| 1–4 | 🟢 Bajo | Verde |
| 5–9 | 🟡 Medio | Amarillo |
| 10–16 | 🔴 Alto | Rojo |
| 17–25 | 🚨 Crítico | Rojo oscuro |

---

## 📋 Registro de Riesgos

### Riesgos Técnicos

| ID | Riesgo | Categoría | P | I | Nivel | Plan de Mitigación | Responsable |
|----|--------|-----------|---|---|-------|--------------------|-------------|
| RT-01 | Cuota de la API de Gemini agotada | Técnico | 3 | 4 | 🔴 Alto (12) | Implementar caché de respuestas; tener Groq como fallback | Daniela |
| RT-02 | Pérdida o corrupción de la base de datos SQLite | Técnico | 2 | 5 | 🔴 Alto (10) | Backups automáticos; modo WAL activo; scripts de migración | Margit |
| RT-03 | Vulnerabilidad de seguridad en autenticación | Seguridad | 2 | 5 | 🔴 Alto (10) | bcrypt para passwords; validación de inputs; pruebas de seguridad | Margit + Daniela |
| RT-04 | Incompatibilidad de dependencias npm | Técnico | 3 | 3 | 🟡 Medio (9) | Fijar versiones exactas en package.json; lockfile en git | Daniela |
| RT-05 | Falla en la integración de mapas (Leaflet) | Técnico | 2 | 3 | 🟡 Medio (6) | Pruebas en diferentes navegadores; fallback a lista de recursos | Daniela |
| RT-06 | Latencia alta en respuestas de IA | Rendimiento | 3 | 2 | 🟡 Medio (6) | Indicadores de carga; timeouts; mensajes de error amigables | Daniela |
| RT-07 | Problemas con Docker en diferentes SO | DevOps | 3 | 3 | 🟡 Medio (9) | Probar en Linux, Windows y Mac; documentar prerequisitos | Margit |

### Riesgos del Equipo

| ID | Riesgo | Categoría | P | I | Nivel | Plan de Mitigación | Responsable |
|----|--------|-----------|---|---|-------|--------------------|-------------|
| RE-01 | Miembro del equipo abandona el proyecto | Equipo | 1 | 5 | 🟡 Medio (5) | Documentar todo el código; compartir conocimiento entre miembros | Wilfran |
| RE-02 | Sobrecarga de trabajo en un solo miembro | Equipo | 3 | 3 | 🟡 Medio (9) | Distribución equitativa revisada en cada sprint; retrospectivas | Wilfran |
| RE-03 | Conflictos de merge en Git | Técnico | 4 | 2 | 🟡 Medio (8) | Branch por feature; code reviews antes de merge; reuniones de sync | Todos |
| RE-04 | Falta de disponibilidad en fechas clave | Equipo | 2 | 3 | 🟡 Medio (6) | Calendario compartido; buffer de tiempo en el cronograma | Wilfran |

### Riesgos del Negocio / Proyecto

| ID | Riesgo | Categoría | P | I | Nivel | Plan de Mitigación | Responsable |
|----|--------|-----------|---|---|-------|--------------------|-------------|
| RN-01 | Cambio de alcance durante el desarrollo | Alcance | 3 | 4 | 🔴 Alto (12) | Definir alcance fijo para MVP; proceso formal de change requests | Wilfran + Said |
| RN-02 | Requisitos de privacidad más estrictos | Legal | 2 | 4 | 🟡 Medio (8) | Diseñar con privacidad por defecto; datos mínimos necesarios | Todos |
| RN-03 | La IA genera respuestas médicas incorrectas | Ético | 3 | 5 | 🚨 Crítico (15) | Prompt engineering cuidadoso; disclaimers claros; recomendar siempre consulta médica | Daniela + Said |
| RN-04 | Retraso en entregables por subestimación | Planificación | 3 | 3 | 🟡 Medio (9) | Estimaciones con buffer; alertas tempranas; ajuste del scope | Wilfran |

---

## 🗺️ Mapa de Calor de Riesgos

```
IMPACTO
  5 │  RE-01        RT-02  RT-03  RN-03
    │               
  4 │        RN-02  RT-01  RN-01  
    │               
  3 │  RE-04  RT-05  RE-02  RT-04  RT-07
    │  RT-06         RE-03  RN-04
    │               
  2 │        RT-06  RE-03         
    │               
  1 │               
    └─────────────────────────────────────── PROBABILIDAD
       1      2      3      4      5
```

---

## ✅ Estado Actual de Riesgos Críticos

| ID | Riesgo | Estado | Última Revisión |
|----|--------|--------|-----------------|
| RN-03 | IA genera respuestas incorrectas | 🟡 Mitigado parcialmente | Junio 2025 |
| RT-01 | Cuota API Gemini agotada | 🟢 Mitigado (Groq como fallback) | Junio 2025 |
| RT-02 | Corrupción BD SQLite | 🟢 Mitigado (WAL mode activo) | Junio 2025 |
| RN-01 | Cambio de alcance | 🟡 Monitoreo activo | Junio 2025 |

---

## 📝 Registro de Incidencias

| Fecha | ID Riesgo | Descripción del Incidente | Impacto Real | Acciones Tomadas |
|-------|-----------|--------------------------|--------------|------------------|
| — | — | Sin incidencias registradas aún | — | — |

---

## 🔄 Plan de Revisión

La Matriz de Riesgos se revisa:
- **Al inicio de cada sprint** — Wilfran lidera la revisión con el equipo
- **Al ocurrir un incidente** — Actualización inmediata
- **Al finalizar el proyecto** — Lecciones aprendidas
