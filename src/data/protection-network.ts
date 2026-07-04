import type { ProtectionAgency, ProtectionCase } from "@/types/protection-network";

export const protectionAgencies: ProtectionAgency[] = ["Conselho Tutelar", "Ministério Público", "Assistência Social", "Saúde", "Polícia Militar"];

export const protectionCases: ProtectionCase[] = [
  {
    id: "prot-1",
    student: "Arthur Lima",
    classGroup: "6º C",
    reason: "Frequência irregular e dificuldade de contato familiar.",
    agencies: ["Conselho Tutelar", "Assistência Social"],
    status: "Em acompanhamento",
    priority: "Alta",
    nextAction: "Aguardar retorno do CRAS e registrar visita domiciliar.",
    history: [
      { agency: "Conselho Tutelar", date: "2026-05-28", summary: "Encaminhamento inicial por faltas recorrentes.", document: "CT-044/2026" },
      { agency: "Assistência Social", date: "2026-06-04", summary: "Solicitação de acompanhamento familiar.", document: "AS-118/2026" }
    ]
  },
  {
    id: "prot-2",
    student: "Bianca Rocha",
    classGroup: "8º D",
    reason: "Relato de vulnerabilidade e necessidade de apoio de saúde.",
    agencies: ["Saúde", "Assistência Social"],
    status: "Aguardando retorno",
    priority: "Média",
    nextAction: "Confirmar atendimento na unidade de saúde.",
    history: [
      { agency: "Saúde", date: "2026-06-03", summary: "Encaminhamento para acolhimento na UBS.", document: "SAU-075/2026" }
    ]
  },
  {
    id: "prot-3",
    student: "João Pedro",
    classGroup: "7º B",
    reason: "Conflito recorrente no entorno escolar.",
    agencies: ["Polícia Militar", "Conselho Tutelar"],
    status: "Aberto",
    priority: "Monitorar",
    nextAction: "Reunião com responsáveis e ronda escolar preventiva.",
    history: [
      { agency: "Polícia Militar", date: "2026-06-13", summary: "Solicitação de apoio preventivo no entorno.", document: "PM-022/2026" }
    ]
  }
];
