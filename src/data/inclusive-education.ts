import type { AeeMetric, AeeRecord, AeeStatus } from "@/types/inclusive-education";

export const aeeStatuses: AeeStatus[] = ["Planejado", "Em atendimento", "Evolução positiva", "Reavaliar"];

export const aeeMetrics: AeeMetric[] = [
  { id: "students", label: "Estudantes acompanhados", value: "38", detail: "Com plano individual ativo", tone: "teal" },
  { id: "services", label: "Atendimentos no mês", value: "126", detail: "Sala de recursos e apoio pedagógico", tone: "sky" },
  { id: "reports", label: "Relatórios emitidos", value: "21", detail: "Prontos para conselho e família", tone: "amber" },
  { id: "reviews", label: "Reavaliações pendentes", value: "7", detail: "Demandam atualização do plano", tone: "rose" }
];

export const aeeRecords: AeeRecord[] = [
  {
    id: "aee-ana",
    student: "Ana Clara Silva",
    registration: "2026-0841",
    classGroup: "8º A",
    grade: "8º ano",
    report: "TEA - suporte nível 1",
    specificNeeds: ["Rotina visual", "Mediação de socialização", "Tempo ampliado em avaliações"],
    individualPlan: "Plano individual com foco em previsibilidade, leitura orientada e devolutivas curtas por etapa.",
    services: [
      {
        date: "2026-06-03",
        type: "AEE",
        professional: "Prof.ª Larissa",
        summary: "Atividade de interpretação com apoio visual e registro de autonomia progressiva."
      },
      {
        date: "2026-06-10",
        type: "Atendimento colaborativo",
        professional: "Coordenação + Professor de Matemática",
        summary: "Adaptação de lista com comandos objetivos e divisão por blocos."
      }
    ],
    evolution: [
      { period: "Mar", focus: "Organização da rotina", progress: 54 },
      { period: "Abr", focus: "Participação oral", progress: 62 },
      { period: "Mai", focus: "Autonomia em atividades", progress: 74 }
    ],
    nextReview: "2026-07-04",
    responsibleTeacher: "Prof.ª Larissa Moura",
    status: "Evolução positiva"
  },
  {
    id: "aee-matheus",
    student: "Matheus Henrique",
    registration: "2026-1029",
    classGroup: "6º B",
    grade: "6º ano",
    report: "TDAH",
    specificNeeds: ["Pausas combinadas", "Lugar com menor distração", "Acompanhamento de agenda"],
    individualPlan: "Plano com metas quinzenais de atenção sustentada, organização de materiais e devolutiva família-escola.",
    services: [
      {
        date: "2026-06-05",
        type: "Orientação pedagógica",
        professional: "Prof. Roberto",
        summary: "Construção de roteiro semanal para tarefas essenciais."
      },
      {
        date: "2026-06-12",
        type: "AEE",
        professional: "Prof.ª Larissa",
        summary: "Treino de planejamento de atividade com checklist."
      }
    ],
    evolution: [
      { period: "Mar", focus: "Atenção em sala", progress: 46 },
      { period: "Abr", focus: "Entrega de tarefas", progress: 51 },
      { period: "Mai", focus: "Organização", progress: 58 }
    ],
    nextReview: "2026-06-28",
    responsibleTeacher: "Prof. Roberto Sales",
    status: "Em atendimento"
  },
  {
    id: "aee-livia",
    student: "Lívia Martins",
    registration: "2026-0774",
    classGroup: "9º C",
    grade: "9º ano",
    report: "Baixa visão",
    specificNeeds: ["Fonte ampliada", "Contraste alto", "Materiais digitais acessíveis"],
    individualPlan: "Plano com adaptação de materiais, assento preferencial e acompanhamento de leitura em avaliações.",
    services: [
      {
        date: "2026-06-01",
        type: "Acessibilidade",
        professional: "Secretaria + AEE",
        summary: "Padronização de materiais em fonte 18 e alto contraste."
      },
      {
        date: "2026-06-14",
        type: "AEE",
        professional: "Prof.ª Larissa",
        summary: "Avaliação de usabilidade dos materiais digitais."
      }
    ],
    evolution: [
      { period: "Mar", focus: "Leitura autônoma", progress: 61 },
      { period: "Abr", focus: "Acesso ao material", progress: 76 },
      { period: "Mai", focus: "Participação em avaliações", progress: 82 }
    ],
    nextReview: "2026-08-02",
    responsibleTeacher: "Prof.ª Larissa Moura",
    status: "Evolução positiva"
  }
];
