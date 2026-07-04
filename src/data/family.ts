import type { FamilyPortalData } from "@/types/family";

export const familyPortalData: FamilyPortalData = {
  guardianName: "Marina Silva",
  studentName: "Ana Clara Silva",
  classGroup: "7A",
  grade: "7º ano",
  attendance: [
    { month: "Mar", presence: 94, absences: 2, justified: 1 },
    { month: "Abr", presence: 91, absences: 3, justified: 1 },
    { month: "Mai", presence: 96, absences: 1, justified: 0 },
    { month: "Jun", presence: 92, absences: 2, justified: 1 }
  ],
  grades: [
    { component: "Língua Portuguesa", cycle: "2º bimestre", score: 8.4, status: "Adequado" },
    { component: "Matemática", cycle: "2º bimestre", score: 6.1, status: "Atenção" },
    { component: "Ciências", cycle: "2º bimestre", score: 7.6, status: "Adequado" },
    { component: "Geografia", cycle: "2º bimestre", score: 5.8, status: "Recuperação" }
  ],
  occurrences: [
    { date: "2026-06-11", type: "Pedagógica", description: "Dificuldade recorrente em resolução de problemas.", status: "Em acompanhamento" },
    { date: "2026-05-29", type: "Convivência", description: "Mediação de conflito em atividade de grupo.", status: "Concluída" }
  ],
  calendar: [
    { date: "2026-06-20", title: "Reunião família e escola", type: "Atendimento" },
    { date: "2026-06-24", title: "Simulado interno", type: "Avaliação" },
    { date: "2026-06-28", title: "Prazo de recuperação", type: "Pedagógico" }
  ],
  notices: [
    { id: "com-1", title: "Reunião pedagógica", message: "Encontro confirmado para sexta-feira às 8h.", status: "Recebido" },
    { id: "com-2", title: "Recuperação de Matemática", message: "Nova atividade estará disponível no dia 28/06.", status: "Pendente de ciência" }
  ],
  notifications: [
    { id: "not-1", title: "Falta justificada registrada", message: "Atestado recebido e analisado pela secretaria.", channel: "App", priority: "Normal", createdAt: "2026-06-12" },
    { id: "not-2", title: "Nota abaixo da meta", message: "Matemática está em atenção. Acompanhe o plano de recuperação.", channel: "WhatsApp", priority: "Atenção", createdAt: "2026-06-14" },
    { id: "not-3", title: "Agendamento confirmado", message: "Atendimento com coordenação confirmado para 20/06.", channel: "E-mail", priority: "Normal", createdAt: "2026-06-15" }
  ],
  documents: [
    { title: "Declaração de matrícula", deadline: "2026-06-18", status: "Pronto para retirada" },
    { title: "Histórico parcial", deadline: "2026-06-21", status: "Em emissão" }
  ],
  appointments: [
    { date: "2026-06-20", area: "Coordenação", status: "Confirmado" },
    { date: "2026-07-02", area: "Secretaria", status: "Solicitado" }
  ]
};
