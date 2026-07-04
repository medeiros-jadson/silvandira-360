import type { TransparencyIndicator, TransparencyItem } from "@/types/transparency";

export const transparencyIndicators: TransparencyIndicator[] = [
  { label: "Projetos ativos", value: "12", detail: "Pedagógicos, culturais e científicos" },
  { label: "Frequência geral", value: "91,8%", detail: "Atualizada mensalmente" },
  { label: "Prestação de contas", value: "100%", detail: "Documentos publicados" },
  { label: "Eventos no mês", value: "8", detail: "Calendário público" }
];

export const transparencyItems: TransparencyItem[] = [
  { id: "pub-1", section: "Projetos", title: "Blitz ENEM", description: "Aulões, simulados e trilhas de preparação para estudantes concluintes.", date: "2026-06-18" },
  { id: "pub-2", section: "Eventos", title: "Feira de Ciências", description: "Mostra de projetos dos estudantes aberta à comunidade.", date: "2026-06-24" },
  { id: "pub-3", section: "Indicadores", title: "Painel de frequência", description: "Indicadores gerais de presença e ações de busca ativa.", date: "2026-06-17" },
  { id: "pub-4", section: "Calendário", title: "Reunião de responsáveis", description: "Encontro para acompanhamento da frequência e aprendizagem.", date: "2026-06-20" },
  { id: "pub-5", section: "Prestação de contas", title: "Relatório da associação", description: "Receitas, despesas e documentos comprobatórios do mês.", date: "2026-06-15" }
];
