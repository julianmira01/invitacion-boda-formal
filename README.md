# Invitacion Boda Formal

Proyecto web estatico para una invitacion de boda de una sola pagina.

## Handoff rapido para otro agente

1. Leer `INSTRUCCIONES-PROYECTO.md`.
2. Validar estado real en `index.html`, `style.css` y `script.js` antes de editar.
3. Mantener coherencia entre contenido visual, estilos y logica JS.

## Estructura del proyecto

- `index.html`: contenido principal (textos, secciones, enlaces, galeria).
- `style.css`: paleta verde, layout, responsive y ajustes de rendimiento mobile.
- `script.js`: countdown, reveal, carrusel desktop, lightbox y logica RSVP dinamico.
- `galeria/`: fotos locales usadas por la seccion de galeria.

## Ejecucion local

Opcion simple:

1. Abrir `index.html` en el navegador.

Opcion recomendada (servidor local):

1. En la carpeta del proyecto ejecutar `python -m http.server 5500`.
2. Abrir `http://localhost:5500`.

## Estado funcional actual (resumen)

- Hero con `Julián & Luisa` y texto principal actualizado.
- Ceremonia con una sola tarjeta (sin recepcion).
- Galeria con imagenes locales (`galeria/`) y lightbox.
  - Desktop: carrusel con dots y autoplay.
  - Mobile: desplazamiento horizontal nativo sin autoplay.
- Seccion de vestuario con mensaje "No hay código de vestuario" y colores reservados.
- RSVP conectado a Google Forms con prellenado por query param `?invitado=`.

## Comportamiento responsive clave

- Breakpoints activos:
  - `@media (max-width: 860px)`
  - `@media (max-width: 580px)`
- En mobile (`<=860px`):
  - `.page-bg` desactivado para reducir parpadeo.
  - `section` sin `backdrop-filter`.
  - galeria con `overflow-x: auto` + `scroll-snap`.
  - se ocultan dots de galeria.

## Guia de edicion por area

### Contenido principal (`index.html`)

- Hero:
  - Nombres de pareja (`header.hero h1`)
  - Frase (`.quote`)
- Ceremonia (`.events .event-card`):
  - hora, lugar, direccion y link `Cómo llegar`
- Galeria (`#gallery-track`):
  - agregar/quitar `<figure class="gallery-card">` segun carpeta `galeria/`
- Vestuario (`.dress-section`):
  - texto y foto de referencia
- RSVP (`#rsvp`):
  - fecha limite y boton final

### Estilos (`style.css`)

- Variables globales en `:root`.
- Botones en `.btn`.
- Tarjetas en `.event-card` y `.detail-card`.
- Galeria:
  - `.gallery-track`, `.gallery-card`, `.gallery-viewport`
  - comportamiento distinto desktop/mobile.

### Logica (`script.js`)

- Countdown: `updateCountdown()` y `weddingDate`.
- Reveal: `IntersectionObserver` para `.reveal`.
- Galeria:
  - desktop: dots + movimiento por transform + autoplay.
  - mobile: sin dots, sin autoplay, sin transform del track.
- RSVP dinamico:
  - Lee `invitado` de query string.
  - Personaliza `#nombre-invitado`.
  - Arma enlace a Google Forms con `formBaseUrl` y `campoNombreId`.

## Reglas de continuidad

- No reintroducir recepcion salvo solicitud explicita.
- Si cambias lugar/direccion/hora, actualizar tambien Google Maps.
- Mantener estilo romantico/editorial y paleta verde sobria actual.
- Probar siempre en desktop y movil.

## Pendientes importantes

1. Inconsistencia de hora:
   - `index.html`: `3:00 PM`.
   - `script.js`: `2026-10-18T16:00:00-05:00`.
   - Unificar hora oficial.

2. Parpadeo residual en algunos moviles:
   - Ya mitigado en gran parte por ajustes responsive.
   - Si persiste, recomendado crear versiones de imagen mas livianas para mobile.

## Checklist minimo antes de cerrar cambios

1. Verificar textos y ortografia.
2. Probar enlaces clave (`Cómo llegar`, `Confirmar asistencia`, `Confirmar ahora`).
3. Revisar countdown, galeria/lightbox y logica de invitado.
4. Validar visual en desktop y movil.
