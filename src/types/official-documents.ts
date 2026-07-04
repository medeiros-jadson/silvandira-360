export type OfficialDocumentType = "Ofício" | "Memorando" | "Circular" | "Comunicado interno";
export type OfficialDocumentStatus = "Rascunho" | "Emitido" | "Arquivado";

export type OfficialDocument = {
  id: string;
  type: OfficialDocumentType;
  number: string;
  subject: string;
  recipient: string;
  issuedAt: string;
  status: OfficialDocumentStatus;
  summary: string;
};
