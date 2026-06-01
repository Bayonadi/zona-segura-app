# 🛡️ Zona Segura

> **Aplicación web de salud sexual anónima y segura** — Un espacio de confianza para acceder a información, triaje de riesgo con IA, recursos de salud cercanos y gestión de tarjetas de salud personal.

[![Estado](https://img.shields.io/badge/Estado-En%20Desarrollo-yellow?style=for-the-badge)](#)
[![Stack](https://img.shields.io/badge/Stack-React%20%2B%20TypeScript%20%2B%20Node.js-blue?style=for-the-badge)](#)
[![Base%20de%20Datos](https://img.shields.io/badge/DB-SQLite-green?style=for-the-badge)](#)
[![IA](https://img.shields.io/badge/IA-Gemini%20API-orange?style=for-the-badge)](#)

---

## 📋 Tabla de Contenidos

- [Descripción del Proyecto](#-descripción-del-proyecto)
- [Funcionalidades Principales](#-funcionalidades-principales)
- [Arquitectura](#-arquitectura)
- [Stack Tecnológico](#-stack-tecnológico)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Variables de Entorno](#-variables-de-entorno)
- [Equipo de Desarrollo](#-equipo-de-desarrollo)
- [Documentación](#-documentación)
- [Licencia](#-licencia)

---

## 🎯 Descripción del Proyecto

**Zona Segura** es una plataforma web diseñada para brindar un espacio seguro, privado y sin estigmas donde las personas pueden:

- Consultar sobre salud sexual con **total anonimato**
- Recibir un **triaje de riesgo personalizado** impulsado por inteligencia artificial (Gemini API)
- Localizar **centros de salud y recursos cercanos** a través de mapas interactivos
- Gestionar sus **tarjetas de resultados de exámenes** de forma segura y cifrada

El proyecto nació de la necesidad de reducir barreras de acceso a información de salud sexual, especialmente para poblaciones vulnerables que evitan buscar ayuda por miedo al juicio social.

---

## ✨ Funcionalidades Principales

| Módulo | Descripción | Estado |
|--------|-------------|--------|
| 🔐 **Autenticación** | Login con alias anónimo o acceso sin registro | ✅ Implementado |
| 🤖 **Chat IA (Triaje)** | Asistente conversacional con evaluación de riesgo (Gemini) | ✅ Implementado |
| 🗺️ **Mapa de Recursos** | Visualización de centros de salud con Leaflet | ✅ Implementado |
| 💳 **Tarjetas de Salud** | Registro y gestión de resultados de exámenes | ✅ Implementado |
| 🚪 **Salida Rápida** | Botón de emergencia para salir rápidamente | ✅ Implementado |
| 🔒 **Modo Anónimo** | Acceso sin crear cuenta, sin datos persistentes | ✅ Implementado |
| 🐳 **Docker** | Containerización completa | 🔄 En Progreso |
| 📊 **Swagger/API Docs** | Documentación automática de la API REST | 🔄 Planificado |

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (React + Vite)                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐  │
│  │ Welcome  │ │  Triaje  │ │   Mapa   │ │  Health   │  │
│  │ Section  │ │ (Chat IA)│ │ Section  │ │   Card    │  │
│  └──────────┘ └──────────┘ └──────────┘ └───────────┘  │
│              AppContext (Estado Global)                   │
└────────────────────────┬────────────────────────────────┘
                         │ REST API
┌────────────────────────▼────────────────────────────────┐
│                  SERVIDOR (Express.js)                    │
│  ┌──────────────┐ ┌───────────────┐ ┌────────────────┐  │
│  │ /api/auth    │ │ /api/chat     │ │/api/health-    │  │
│  │ register     │ │ (Gemini AI)   │ │cards           │  │
│  │ login        │ │               │ │                │  │
│  │ anonymous    │ └───────────────┘ └────────────────┘  │
│  └──────────────┘                                        │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│              BASE DE DATOS (SQLite + WAL)                 │
│  ┌──────────┐    ┌──────────────┐    ┌───────────────┐  │
│  │  users   │    │ health_cards │    │ chat_history  │  │
│  └──────────┘    └──────────────┘    └───────────────┘  │
└─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Stack Tecnológico

### Frontend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 19.x | Framework UI |
| TypeScript | 5.9.x | Tipado estático |
| Vite | 7.x | Build tool / Dev server |
| Tailwind CSS | 3.4.x | Estilos |
| shadcn/ui + Radix UI | — | Componentes accesibles |
| Framer Motion | 12.x | Animaciones |
| React Leaflet | 5.x | Mapas interactivos |
| Recharts | 2.x | Visualizaciones |
| React Hook Form + Zod | — | Formularios y validación |

### Backend
| Tecnología | Versión | Uso |
|------------|---------|-----|
| Node.js | 20.x | Runtime |
| Express | 5.x | Framework REST API |
| better-sqlite3 | 12.x | Base de datos SQLite |
| bcryptjs | 3.x | Hash de contraseñas |
| Google Gemini API | — | Inteligencia Artificial |

### DevOps & QA (En Planificación)
| Tecnología | Uso |
|------------|-----|
| Docker + Docker Compose | Containerización |
| GitHub Actions | CI/CD |
| Swagger / OpenAPI | Documentación API |

---

## 📁 Estructura del Proyecto

```
zona seguraaa/
├── app/
│   ├── src/
│   │   ├── components/        # Componentes reutilizables (UI, SideNav, BottomNav...)
│   │   ├── sections/          # Secciones principales de la app
│   │   │   ├── WelcomeSection.tsx
│   │   │   ├── TriageSection.tsx    # Chat con IA
│   │   │   ├── MapSection.tsx       # Mapa de recursos
│   │   │   └── HealthCardSection.tsx
│   │   ├── pages/
│   │   │   └── LoginPage.tsx
│   │   ├── context/
│   │   │   └── AppContext.tsx       # Estado global
│   │   ├── hooks/             # Custom React hooks
│   │   ├── types/             # Definiciones TypeScript
│   │   ├── data/              # Datos estáticos
│   │   └── lib/               # Utilidades
│   ├── server/
│   │   ├── index.js           # Servidor Express (API REST)
│   │   ├── db.js              # Configuración SQLite
│   │   ├── gemini.js          # Integración IA
│   │   └── migrate.js         # Migraciones DB
│   ├── public/                # Activos estáticos
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── docs/                      # Documentación del proyecto
│   ├── PLANNING.md            # Plan de desarrollo
│   ├── USER_STORIES.md        # Historias de usuario
│   ├── RISK_MATRIX.md         # Matriz de riesgos
│   ├── TEST_PLAN.md           # Plan de pruebas QA
│   └── API.md                 # Documentación API
├── .github/
│   └── ISSUE_TEMPLATE/        # Templates de issues
├── README.md
└── .gitignore
```

---

## 🚀 Instalación y Configuración

### Pre-requisitos
- Node.js 20.x o superior
- npm 9.x o superior
- Git

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-org/zona-segura.git
cd zona-segura
```

### 2. Instalar dependencias
```bash
cd app
npm install
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env
# Edita .env con tus credenciales (ver sección Variables de Entorno)
```

### 4. Inicializar la base de datos
```bash
node server/migrate.js
```

### 5. Ejecutar en desarrollo
```bash
# Opción A: Frontend + Backend simultáneamente
npm run dev:full

# Opción B: Por separado
npm run dev      # Frontend en http://localhost:5173
npm run server   # Backend en http://localhost:3001
```

---

## 🔑 Variables de Entorno

Crea un archivo `.env` en la carpeta `app/` con las siguientes variables:

```env
# API Keys
GEMINI_API_KEY=tu_clave_gemini_aqui
GROQ_API_KEY=tu_clave_groq_aqui

# Servidor
PORT=3001
```

> ⚠️ **Nunca** subas el archivo `.env` al repositorio. Está incluido en `.gitignore`.

---

## 👥 Equipo de Desarrollo

| Rol | Nombre | Responsabilidades |
|-----|--------|-------------------|
| 🎯 **Líder / Director de Proyecto** | Wilfran Betancourt | Gestión del proyecto, EDT, Trello, Diagrama Gantt, Matriz de Riesgos |
| 🎨 **Product Owner & Diseñador UX/UI** | Said Pacheco | Backlog del producto, Historias de Usuario, Prototipos Figma, experiencia de usuario |
| 💻 **Desarrolladora Principal** | Daniela Bayona | Código fuente, arquitectura técnica, base de datos, documentación Swagger |
| 🔬 **Ingeniera QA & DevOps** | Margit Barrera | Plan de pruebas, seguridad, Docker, CI/CD con GitHub Actions |

---

## 📚 Documentación

Toda la documentación de planeación se encuentra en la carpeta [`/docs`](./docs/):

- 📋 [**Plan de Proyecto**](./docs/PLANNING.md) — Sprint planning, cronograma, EDT
- 📖 [**Historias de Usuario**](./docs/USER_STORIES.md) — Backlog y criterios de aceptación
- ⚠️ [**Matriz de Riesgos**](./docs/RISK_MATRIX.md) — Identificación y mitigación de riesgos
- 🧪 [**Plan de Pruebas**](./docs/TEST_PLAN.md) — Estrategia QA y casos de prueba
- 🔌 [**Documentación API**](./docs/API.md) — Endpoints REST y ejemplos

---

## 📄 Licencia

Este proyecto es desarrollado con fines académicos. © 2025 Equipo Zona Segura.
