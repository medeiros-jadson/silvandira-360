import type { InterventionCase, InterventionMetric, InterventionStage } from "@/types/pedagogical-intervention";

export const interventionStages: InterventionStage[] = ["Diagnóstico", "Plano de ação", "Intervenção", "Reavaliação", "Resultado"];

export const interventionMetrics: InterventionMetric[] = [
  { label: "Ações ativas", value: "18", detail: "Estudantes e turmas acompanhados" },
  { label: "Em reavaliação", value: "6", detail: "Com evidências coletadas" },
  { label: "Evolução média", value: "+14%", detail: "Comparado ao diagnóstico" },
  { label: "Resultados fechados", value: "9", detail: "Ciclo concluído no bimestre" }
];

export const interventionCases: InterventionCase[] = [
  {
    id: "interv-mat-7b",
    title: "Recomposição em Matemática",
    scope: "Turma",
    target: "7º B",
    area: "Matemática",
    stage: "Intervenção",
    diagnostic: "Baixo domínio de frações, resolução de problemas e leitura de enunciados.",
    actionPlan: "Agrupamento produtivo, oficina quinzenal e trilha curta de exercícios essenciais.",
    intervention: "Oficinas às terças, lista adaptada e monitoria com estudantes tutores.",
    reassessment: "Simulado curto previsto para 28/06.",
    result: "Aguardando reavaliação.",
    progress: 58,
    responsible: "Coordenação + Prof. Marcelo",
    evolution: [
      { month: "Mar", score: 4.8 },
      { month: "Abr", score: 5.2 },
      { month: "Mai", score: 5.7 },
      { month: "Jun", score: 6.1 }
    ]
  },
  {
    id: "interv-ling-8a",
    title: "Leitura e interpretação",
    scope: "Turma",
    target: "8º A",
    area: "Linguagens",
    stage: "Reavaliação",
    diagnostic: "Dificuldade em localizar informações implícitas e justificar respostas.",
    actionPlan: "Rotina de leitura guiada, rubricas simples e devolutiva semanal.",
    intervention: "Sequência didática com textos curtos, debates e registro orientado.",
    reassessment: "Reavaliação aplicada em 14/06 com melhora em 65% da turma.",
    result: "Consolidar prática por mais quatro semanas.",
    progress: 78,
    responsible: "Prof.ª Helena",
    evolution: [
      { month: "Mar", score: 5.6 },
      { month: "Abr", score: 6.1 },
      { month: "Mai", score: 6.5 },
      { month: "Jun", score: 7.0 }
    ]
  },
  {
    id: "interv-ana",
    title: "Plano individual de recuperação",
    scope: "Estudante",
    target: "Ana Clara Silva",
    area: "Ciências da Natureza",
    stage: "Plano de ação",
    diagnostic: "Baixa entrega de atividades e lacunas em conceitos básicos de energia.",
    actionPlan: "Atividades essenciais, tutoria semanal e contato com responsável.",
    intervention: "Início programado para a próxima semana.",
    reassessment: "Checagem quinzenal de desempenho.",
    result: "Em planejamento.",
    progress: 32,
    responsible: "Prof. Lucas + Coordenação",
    evolution: [
      { month: "Mar", score: 4.4 },
      { month: "Abr", score: 4.7 },
      { month: "Mai", score: 4.9 },
      { month: "Jun", score: 5.1 }
    ]
  }
];
