export type IntelligenceRiskType =
  | "Risco de evasão"
  | "Risco de reprovação"
  | "Queda de rendimento"
  | "Necessidade de intervenção";

export type IntelligenceSignal = {
  id: string;
  student: string;
  classGroup: string;
  risk: IntelligenceRiskType;
  severity: "Crítico" | "Alto" | "Atenção";
  evidence: string;
  recommendation: string;
  modules: string[];
};

export type IntelligenceMetric = {
  label: string;
  value: string;
  detail: string;
};

export type IntelligenceChartPoint = {
  module: string;
  alerts: number;
  resolved: number;
};
