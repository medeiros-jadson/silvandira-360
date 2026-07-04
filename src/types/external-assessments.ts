export type ExternalAssessmentType = "ENEM" | "SAEB" | "Aprova Brasil" | "Simulados internos";

export type ExternalAssessmentIndicator = {
  assessment: ExternalAssessmentType;
  participation: number;
  performance: number;
  evolution: number;
  target: number;
  status: "Acima da meta" | "No ritmo" | "Atenção";
};

export type ExternalAssessmentTrend = {
  period: string;
  enem: number;
  saeb: number;
  aprovaBrasil: number;
  simulados: number;
};

export type ExternalAssessmentGoal = {
  title: string;
  assessment: ExternalAssessmentType;
  current: number;
  target: number;
  unit: "%" | "pontos";
};

export type ExternalAssessmentReport = {
  id: string;
  title: string;
  assessment: ExternalAssessmentType;
  lastGenerated: string;
  status: "Gerado" | "Agendado" | "Revisar";
  summary: string;
};
