export type BiFilters = {
  anoLetivo: string;
  serie: string;
  turma: string;
  turno: string;
  area: string;
};

export type BiIndicatorId =
  | "aprovacao"
  | "reprovacao"
  | "evasao"
  | "frequencia"
  | "aprendizagem"
  | "buscaAtiva"
  | "aee"
  | "simulados"
  | "enem"
  | "recuperacao";

export type BiRecord = {
  id: string;
  anoLetivo: string;
  serie: string;
  turma: string;
  turno: string;
  area: string;
  aprovacao: number;
  reprovacao: number;
  evasao: number;
  frequencia: number;
  aprendizagem: number;
  buscaAtiva: number;
  aee: number;
  simulados: number;
  enem: number;
  recuperacao: number;
};

export type BiMetric = {
  id: BiIndicatorId;
  title: string;
  value: string;
  description: string;
  tone: "teal" | "sky" | "rose" | "amber" | "indigo" | "emerald" | "zinc";
  icon: string;
};

export type BiChartPoint = {
  name: string;
  value?: number;
  aprovacao?: number;
  reprovacao?: number;
  evasao?: number;
  frequencia?: number;
  aprendizagem?: number;
  buscaAtiva?: number;
  aee?: number;
  simulados?: number;
  enem?: number;
  recuperacao?: number;
};
