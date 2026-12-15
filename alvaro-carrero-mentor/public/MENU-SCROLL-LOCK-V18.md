# Menú móvil: fondo congelado (v18, 2026-12-15)

Con el menú abierto el fondo no se desplaza: navigation.js cancela touchmove/wheel fuera de la hoja, cancela el encadenamiento en los bordes de la hoja y devuelve cualquier scroll de ventana a la posición bloqueada. Sin position:fixed ni overflow en body (rompía la píldora sticky y el gesto en iPhone). La hoja Liquid Glass se desplaza por dentro (overscroll-behavior:contain, touch-action:pan-y).

Assets binarios corruptos de un despliegue anterior reparados en Cloudflare (imágenes, fuentes, PDF/TXT, robots, sitemap, _headers) con hash nuevo; crecimiento.webp re-codificado q72 (62 KB). Pendiente: assets/claridad.mp4 (3,9 MB) sigue corrupto en KV por el límite de tamaño de argumento de la API; requiere subida por trozos KV o wrangler.
