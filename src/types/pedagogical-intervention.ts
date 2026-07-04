export type InterventionStage = "Diagnóstico" | "Plano de ação" | "Intervenção" | "Reavaliação" | "Resultado";

export type InterventionCase = {
  id: string;
  title: string;
  scope: "Estudante" | "Turma";
  target: string;
  area: string;
  stage: InterventionStage;
  diagnostic: string;
  actionPlan: string;
  intervention: string;
  reassessment: string;
  result: string;
  progress: number;
  responsible: string;
  evolution: {
    month: string;
    score: number;
  }[];
};

export type InterventionMetric = {
  label: string;
  value: string;
  detail: string;
};
