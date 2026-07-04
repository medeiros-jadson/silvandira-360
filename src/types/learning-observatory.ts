export type LearningPeriod = "1º bimestre" | "2º bimestre" | "3º bimestre" | "4º bimestre";

export type LearningObservatoryMetric = {
  label: string;
  value: string;
  detail: string;
  tone: "teal" | "sky" | "amber" | "rose";
};

export type LearningTrendPoint = {
  period: string;
  atual: number;
  anterior: number;
  crescimento: number;
  regressao: number;
};

export type LearningClassEvolution = {
  classGroup: string;
  current: number;
  previous: number;
  growth: number;
  regression: number;
};

export type LearningAreaEvolution = {
  area: string;
  current: number;
  previous: number;
  growth: number;
};

export type LearningStudentEvolution = {
  id: string;
  student: string;
  classGroup: string;
  area: string;
  current: number;
  previous: number;
  status: "Crescimento" | "Estável" | "Regressão";
};

export type LearningAnnualComparison = {
  year: string;
  average: number;
  growth: number;
};
