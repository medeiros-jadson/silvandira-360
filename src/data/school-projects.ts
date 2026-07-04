import type { SchoolProject } from "@/types/school-projects";

export const schoolProjects: SchoolProject[] = [
  {
    id: "project-enem",
    name: "Blitz ENEM",
    objective: "Intensificar preparação dos estudantes para Linguagens, Matemática e Redação.",
    responsible: "Coordenação pedagógica",
    team: ["Prof. Helena", "Prof. Marcelo", "Grêmio Estudantil"],
    schedule: [
      { label: "Diagnóstico inicial", date: "2026-03-20", status: "Concluído" },
      { label: "Aulões temáticos", date: "2026-06-28", status: "Em andamento" },
      { label: "Simulado final", date: "2026-09-12", status: "Pendente" }
    ],
    evidences: [
      { type: "Foto", title: "Aulão de redação", date: "2026-05-18" },
      { type: "Documento", title: "Plano de estudos ENEM", date: "2026-05-22" }
    ],
    results: "Participação de 82% dos estudantes concluintes e avanço de 34 pontos no painel de simulados.",
    status: "Em execução",
    progress: 64
  },
  {
    id: "project-science",
    name: "Mostra Científica",
    objective: "Promover investigação científica, autoria estudantil e integração com a comunidade.",
    responsible: "Prof. Lucas",
    team: ["Ciências da Natureza", "Matemática", "Laboratório escolar"],
    schedule: [
      { label: "Inscrição dos projetos", date: "2026-04-10", status: "Concluído" },
      { label: "Orientações por área", date: "2026-06-21", status: "Em andamento" },
      { label: "Exposição", date: "2026-08-05", status: "Pendente" }
    ],
    evidences: [
      { type: "Vídeo", title: "Protótipos em teste", date: "2026-06-02" },
      { type: "Foto", title: "Banca de orientação", date: "2026-06-09" }
    ],
    results: "28 projetos inscritos, com foco em sustentabilidade, robótica e saúde coletiva.",
    status: "Monitoramento",
    progress: 58
  },
  {
    id: "project-union",
    name: "Grêmio Estudantil",
    objective: "Fortalecer protagonismo juvenil e participação democrática no cotidiano escolar.",
    responsible: "Direção",
    team: ["Representantes de turma", "Coordenação", "Prof. Roberto"],
    schedule: [
      { label: "Assembleias por turma", date: "2026-03-08", status: "Concluído" },
      { label: "Plano de ações", date: "2026-04-19", status: "Concluído" },
      { label: "Avaliação semestral", date: "2026-07-03", status: "Pendente" }
    ],
    evidences: [
      { type: "Documento", title: "Ata de posse", date: "2026-04-22" },
      { type: "Foto", title: "Campanha de convivência", date: "2026-05-30" }
    ],
    results: "Criação de comissões de acolhimento, cultura e comunicação estudantil.",
    status: "Em execução",
    progress: 72
  },
  {
    id: "project-protection",
    name: "Rede de Proteção",
    objective: "Articular escola, família e rede intersetorial para estudantes em vulnerabilidade.",
    responsible: "Serviço de orientação",
    team: ["Secretaria", "Busca ativa", "CRAS", "Conselho Tutelar"],
    schedule: [
      { label: "Mapeamento de casos", date: "2026-02-28", status: "Concluído" },
      { label: "Reuniões de rede", date: "2026-06-25", status: "Em andamento" },
      { label: "Relatório consolidado", date: "2026-08-30", status: "Pendente" }
    ],
    evidences: [
      { type: "Documento", title: "Fluxo de encaminhamento", date: "2026-03-15" },
      { type: "Certificado", title: "Formação de proteção integral", date: "2026-04-11" }
    ],
    results: "12 casos acompanhados, 7 com retorno regular e 5 em monitoramento ativo.",
    status: "Monitoramento",
    progress: 67
  }
];
