export type MeetingType = "Conselho de Classe" | "Pré-Conselho" | "Reunião de Pais" | "Reunião Pedagógica";

export type MeetingReferral = {
  description: string;
  owner: string;
  deadline: string;
  status: "Aberto" | "Em andamento" | "Concluído";
};

export type MeetingRecord = {
  id: string;
  title: string;
  type: MeetingType;
  date: string;
  location: string;
  participants: string[];
  attendanceList: {
    name: string;
    role: string;
    present: boolean;
  }[];
  automaticMinutes: string;
  referrals: MeetingReferral[];
  actionPlan: string[];
};
