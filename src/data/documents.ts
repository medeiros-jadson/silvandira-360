import type { InstitutionalDocument, InstitutionalDocumentType } from "@/types/documents";

export const institutionalDocumentTypes: InstitutionalDocumentType[] = [
  "Regimento Escolar",
  "Calendário Escolar",
  "Projetos",
  "Normativas",
  "Ofícios",
  "Memorandos"
];

export const institutionalDocuments: InstitutionalDocument[] = [
  {
    id: "doc-regimento-2026",
    title: "Regimento Escolar 2026",
    type: "Regimento Escolar",
    year: "2026",
    department: "Direção",
    status: "Publicado",
    updatedAt: "2026-02-05",
    tags: ["normas", "convivência", "avaliação"],
    summary: "Documento orientador da organização escolar, direitos, deveres e fluxos institucionais."
  },
  {
    id: "doc-calendario-2026",
    title: "Calendário Escolar 2026",
    type: "Calendário Escolar",
    year: "2026",
    department: "Secretaria",
    status: "Publicado",
    updatedAt: "2026-01-20",
    tags: ["eventos", "bimestres", "conselho"],
    summary: "Datas letivas, avaliações, reuniões, formações e eventos institucionais."
  },
  {
    id: "doc-projeto-leitura",
    title: "Projeto Leitura em Movimento",
    type: "Projetos",
    year: "2026",
    department: "Coordenação",
    status: "Em revisão",
    updatedAt: "2026-05-18",
    tags: ["linguagens", "biblioteca", "protagonismo"],
    summary: "Projeto interdisciplinar para ampliação de repertório leitor e produção textual."
  },
  {
    id: "doc-normativa-avaliacao",
    title: "Normativa de Recuperação Paralela",
    type: "Normativas",
    year: "2026",
    department: "Coordenação",
    status: "Publicado",
    updatedAt: "2026-03-12",
    tags: ["recuperação", "avaliação", "aprendizagem"],
    summary: "Critérios para identificação, planejamento, execução e registro da recuperação."
  },
  {
    id: "doc-oficio-transporte",
    title: "Ofício 018/2026 - Transporte Escolar",
    type: "Ofícios",
    year: "2026",
    department: "Direção",
    status: "Publicado",
    updatedAt: "2026-06-01",
    tags: ["transporte", "município", "rotas"],
    summary: "Solicitação de ajustes em rotas e horários de chegada dos estudantes."
  },
  {
    id: "doc-memorando-lab",
    title: "Memorando 011/2026 - Uso dos Laboratórios",
    type: "Memorandos",
    year: "2026",
    department: "Infraestrutura",
    status: "Arquivado",
    updatedAt: "2026-04-22",
    tags: ["laboratório", "agenda", "equipamentos"],
    summary: "Orientações para reserva, uso e devolução dos laboratórios escolares."
  }
];
