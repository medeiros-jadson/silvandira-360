export type DirectorIndicator = {
  id: string;
  label: string;
  value: string;
  detail: string;
  severity: "critical" | "attention" | "stable";
};

export type DirectorRiskStudent = {
  id: string;
  student: string;
  classGroup: string;
  risk: string;
  reason: string;
  priority: "Alta" | "Média" | "Monitorar";
};

export type DirectorClassAlert = {
  classGroup: string;
  attendance: number;
  learning: number;
  occurrences: number;
  action: string;
};

export type DirectorGoal = {
  title: string;
  current: number;
  target: number;
  unit: "%" | "pontos";
};

export type DirectorAutomaticAlert = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  severity: "critical" | "attention" | "info";
};
