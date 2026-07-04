import type { ServerTrainingHistory, TrainingRecord } from "@/types/continuing-education";

export const trainingRecords: TrainingRecord[] = [
  {
    id: "training-inclusive",
    course: "Educação Inclusiva e Práticas Acessíveis",
    workload: 20,
    certificate: "Disponível",
    date: "2026-04-11",
    participants: ["Larissa Moura", "Helena Moura", "Roberto Sales"],
    status: "Concluído",
    area: "Inclusão"
  },
  {
    id: "training-data",
    course: "Uso de Indicadores para Intervenção Pedagógica",
    workload: 12,
    certificate: "Pendente",
    date: "2026-06-18",
    participants: ["Camila Nunes", "Marcelo Reis", "Lucas Teixeira"],
    status: "Em andamento",
    area: "Gestão pedagógica"
  },
  {
    id: "training-saeb",
    course: "Descritores SAEB e Recomposição de Aprendizagem",
    workload: 16,
    certificate: "Não emitido",
    date: "2026-07-08",
    participants: ["Helena Moura", "Marcelo Reis", "Lucas Teixeira", "Roberto Sales"],
    status: "Programado",
    area: "Avaliações externas"
  },
  {
    id: "training-tech",
    course: "Ferramentas Digitais para Rotinas Escolares",
    workload: 8,
    certificate: "Disponível",
    date: "2026-05-22",
    participants: ["Secretaria", "Coordenação", "Direção"],
    status: "Concluído",
    area: "Tecnologia"
  }
];

export const serverTrainingHistory: ServerTrainingHistory[] = [
  {
    server: "Larissa Moura",
    role: "AEE",
    totalHours: 44,
    certificates: 3,
    courses: ["Educação Inclusiva", "Plano individual", "Práticas acessíveis"]
  },
  {
    server: "Marcelo Reis",
    role: "Professor de Matemática",
    totalHours: 36,
    certificates: 2,
    courses: ["Indicadores pedagógicos", "Descritores SAEB", "Metodologias ativas"]
  },
  {
    server: "Camila Nunes",
    role: "Coordenação",
    totalHours: 52,
    certificates: 4,
    courses: ["Gestão pedagógica", "BI educacional", "Intervenção pedagógica"]
  },
  {
    server: "Helena Moura",
    role: "Professora de Linguagens",
    totalHours: 40,
    certificates: 3,
    courses: ["Leitura e escrita", "Avaliações externas", "Educação inclusiva"]
  }
];
