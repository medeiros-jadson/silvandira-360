import type { MeetingRecord, MeetingType } from "@/types/meetings";

export const meetingTypes: MeetingType[] = ["Conselho de Classe", "Pré-Conselho", "Reunião de Pais", "Reunião Pedagógica"];

export const meetingRecords: MeetingRecord[] = [
  {
    id: "meeting-council-8a",
    title: "Conselho de Classe - 8º A",
    type: "Conselho de Classe",
    date: "2026-06-26T14:00:00",
    location: "Sala de reuniões",
    participants: ["Direção", "Coordenação", "Professores do 8º A", "Secretaria"],
    attendanceList: [
      { name: "Luana Ferreira", role: "Direção", present: true },
      { name: "Helena Moura", role: "Linguagens", present: true },
      { name: "Marcelo Reis", role: "Matemática", present: true },
      { name: "Roberto Sales", role: "Ciências Humanas", present: false }
    ],
    automaticMinutes: "A turma apresenta evolução em Linguagens e demanda reforço em Matemática. Foram priorizados estudantes com regressão bimestral e faltas recorrentes.",
    referrals: [
      { description: "Organizar oficina de frações e problemas", owner: "Prof. Marcelo", deadline: "2026-07-05", status: "Aberto" },
      { description: "Acionar responsáveis de estudantes faltosos", owner: "Secretaria", deadline: "2026-06-30", status: "Em andamento" }
    ],
    actionPlan: ["Intervenção por habilidade", "Contato com famílias", "Reavaliação em 15 dias"]
  },
  {
    id: "meeting-pre-council",
    title: "Pré-Conselho - 7º ano",
    type: "Pré-Conselho",
    date: "2026-06-21T09:00:00",
    location: "Coordenação pedagógica",
    participants: ["Coordenação", "Professores do 7º ano"],
    attendanceList: [
      { name: "Camila Nunes", role: "Coordenação", present: true },
      { name: "Marcelo Reis", role: "Matemática", present: true },
      { name: "Larissa Moura", role: "AEE", present: true }
    ],
    automaticMinutes: "Foram identificadas lacunas em Matemática e frequência abaixo da meta no 7º B. A equipe decidiu antecipar intervenções antes do fechamento.",
    referrals: [
      { description: "Criar lista de estudantes em atenção", owner: "Coordenação", deadline: "2026-06-24", status: "Concluído" },
      { description: "Planejar recuperação paralela", owner: "Professores", deadline: "2026-06-28", status: "Aberto" }
    ],
    actionPlan: ["Mapa de habilidades", "Plano de recuperação", "Monitoramento semanal"]
  },
  {
    id: "meeting-parents",
    title: "Reunião de Pais - Frequência",
    type: "Reunião de Pais",
    date: "2026-06-28T19:00:00",
    location: "Auditório",
    participants: ["Direção", "Responsáveis", "Secretaria", "Busca ativa"],
    attendanceList: [
      { name: "Luana Ferreira", role: "Direção", present: true },
      { name: "Equipe de secretaria", role: "Secretaria", present: true },
      { name: "Responsáveis convocados", role: "Família", present: false }
    ],
    automaticMinutes: "A reunião tem foco em frequência, justificativas e pacto de acompanhamento entre família e escola.",
    referrals: [
      { description: "Emitir convites personalizados", owner: "Secretaria", deadline: "2026-06-22", status: "Em andamento" },
      { description: "Preparar relatório individual de frequência", owner: "Busca ativa", deadline: "2026-06-25", status: "Aberto" }
    ],
    actionPlan: ["Convocação ativa", "Relatório por estudante", "Registro de compromissos"]
  },
  {
    id: "meeting-pedagogical",
    title: "Reunião Pedagógica - Recomposição",
    type: "Reunião Pedagógica",
    date: "2026-07-01T08:00:00",
    location: "Biblioteca",
    participants: ["Coordenação", "Professores", "AEE"],
    attendanceList: [
      { name: "Camila Nunes", role: "Coordenação", present: true },
      { name: "Helena Moura", role: "Linguagens", present: true },
      { name: "Lucas Teixeira", role: "Ciências", present: true }
    ],
    automaticMinutes: "A equipe definiu rotina de recomposição com foco em habilidades essenciais e evidências quinzenais.",
    referrals: [
      { description: "Padronizar formulário de evidências", owner: "Coordenação", deadline: "2026-07-04", status: "Aberto" },
      { description: "Alinhar rubricas por área", owner: "Professores", deadline: "2026-07-08", status: "Aberto" }
    ],
    actionPlan: ["Rubricas comuns", "Oficinas por área", "Painel quinzenal de evolução"]
  }
];
