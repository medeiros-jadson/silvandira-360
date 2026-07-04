export type MemoryCategory = "Eventos" | "Projetos" | "Formaturas" | "Premiações" | "Visitas técnicas" | "Olimpíadas";

export type MemoryAssetType = "Foto" | "Vídeo" | "Documento";

export type MemoryRecord = {
  id: string;
  year: string;
  category: MemoryCategory;
  title: string;
  description: string;
  type: MemoryAssetType;
  date: string;
  author: string;
};
