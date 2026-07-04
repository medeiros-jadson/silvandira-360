import type {
  LearningAnnualComparison,
  LearningAreaEvolution,
  LearningClassEvolution,
  LearningObservatoryMetric,
  LearningPeriod,
  LearningStudentEvolution,
  LearningTrendPoint
} from "@/types/learning-observatory";

export const learningObservationPeriods: LearningPeriod[] = ["1º bimestre", "2º bimestre", "3º bimestre", "4º bimestre"];

export const learningObservationMetrics: LearningObservatoryMetric[] = [
  { label: "Média atual", value: "6,8", detail: "Crescimento de 0,4 ponto no ano", tone: "teal" },
  { label: "Turmas em crescimento", value: "12", detail: "Com evolução positiva no bimestre", tone: "sky" },
  { label: "Áreas em atenção", value: "2", detail: "Matemática e Ciências da Natureza", tone: "amber" },
  { label: "Regressões detectadas", value: "18", detail: "Estudantes com queda recente", tone: "rose" }
];

export const learningGrowthRegression: LearningTrendPoint[] = [
  { period: "1º bim.", atual: 6.1, anterior: 5.8, crescimento: 42, regressao: 18 },
  { period: "2º bim.", atual: 6.4, anterior: 6.1, crescimento: 48, regressao: 15 },
  { period: "3º bim.", atual: 6.8, anterior: 6.4, crescimento: 55, regressao: 12 },
  { period: "4º bim.", atual: 7.1, anterior: 6.8, crescimento: 61, regressao: 9 }
];

export const learningClassEvolution: LearningClassEvolution[] = [
  { classGroup: "6º A", current: 7.2, previous: 6.7, growth: 0.5, regression: 3 },
  { classGroup: "6º C", current: 5.8, previous: 6.0, growth: -0.2, regression: 9 },
  { classGroup: "7º B", current: 6.1, previous: 5.7, growth: 0.4, regression: 6 },
  { classGroup: "8º A", current: 7.0, previous: 6.5, growth: 0.5, regression: 4 },
  { classGroup: "9º C", current: 6.6, previous: 6.2, growth: 0.4, regression: 5 }
];

export const learningAreaEvolution: LearningAreaEvolution[] = [
  { area: "Linguagens", current: 7.2, previous: 6.8, growth: 0.4 },
  { area: "Matemática", current: 6.0, previous: 5.6, growth: 0.4 },
  { area: "Ciências Humanas", current: 7.0, previous: 6.6, growth: 0.4 },
  { area: "Ciências da Natureza", current: 6.2, previous: 6.1, growth: 0.1 }
];

export const learningStudentEvolution: LearningStudentEvolution[] = [
  { id: "student-ana", student: "Ana Clara Silva", classGroup: "8º A", area: "Linguagens", current: 7.8, previous: 6.9, status: "Crescimento" },
  { id: "student-joao", student: "João Pedro", classGroup: "7º B", area: "Matemática", current: 5.2, previous: 5.9, status: "Regressão" },
  { id: "student-livia", student: "Lívia Martins", classGroup: "9º C", area: "Ciências Humanas", current: 7.1, previous: 7.0, status: "Estável" },
  { id: "student-matheus", student: "Matheus Henrique", classGroup: "6º B", area: "Ciências da Natureza", current: 6.0, previous: 5.4, status: "Crescimento" }
];

export const learningAnnualComparison: LearningAnnualComparison[] = [
  { year: "2023", average: 5.9, growth: 3 },
  { year: "2024", average: 6.2, growth: 5 },
  { year: "2025", average: 6.5, growth: 6 },
  { year: "2026", average: 6.8, growth: 8 }
];
