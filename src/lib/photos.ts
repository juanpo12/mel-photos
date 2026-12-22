import { photos } from "@/data/photos";
import { categories, type Category } from "@/data/site";
import type { CategoryId, Photo } from "@/data/types";

export type GalleryPhoto = Photo & { alt: string };

const byId = new Map(photos.map((p) => [p.id, p]));

function withAlt(photo: Photo, cat: Category): GalleryPhoto {
  const slug = photo.id.slice(cat.id.length + 1);
  return { ...photo, alt: cat.alts[slug] ?? `${cat.title}, fotografía de Melina Lezcano` };
}

export function getPhoto(category: CategoryId, slug: string): GalleryPhoto {
  const photo = byId.get(`${category}-${slug}`);
  if (!photo) throw new Error(`Foto no encontrada: ${category}/${slug}`);
  return withAlt(photo, categories.find((c) => c.id === category)!);
}

/** Fotos de una categoría en el mismo orden que la carpeta original. */
export function getCategoryPhotos(cat: Category): GalleryPhoto[] {
  return photos.filter((p) => p.category === cat.id).map((p) => withAlt(p, cat));
}
