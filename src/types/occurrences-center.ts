export type OccurrenceCategory = "Disciplinares" | "Pedagógicas" | "Conflitos" | "Bullying" | "Danos ao patrimônio";
export type OccurrenceStatus = "Registrada" | "Encaminhada" | "Em acompanhamento" | "Resolvida";

export type OccurrenceRecord = {
  id: string;
  title: string;
  category: OccurrenceCategory;
  student: string;
  classGroup: string;
  date: string;
  severity: "Baixa" | "Média" | "Alta";
  description: string;
  referral: string;
  followUp: string;
  status: OccurrenceStatus;
};

export type OccurrenceChartPoint = {
  category: OccurrenceCategory;
  total: number;
};
