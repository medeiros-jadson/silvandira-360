export type TransparencyIndicator = {
  label: string;
  value: string;
  detail: string;
};

export type TransparencyItem = {
  id: string;
  section: "Projetos" | "Eventos" | "Indicadores" | "Calendário" | "Prestação de contas";
  title: string;
  description: string;
  date: string;
};
