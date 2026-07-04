export type StaffAbsenceStatus = "Regular" | "Faltas recorrentes" | "Afastado" | "Atenção";

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  discipline: string;
  workload: number;
  schedule: string;
  education: string;
  absences: number;
  leaves: string[];
  status: StaffAbsenceStatus;
};

export type StaffMetric = {
  label: string;
  value: string;
  detail: string;
};
