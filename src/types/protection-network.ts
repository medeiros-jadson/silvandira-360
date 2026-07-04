export type ProtectionAgency = "Conselho Tutelar" | "Ministério Público" | "Assistência Social" | "Saúde" | "Polícia Militar";
export type ProtectionCaseStatus = "Aberto" | "Em acompanhamento" | "Aguardando retorno" | "Encerrado";

export type ProtectionReferral = {
  agency: ProtectionAgency;
  date: string;
  summary: string;
  document: string;
};

export type ProtectionCase = {
  id: string;
  student: string;
  classGroup: string;
  reason: string;
  agencies: ProtectionAgency[];
  status: ProtectionCaseStatus;
  priority: "Alta" | "Média" | "Monitorar";
  history: ProtectionReferral[];
  nextAction: string;
};
