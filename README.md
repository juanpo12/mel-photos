# melifotea — Portfolio de Melina Lezcano

Next.js + Tailwind. Una sola página: hero, índice de trabajos, galerías por categoría con lightbox, versículo (Isaías 41:20) y contacto.

## Desarrollo
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # verificación de producción
```

## Editar textos
Todo está en `src/data/site.ts`: nombre, Instagram, WhatsApp, "Sobre mí", versículo, categorías, portadas y textos alternativos de las fotos.
La foto de perfil es `public/melina.webp`.

## Agregar o cambiar fotos
1. Poné las fotos en una carpeta con subcarpetas `CASAMIENTO`, `SOCIAL`, `GASTRONOMIA`, `PRODUCCION`, `FOTO PRODUCTO`, `DEPORTES`.
2. `python3 scripts/prepare-photos.py "/ruta/a/esa/carpeta"` (macOS; necesita `cwebp`: `brew install webp`).
   Genera WebP livianos en `public/photos/` (sin datos EXIF/GPS), regenera `src/data/photos.ts`
   y borra las fotos que ya no estén en la carpeta.
3. Las fotos se muestran en el mismo orden que la carpeta (por nombre de archivo, como en el Finder).
   Para cambiar la portada o el texto alternativo de una foto, editá `cover` y `alts` en `site.ts`.

## Subir a Vercel
1. `git add -A && git commit -m "Portfolio"` y subí el repo a GitHub.
2. En vercel.com → Add New → Project → importá el repo → Deploy (no hace falta configurar nada).
