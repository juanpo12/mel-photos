export type CategoryId = "casamiento" | "social" | "gastronomia" | "produccion" | "producto" | "deportes";

export type Photo = {
  id: string;
  category: CategoryId;
  src: string;
  width: number;
  height: number;
  blur: string;
};
