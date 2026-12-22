# melifotea — Portfolio de Melina Lezcano

Next.js + Tailwind. Una sola página: hero, índice de trabajos, galerías por categoría con lightbox, versículo (Isaías 41:20) y contacto.

## Desarrollo
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # verificación de producción
```

## Editar textos
Todo está en `src/data/site.ts`: nombre, Instagram, intro, versículo, categorías, orden de las fotos y sus textos alternativos.

## Agregar o cambiar fotos
1. Poné las fotos en una carpeta con subcarpetas `CASAMIENTO`, `SOCIAL`, `GASTRONOMIA`, `PRODUCCION`.
2. `bash scripts/prepare-photos.sh "/ruta/a/esa/carpeta"` (macOS; necesita `cwebp`: `brew install webp`).
   Genera WebP livianos en `public/photos/` (sin datos EXIF/GPS) y regenera `src/data/photos.ts`.
3. Para ubicarlas en un orden específico y darles texto alternativo, agregalas en `order` dentro de `site.ts`
   (si no, aparecen al final de su categoría).

## Subir a Vercel
1. `git add -A && git commit -m "Portfolio"` y subí el repo a GitHub.
2. En vercel.com → Add New → Project → importá el repo → Deploy (no hace falta configurar nada).
