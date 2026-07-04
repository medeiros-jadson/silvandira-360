import type { ActiveSearchCase, ActiveSearchStatus } from "@/types/active-search";

export const activeSearchStatuses: ActiveSearchStatus[] = ["Aberto", "Em acompanhamento", "Resolvido"];

export const activeSearchCases: ActiveSearchCase[] = [
  {
    id: "ba-1",
    student: "Camila Rocha",
    classGroup: "6B",
    reason: "Faltas consecutivas e baixo retorno familiar.",
    contactHistory: ["Ligação sem retorno", "Mensagem enviada por WhatsApp", "Responsável confirmou dificuldade de transporte"],
    referrals: ["Secretaria", "Coordenação", "CRAS"],
    status: "Em acompanhamento",
    lastContact: "2026-06-14"
  },
  {
    id: "ba-2",
    student: "Felipe Costa",
    classGroup: "8B",
    reason: "Oscilação de frequência no turno noite.",
    contactHistory: ["Contato com responsável", "Estudante retornou por dois dias"],
    referrals: ["Coordenação"],
    status: "Aberto",
    lastContact: "2026-06-15"
  },
  {
    id: "ba-3",
    student: "Henrique Lima",
    classGroup: "9B",
    reason: "Risco pedagógico associado a ausências.",
    contactHistory: ["Visita agendada", "Família compareceu à escola"],
    referrals: ["Professor regente", "Acompanhamento pedagógico"],
    status: "Resolvido",
    lastContact: "2026-06-10"
  }
];
