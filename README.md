# Invitacion Boda Formal

Proyecto web estatico para una invitacion de boda de una sola pagina.

## Handoff rapido para otro agente

1. Leer `INSTRUCCIONES-PROYECTO.md`.
2. Validar estado real en `index.html`, `style.css` y `script.js` antes de editar.
3. Mantener coherencia entre contenido visual, estilos y logica JS.

## Estructura del proyecto

- `index.html`: contenido principal (textos, secciones, enlaces).
- `style.css`: paleta, tipografias, layout, responsive y decoracion.
- `script.js`: countdown, reveal, carousel/galeria, lightbox y logica de RSVP dinamico.

## Ejecucion local

Opcion simple:

1. Abrir `index.html` en el navegador.

Opcion recomendada (servidor local):

1. En la carpeta del proyecto ejecutar `python -m http.server 5500`.
2. Abrir `http://localhost:5500`.

## Estado funcional actual (resumen)

- Hero con `Julian & Luisa`, fecha `18 de octubre de 2026` y boton de confirmacion.
- Seccion de ceremonia con una sola tarjeta (sin recepcion).
- Galeria con carousel, puntos, autoplay y lightbox.
- Seccion de detalles enfocada en codigo de vestimenta.
- RSVP conectado a Google Forms con prellenado por query param `?invitado=`.

## Guia de edicion por area

### Contenido principal (`index.html`)

- Hero:
  - Nombres de pareja (`header.hero h1`)
  - Fecha (`.date`)
  - Frase (`.quote`)
- Ceremonia (dentro de `.events .event-card`):
  - Hora, lugar, direccion y `href` de `Como llegar`
- Detalles (dentro de `.details`):
  - Titulo, texto introductorio y tarjetas
- RSVP (dentro de `#rsvp`):
  - Fecha limite y texto del boton final

### Estilos (`style.css`)

- Variables globales en `:root`.
- Botones principales en `.btn`.
- Tarjetas de ceremonia en `.event-card`.
- Tarjetas de detalles en `.detail-card`.
- Decoracion floral en `.details::before` y `.details::after`.
- Breakpoints en `@media (max-width: 860px)` y `@media (max-width: 580px)`.

### Logica e interacciones (`script.js`)

- Countdown: `updateCountdown()` y constante `weddingDate`.
- Reveal animation: `IntersectionObserver` para `.reveal`.
- Galeria: `setupCarousel()` + lightbox.
- RSVP dinamico:
  - Lee `invitado` desde query string.
  - Personaliza `#nombre-invitado`.
  - Construye enlace a Google Forms usando `formBaseUrl` y `campoNombreId`.

## Reglas de continuidad

- No reintroducir recepcion salvo solicitud explicita.
- Si cambias lugar/direccion/hora, actualizar tambien el enlace de Google Maps.
- Mantener estilo romantico/editorial (paleta calida, tipografias actuales).
- Probar siempre en desktop y movil.

## Pendiente importante

- Existe una inconsistencia de hora:
  - `index.html` muestra `3:00 PM`.
  - `script.js` usa `2026-10-18T16:00:00-05:00` para countdown.
- Definir hora oficial y unificar ambas fuentes.

## Recursos externos

- Fuentes: Google Fonts (`Cormorant Garamond`, `Manrope`).
- Imagenes de galeria: Unsplash.
- Decoracion floral: URLs externas (fixdate.io).

Si se requiere funcionamiento offline, descargar estos recursos y reemplazar rutas por archivos locales.

## Checklist minimo antes de cerrar cambios

1. Verificar textos y ortografia.
2. Probar enlaces clave (`Como llegar`, `Confirmar asistencia`, `Confirmar ahora`).
3. Revisar que no se rompan countdown, carousel/lightbox y reveal.
4. Validar visual en desktop y movil.
