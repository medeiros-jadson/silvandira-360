import type { ReportMetric, ReportPreviewSection, ReportTemplate } from "@/types/reports-studio";

export const reportMetrics: ReportMetric[] = [
  { label: "Modelos inteligentes", value: "7", detail: "Conselho, frequência, AEE e demais frentes" },
  { label: "Relatórios gerados", value: "48", detail: "Últimos 30 dias" },
  { label: "Pendentes de validação", value: "9", detail: "Aguardando coordenação" },
  { label: "Tempo médio", value: "4 min", detail: "Do filtro ao PDF" }
];

export const reportTemplates: ReportTemplate[] = [
  {
    id: "conselho-classe",
    title: "Conselho de Classe",
    description: "Síntese de frequência, aprendizagem, ocorrências e encaminhamentos por turma.",
    sections: ["Resumo da turma", "Estudantes em atenção", "Encaminhamentos", "Deliberações"],
    indicators: ["Média geral", "Frequência", "Ocorrências", "Recuperação"],
    owner: "Direção e coordenação"
  },
  {
    id: "pre-conselho",
    title: "Pré-conselho",
    description: "Levantamento preventivo para apoiar intervenções antes do fechamento do período.",
    sections: ["Alertas pedagógicos", "Ações em andamento", "Famílias acionadas"],
    indicators: ["Notas abaixo de 5", "Faltas acumuladas", "Evolução bimestral"],
    owner: "Coordenação"
  },
  {
    id: "busca-ativa",
    title: "Busca ativa",
    description: "Histórico de contatos, motivos, encaminhamentos e situação dos casos.",
    sections: ["Casos abertos", "Contatos realizados", "Retornos", "Próximas ações"],
    indicators: ["Casos por situação", "Tempo sem retorno", "Frequência pós-contato"],
    owner: "Secretaria e coordenação"
  },
  {
    id: "aprendizagem",
    title: "Aprendizagem",
    description: "Análise por área do conhecimento, turma, série e plano de recomposição.",
    sections: ["Mapa de aprendizagem", "Habilidades críticas", "Intervenções"],
    indicators: ["Média", "Evolução", "Nível por área"],
    owner: "Coordenação pedagógica"
  },
  {
    id: "frequencia",
    title: "Frequência",
    description: "Presença, faltas, turmas críticas e tendência mensal.",
    sections: ["Frequência geral", "Turmas críticas", "Alertas"],
    indicators: ["Presença", "Faltosos", "Frequência por turno"],
    owner: "Direção"
  },
  {
    id: "ocorrencias",
    title: "Ocorrências",
    description: "Panorama disciplinar e pedagógico com ações adotadas.",
    sections: ["Ocorrências por mês", "Tipologias", "Encaminhamentos"],
    indicators: ["Total", "Recorrência", "Tempo de resposta"],
    owner: "Gestão escolar"
  },
  {
    id: "aee",
    title: "AEE",
    description: "Acompanhamento de plano individual, atendimentos e evolução do estudante.",
    sections: ["Dados do estudante", "Plano individual", "Atendimentos", "Evolução"],
    indicators: ["Atendimentos", "Reavaliações", "Evolução"],
    owner: "AEE"
  }
];

export const reportPreviewSections: ReportPreviewSection[] = [
  {
    title: "Leitura inteligente",
    content: "O relatório consolida dados acadêmicos, frequência, ocorrências e registros de acompanhamento para apoiar decisões da equipe escolar."
  },
  {
    title: "Achados prioritários",
    content: "Turmas com frequência inferior à meta e estudantes com queda de aprendizagem aparecem no topo da análise para intervenção rápida."
  },
  {
    title: "Encaminhamentos sugeridos",
    content: "O sistema propõe plano de ação, responsáveis, prazo de retorno e evidências necessárias para o próximo ciclo de acompanhamento."
  }
];
