export type DashboardFilters = {
  anoLetivo: string;
  serie: string;
  turma: string;
  turno: string;
};

export type AttendanceRow = {
  anoLetivo: string;
  serie: string;
  turma: string;
  turno: string;
  presentes: number;
  faltosos: number;
  risco: number;
};

export type MetricTone = "teal" | "sky" | "rose" | "amber" | "indigo" | "zinc";

export type ExecutiveMetric = {
  id: string;
  title: string;
  value: string;
  detail: string;
  trend: string;
  tone: MetricTone;
  icon: string;
};

export type ChartPoint = {
  name: string;
  frequencia?: number;
  presentes?: number;
  faltosos?: number;
  aprendizagem?: number;
  meta?: number;
  pedagogicas?: number;
  convivencia?: number;
  frequenciaOcorrencias?: number;
};
