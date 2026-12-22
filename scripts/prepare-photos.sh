#!/usr/bin/env bash
# Prepara las fotos originales para la web.
#   Uso: bash scripts/prepare-photos.sh "/ruta/a/la/carpeta/original"
# - No modifica los originales.
# - Redimensiona a 2400px (lado largo), WebP calidad 85, sin metadatos EXIF/GPS.
# - Genera src/data/photos.ts con tamaños reales y un placeholder blur.
# Requiere macOS (sips) y cwebp (brew install webp).
set -euo pipefail

SRC="${1:?Pasá la carpeta con las subcarpetas CASAMIENTO, SOCIAL, GASTRONOMIA, PRODUCCION}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/photos"
DATA="$ROOT/src/data/photos.ts"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

mkdir -p "$OUT" "$(dirname "$DATA")"

{
  echo "// Archivo generado por scripts/prepare-photos.sh — no editar a mano."
  echo "import type { Photo } from \"./types\";"
  echo ""
  echo "export const photos: Photo[] = ["
} > "$DATA"

# Recorre cada subcarpeta (tolera espacios al final del nombre, ej. "SOCIAL ").
for dir in "$SRC"/*/; do
  raw="$(basename "$dir")"
  cat="$(echo "$raw" | tr -d ' ' | tr '[:upper:]' '[:lower:]')"
  mkdir -p "$OUT/$cat"
  for f in "$dir"*.jpg "$dir"*.JPG "$dir"*.jpeg; do
    [ -e "$f" ] || continue
    name="$(basename "$f")"; name="${name%.*}"
    slug="$(echo "$name" | tr '[:upper:]' '[:lower:]' | tr ' _' '--')"
    dest="$OUT/$cat/$slug.webp"

    if [ ! -f "$dest" ]; then
      ow=$(sips -g pixelWidth "$f" | awk '/pixelWidth/{print $2}')
      oh=$(sips -g pixelHeight "$f" | awk '/pixelHeight/{print $2}')
      if [ "$ow" -ge "$oh" ]; then rs="-resize 2400 0"; [ "$ow" -le 2400 ] && rs=""
      else rs="-resize 0 2400"; [ "$oh" -le 2400 ] && rs=""; fi
      # cwebp descarta metadatos por defecto (-metadata none).
      cwebp -quiet -q 85 -sharp_yuv $rs "$f" -o "$dest"
    fi

    w=$(sips -g pixelWidth "$dest" | awk '/pixelWidth/{print $2}')
    h=$(sips -g pixelHeight "$dest" | awk '/pixelHeight/{print $2}')
    sips -Z 20 -s format jpeg -s formatOptions 50 "$dest" --out "$TMP/blur.jpg" >/dev/null
    b64=$(base64 < "$TMP/blur.jpg" | tr -d '\n')

    echo "  { id: \"$cat-$slug\", category: \"$cat\", src: \"/photos/$cat/$slug.webp\", width: $w, height: $h, blur: \"data:image/jpeg;base64,$b64\" }," >> "$DATA"
    echo "ok  $cat/$slug  ${w}x${h}"
  done
done

echo "];" >> "$DATA"
echo "Listo → $DATA"
