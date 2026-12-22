#!/usr/bin/env python3
"""Prepara las fotos originales para la web.

Uso:  python3 scripts/prepare-photos.py "/ruta/a/MELINA FOTOS"

- No modifica los originales.
- Cada subcarpeta es una categoría (CASAMIENTO, SOCIAL, FOTO PRODUCTO, ...).
- Respeta el orden de la carpeta (orden por nombre, como lo muestra el Finder).
- Redimensiona a 2400px (lado largo), WebP calidad 85, sin metadatos EXIF/GPS.
- Genera src/data/photos.ts con tamaños reales y un placeholder blur.
- Borra de public/photos las fotos que ya no están en la carpeta original.
Requiere macOS (sips) y cwebp (brew install webp).
"""
import base64
import re
import subprocess
import sys
import tempfile
from pathlib import Path

# Nombre de carpeta (sin espacios sobrantes, en mayúsculas) -> id de categoría.
FOLDERS = {
    "CASAMIENTO": "casamiento",
    "SOCIAL": "social",
    "GASTRONOMIA": "gastronomia",
    "PRODUCCION": "produccion",
    "FOTO PRODUCTO": "producto",
    "DEPORTES": "deportes",
}
EXTS = {".jpg", ".jpeg", ".png"}
MAX = 2400


def natural_key(name: str):
    """Orden 'natural' sin distinguir mayúsculas, como el Finder."""
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", name)]


def slugify(stem: str) -> str:
    s = stem.strip().lower().replace("_", "-")
    s = re.sub(r"[^a-z0-9-]+", "-", s)
    return re.sub(r"-+", "-", s).strip("-")


def size(path: Path) -> tuple[int, int]:
    out = subprocess.run(
        ["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(path)],
        capture_output=True, text=True, check=True,
    ).stdout
    w = int(re.search(r"pixelWidth: (\d+)", out).group(1))
    h = int(re.search(r"pixelHeight: (\d+)", out).group(1))
    return w, h


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = Path(sys.argv[1])
    root = Path(__file__).resolve().parent.parent
    out_dir = root / "public" / "photos"
    data = root / "src" / "data" / "photos.ts"

    lines = [
        "// Archivo generado por scripts/prepare-photos.py — no editar a mano.",
        'import type { Photo } from "./types";',
        "",
        "export const photos: Photo[] = [",
    ]
    keep: set[Path] = set()

    with tempfile.TemporaryDirectory() as tmp:
        blur_tmp = Path(tmp) / "blur.jpg"
        for folder in sorted(p for p in src.iterdir() if p.is_dir()):
            key = folder.name.strip().upper()
            cat = FOLDERS.get(key)
            if not cat:
                print(f"!!  carpeta sin categoría, la salteo: {folder.name!r}")
                continue
            (out_dir / cat).mkdir(parents=True, exist_ok=True)
            files = sorted(
                (f for f in folder.iterdir() if f.suffix.lower() in EXTS),
                key=lambda f: natural_key(f.name),
            )
            for f in files:
                slug = slugify(f.stem)
                dest = out_dir / cat / f"{slug}.webp"
                keep.add(dest)
                if not dest.exists():
                    ow, oh = size(f)
                    rs: list[str] = []
                    if max(ow, oh) > MAX:
                        rs = ["-resize", str(MAX), "0"] if ow >= oh else ["-resize", "0", str(MAX)]
                    # cwebp descarta metadatos por defecto (-metadata none).
                    subprocess.run(
                        ["cwebp", "-quiet", "-q", "85", "-sharp_yuv", *rs, str(f), "-o", str(dest)],
                        check=True,
                    )
                w, h = size(dest)
                subprocess.run(
                    ["sips", "-Z", "20", "-s", "format", "jpeg", "-s", "formatOptions", "50",
                     str(dest), "--out", str(blur_tmp)],
                    capture_output=True, check=True,
                )
                b64 = base64.b64encode(blur_tmp.read_bytes()).decode()
                lines.append(
                    f'  {{ id: "{cat}-{slug}", category: "{cat}", src: "/photos/{cat}/{slug}.webp", '
                    f'width: {w}, height: {h}, blur: "data:image/jpeg;base64,{b64}" }},'
                )
                print(f"ok  {cat}/{slug}  {w}x{h}")

    lines.append("];")
    data.write_text("\n".join(lines) + "\n")

    for old in out_dir.glob("*/*.webp"):
        if old not in keep:
            old.unlink()
            print(f"del {old.relative_to(out_dir)}")
    print(f"Listo → {data}")


if __name__ == "__main__":
    main()
