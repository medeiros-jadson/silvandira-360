import type { CertificateRecord, CertificateType } from "@/types/certificates";

export const certificateTypes: CertificateType[] = ["Participação", "Formação", "Projetos", "Eventos", "Olimpíadas"];

export const certificateRecords: CertificateRecord[] = [
  { id: "cert-1", type: "Formação", recipient: "Helena Moura", title: "Educação Inclusiva e Práticas Acessíveis", issuedAt: "2026-06-14", workload: 20, qrCode: "SILV-2026-FOR-001", status: "Gerado" },
  { id: "cert-2", type: "Projetos", recipient: "Ana Clara Silva", title: "Mostra Científica Silvandira", issuedAt: "2026-06-18", qrCode: "SILV-2026-PRO-014", status: "Pendente" },
  { id: "cert-3", type: "Olimpíadas", recipient: "Matheus Henrique", title: "Olimpíada de Matemática", issuedAt: "2026-06-17", qrCode: "SILV-2026-OLI-007", status: "Enviado" }
];
