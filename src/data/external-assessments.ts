import type {
  ExternalAssessmentGoal,
  ExternalAssessmentIndicator,
  ExternalAssessmentReport,
  ExternalAssessmentTrend,
  ExternalAssessmentType
} from "@/types/external-assessments";

export const externalAssessmentTypes: ExternalAssessmentType[] = ["ENEM", "SAEB", "Aprova Brasil", "Simulados internos"];

export const externalAssessmentIndicators: ExternalAssessmentIndicator[] = [
  { assessment: "ENEM", participation: 82, performance: 612, evolution: 34, target: 640, status: "No ritmo" },
  { assessment: "SAEB", participation: 96, performance: 258, evolution: 18, target: 270, status: "No ritmo" },
  { assessment: "Aprova Brasil", participation: 91, performance: 71, evolution: 9, target: 75, status: "Atenção" },
  { assessment: "Simulados internos", participation: 88, performance: 68, evolution: 14, target: 72, status: "No ritmo" }
];

export const externalAssessmentTrends: ExternalAssessmentTrend[] = [
  { period: "Mar", enem: 578, saeb: 241, aprovaBrasil: 63, simulados: 61 },
  { period: "Abr", enem: 592, saeb: 247, aprovaBrasil: 66, simulados: 64 },
  { period: "Mai", enem: 604, saeb: 252, aprovaBrasil: 69, simulados: 66 },
  { period: "Jun", enem: 612, saeb: 258, aprovaBrasil: 71, simulados: 68 }
];

export const externalAssessmentGoals: ExternalAssessmentGoal[] = [
  { title: "Participação ENEM", assessment: "ENEM", current: 82, target: 90, unit: "%" },
  { title: "Proficiência SAEB", assessment: "SAEB", current: 258, target: 270, unit: "pontos" },
  { title: "Aprova Brasil", assessment: "Aprova Brasil", current: 71, target: 75, unit: "%" },
  { title: "Simulados internos", assessment: "Simulados internos", current: 68, target: 72, unit: "%" }
];

export const externalAssessmentReports: ExternalAssessmentReport[] = [
  {
    id: "report-enem",
    title: "Relatório ENEM - participação e desempenho",
    assessment: "ENEM",
    lastGenerated: "2026-06-14",
    status: "Gerado",
    summary: "Indica evolução em redação e necessidade de reforço em Matemática."
  },
  {
    id: "report-saeb",
    title: "Relatório SAEB - proficiência por descritor",
    assessment: "SAEB",
    lastGenerated: "2026-06-12",
    status: "Gerado",
    summary: "Descritores de leitura inferencial e resolução de problemas seguem prioritários."
  },
  {
    id: "report-aprova",
    title: "Aprova Brasil - plano de metas",
    assessment: "Aprova Brasil",
    lastGenerated: "2026-06-18",
    status: "Agendado",
    summary: "Geração automática prevista após lançamento das próximas avaliações."
  }
];
