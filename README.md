# Pretty Woman Estudio — sitio web

Landing de conversión para **Pretty Woman Estudio** (Pudahuel). Servicio principal: masajes reductivos con tecnología. Objetivo único: que la persona agende por WhatsApp.

## Estructura

```
index.html            Página principal
404.html              Página de error
vercel.json           Configuración de Vercel (caché y cabeceras)
robots.txt / sitemap.xml
assets/
  css/styles.css      Paleta, tipografías y estilos (mobile first)
  js/config.js        IDs de Google Analytics 4 y Meta Pixel
  js/main.js          Medición de clics en WhatsApp y animaciones
  fonts/              Great Vibes y Montserrat (alojadas en el sitio)
  icons/              Favicon
  img/                Imagen para compartir (og-image) y futuras fotos
docs/
  pendientes.md       Datos por confirmar con la clienta
  instagram.md        Bio y destacados alineados con la web
```

Es un sitio estático: no requiere instalación ni compilación. Para verlo en local:

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Paleta

| Uso | Hex |
|---|---|
| Fondo crema | `#FBF6F1` |
| Beige arena | `#F1E6DA` |
| Rosa empolvado | `#F4D6D4` |
| Rosa palo profundo (botones) | `#9E5A63` |
| Café cálido (texto) | `#4A3428` |
| Café suave (texto secundario) | `#7A5C4D` |
| Dorado suave (detalles) | `#C9A27E` |
| Verde WhatsApp (botón flotante) | `#25D366` |

## WhatsApp

Todos los botones apuntan a `https://wa.me/56958569047` con el mensaje:
"Hola Pretty Woman, quiero agendar una evaluación para masajes reductivos".
El enlace de "Otros servicios" usa el mismo número con un mensaje distinto.

Cada botón tiene un atributo `data-cta` (encabezado, inicio, tratamientos, como-funciona, contacto, flotante, pie, otros-servicios) que identifica desde dónde se hizo el clic.

## Medición

Editar `assets/js/config.js`:

- `ga4Id`: ID de medición de Google Analytics 4 (`G-XXXXXXXXXX`). Cada clic envía el evento `clic_whatsapp` con el parámetro `ubicacion`. En GA4, marcar `clic_whatsapp` como evento clave y registrar `ubicacion` como dimensión personalizada.
- `metaPixelId`: ID del Pixel de Meta. Cada clic envía el evento estándar `Contact`.

Si un campo queda vacío, esa herramienta no se carga.

## Publicación

Vercel, proyecto `prettywoman-estudio` (prettywoman-estudio.vercel.app). Cada push a `main` publica en producción; otras ramas generan una vista previa.

## Antes de producción

- Quitar el aviso `preview-banner` de `index.html`.
- Reemplazar los espacios "pendiente" por fotos reales (`assets/img/`).
- Con dominio propio: actualizar `og:url`, `og:image`, `robots.txt` y `sitemap.xml`, y agregar `<link rel="canonical">`.
