# 📋 Plan de Proyecto — Zona Segura

**Equipo:** Wilfran Betancourt · Said Pacheco · Daniela Bayona · Margit Barrera  
**Fecha de inicio:** Junio 2025  
**Metodología:** Scrum (sprints de 2 semanas)

---

## 🎯 Objetivo del Proyecto

Desarrollar una aplicación web de salud sexual que permita a las personas acceder a información, triaje de riesgo con IA, recursos de salud cercanos y gestión privada de resultados médicos, garantizando anonimato y seguridad.

---

## 📊 Estructura de Desglose del Trabajo (EDT)

```
ZONA SEGURA
├── 1. Gestión del Proyecto
│   ├── 1.1 Definición de alcance y objetivos
│   ├── 1.2 Asignación de roles y responsabilidades
│   ├── 1.3 Cronograma (Diagrama Gantt)
│   ├── 1.4 Seguimiento con Trello
│   └── 1.5 Gestión de riesgos
│
├── 2. Diseño UX/UI
│   ├── 2.1 Investigación de usuarios
│   ├── 2.2 Wireframes de baja fidelidad
│   ├── 2.3 Prototipo Figma (alta fidelidad)
│   ├── 2.4 Sistema de diseño / Design tokens
│   └── 2.5 Revisiones y pruebas de usabilidad
│
├── 3. Desarrollo Frontend
│   ├── 3.1 Configuración del proyecto (Vite + React + TypeScript)
│   ├── 3.2 Módulo de autenticación (Login + Anónimo)
│   ├── 3.3 Sección de bienvenida y onboarding
│   ├── 3.4 Chat de triaje con IA
│   ├── 3.5 Mapa interactivo de recursos
│   ├── 3.6 Tarjetas de salud
│   └── 3.7 Botón de salida rápida
│
├── 4. Desarrollo Backend
│   ├── 4.1 Configuración Express.js
│   ├── 4.2 Diseño e implementación de base de datos (SQLite)
│   ├── 4.3 API REST — Autenticación
│   ├── 4.4 API REST — Chat / IA (Gemini)
│   ├── 4.5 API REST — Tarjetas de salud
│   └── 4.6 Documentación Swagger/OpenAPI
│
├── 5. QA y Pruebas
│   ├── 5.1 Plan de pruebas
│   ├── 5.2 Pruebas unitarias
│   ├── 5.3 Pruebas de integración
│   ├── 5.4 Pruebas de seguridad
│   └── 5.5 Pruebas de usabilidad
│
└── 6. DevOps e Infraestructura
    ├── 6.1 Dockerfile y docker-compose
    ├── 6.2 Pipeline CI/CD (GitHub Actions)
    ├── 6.3 Configuración de entornos (dev / staging / prod)
    └── 6.4 Monitoreo y logs
```

---

## 🗓️ Cronograma (Diagrama Gantt)

| Sprint | Período | Objetivo Principal | Responsable |
|--------|---------|-------------------|-------------|
| **Sprint 0** | Semana 1–2 | Setup, diseño inicial, wireframes | Todos |
| **Sprint 1** | Semana 3–4 | Autenticación + DB + Login UI | Daniela + Said |
| **Sprint 2** | Semana 5–6 | Chat IA + Backend AI | Daniela + Margit |
| **Sprint 3** | Semana 7–8 | Mapa + Tarjetas de Salud | Daniela + Said |
| **Sprint 4** | Semana 9–10 | QA, Docker, CI/CD | Margit + Wilfran |
| **Sprint 5** | Semana 11–12 | Pulido UI, Swagger, Entrega final | Todos |

### Detalle por Sprint

#### 🔷 Sprint 0 — Planificación y Setup
**Duración:** 2 semanas  
**Objetivos:**
- [ ] Definir alcance del proyecto
- [ ] Crear repositorio en GitHub
- [ ] Configurar tablero Trello
- [ ] Diseñar wireframes en Figma
- [ ] Configurar entorno de desarrollo

**Entregables:**
- Repositorio inicializado con estructura base
- Wireframes de todas las pantallas
- Documento de arquitectura técnica

---

#### 🔷 Sprint 1 — Autenticación y Base
**Duración:** 2 semanas  
**Objetivos:**
- [ ] Implementar sistema de registro / login
- [ ] Modo anónimo (sin cuenta)
- [ ] Configurar SQLite con esquema inicial
- [ ] Diseño de LoginPage en Figma y código

**Entregables:**
- Endpoint `/api/auth/register`, `/api/auth/login`, `/api/auth/anonymous`
- Pantalla de login funcional
- Base de datos inicializada

---

#### 🔷 Sprint 2 — Chat con IA (Triaje)
**Duración:** 2 semanas  
**Objetivos:**
- [ ] Integrar Gemini API para el chat
- [ ] Implementar sistema de riesgo (tarjetas de riesgo)
- [ ] Guardar historial de chat en BD
- [ ] UI del chat (TriageSection)

**Entregables:**
- Chat funcional con evaluación de riesgo
- Tarjetas de riesgo generadas por IA

---

#### 🔷 Sprint 3 — Mapa y Tarjetas de Salud
**Duración:** 2 semanas  
**Objetivos:**
- [ ] Integrar React Leaflet con datos de centros de salud
- [ ] CRUD de tarjetas de resultados de exámenes
- [ ] Diseño de MapSection y HealthCardSection

**Entregables:**
- Mapa con marcadores de recursos de salud
- Sistema completo de tarjetas de salud

---

#### 🔷 Sprint 4 — QA, Docker y CI/CD
**Duración:** 2 semanas  
**Objetivos:**
- [ ] Escribir pruebas unitarias y de integración
- [ ] Crear Dockerfile + docker-compose
- [ ] Configurar GitHub Actions para CI/CD
- [ ] Pruebas de seguridad y penetración básicas

**Entregables:**
- Suite de pruebas automatizadas
- Imagen Docker funcional
- Pipeline CI/CD activo

---

#### 🔷 Sprint 5 — Pulido y Entrega Final
**Duración:** 2 semanas  
**Objetivos:**
- [ ] Revisión general de UX/UI
- [ ] Documentación Swagger completa
- [ ] Optimización de rendimiento
- [ ] Presentación final del proyecto

**Entregables:**
- Aplicación completamente funcional
- Documentación técnica completa
- Presentación del proyecto

---

## 📌 Tablero Trello

El seguimiento diario de tareas se gestiona en Trello con las siguientes columnas:

| Columna | Descripción |
|---------|-------------|
| 📥 **Backlog** | Tareas identificadas, sin iniciar |
| 🔍 **Por Hacer (Sprint Actual)** | Tareas del sprint en curso |
| 🔄 **En Progreso** | Tareas que alguien está desarrollando |
| 👀 **En Revisión** | PR abierto, esperando revisión |
| ✅ **Hecho** | Completado y mergeado |

---

## 👥 Roles y Responsabilidades Detalladas

### 🎯 Wilfran Betancourt — Líder / Director de Proyecto
- Coordinar reuniones de sprint (planning, daily, review, retrospectiva)
- Mantener actualizado el cronograma Gantt
- Gestionar el tablero Trello
- Elaborar y actualizar la Matriz de Riesgos
- Preparar la EDT y el plan de comunicaciones
- Reportar avances al equipo

### 🎨 Said Pacheco — Product Owner & Diseñador UX/UI
- Definir y priorizar el Backlog del producto
- Escribir las Historias de Usuario con criterios de aceptación
- Crear wireframes y prototipos en Figma
- Garantizar que el producto cumpla con las necesidades del usuario
- Validar el diseño con pruebas de usabilidad
- Documentar el Design System

### 💻 Daniela Bayona — Desarrolladora Principal
- Implementar el frontend (React + TypeScript)
- Diseñar e implementar la arquitectura del backend (Express.js)
- Configurar y mantener la base de datos SQLite
- Integrar la API de Gemini para el módulo de IA
- Documentar la API con Swagger/OpenAPI
- Realizar code reviews de pull requests

### 🔬 Margit Barrera — Ingeniera QA & DevOps
- Elaborar el Plan de Pruebas completo
- Escribir y ejecutar casos de prueba
- Implementar pruebas automatizadas
- Crear y mantener Dockerfile y docker-compose
- Configurar pipelines de CI/CD en GitHub Actions
- Realizar auditorías de seguridad básicas
- Documentar procedimientos de despliegue

---

## 🔗 Recursos del Proyecto

- **Repositorio GitHub:** [github.com/tu-org/zona-segura](#)
- **Tablero Trello:** [trello.com/b/zona-segura](#)
- **Diseño Figma:** [figma.com/file/zona-segura](#)
- **Documentación API:** [localhost:3001/api-docs](#) (en desarrollo)
