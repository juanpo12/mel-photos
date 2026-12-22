import { photos } from "@/data/photos";
import { categories, type Category } from "@/data/site";
import type { CategoryId, Photo } from "@/data/types";

export type GalleryPhoto = Photo & { alt: string };

const byId = new Map(photos.map((p) => [p.id, p]));

export function getPhoto(category: CategoryId, slug: string): GalleryPhoto {
  const photo = byId.get(`${category}-${slug}`);
  if (!photo) throw new Error(`Foto no encontrada: ${category}/${slug}`);
  const cat = categories.find((c) => c.id === category)!;
  const alt = cat.order.find(([s]) => s === slug)?.[1] ?? `${cat.title}, Melina Lezcano`;
  return { ...photo, alt };
}

/** Fotos de una categoría en el orden curado de site.ts (más cualquier foto nueva al final). */
export function getCategoryPhotos(cat: Category): GalleryPhoto[] {
  const ordered = cat.order.map(([slug]) => getPhoto(cat.id, slug));
  const seen = new Set(ordered.map((p) => p.id));
  const extra = photos
    .filter((p) => p.category === cat.id && !seen.has(p.id))
    .map((p) => ({ ...p, alt: `${cat.title}, fotografía de Melina Lezcano` }));
  return [...ordered, ...extra];
}
