# 📖 Historias de Usuario — Zona Segura

**Product Owner:** Said Pacheco  
**Última actualización:** Junio 2025

---

## 📌 Convenciones

- **ID:** US-XXX (User Story)
- **Prioridad:** 🔴 Alta | 🟡 Media | 🟢 Baja
- **Puntos de historia:** Estimación en Fibonacci (1, 2, 3, 5, 8, 13)
- **Estado:** 📥 Backlog | 🔄 En Progreso | ✅ Hecho

---

## 🏆 Épicas

| ID | Épica | Descripción |
|----|-------|-------------|
| EP-01 | Autenticación Segura | Sistema de acceso anónimo y registrado |
| EP-02 | Triaje con IA | Chat inteligente de evaluación de riesgo |
| EP-03 | Mapa de Recursos | Localización de centros de salud |
| EP-04 | Tarjetas de Salud | Gestión de resultados de exámenes |
| EP-05 | Seguridad y Privacidad | Funciones para proteger al usuario |

---

## 📋 Backlog del Producto

### EP-01 — Autenticación Segura

---

#### US-001 — Acceso Anónimo
**Prioridad:** 🔴 Alta | **Puntos:** 3 | **Estado:** ✅ Hecho

> **Como** usuario que desea privacidad total,  
> **quiero** acceder a la aplicación sin registrarme,  
> **para** usar los recursos sin dejar ningún rastro de mi identidad.

**Criterios de Aceptación:**
- [ ] El botón "Continuar como invitado" está visible en la pantalla de inicio
- [ ] Al hacer clic, se genera un alias aleatorio único (formato `ZS-XXXX-XXXX`)
- [ ] El usuario puede navegar por todas las secciones sin cuenta
- [ ] Los datos del usuario anónimo no se persisten entre sesiones
- [ ] No se solicita ningún dato personal

**Notas técnicas:** `POST /api/auth/anonymous`

---

#### US-002 — Registro con Alias
**Prioridad:** 🔴 Alta | **Puntos:** 5 | **Estado:** ✅ Hecho

> **Como** usuario que quiere guardar su historial,  
> **quiero** crear una cuenta con un alias pseudónimo y contraseña,  
> **para** acceder a mis datos en futuras sesiones sin revelar mi identidad real.

**Criterios de Aceptación:**
- [ ] El formulario solicita solo alias (mín. 3 caracteres) y contraseña (mín. 4 caracteres)
- [ ] El alias no puede estar en uso por otro usuario
- [ ] La contraseña se almacena con hash bcrypt
- [ ] Al registrarse exitosamente, el usuario queda autenticado directamente
- [ ] Se crean tarjetas de salud de ejemplo al registrarse

**Notas técnicas:** `POST /api/auth/register`

---

#### US-003 — Inicio de Sesión
**Prioridad:** 🔴 Alta | **Puntos:** 3 | **Estado:** ✅ Hecho

> **Como** usuario registrado,  
> **quiero** iniciar sesión con mi alias y contraseña,  
> **para** acceder a mi historial y tarjetas de salud guardadas.

**Criterios de Aceptación:**
- [ ] El usuario puede ingresar alias y contraseña
- [ ] Muestra error descriptivo si el alias no existe
- [ ] Muestra error descriptivo si la contraseña es incorrecta
- [ ] Al autenticarse, accede a todas las funciones

**Notas técnicas:** `POST /api/auth/login`

---

### EP-02 — Triaje con IA (Chat)

---

#### US-004 — Chat de Consulta
**Prioridad:** 🔴 Alta | **Puntos:** 8 | **Estado:** ✅ Hecho

> **Como** usuario con dudas sobre salud sexual,  
> **quiero** chatear con un asistente de IA,  
> **para** recibir información confiable y orientación sin sentirme juzgado.

**Criterios de Aceptación:**
- [ ] El chat muestra mensajes del usuario y del asistente de forma clara
- [ ] Las respuestas del asistente son empáticas, informativas y sin juicio
- [ ] El asistente responde en el idioma del usuario (español)
- [ ] El chat soporta múltiples turnos de conversación
- [ ] Se muestra un indicador de "escribiendo..." mientras la IA responde

**Notas técnicas:** `POST /api/chat`, integración con Gemini API

---

#### US-005 — Evaluación de Riesgo
**Prioridad:** 🔴 Alta | **Puntos:** 8 | **Estado:** ✅ Hecho

> **Como** usuario del chat,  
> **quiero** recibir una evaluación de mi nivel de riesgo,  
> **para** saber qué exámenes debo realizarme y con qué urgencia.

**Criterios de Aceptación:**
- [ ] La IA puede identificar situaciones de riesgo en la conversación
- [ ] Se genera una tarjeta de riesgo con: nivel (bajo/medio/alto), descripción y exámenes recomendados
- [ ] La tarjeta de riesgo se muestra visualmente diferenciada del chat normal
- [ ] El nivel de riesgo se indica con color (verde/amarillo/rojo)
- [ ] Se guardan los datos de riesgo en el historial del usuario

---

#### US-006 — Historial de Chat
**Prioridad:** 🟡 Media | **Puntos:** 3 | **Estado:** ✅ Hecho

> **Como** usuario registrado,  
> **quiero** que mi conversación se guarde,  
> **para** poder continuarla en otra sesión o referirme a ella después.

**Criterios de Aceptación:**
- [ ] Los mensajes se guardan en la base de datos asociados al userId
- [ ] Los usuarios anónimos NO tienen historial persistente
- [ ] Se puede recuperar el historial en `/api/chat-history/:userId`

---

### EP-03 — Mapa de Recursos

---

#### US-007 — Visualización del Mapa
**Prioridad:** 🔴 Alta | **Puntos:** 5 | **Estado:** ✅ Hecho

> **Como** usuario en busca de atención médica,  
> **quiero** ver un mapa con centros de salud cercanos,  
> **para** saber dónde puedo realizarme exámenes o recibir atención.

**Criterios de Aceptación:**
- [ ] Se muestra un mapa interactivo (Leaflet)
- [ ] Los marcadores indican la ubicación de los centros de salud
- [ ] Al hacer clic en un marcador, se muestra información del centro (nombre, dirección, servicios)
- [ ] El mapa es responsivo (funciona en móvil y desktop)

---

#### US-008 — Filtros del Mapa
**Prioridad:** 🟡 Media | **Puntos:** 5 | **Estado:** 📥 Backlog

> **Como** usuario,  
> **quiero** filtrar los centros de salud por tipo de servicio,  
> **para** encontrar rápidamente el recurso que necesito.

**Criterios de Aceptación:**
- [ ] Filtros por: tipo de examen disponible, si es gratuito, horarios
- [ ] Los marcadores se actualizan dinámicamente al aplicar filtros
- [ ] Se puede limpiar los filtros con un botón

---

### EP-04 — Tarjetas de Salud

---

#### US-009 — Ver Mis Tarjetas
**Prioridad:** 🔴 Alta | **Puntos:** 3 | **Estado:** ✅ Hecho

> **Como** usuario registrado,  
> **quiero** ver mis tarjetas de resultados de exámenes,  
> **para** tener un registro organizado de mi historial de salud sexual.

**Criterios de Aceptación:**
- [ ] Se muestran todas las tarjetas del usuario en una lista/grilla
- [ ] Cada tarjeta muestra: nombre del examen, tipo, resultado, fecha e institución
- [ ] El resultado se indica visualmente (negativo=verde, positivo=rojo, pendiente=amarillo)
- [ ] Las tarjetas se ordenan por fecha (más recientes primero)

**Notas técnicas:** `GET /api/health-cards/:userId`

---

#### US-010 — Agregar Tarjeta
**Prioridad:** 🔴 Alta | **Puntos:** 5 | **Estado:** ✅ Hecho

> **Como** usuario registrado,  
> **quiero** agregar un nuevo resultado de examen,  
> **para** mantener mi historial de salud actualizado.

**Criterios de Aceptación:**
- [ ] Formulario con campos: nombre del examen, tipo, resultado, fecha, institución
- [ ] El tipo de examen es seleccionable (VIH, Sífilis, Hepatitis, Clamidia, General)
- [ ] El resultado es seleccionable (Negativo, Positivo, Pendiente)
- [ ] La tarjeta se guarda correctamente y aparece en la lista
- [ ] Se muestra confirmación al guardar exitosamente

**Notas técnicas:** `POST /api/health-cards`

---

#### US-011 — Eliminar Tarjeta
**Prioridad:** 🟡 Media | **Puntos:** 2 | **Estado:** ✅ Hecho

> **Como** usuario,  
> **quiero** eliminar una tarjeta de salud,  
> **para** controlar qué información conservo en mi historial.

**Criterios de Aceptación:**
- [ ] Cada tarjeta tiene un botón de eliminar
- [ ] Se solicita confirmación antes de eliminar
- [ ] La tarjeta desaparece de la lista al confirmar la eliminación

**Notas técnicas:** `DELETE /api/health-cards/:cardId`

---

### EP-05 — Seguridad y Privacidad

---

#### US-012 — Botón de Salida Rápida
**Prioridad:** 🔴 Alta | **Puntos:** 2 | **Estado:** ✅ Hecho

> **Como** usuario en una situación de riesgo o que no quiere ser visto,  
> **quiero** un botón de salida rápida,  
> **para** cerrar la aplicación inmediatamente y con discreción.

**Criterios de Aceptación:**
- [ ] El botón de salida rápida es visible en todo momento (esquina superior)
- [ ] Al hacer clic, cierra la pestaña o redirige a un sitio neutral
- [ ] No requiere confirmación para actuar rápidamente

---

#### US-013 — Datos Cifrados
**Prioridad:** 🔴 Alta | **Puntos:** 3 | **Estado:** ✅ Hecho

> **Como** usuario,  
> **quiero** que mis datos de salud estén protegidos,  
> **para** que nadie más pueda acceder a mi información médica.

**Criterios de Aceptación:**
- [ ] Las contraseñas se almacenan con bcrypt (hash + salt)
- [ ] Las tarjetas de salud tienen flag `is_encrypted = 1` en la BD
- [ ] No se exponen datos sensibles en las respuestas de la API innecesariamente

---

## 📊 Resumen del Backlog

| Épica | Total HU | Completadas | Pendientes | Puntos Totales |
|-------|----------|-------------|------------|----------------|
| EP-01 Autenticación | 3 | 3 | 0 | 11 |
| EP-02 Chat IA | 3 | 3 | 0 | 19 |
| EP-03 Mapa | 2 | 1 | 1 | 10 |
| EP-04 Tarjetas | 3 | 3 | 0 | 10 |
| EP-05 Seguridad | 2 | 2 | 0 | 5 |
| **TOTAL** | **13** | **12** | **1** | **55** |

---

## 🎨 Notas de Diseño (Said Pacheco)

### Principios UX clave:
1. **Privacidad primero** — El usuario nunca debe sentir que está siendo vigilado
2. **Sin juicio** — Lenguaje empático y neutral en toda la interfaz
3. **Accesibilidad** — Contraste alto, tipografía legible, componentes accesibles (Radix UI)
4. **Salida rápida** — El usuario siempre puede escapar en un click
5. **Mobile first** — La mayoría de usuarios accederán desde celular

### Paleta de colores:
- **Fondo principal:** `#141414` (dark neutral)
- **Acento primario:** Tonos púrpura/violeta (confianza, calma)
- **Éxito/Negativo:** Verde suave
- **Alerta/Positivo:** Rojo suave
- **Pendiente:** Amarillo/ámbar
