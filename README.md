# Panorama Tunupa

Sitio estático del hotel Panorama Tunupa (Salar de Uyuni, Bolivia): inicio, nosotros, propiedad, habitaciones, comida y prensa. HTML, CSS y JavaScript sin dependencias ni paso de compilación.

## Estructura

```
index.html          marcado de todas las vistas
css/style.css       estilos y tokens de diseño
js/main.js          navegación por hash, animaciones, galerías, formularios
assets/img/         fotos en WebP
assets/video/       video del hero (MP4 H.264, 1600 px, sin audio, ~1,3 MB)
.nojekyll           evita que GitHub Pages procese los archivos con Jekyll
```

## Publicar en GitHub Pages

1. Sube todo el contenido de esta carpeta a la raíz del repositorio.
2. En el repositorio: Settings → Pages → Source: `Deploy from a branch`, rama `main`, carpeta `/ (root)`.
3. El sitio queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Todas las rutas son relativas, así que funciona tanto en la raíz de un dominio como en una subcarpeta. La navegación usa `#hash`, por lo que no necesita reglas de redirección.

## Pendientes antes de producción

- `og:image` en `index.html` es relativa. Para que se vea al compartir en redes, cámbiala por la URL absoluta una vez publicado el sitio.
- Las fuentes (Newsreader y Zalando Sans) se cargan desde Google Fonts. Si prefieres no depender de un tercero, descárgalas y sírvelas desde `assets/fonts/`.
- Los formularios no envían datos: abren WhatsApp con el mensaje armado o muestran un aviso de maqueta.
