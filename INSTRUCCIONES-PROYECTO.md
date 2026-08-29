# Instrucciones del Proyecto

Documento de handoff para que cualquier agente pueda continuar el proyecto sin perder contexto.

## Inicio rapido (obligatorio)

1. Leer este archivo completo.
2. Leer `README.md`.
3. Tomar como fuente de verdad el estado actual del codigo en:
   - `index.html`
   - `style.css`
   - `script.js`

## Contexto general

- Proyecto: invitacion web de boda (single page).
- Stack: HTML/CSS/JS vanilla.
- Objetivo visual: estilo romantico/editorial, no look generico.
- Tipografias activas:
  - `Cormorant Garamond` (titulos y acentos)
  - `Manrope` (texto base)

## Estado actual confirmado (codigo real)

### Hero

- Nombres: `Julian & Luisa`.
- Fecha: `18 de octubre de 2026`.
- Boton principal: `Confirmar asistencia` (ancla a `#rsvp`).
- Hay un bloque dinamico para invitado con id `nombre-invitado` (se muestra via query param).

### Countdown

- Seccion activa con dias/horas/minutos/segundos.
- Fecha objetivo definida en `script.js` con:
  - `const weddingDate = new Date("2026-10-18T16:00:00-05:00")`

### Ceremonia (sin recepcion)

- Solo hay 1 tarjeta en `Nuestra boda`.
- Texto actual:
  - `Domingo 18 de octubre - 3:00 PM`
  - `Entre Arboles`
  - `Centro de Experiencias, Guarne`
- Link actual de Google Maps:
  - `https://www.google.com/maps?q=Centro+de+Experiencias+Entre+Arboles+Guarne`

### Galeria

- Carousel activo con lightbox, dots, autoplay y navegacion por teclado.
- Imagenes externas (Unsplash).

### Seccion de detalles

- Titulo actual: `Ceremonia`.
- Subtitulo actual: `Hagamos juntos una celebracion epica...`.
- Actualmente solo hay 1 tarjeta:
  - `Codigo de Vestimenta`
  - Regla: formal / traje de etiqueta
  - Colores reservados: blanco (novia) y azul (novio)
- Decoracion floral activa via:
  - `.details::before`
  - `.details::after`

### RSVP

- Seccion activa con fecha limite: `15 de septiembre de 2026`.
- Boton final con id `rsvp-btn-final`.
- Integracion con Google Forms en `script.js`:
  - `formBaseUrl`
  - `campoNombreId`
- Si la URL trae `?invitado=Nombre`, se muestra texto personalizado y se prellena el form.

## Reglas de edicion (mantener)

- No reintroducir recepcion salvo solicitud explicita.
- Mantener la ceremonia centrada y como bloque principal del evento.
- Si cambia lugar/direccion/hora:
  - actualizar `index.html`
  - actualizar enlace de Google Maps
  - validar coherencia con el countdown en `script.js`
- Mantener paleta calida (champagne, dorados, rosewood) y estilo editorial romantico.
- Cuidar responsive en desktop y mobile.

## Checklist antes de cerrar cambios

1. Verificar ortografia y consistencia de textos.
2. Probar `index.html` en desktop y movil.
3. Revisar enlaces clave:
   - Como llegar
   - Confirmar asistencia (hero)
   - Confirmar ahora (RSVP)
4. Confirmar que no se rompio:
   - countdown
   - carousel/lightbox
   - reveal animations

## Pendientes detectados

- Revisar si la hora oficial es `3:00 PM` o `4:00 PM`:
  - En `index.html` se muestra `3:00 PM`.
  - En `script.js` el countdown usa `16:00`.
  - Definir una sola hora y unificar.

## Prompt recomendado para nuevas sesiones

`Lee INSTRUCCIONES-PROYECTO.md y README.md. Luego valida que el estado real del codigo coincida con ambos archivos antes de proponer cambios.`
