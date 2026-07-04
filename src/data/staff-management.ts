import type { StaffMember, StaffMetric } from "@/types/staff-management";

export const staffMetrics: StaffMetric[] = [
  { label: "Servidores ativos", value: "64", detail: "Docentes e equipe administrativa" },
  { label: "Carga horária semanal", value: "1.248h", detail: "Distribuídas por turnos" },
  { label: "Faltas no mês", value: "18", detail: "7 justificadas e 11 pendentes" },
  { label: "Afastamentos", value: "4", detail: "Licenças e acompanhamento médico" }
];

export const staffMembers: StaffMember[] = [
  {
    id: "staff-helena",
    name: "Helena Moura",
    role: "Professora",
    discipline: "Língua Portuguesa",
    workload: 40,
    schedule: "Matutino e vespertino",
    education: "Licenciatura em Letras, pós em leitura",
    absences: 1,
    leaves: [],
    status: "Regular"
  },
  {
    id: "staff-marcelo",
    name: "Marcelo Reis",
    role: "Professor",
    discipline: "Matemática",
    workload: 40,
    schedule: "Vespertino",
    education: "Licenciatura em Matemática",
    absences: 4,
    leaves: ["Atestado 12/06"],
    status: "Faltas recorrentes"
  },
  {
    id: "staff-larissa",
    name: "Larissa Moura",
    role: "Professora AEE",
    discipline: "AEE",
    workload: 30,
    schedule: "Matutino",
    education: "Pedagogia, especialização em Educação Inclusiva",
    absences: 0,
    leaves: [],
    status: "Regular"
  },
  {
    id: "staff-roberto",
    name: "Roberto Sales",
    role: "Professor",
    discipline: "História",
    workload: 20,
    schedule: "Noturno",
    education: "Licenciatura em História",
    absences: 2,
    leaves: ["Licença médica até 24/06"],
    status: "Afastado"
  }
];
