export type FamilyNotification = {
  id: string;
  title: string;
  message: string;
  channel: "App" | "WhatsApp" | "E-mail";
  priority: "Normal" | "Atenção" | "Urgente";
  createdAt: string;
};

export type FamilyPortalData = {
  guardianName: string;
  studentName: string;
  classGroup: string;
  grade: string;
  attendance: { month: string; presence: number; absences: number; justified: number }[];
  grades: { component: string; cycle: string; score: number; status: string }[];
  occurrences: { date: string; type: string; description: string; status: string }[];
  calendar: { date: string; title: string; type: string }[];
  notices: { id: string; title: string; message: string; status: string }[];
  notifications: FamilyNotification[];
  documents: { title: string; deadline: string; status: string }[];
  appointments: { date: string; area: string; status: string }[];
};
