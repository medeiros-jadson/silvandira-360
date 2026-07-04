export type SchoolProjectStatus = "Planejamento" | "Em execução" | "Monitoramento" | "Concluído";

export type SchoolProjectEvidence = {
  type: "Foto" | "Documento" | "Vídeo" | "Certificado";
  title: string;
  date: string;
};

export type SchoolProjectMilestone = {
  label: string;
  date: string;
  status: "Concluído" | "Em andamento" | "Pendente";
};

export type SchoolProject = {
  id: string;
  name: string;
  objective: string;
  responsible: string;
  team: string[];
  schedule: SchoolProjectMilestone[];
  evidences: SchoolProjectEvidence[];
  results: string;
  status: SchoolProjectStatus;
  progress: number;
};
