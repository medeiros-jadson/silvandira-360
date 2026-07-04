import type { OfficialDocument, OfficialDocumentType } from "@/types/official-documents";

export const officialDocumentTypes: OfficialDocumentType[] = ["Ofício", "Memorando", "Circular", "Comunicado interno"];

export const officialDocuments: OfficialDocument[] = [
  {
    id: "doc-oficio-001",
    type: "Ofício",
    number: "OF-2026-0018",
    subject: "Solicitação de manutenção elétrica",
    recipient: "Secretaria Municipal de Educação",
    issuedAt: "2026-06-12",
    status: "Emitido",
    summary: "Solicita vistoria e manutenção preventiva no bloco B."
  },
  {
    id: "doc-memo-011",
    type: "Memorando",
    number: "MEM-2026-0011",
    subject: "Uso dos laboratórios",
    recipient: "Servidores e professores",
    issuedAt: "2026-06-10",
    status: "Arquivado",
    summary: "Orienta reserva, uso e registro dos laboratórios escolares."
  },
  {
    id: "doc-circ-007",
    type: "Circular",
    number: "CIR-2026-0007",
    subject: "Calendário de avaliações",
    recipient: "Comunidade escolar",
    issuedAt: "2026-06-17",
    status: "Emitido",
    summary: "Divulga o calendário de avaliações e reuniões de fechamento."
  }
];
