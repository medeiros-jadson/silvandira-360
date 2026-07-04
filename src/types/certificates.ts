export type CertificateType = "Participação" | "Formação" | "Projetos" | "Eventos" | "Olimpíadas";

export type CertificateRecord = {
  id: string;
  type: CertificateType;
  recipient: string;
  title: string;
  issuedAt: string;
  workload?: number;
  qrCode: string;
  status: "Gerado" | "Pendente" | "Enviado";
};
