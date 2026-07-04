import type { Student360Profile, StudentTimelineEvent, TimelineKind } from "@/types/student-profile";

export const demoStudentProfile: Student360Profile = {
  id: "ana-silva",
  photoUrl: "/students/ana-silva.svg",
  name: "Ana Clara Silva",
  enrollmentCode: "2026-000184",
  classGroup: "7A",
  grade: "7º ano",
  shift: "Manhã",
  status: "Acompanhamento regular",
  birthDate: "2013-08-14",
  address: "Rua das Mangueiras, 128 - Centro",
  phones: ["(86) 99921-2040", "(86) 99418-7712"],
  guardians: [
    {
      id: "resp-1",
      name: "Marina Silva",
      relation: "Mãe",
      phone: "(86) 99921-2040",
      email: "marina.silva@email.com",
      address: "Rua das Mangueiras, 128 - Centro",
      authorizedPickup: true
    },
    {
      id: "resp-2",
      name: "Carlos Henrique Silva",
      relation: "Pai",
      phone: "(86) 99418-7712",
      email: "carlos.silva@email.com",
      address: "Rua das Mangueiras, 128 - Centro",
      authorizedPickup: true
    }
  ],
  attendance: [
    {
      id: "freq-1",
      date: "2026-06-15",
      status: "Presente",
      component: "Língua Portuguesa",
      notes: "Participou da leitura orientada."
    },
    {
      id: "freq-2",
      date: "2026-06-12",
      status: "Justificado",
      component: "Matemática",
      notes: "Atestado apresentado pela família."
    },
    {
      id: "freq-3",
      date: "2026-06-09",
      status: "Faltoso",
      component: "Ciências",
      notes: "Contato enviado para responsável."
    },
    {
      id: "freq-4",
      date: "2026-06-06",
      status: "Presente",
      component: "História",
      notes: "Registro sem observações."
    }
  ],
  grades: [
    { id: "nota-1", component: "Língua Portuguesa", cycle: "2º bimestre", score: 8.4, status: "Adequado" },
    { id: "nota-2", component: "Matemática", cycle: "2º bimestre", score: 6.1, recoveryScore: 7.2, status: "Atenção" },
    { id: "nota-3", component: "Ciências", cycle: "2º bimestre", score: 7.6, status: "Adequado" },
    { id: "nota-4", component: "Geografia", cycle: "2º bimestre", score: 5.8, status: "Crítico" }
  ],
  simulations: [
    {
      id: "sim-1",
      date: "2026-06-10",
      name: "Simulado SAEB interno",
      area: "Linguagens",
      score: 72,
      percentile: 64
    },
    {
      id: "sim-2",
      date: "2026-05-22",
      name: "Simulado diagnóstico",
      area: "Matemática",
      score: 58,
      percentile: 42
    }
  ],
  recovery: [
    {
      id: "rec-1",
      component: "Matemática",
      status: "Em andamento",
      plan: "Lista orientada, monitoria semanal e nova atividade avaliativa.",
      deadline: "2026-06-28"
    },
    {
      id: "rec-2",
      component: "Geografia",
      status: "Planejada",
      plan: "Roteiro de estudo com mapa conceitual e devolutiva individual.",
      deadline: "2026-07-03"
    }
  ],
  occurrences: [
    {
      id: "oco-1",
      date: "2026-06-11",
      type: "Pedagógica",
      severity: "Média",
      description: "Dificuldade recorrente em resolução de problemas.",
      responsible: "Coordenação"
    },
    {
      id: "oco-2",
      date: "2026-05-29",
      type: "Convivência",
      severity: "Baixa",
      description: "Mediação de conflito em atividade de grupo.",
      responsible: "Professor regente"
    }
  ],
  aee: [
    {
      id: "aee-1",
      date: "2026-06-07",
      professional: "Sala de AEE",
      support: "Organização de rotina e recursos visuais",
      notes: "Estudante responde bem a instruções segmentadas."
    },
    {
      id: "aee-2",
      date: "2026-05-17",
      professional: "Psicopedagogia",
      support: "Plano de acompanhamento pedagógico",
      notes: "Mantida recomendação de devolutivas curtas."
    }
  ],
  activeSearch: [
    {
      id: "busca-1",
      date: "2026-06-09",
      channel: "WhatsApp",
      status: "Família localizada",
      nextAction: "Confirmar retorno regular e acompanhar por 15 dias."
    },
    {
      id: "busca-2",
      date: "2026-05-12",
      channel: "Ligação",
      status: "Contato realizado",
      nextAction: "Atualizar telefone secundário."
    }
  ],
  services: [
    {
      id: "atd-1",
      date: "2026-06-13",
      area: "Coordenação",
      professional: "Coordenação Pedagógica",
      summary: "Orientação sobre rotina de estudos e recuperação."
    },
    {
      id: "atd-2",
      date: "2026-05-24",
      area: "Secretaria",
      professional: "Secretaria Escolar",
      summary: "Atualização de telefone e endereço."
    }
  ]
};

const kindLabel: Record<TimelineKind, string> = {
  dados: "Dados gerais",
  responsavel: "Responsáveis",
  frequencia: "Frequência",
  nota: "Notas",
  simulado: "Simulados",
  recuperacao: "Recuperação",
  ocorrencia: "Ocorrências",
  aee: "AEE",
  "busca-ativa": "Busca ativa",
  atendimento: "Atendimentos"
};

function formatDateLabel(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(date));
}

export function getStudentProfile(studentId: string) {
  return studentId === demoStudentProfile.id ? demoStudentProfile : demoStudentProfile;
}

export function getStudentTimeline(profile: Student360Profile): StudentTimelineEvent[] {
  const events: StudentTimelineEvent[] = [
    {
      id: "dados-matricula",
      date: "2026-02-01",
      kind: "dados",
      title: "Matrícula ativa",
      description: `${profile.name} vinculada à turma ${profile.classGroup}, ${profile.grade}, turno ${profile.shift}.`,
      owner: "Secretaria"
    },
    ...profile.guardians.map((guardian) => ({
      id: guardian.id,
      date: "2026-02-02",
      kind: "responsavel" as TimelineKind,
      title: `${guardian.relation} cadastrada`,
      description: `${guardian.name} vinculada ao cadastro do estudante.`,
      owner: "Secretaria"
    })),
    ...profile.attendance.map((record) => ({
      id: record.id,
      date: record.date,
      kind: "frequencia" as TimelineKind,
      title: `${record.status} em ${record.component}`,
      description: record.notes,
      owner: "Registro de frequência"
    })),
    ...profile.grades.map((record) => ({
      id: record.id,
      date: "2026-06-14",
      kind: "nota" as TimelineKind,
      title: `${record.component}: ${record.score.toLocaleString("pt-BR")}`,
      description: `${record.cycle} com situação ${record.status.toLowerCase()}.`,
      owner: "Professor"
    })),
    ...profile.simulations.map((record) => ({
      id: record.id,
      date: record.date,
      kind: "simulado" as TimelineKind,
      title: record.name,
      description: `${record.area}: ${record.score}% de aproveitamento.`,
      owner: "Coordenação"
    })),
    ...profile.recovery.map((record) => ({
      id: record.id,
      date: record.deadline,
      kind: "recuperacao" as TimelineKind,
      title: `Recuperação em ${record.component}`,
      description: `${record.status}: ${record.plan}`,
      owner: "Coordenação"
    })),
    ...profile.occurrences.map((record) => ({
      id: record.id,
      date: record.date,
      kind: "ocorrencia" as TimelineKind,
      title: `${record.type} - gravidade ${record.severity}`,
      description: record.description,
      owner: record.responsible
    })),
    ...profile.aee.map((record) => ({
      id: record.id,
      date: record.date,
      kind: "aee" as TimelineKind,
      title: record.support,
      description: record.notes,
      owner: record.professional
    })),
    ...profile.activeSearch.map((record) => ({
      id: record.id,
      date: record.date,
      kind: "busca-ativa" as TimelineKind,
      title: record.status,
      description: `${record.channel}: ${record.nextAction}`,
      owner: "Busca Ativa"
    })),
    ...profile.services.map((record) => ({
      id: record.id,
      date: record.date,
      kind: "atendimento" as TimelineKind,
      title: record.area,
      description: record.summary,
      owner: record.professional
    }))
  ];

  return events
    .map((event) => ({
      ...event,
      title: `${kindLabel[event.kind]} · ${event.title}`,
      date: event.date,
      description: `${formatDateLabel(event.date)} - ${event.description}`
    }))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
