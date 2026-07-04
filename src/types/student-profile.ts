export type StudentProfileTabId =
  | "dados"
  | "responsaveis"
  | "frequencia"
  | "notas"
  | "simulados"
  | "recuperacao"
  | "ocorrencias"
  | "aee"
  | "busca-ativa"
  | "atendimentos"
  | "linha-tempo";

export type TimelineKind =
  | "dados"
  | "responsavel"
  | "frequencia"
  | "nota"
  | "simulado"
  | "recuperacao"
  | "ocorrencia"
  | "aee"
  | "busca-ativa"
  | "atendimento";

export type GuardianRecord = {
  id: string;
  name: string;
  relation: string;
  phone: string;
  email: string;
  address: string;
  authorizedPickup: boolean;
};

export type AttendanceRecord = {
  id: string;
  date: string;
  status: "Presente" | "Faltoso" | "Justificado";
  component: string;
  notes: string;
};

export type GradeRecord = {
  id: string;
  component: string;
  cycle: string;
  score: number;
  recoveryScore?: number;
  status: "Adequado" | "Atenção" | "Crítico";
};

export type SimulationRecord = {
  id: string;
  date: string;
  name: string;
  area: string;
  score: number;
  percentile: number;
};

export type RecoveryRecord = {
  id: string;
  component: string;
  status: "Em andamento" | "Concluída" | "Planejada";
  plan: string;
  deadline: string;
};

export type OccurrenceRecord = {
  id: string;
  date: string;
  type: string;
  severity: "Baixa" | "Média" | "Alta";
  description: string;
  responsible: string;
};

export type AeeRecord = {
  id: string;
  date: string;
  professional: string;
  support: string;
  notes: string;
};

export type ActiveSearchRecord = {
  id: string;
  date: string;
  channel: string;
  status: string;
  nextAction: string;
};

export type ServiceRecord = {
  id: string;
  date: string;
  area: string;
  professional: string;
  summary: string;
};

export type StudentTimelineEvent = {
  id: string;
  date: string;
  kind: TimelineKind;
  title: string;
  description: string;
  owner: string;
};

export type Student360Profile = {
  id: string;
  photoUrl: string;
  name: string;
  enrollmentCode: string;
  classGroup: string;
  grade: string;
  shift: string;
  status: string;
  birthDate: string;
  address: string;
  phones: string[];
  guardians: GuardianRecord[];
  attendance: AttendanceRecord[];
  grades: GradeRecord[];
  simulations: SimulationRecord[];
  recovery: RecoveryRecord[];
  occurrences: OccurrenceRecord[];
  aee: AeeRecord[];
  activeSearch: ActiveSearchRecord[];
  services: ServiceRecord[];
};
