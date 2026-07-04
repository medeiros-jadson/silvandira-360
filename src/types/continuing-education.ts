export type TrainingStatus = "Programado" | "Em andamento" | "Concluído";

export type TrainingRecord = {
  id: string;
  course: string;
  workload: number;
  certificate: "Disponível" | "Pendente" | "Não emitido";
  date: string;
  participants: string[];
  status: TrainingStatus;
  area: string;
};

export type ServerTrainingHistory = {
  server: string;
  role: string;
  totalHours: number;
  certificates: number;
  courses: string[];
};
