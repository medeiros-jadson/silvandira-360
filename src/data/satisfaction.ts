import type { SatisfactionChartPoint, SatisfactionSurvey } from "@/types/satisfaction";

export const satisfactionCharts: SatisfactionChartPoint[] = [
  { audience: "Estudantes", average: 4.1, responses: 312 },
  { audience: "Famílias", average: 4.4, responses: 186 },
  { audience: "Professores", average: 3.9, responses: 42 },
  { audience: "Servidores", average: 4.2, responses: 29 }
];

export const satisfactionSurveys: SatisfactionSurvey[] = [
  {
    id: "survey-students",
    title: "Clima escolar e aprendizagem",
    audience: "Estudantes",
    responses: 312,
    average: 4.1,
    status: "Aberta",
    questions: ["Como você avalia as aulas?", "Você se sente acolhido?", "O que pode melhorar?"]
  },
  {
    id: "survey-family",
    title: "Comunicação família-escola",
    audience: "Famílias",
    responses: 186,
    average: 4.4,
    status: "Aberta",
    questions: ["Os comunicados chegam com clareza?", "A escola responde às solicitações?", "Como avalia o atendimento?"]
  },
  {
    id: "survey-teachers",
    title: "Rotina pedagógica e infraestrutura",
    audience: "Professores",
    responses: 42,
    average: 3.9,
    status: "Encerrada",
    questions: ["Como avalia o planejamento?", "Os recursos são suficientes?", "Quais apoios são prioritários?"]
  }
];
