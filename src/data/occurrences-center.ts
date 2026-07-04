import type { OccurrenceChartPoint, OccurrenceRecord } from "@/types/occurrences-center";

export const occurrenceCharts: OccurrenceChartPoint[] = [
  { category: "Disciplinares", total: 18 },
  { category: "Pedagógicas", total: 11 },
  { category: "Conflitos", total: 8 },
  { category: "Bullying", total: 3 },
  { category: "Danos ao patrimônio", total: 4 }
];

export const occurrenceRecords: OccurrenceRecord[] = [
  {
    id: "occ-1",
    title: "Conflito no intervalo",
    category: "Conflitos",
    student: "João Pedro",
    classGroup: "7º B",
    date: "2026-06-14",
    severity: "Média",
    description: "Discussão entre estudantes durante o intervalo, mediada pela coordenação.",
    referral: "Roda de conversa e contato com responsáveis.",
    followUp: "Monitorar convivência por duas semanas.",
    status: "Em acompanhamento"
  },
  {
    id: "occ-2",
    title: "Baixa entrega de atividades",
    category: "Pedagógicas",
    student: "Mariana Costa",
    classGroup: "9º A",
    date: "2026-06-11",
    severity: "Média",
    description: "Estudante não entregou atividades essenciais de Matemática e Ciências.",
    referral: "Plano de recuperação e atendimento pedagógico.",
    followUp: "Reavaliar no próximo ciclo.",
    status: "Encaminhada"
  },
  {
    id: "occ-3",
    title: "Dano em carteira",
    category: "Danos ao patrimônio",
    student: "Arthur Lima",
    classGroup: "6º C",
    date: "2026-06-09",
    severity: "Baixa",
    description: "Registro de dano a mobiliário em sala.",
    referral: "Conversa educativa e reparação orientada.",
    followUp: "Encaminhar para central de infraestrutura.",
    status: "Resolvida"
  }
];
