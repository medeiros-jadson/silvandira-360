export type SatisfactionAudience = "Estudantes" | "Famílias" | "Professores" | "Servidores";

export type SatisfactionSurvey = {
  id: string;
  title: string;
  audience: SatisfactionAudience;
  responses: number;
  average: number;
  status: "Aberta" | "Encerrada" | "Rascunho";
  questions: string[];
};

export type SatisfactionChartPoint = {
  audience: SatisfactionAudience;
  average: number;
  responses: number;
};
