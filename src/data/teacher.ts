import type { TeacherPortalData } from "@/types/teacher";

export const teacherPortalData: TeacherPortalData = {
  teacherName: "Professor Silvandira",
  component: "Matemática",
  classes: [
    { classGroup: "6A", grade: "6º ano", students: 34, attendance: 93, average: 6.8, interventions: 4 },
    { classGroup: "6B", grade: "6º ano", students: 32, attendance: 88, average: 5.7, interventions: 8 },
    { classGroup: "7A", grade: "7º ano", students: 35, attendance: 94, average: 7.3, interventions: 3 },
    { classGroup: "8B", grade: "8º ano", students: 29, attendance: 82, average: 4.9, interventions: 11 }
  ],
  lessonPlans: [
    { id: "plan-1", title: "Equações do 1º grau", description: "Sequência com resolução de problemas e atividade colaborativa.", classGroup: "7A", status: "Publicado", dueDate: "2026-06-18" },
    { id: "plan-2", title: "Frações e proporcionalidade", description: "Revisão para turmas em recuperação.", classGroup: "6B", status: "Rascunho", dueDate: "2026-06-21" }
  ],
  assessments: [
    { id: "av-1", title: "Avaliação bimestral", description: "Questões objetivas e resolução comentada.", classGroup: "6A", status: "Programada", dueDate: "2026-06-24" },
    { id: "av-2", title: "Atividade de recuperação", description: "Lista orientada para estudantes em atenção.", classGroup: "8B", status: "Em correção", dueDate: "2026-06-28" }
  ],
  occurrences: [
    { id: "oc-1", title: "Dificuldade de participação", description: "Grupo com baixa entrega de atividades.", classGroup: "8B", status: "Aberta", dueDate: "2026-06-17" },
    { id: "oc-2", title: "Mediação em sala", description: "Conflito resolvido durante atividade em dupla.", classGroup: "6B", status: "Concluída", dueDate: "2026-06-12" }
  ],
  interventions: [
    { id: "int-1", title: "Monitoria orientada", description: "Atendimento semanal para 8B.", classGroup: "8B", status: "Em andamento", dueDate: "2026-07-05" },
    { id: "int-2", title: "Trilha de recomposição", description: "Retomada de habilidades essenciais do 6º ano.", classGroup: "6B", status: "Planejada", dueDate: "2026-07-02" }
  ],
  reports: [
    { id: "rel-prof-1", title: "Desempenho por turma", description: "Resumo de frequência, média e intervenções.", classGroup: "Todas", status: "Pronto", dueDate: "2026-06-16" },
    { id: "rel-prof-2", title: "Estudantes em atenção", description: "Lista para encaminhamento à coordenação.", classGroup: "8B", status: "Agendado", dueDate: "2026-06-21" }
  ]
};
