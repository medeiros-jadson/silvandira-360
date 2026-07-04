export type GoalStatus = "No prazo" | "Atenção" | "Crítico" | "Concluída";

export type SchoolGoalRecord = {
  id: string;
  title: string;
  area: "Frequência" | "Evasão" | "Matemática" | "Linguagens";
  current: number;
  target: number;
  unit: "%" | "pontos";
  deadline: string;
  status: GoalStatus;
  owner: string;
  actions: string[];
  trend: {
    month: string;
    value: number;
  }[];
};
