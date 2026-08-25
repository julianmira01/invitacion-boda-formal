# Invitacion Boda Formal

Proyecto web estatico para una invitacion de boda de una sola pagina.

## Estructura

- `index.html`: contenido principal de la invitacion (texto, secciones, links).
- `style.css`: estilos visuales, paleta, tipografia y responsive.
- `script.js`: animaciones, countdown e interacciones de galeria.

## Como ejecutar

Opcion simple:

1. Abrir `index.html` en el navegador.

Opcion recomendada (servidor local):

1. En la carpeta del proyecto ejecutar:
   - `python -m http.server 5500`
2. Abrir `http://localhost:5500`.

## Como editar contenido

### Datos principales

Editar en `index.html`:

- Nombres de la pareja: seccion `header.hero`.
- Fecha principal: clase `.date`.
- Frase: clase `.quote`.

### Ceremonia

Editar en `index.html` dentro de `.events .event-card`:

- Hora
- Nombre del lugar
- Direccion / ciudad
- Link de Google Maps (`href` de `Como llegar`)

### Seccion Fiesta / Detalles

Editar en `index.html` dentro de `.details`:

- Titulo y texto introductorio
- Tarjetas (`Musica`, `Dress Code`)
- Texto de botones y enlaces

### RSVP

Editar en `index.html` dentro de `#rsvp`:

- Fecha limite para confirmar
- Link del boton `Confirmar ahora`

## Como editar estilos

Editar variables y bloques en `style.css`:

- Colores globales: `:root`
- Botones principales: `.btn`
- Tarjetas de eventos: `.event-card`
- Tarjetas de detalles: `.detail-card` y `.detail-btn`
- Decoracion floral de detalles: `.details::before` y `.details::after`

## Recursos externos

- Fuentes: Google Fonts (`Cormorant Garamond`, `Manrope`).
- Imagenes decorativas florales: URLs externas (fixdate.io).

Si deseas que todo funcione offline, descarga esos recursos y cambia las rutas a archivos locales.

## Recomendaciones

- Probar en desktop y movil antes de publicar.
- Verificar que todos los enlaces (`Como llegar`, `RSVP`, botones de detalles) apunten al destino final.
- Mantener consistencia de mayusculas y formato de hora en todo el sitio.
