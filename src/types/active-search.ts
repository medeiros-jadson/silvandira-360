export type ActiveSearchStatus = "Aberto" | "Em acompanhamento" | "Resolvido";

export type ActiveSearchCase = {
  id: string;
  student: string;
  classGroup: string;
  reason: string;
  contactHistory: string[];
  referrals: string[];
  status: ActiveSearchStatus;
  lastContact: string;
};
