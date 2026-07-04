import type {
  DirectorAutomaticAlert,
  DirectorClassAlert,
  DirectorGoal,
  DirectorIndicator,
  DirectorRiskStudent
} from "@/types/director-panel";

export const directorIndicators: DirectorIndicator[] = [
  { id: "risk", label: "Indicadores críticos", value: "12", detail: "Alertas que exigem decisão da gestão", severity: "critical" },
  { id: "attendance", label: "Frequência geral", value: "91,8%", detail: "Meta institucional: 90%", severity: "stable" },
  { id: "learning", label: "Aprendizagem geral", value: "6,7", detail: "Média consolidada da escola", severity: "attention" },
  { id: "goals", label: "Metas no prazo", value: "4/6", detail: "Duas metas precisam de reforço", severity: "attention" }
];

export const directorRiskStudents: DirectorRiskStudent[] = [
  {
    id: "risk-joao",
    student: "João Pedro",
    classGroup: "7º B",
    risk: "Frequência crítica",
    reason: "8 faltas nos últimos 20 dias letivos",
    priority: "Alta"
  },
  {
    id: "risk-mariana",
    student: "Mariana Costa",
    classGroup: "9º A",
    risk: "Aprendizagem",
    reason: "Queda em Matemática e Ciências da Natureza",
    priority: "Média"
  },
  {
    id: "risk-arthur",
    student: "Arthur Lima",
    classGroup: "6º C",
    risk: "Busca ativa",
    reason: "Contato familiar sem retorno há 7 dias",
    priority: "Alta"
  }
];

export const directorClassAlerts: DirectorClassAlert[] = [
  { classGroup: "6º C", attendance: 86, learning: 5.4, occurrences: 14, action: "Reunião com equipe e busca ativa" },
  { classGroup: "7º B", attendance: 88, learning: 5.9, occurrences: 11, action: "Plano de intervenção em Matemática" },
  { classGroup: "9º A", attendance: 92, learning: 6.1, occurrences: 7, action: "Monitorar recuperação e simulados" },
  { classGroup: "8º D", attendance: 90, learning: 6.3, occurrences: 9, action: "Acompanhamento de convivência" }
];

export const directorGoals: DirectorGoal[] = [
  { title: "Frequência acima de 90%", current: 91.8, target: 90, unit: "%" },
  { title: "Aprendizagem geral", current: 6.7, target: 7, unit: "pontos" },
  { title: "Redução da evasão", current: 72, target: 100, unit: "%" },
  { title: "Intervenções concluídas", current: 64, target: 85, unit: "%" }
];

export const directorAutomaticAlerts: DirectorAutomaticAlert[] = [
  {
    id: "alert-frequency",
    title: "Turma 6º C abaixo da meta de frequência",
    description: "Frequência semanal em 86%, com concentração de faltas no turno vespertino.",
    createdAt: "2026-06-17T08:20:00",
    severity: "critical"
  },
  {
    id: "alert-learning",
    title: "Matemática com queda no 7º ano",
    description: "Média caiu 0,6 ponto em comparação ao mês anterior.",
    createdAt: "2026-06-17T09:05:00",
    severity: "attention"
  },
  {
    id: "alert-goal",
    title: "Meta de Linguagens dentro do ritmo",
    description: "Evolução positiva nas turmas de 8º e 9º ano.",
    createdAt: "2026-06-17T10:15:00",
    severity: "info"
  }
];
