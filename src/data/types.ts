export type CategoryId = "casamiento" | "social" | "gastronomia" | "produccion";

export type Photo = {
  id: string;
  category: CategoryId;
  src: string;
  width: number;
  height: number;
  blur: string;
};
