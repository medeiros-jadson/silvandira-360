export type AeeStatus = "Planejado" | "Em atendimento" | "Evolução positiva" | "Reavaliar";

export type AeeService = {
  date: string;
  type: string;
  professional: string;
  summary: string;
};

export type AeeEvolution = {
  period: string;
  focus: string;
  progress: number;
};

export type AeeRecord = {
  id: string;
  student: string;
  registration: string;
  classGroup: string;
  grade: string;
  report: string;
  specificNeeds: string[];
  individualPlan: string;
  services: AeeService[];
  evolution: AeeEvolution[];
  nextReview: string;
  responsibleTeacher: string;
  status: AeeStatus;
};

export type AeeMetric = {
  id: string;
  label: string;
  value: string;
  detail: string;
  tone: "teal" | "sky" | "amber" | "rose";
};
