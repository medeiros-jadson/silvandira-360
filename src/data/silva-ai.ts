import type { SilvaAiAction } from "@/types/silva-ai";

export const silvaAiActions: SilvaAiAction[] = [
  { title: "Calendário", prompt: "Quais são os próximos eventos do calendário escolar?", icon: "CalendarDays" },
  { title: "Consultar estudante", prompt: "Consulte o perfil da estudante Ana Clara Silva.", icon: "UserRoundSearch" },
  { title: "Consultar turmas", prompt: "Mostre um resumo das turmas com maior atenção pedagógica.", icon: "UsersRound" },
  { title: "Frequência", prompt: "Analise a frequência geral e destaque riscos.", icon: "Activity" },
  { title: "Aprendizagem", prompt: "Quais áreas de aprendizagem precisam de intervenção?", icon: "BookOpenCheck" },
  { title: "Gerar relatório", prompt: "Gere um relatório executivo para direção.", icon: "FileBarChart" },
  { title: "Gerar comunicado", prompt: "Crie um comunicado para famílias sobre recuperação de Matemática.", icon: "Megaphone" },
  { title: "Intervenções", prompt: "Sugira intervenções pedagógicas para alunos com média abaixo de 5.", icon: "Lightbulb" }
];

export function generateSilvaFallbackResponse(prompt: string) {
  const normalized = prompt.toLowerCase();

  if (normalized.includes("calend")) {
    return "No calendário, os próximos pontos de atenção são reunião família-escola, simulado interno e prazo de recuperação. Recomendo publicar um lembrete para responsáveis e professores com 48h de antecedência.";
  }

  if (normalized.includes("estudante") || normalized.includes("ana")) {
    return "A estudante Ana Clara Silva está no 7º ano, turma 7A, turno manhã. O perfil indica boa frequência, desempenho adequado em Linguagens e Ciências, e atenção em Matemática.";
  }

  if (normalized.includes("turma")) {
    return "As turmas 6B, 8B e 9B concentram maior atenção por combinação de frequência menor, médias abaixo da meta e maior volume de busca ativa.";
  }

  if (normalized.includes("frequ")) {
    return "A frequência geral está estável, mas o turno da noite exige acompanhamento. Sugiro priorizar busca ativa para estudantes com duas ou mais faltas recentes.";
  }

  if (normalized.includes("aprendiz")) {
    return "A aprendizagem apresenta maior risco em Matemática e Ciências da Natureza. Recomendo recomposição por habilidade, monitoria curta e avaliação formativa semanal.";
  }

  if (normalized.includes("relat")) {
    return "Relatório executivo: frequência em atenção no turno noite, Matemática abaixo da meta em 6B e 8B, recuperação ativa para 38 estudantes e necessidade de reforçar busca ativa.";
  }

  if (normalized.includes("comunic")) {
    return "Comunicado sugerido: Famílias, informamos que iniciaremos uma etapa de recuperação de Matemática com atividades orientadas e acompanhamento semanal. A participação dos estudantes é essencial.";
  }

  if (normalized.includes("interven")) {
    return "Intervenções sugeridas: diagnóstico por habilidade, grupos temporários de recomposição, devolutivas individuais, contato com responsáveis e monitoramento quinzenal por turma.";
  }

  return "Posso ajudar com calendário, estudantes, turmas, frequência, aprendizagem, relatórios, comunicados e intervenções pedagógicas. Envie sua pergunta em linguagem natural.";
}
