export type InstitutionalDocumentType =
  | "Regimento Escolar"
  | "Calendário Escolar"
  | "Projetos"
  | "Normativas"
  | "Ofícios"
  | "Memorandos";

export type InstitutionalDocument = {
  id: string;
  title: string;
  type: InstitutionalDocumentType;
  year: string;
  department: string;
  status: "Publicado" | "Em revisão" | "Arquivado";
  updatedAt: string;
  tags: string[];
  summary: string;
};
