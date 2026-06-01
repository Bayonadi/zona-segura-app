# 🧪 Plan de Pruebas — Zona Segura

**Responsable:** Margit Barrera (Ingeniera QA & DevOps)  
**Última actualización:** Junio 2025

---

## 🎯 Objetivos del Plan de Pruebas

1. Verificar que todas las funcionalidades cumplen con los criterios de aceptación
2. Garantizar la seguridad y privacidad de los datos de usuario
3. Asegurar una experiencia de usuario fluida y sin errores
4. Validar que la integración entre frontend, backend e IA funcione correctamente

---

## 🔍 Alcance de las Pruebas

### Incluido
- Módulo de autenticación (registro, login, anónimo)
- API REST (todos los endpoints)
- Integración con Gemini AI
- Interfaz de usuario (componentes React)
- Base de datos (operaciones CRUD)
- Seguridad básica (inputs, passwords, CORS)

### Excluido
- Pruebas de carga a gran escala (fuera del alcance académico)
- Pruebas en navegadores legacy (IE11)
- Penetration testing avanzado

---

## 📋 Tipos de Pruebas

### 1. Pruebas Unitarias
**Herramientas:** Vitest, React Testing Library  
**Cobertura objetivo:** 70%

| Módulo | Casos de Prueba | Estado |
|--------|----------------|--------|
| Funciones de utilidad (`lib/`) | Validaciones, formateos | 📥 Pendiente |
| Componentes UI básicos | Render correcto, props | 📥 Pendiente |
| Funciones del servidor (helpers) | Lógica de negocio | 📥 Pendiente |
| Validaciones de formularios (Zod) | Schemas de validación | 📥 Pendiente |

### 2. Pruebas de Integración
**Herramientas:** Supertest (API), Vitest  
**Objetivo:** Verificar comunicación entre capas

| Caso | Descripción | Estado |
|------|-------------|--------|
| IT-001 | Frontend → Backend: flujo completo de registro | 📥 Pendiente |
| IT-002 | Backend → SQLite: operaciones CRUD | 📥 Pendiente |
| IT-003 | Backend → Gemini API: envío y recepción de chat | 📥 Pendiente |
| IT-004 | Frontend → Backend: CRUD tarjetas de salud | 📥 Pendiente |

### 3. Pruebas Funcionales (E2E)
**Herramientas:** Playwright o Cypress  
**Objetivo:** Flujos completos de usuario

| Caso | Flujo | Estado |
|------|-------|--------|
| E2E-001 | Usuario anónimo: accede, chatea, sale | 📥 Pendiente |
| E2E-002 | Registro → Login → Ver tarjetas | 📥 Pendiente |
| E2E-003 | Chat de triaje con evaluación de riesgo | 📥 Pendiente |
| E2E-004 | Agregar y eliminar tarjeta de salud | 📥 Pendiente |
| E2E-005 | Botón de salida rápida | 📥 Pendiente |

### 4. Pruebas de Seguridad
**Objetivo:** Identificar vulnerabilidades básicas

| Prueba | Descripción | Estado |
|--------|-------------|--------|
| SEC-001 | Inyección SQL en inputs de la API | 📥 Pendiente |
| SEC-002 | Exposición de datos sensibles en respuestas | 📥 Pendiente |
| SEC-003 | Fuerza bruta en endpoint de login | 📥 Pendiente |
| SEC-004 | CORS correctamente configurado | 📥 Pendiente |
| SEC-005 | Variables de entorno no expuestas en el cliente | 📥 Pendiente |
| SEC-006 | Hash de contraseñas verificado | ✅ Implementado |

### 5. Pruebas de Usabilidad
**Responsable:** Said Pacheco + Margit Barrera  
**Método:** Pruebas con usuarios reales (3–5 personas)

| Escenario | Métrica | Meta |
|-----------|---------|------|
| Registro de nuevo usuario | Tiempo < 2 minutos | ✅ |
| Encontrar un centro de salud en el mapa | Sin ayuda externa | 📥 |
| Añadir resultado de examen | Menos de 3 errores | 📥 |
| Usar el chat de IA | Satisfacción ≥ 4/5 | 📥 |

---

## 📝 Casos de Prueba Detallados

### Módulo de Autenticación

#### TC-AUTH-001: Registro Exitoso
**Precondición:** El alias `testuser123` no existe en la BD  
**Pasos:**
1. Enviar `POST /api/auth/register` con `{ alias: "testuser123", password: "pass1234" }`
2. Verificar respuesta HTTP 200
3. Verificar que la respuesta contiene `userId`, `alias` y `userType: "registered"`
4. Verificar en BD que el usuario fue creado
5. Verificar que se crearon 2 tarjetas de salud por defecto

**Resultado esperado:** ✅ HTTP 200, usuario creado correctamente

---

#### TC-AUTH-002: Registro con Alias Duplicado
**Precondición:** El alias `existing_user` ya existe en la BD  
**Pasos:**
1. Enviar `POST /api/auth/register` con `{ alias: "existing_user", password: "pass1234" }`
2. Verificar respuesta HTTP 409

**Resultado esperado:** ✅ HTTP 409, mensaje `"Este alias ya está en uso"`

---

#### TC-AUTH-003: Registro con Alias Demasiado Corto
**Pasos:**
1. Enviar `POST /api/auth/register` con `{ alias: "ab", password: "pass1234" }`
2. Verificar respuesta HTTP 400

**Resultado esperado:** ✅ HTTP 400, mensaje de validación

---

#### TC-AUTH-004: Login Exitoso
**Precondición:** Usuario `testuser123` existe con contraseña `pass1234`  
**Pasos:**
1. Enviar `POST /api/auth/login` con `{ alias: "testuser123", password: "pass1234" }`
2. Verificar respuesta HTTP 200 con datos del usuario

**Resultado esperado:** ✅ HTTP 200, usuario autenticado

---

#### TC-AUTH-005: Login con Contraseña Incorrecta
**Pasos:**
1. Enviar `POST /api/auth/login` con `{ alias: "testuser123", password: "wrongpass" }`
2. Verificar respuesta HTTP 401

**Resultado esperado:** ✅ HTTP 401, mensaje `"Contraseña incorrecta"`

---

#### TC-AUTH-006: Acceso Anónimo
**Pasos:**
1. Enviar `POST /api/auth/anonymous`
2. Verificar respuesta HTTP 200
3. Verificar que el alias tiene formato `ZS-XXXX-XXXX`
4. Verificar que `userType` es `"anonymous"`

**Resultado esperado:** ✅ HTTP 200, usuario anónimo creado

---

### Módulo de Tarjetas de Salud

#### TC-CARD-001: Obtener Tarjetas de Usuario
**Precondición:** Usuario con tarjetas en la BD  
**Pasos:**
1. Enviar `GET /api/health-cards/:userId`
2. Verificar HTTP 200
3. Verificar que el array contiene las tarjetas correctas

---

#### TC-CARD-002: Agregar Nueva Tarjeta
**Pasos:**
1. Enviar `POST /api/health-cards` con todos los campos requeridos
2. Verificar HTTP 200
3. Verificar que la tarjeta aparece en el GET posterior

---

#### TC-CARD-003: Eliminar Tarjeta
**Pasos:**
1. Enviar `DELETE /api/health-cards/:cardId`
2. Verificar HTTP 200
3. Verificar que la tarjeta no aparece en el GET posterior

---

### Módulo de Chat / IA

#### TC-CHAT-001: Envío de Mensaje
**Pasos:**
1. Enviar `POST /api/chat` con `{ message: "¿Cómo puedo hacerme una prueba de VIH?", userId: "..." }`
2. Verificar HTTP 200
3. Verificar que la respuesta contiene `text` (respuesta de la IA)

---

#### TC-CHAT-002: Generación de Tarjeta de Riesgo
**Pasos:**
1. Enviar un mensaje que implique comportamiento de riesgo
2. Verificar que la respuesta incluye el campo `risk` con `riskLevel`, `tests` y `description`

---

## 🐳 Plan de DevOps

### Configuración Docker

#### Dockerfile (Frontend)
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

#### docker-compose.yml
```yaml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "80:80"
    environment:
      - VITE_API_URL=http://backend:3001
    depends_on:
      - backend

  backend:
    build: ./server
    ports:
      - "3001:3001"
    environment:
      - GEMINI_API_KEY=${GEMINI_API_KEY}
      - PORT=3001
    volumes:
      - db_data:/app/server/data

volumes:
  db_data:
```

### Pipeline CI/CD (GitHub Actions)

```yaml
# .github/workflows/ci.yml
name: CI/CD Zona Segura

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run lint
      - run: npm test

  build:
    needs: lint-and-test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Build Docker image
        run: docker build -t zona-segura .
```

---

## 📊 Métricas de Calidad

| Métrica | Meta | Actual |
|---------|------|--------|
| Cobertura de pruebas unitarias | ≥ 70% | 📥 Por medir |
| Casos de prueba E2E pasando | 100% | 📥 Por ejecutar |
| Vulnerabilidades de seguridad críticas | 0 | 📥 Por auditar |
| Tiempo de respuesta API | < 500ms (sin IA) | 📥 Por medir |
| Tiempo de respuesta IA | < 5s | 📥 Por medir |
| Lighthouse Performance | ≥ 80 | 📥 Por medir |

---

## 📅 Cronograma de Pruebas

| Semana | Actividad | Responsable |
|--------|-----------|-------------|
| Semana 7 | Configurar Vitest + escribir pruebas unitarias básicas | Margit |
| Semana 8 | Pruebas de integración de la API | Margit + Daniela |
| Semana 9 | Pruebas E2E con Playwright | Margit |
| Semana 10 | Pruebas de seguridad + Auditoría | Margit |
| Semana 11 | Pruebas de usabilidad con usuarios | Said + Margit |
| Semana 12 | Regresión final antes de entrega | Margit |
