import type { SchoolGoalRecord } from "@/types/school-goals";

export const schoolGoals: SchoolGoalRecord[] = [
  {
    id: "goal-frequency",
    title: "Frequência acima de 90%",
    area: "Frequência",
    current: 91.8,
    target: 90,
    unit: "%",
    deadline: "2026-12-20",
    status: "No prazo",
    owner: "Direção e secretaria",
    actions: ["Monitoramento semanal", "Contato preventivo com famílias", "Painel por turno"],
    trend: [
      { month: "Mar", value: 89.6 },
      { month: "Abr", value: 90.4 },
      { month: "Mai", value: 91.1 },
      { month: "Jun", value: 91.8 }
    ]
  },
  {
    id: "goal-evasion",
    title: "Redução da evasão",
    area: "Evasão",
    current: 72,
    target: 100,
    unit: "%",
    deadline: "2026-11-30",
    status: "Atenção",
    owner: "Busca ativa",
    actions: ["Priorizar casos abertos", "Reunião com rede de apoio", "Registro de retorno presencial"],
    trend: [
      { month: "Mar", value: 48 },
      { month: "Abr", value: 55 },
      { month: "Mai", value: 64 },
      { month: "Jun", value: 72 }
    ]
  },
  {
    id: "goal-math",
    title: "Melhoria em Matemática",
    area: "Matemática",
    current: 6.1,
    target: 7,
    unit: "pontos",
    deadline: "2026-10-31",
    status: "Atenção",
    owner: "Coordenação pedagógica",
    actions: ["Oficinas por habilidade", "Simulados curtos", "Reavaliação mensal"],
    trend: [
      { month: "Mar", value: 5.4 },
      { month: "Abr", value: 5.7 },
      { month: "Mai", value: 5.9 },
      { month: "Jun", value: 6.1 }
    ]
  },
  {
    id: "goal-languages",
    title: "Melhoria em Linguagens",
    area: "Linguagens",
    current: 7.2,
    target: 7,
    unit: "pontos",
    deadline: "2026-10-31",
    status: "Concluída",
    owner: "Professores de Linguagens",
    actions: ["Sequência de leitura", "Produção textual orientada", "Rubricas por competência"],
    trend: [
      { month: "Mar", value: 6.3 },
      { month: "Abr", value: 6.6 },
      { month: "Mai", value: 6.9 },
      { month: "Jun", value: 7.2 }
    ]
  }
];
