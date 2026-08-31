# Instrucciones del Proyecto

Documento de handoff para continuar el proyecto sin perder contexto.

## Inicio rapido (obligatorio)

1. Leer este archivo completo.
2. Leer `README.md`.
3. Tomar como fuente de verdad el estado actual en:
   - `index.html`
   - `style.css`
   - `script.js`

## Contexto general

- Proyecto: invitacion web de boda (single page).
- Stack: HTML/CSS/JS vanilla.
- Tipografias activas:
  - `Cormorant Garamond` (titulos y acentos)
  - `Manrope` (texto base)
- Direccion visual actual: paleta verde sobria inspirada en "Entre Arboles".

## Estado actual confirmado (codigo real)

### Hero

- Nombres: `Julián & Luisa`.
- Fecha visible en hero: se llena por JS en `.date`.
- Boton principal: `Confirmar asistencia` (ancla a `#rsvp`).
- Hay un bloque dinamico para invitado con id `nombre-invitado`.
- El texto de invitado se muestra via query param `?invitado=`.

### Ceremonia

- Solo hay 1 tarjeta en `Nuestra boda`.
- Texto actual:
  - `Domingo 18 de octubre de 2026 - 3:00 PM`
  - `Entre Árboles`
  - `Centro de Experiencias, Guarne - un lugar campestre, donde comienza nuestra mejor aventura.`
- Link actual de Google Maps:
  - `https://www.google.com/maps?q=Centro+de+Experiencias+Entre+Arboles+Guarne`

### Galeria

- Seccion sin titulo visible (solo carrusel).
- Usa imagenes locales de la carpeta `galeria/` (no Unsplash).
- Archivos actualmente referenciados en `index.html`:
  - `galeria/20250527_174715.jpg`
  - `galeria/IMG_20191207_182527.jpg`
  - `galeria/20250727_120117.jpg`
  - `galeria/20251213_210850.jpg`
  - `galeria/WhatsApp Image 2026-08-30 at 18.16.18.jpeg`
  - `galeria/WhatsApp Image 2026-08-30 at 18.16.18 (1).jpeg`
- `script.js`:
  - Desktop: carrusel con dots + autoplay + lightbox.
  - Mobile (`<=860px`): sin autoplay y sin dots; se usa desplazamiento horizontal nativo (scroll-snap).
  - Mobile (`<=860px`): se muestran flechas sutiles para comunicar que la galeria es desplazable.
  - Las flechas del indicador en mobile son interactivas y desplazan la galeria una tarjeta por toque.
- `style.css` (miniaturas de galeria):
  - vista previa con `object-fit: cover` y relacion `4/5` para ocupar mejor el espacio (las fotos se ven mas grandes antes del click).
  - en lightbox se conserva la visualizacion completa de la imagen (`object-fit: contain`).

### Musica de fondo

- Se agrego soporte de musica con controles manuales:
  - `index.html`: `<audio id="bg-music">` apuntando a `audio/everything-michael-buble.mp3`.
  - `script.js`: `setupBackgroundMusic()` con boton `#music-toggle` (On/Off).
  - `style.css`: boton flotante discreto `.music-toggle`.
- Nota tecnica: por politicas del navegador, la musica no inicia sola con sonido; requiere toque/click del usuario.

### Vestuario

- Titulo interno: `No hay código de vestuario`.
- Regla actual: solo colores reservados.
  - Blanco reservado para la novia.
  - Azul reservado para el novio.
- Imagen de vestuario actual (externa):
  - `https://images.unsplash.com/photo-1519741497674-611481863552?...`

### Countdown

- Seccion activa con dias/horas/minutos/segundos.
- Fecha objetivo en `script.js`:
  - `const weddingDate = new Date("2026-10-18T16:00:00-05:00")`

### RSVP

- Seccion activa con fecha limite: `15 de septiembre de 2026`.
- Boton final con id `rsvp-btn-final`.
- Integracion con Google Forms en `script.js`:
  - `formBaseUrl`
  - `campoNombreId`
- Si la URL trae `?invitado=Nombre`, se muestra texto personalizado y se prellena el form.

## Ajustes tecnicos recientes (importante)

- Se aplicaron mitigaciones de parpadeo en moviles:
  - En `@media (max-width: 860px)`:
    - `.page-bg` oculto.
    - `section` sin `backdrop-filter`.
    - galeria en desplazamiento nativo horizontal.
    - indicador de deslizamiento visible en galeria (`#gallery-swipe-hint`).
    - `.gallery` y `.dress-section` sin animacion reveal.
  - En `script.js` mobile:
    - no se renderizan dots.
    - no se aplica transform del track.
    - autoplay solo para desktop.
    - botones `#gallery-swipe-left` y `#gallery-swipe-right` hacen scroll horizontal suave.
    - se distingue gesto de swipe vs toque: al deslizar no se abre lightbox accidentalmente.

## Reglas de edicion (mantener)

- No reintroducir recepcion salvo solicitud explicita.
- Mantener la ceremonia centrada como bloque principal del evento.
- Si cambia lugar/direccion/hora:
  - actualizar `index.html`
  - actualizar enlace de Google Maps
  - validar coherencia con `weddingDate` en `script.js`
- Mantener la paleta verde sobria actual (no volver a paleta rosada/dorada anterior).
- Cuidar responsive en desktop y mobile.

## Pendientes detectados

1. **Inconsistencia de hora**
   - `index.html` muestra `3:00 PM`.
   - `script.js` countdown usa `16:00` (4:00 PM).
   - Definir una sola hora oficial y unificar.

2. **Parpadeo residual en algunos moviles**
   - Mejoro, pero puede persistir segun navegador/dispositivo.
   - Siguiente opcion recomendada: version mobile con imagenes optimizadas (copias mas livianas por ancho).

3. **Sincronia de archivos en galeria**
   - En carpeta `galeria/` existen fotos no referenciadas actualmente (`IMG_20210528_162150.jpg`, `IMG_20191207_182049.jpg`).
   - Si se desea, sincronizar 1:1 HTML con contenido real de carpeta.

## Checklist antes de cerrar cambios

1. Verificar ortografia y consistencia de textos.
2. Probar `index.html` en desktop y movil.
3. Revisar enlaces clave:
   - `Cómo llegar`
   - `Confirmar asistencia` (hero)
   - `Confirmar ahora` (RSVP)
4. Confirmar que no se rompio:
   - countdown
   - carrusel/lightbox
   - logica de invitado por query param

## Prompt recomendado para nuevas sesiones

`Lee INSTRUCCIONES-PROYECTO.md y README.md. Luego valida que el estado real del codigo coincida con ambos archivos antes de proponer cambios.`
