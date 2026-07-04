import type { IntelligenceChartPoint, IntelligenceMetric, IntelligenceSignal } from "@/types/educational-intelligence";

export const intelligenceMetrics: IntelligenceMetric[] = [
  { label: "Alertas automáticos", value: "34", detail: "Gerados pela integração de dados" },
  { label: "Risco de evasão", value: "9", detail: "Frequência e busca ativa" },
  { label: "Risco de reprovação", value: "14", detail: "Notas, simulados e recuperação" },
  { label: "Intervenções sugeridas", value: "22", detail: "Priorizadas para gestão" }
];

export const intelligenceCharts: IntelligenceChartPoint[] = [
  { module: "Aprendizagem", alerts: 14, resolved: 6 },
  { module: "Frequência", alerts: 9, resolved: 4 },
  { module: "Busca Ativa", alerts: 7, resolved: 3 },
  { module: "Ocorrências", alerts: 6, resolved: 2 },
  { module: "AEE", alerts: 4, resolved: 3 },
  { module: "Simulados", alerts: 8, resolved: 5 }
];

export const intelligenceSignals: IntelligenceSignal[] = [
  {
    id: "intel-1",
    student: "João Pedro",
    classGroup: "7º B",
    risk: "Risco de evasão",
    severity: "Crítico",
    evidence: "Frequência em 72%, caso aberto em busca ativa e contato familiar pendente.",
    recommendation: "Acionar rede de proteção, agendar atendimento familiar e monitorar retorno por 10 dias.",
    modules: ["Frequência", "Busca Ativa", "Rede de Proteção"]
  },
  {
    id: "intel-2",
    student: "Mariana Costa",
    classGroup: "9º A",
    risk: "Risco de reprovação",
    severity: "Alto",
    evidence: "Média abaixo de 5 em Matemática e queda nos simulados internos.",
    recommendation: "Inserir em plano de intervenção, reforço por habilidade e reavaliação quinzenal.",
    modules: ["Aprendizagem", "Simulados", "Recuperação"]
  },
  {
    id: "intel-3",
    student: "Ana Clara Silva",
    classGroup: "8º A",
    risk: "Necessidade de intervenção",
    severity: "Atenção",
    evidence: "AEE indica necessidade de adaptação em avaliações e organização de rotina.",
    recommendation: "Atualizar plano individual, comunicar professores e revisar recursos acessíveis.",
    modules: ["AEE", "Aprendizagem", "Portal do Professor"]
  }
];
