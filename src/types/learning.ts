export const KNOWLEDGE_AREAS = [
  "Linguagens",
  "Matemática",
  "Ciências Humanas",
  "Ciências da Natureza"
] as const;

export type KnowledgeArea = (typeof KNOWLEDGE_AREAS)[number];

export type LearningLevel = "verde" | "amarelo" | "vermelho";

export type LearningFilters = {
  anoLetivo: string;
  serie: string;
  turma: string;
  area: string;
};

export type LearningRecord = {
  id: string;
  anoLetivo: string;
  studentName: string;
  enrollmentCode: string;
  serie: string;
  turma: string;
  area: KnowledgeArea;
  currentAverage: number;
  previousAverage: number;
  absences: number;
};

export type LearningMetric = {
  id: string;
  title: string;
  value: string;
  description: string;
  level: LearningLevel;
  icon: string;
};

export type LearningAggregate = {
  name: string;
  average: number;
  level: LearningLevel;
  count: number;
};

export type HeatmapCell = {
  serie: string;
  area: KnowledgeArea;
  average: number;
  level: LearningLevel;
};

export type EvolutionRankingItem = {
  studentName: string;
  turma: string;
  serie: string;
  area: KnowledgeArea;
  previousAverage: number;
  currentAverage: number;
  evolution: number;
};

export type AttentionStudent = {
  studentName: string;
  enrollmentCode: string;
  turma: string;
  serie: string;
  area: KnowledgeArea;
  average: number;
  level: LearningLevel;
  priority: string;
};

export type InterventionPlan = {
  id: string;
  title: string;
  area: KnowledgeArea | "Geral";
  target: string;
  action: string;
  owner: string;
  deadline: string;
  status: "Planejado" | "Em andamento" | "Monitoramento";
};

export type AutomaticReport = {
  id: string;
  title: string;
  description: string;
  frequency: string;
  status: "Pronto" | "Agendado" | "Rascunho";
};
