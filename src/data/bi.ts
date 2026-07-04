import type { BiChartPoint, BiFilters, BiIndicatorId, BiMetric, BiRecord } from "@/types/bi";

export const defaultBiFilters: BiFilters = {
  anoLetivo: "2026",
  serie: "todos",
  turma: "todos",
  turno: "todos",
  area: "todos"
};

export const biFilterOptions = {
  anosLetivos: ["2026", "2025"],
  series: ["6º ano", "7º ano", "8º ano", "9º ano", "3ª série EM"],
  turmas: ["6A", "6B", "7A", "7B", "8A", "8B", "9A", "9B", "3EM"],
  turnos: ["Manhã", "Tarde", "Noite"],
  areas: ["Linguagens", "Matemática", "Ciências Humanas", "Ciências da Natureza"]
};

const biRecords: BiRecord[] = [
  { id: "bi-1", anoLetivo: "2026", serie: "6º ano", turma: "6A", turno: "Manhã", area: "Linguagens", aprovacao: 91, reprovacao: 5, evasao: 1.2, frequencia: 93, aprendizagem: 7.4, buscaAtiva: 4, aee: 8, simulados: 72, enem: 0, recuperacao: 18 },
  { id: "bi-2", anoLetivo: "2026", serie: "6º ano", turma: "6B", turno: "Tarde", area: "Matemática", aprovacao: 84, reprovacao: 9, evasao: 2.1, frequencia: 88, aprendizagem: 5.9, buscaAtiva: 9, aee: 7, simulados: 61, enem: 0, recuperacao: 26 },
  { id: "bi-3", anoLetivo: "2026", serie: "7º ano", turma: "7A", turno: "Manhã", area: "Ciências Humanas", aprovacao: 93, reprovacao: 4, evasao: 0.8, frequencia: 94, aprendizagem: 7.8, buscaAtiva: 3, aee: 5, simulados: 76, enem: 0, recuperacao: 14 },
  { id: "bi-4", anoLetivo: "2026", serie: "7º ano", turma: "7B", turno: "Tarde", area: "Ciências da Natureza", aprovacao: 87, reprovacao: 8, evasao: 1.6, frequencia: 90, aprendizagem: 6.8, buscaAtiva: 7, aee: 6, simulados: 69, enem: 0, recuperacao: 20 },
  { id: "bi-5", anoLetivo: "2026", serie: "8º ano", turma: "8A", turno: "Manhã", area: "Matemática", aprovacao: 89, reprovacao: 7, evasao: 1.4, frequencia: 92, aprendizagem: 7.1, buscaAtiva: 5, aee: 4, simulados: 74, enem: 0, recuperacao: 19 },
  { id: "bi-6", anoLetivo: "2026", serie: "8º ano", turma: "8B", turno: "Noite", area: "Ciências da Natureza", aprovacao: 76, reprovacao: 15, evasao: 4.2, frequencia: 82, aprendizagem: 4.9, buscaAtiva: 14, aee: 9, simulados: 55, enem: 0, recuperacao: 33 },
  { id: "bi-7", anoLetivo: "2026", serie: "9º ano", turma: "9A", turno: "Tarde", area: "Linguagens", aprovacao: 95, reprovacao: 3, evasao: 0.5, frequencia: 96, aprendizagem: 8.1, buscaAtiva: 2, aee: 3, simulados: 81, enem: 0, recuperacao: 10 },
  { id: "bi-8", anoLetivo: "2026", serie: "9º ano", turma: "9B", turno: "Noite", area: "Ciências Humanas", aprovacao: 81, reprovacao: 12, evasao: 3.5, frequencia: 84, aprendizagem: 5.7, buscaAtiva: 12, aee: 6, simulados: 63, enem: 0, recuperacao: 27 },
  { id: "bi-9", anoLetivo: "2026", serie: "3ª série EM", turma: "3EM", turno: "Noite", area: "Linguagens", aprovacao: 78, reprovacao: 14, evasao: 5.4, frequencia: 80, aprendizagem: 6.2, buscaAtiva: 16, aee: 2, simulados: 68, enem: 612, recuperacao: 31 },
  { id: "bi-10", anoLetivo: "2026", serie: "3ª série EM", turma: "3EM", turno: "Noite", area: "Matemática", aprovacao: 72, reprovacao: 18, evasao: 5.4, frequencia: 80, aprendizagem: 5.4, buscaAtiva: 16, aee: 2, simulados: 59, enem: 584, recuperacao: 38 },
  { id: "bi-11", anoLetivo: "2025", serie: "6º ano", turma: "6A", turno: "Manhã", area: "Linguagens", aprovacao: 88, reprovacao: 8, evasao: 2.2, frequencia: 90, aprendizagem: 6.8, buscaAtiva: 7, aee: 8, simulados: 67, enem: 0, recuperacao: 23 },
  { id: "bi-12", anoLetivo: "2025", serie: "3ª série EM", turma: "3EM", turno: "Noite", area: "Matemática", aprovacao: 69, reprovacao: 20, evasao: 6.1, frequencia: 78, aprendizagem: 5.1, buscaAtiva: 19, aee: 2, simulados: 56, enem: 561, recuperacao: 42 }
];

const indicatorConfig: Record<BiIndicatorId, { title: string; description: string; icon: string; tone: BiMetric["tone"]; suffix: string }> = {
  aprovacao: { title: "Aprovação", description: "Taxa média de aprovação", icon: "BadgeCheck", tone: "emerald", suffix: "%" },
  reprovacao: { title: "Reprovação", description: "Taxa média de reprovação", icon: "OctagonAlert", tone: "rose", suffix: "%" },
  evasao: { title: "Evasão", description: "Risco de abandono escolar", icon: "LogOut", tone: "amber", suffix: "%" },
  frequencia: { title: "Frequência", description: "Presença média consolidada", icon: "Activity", tone: "teal", suffix: "%" },
  aprendizagem: { title: "Aprendizagem", description: "Média pedagógica geral", icon: "BookOpenCheck", tone: "indigo", suffix: "" },
  buscaAtiva: { title: "Busca ativa", description: "Casos acompanhados", icon: "Radar", tone: "sky", suffix: "" },
  aee: { title: "AEE", description: "Estudantes acompanhados", icon: "HeartHandshake", tone: "teal", suffix: "" },
  simulados: { title: "Simulados", description: "Aproveitamento médio", icon: "FileCheck2", tone: "indigo", suffix: "%" },
  enem: { title: "ENEM", description: "Projeção de pontuação", icon: "GraduationCap", tone: "zinc", suffix: "" },
  recuperacao: { title: "Recuperação", description: "Estudantes em recuperação", icon: "RefreshCw", tone: "amber", suffix: "" }
};

function matches(filterValue: string, value: string) {
  return filterValue === "todos" || value === filterValue;
}

function average(values: number[]) {
  if (values.length === 0) return 0;
  return Number((values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1));
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0);
}

function formatValue(value: number, suffix: string) {
  const formatted = value.toLocaleString("pt-BR", { minimumFractionDigits: value % 1 ? 1 : 0, maximumFractionDigits: 1 });
  return `${formatted}${suffix}`;
}

export function getBiTurmasForSerie(serie: string) {
  if (serie === "todos") return biFilterOptions.turmas;
  if (serie === "3ª série EM") return ["3EM"];
  return biFilterOptions.turmas.filter((turma) => turma.startsWith(serie.slice(0, 1)));
}

export function filterBiRecords(filters: BiFilters) {
  return biRecords.filter(
    (record) =>
      record.anoLetivo === filters.anoLetivo &&
      matches(filters.serie, record.serie) &&
      matches(filters.turma, record.turma) &&
      matches(filters.turno, record.turno) &&
      matches(filters.area, record.area)
  );
}

export function getBiMetrics(filters: BiFilters): BiMetric[] {
  const records = filterBiRecords(filters);
  const ids = Object.keys(indicatorConfig) as BiIndicatorId[];

  return ids.map((id) => {
    const config = indicatorConfig[id];
    const values = records.map((record) => record[id]);
    const aggregate = id === "buscaAtiva" || id === "aee" || id === "recuperacao" ? sum(values) : average(values);

    return {
      id,
      title: config.title,
      value: formatValue(aggregate, config.suffix),
      description: config.description,
      tone: config.tone,
      icon: config.icon
    };
  });
}

export function getBiIndicatorComparison(filters: BiFilters): BiChartPoint[] {
  return getBiMetrics(filters).map((metric) => ({
    name: metric.title,
    value: Number(metric.value.replace("%", "").replace(".", "").replace(",", "."))
  }));
}

export function getBiSeriesChart(filters: BiFilters): BiChartPoint[] {
  const records = filterBiRecords({ ...filters, serie: "todos", turma: "todos" });
  const grouped = new Map<string, BiRecord[]>();

  records.forEach((record) => {
    grouped.set(record.serie, [...(grouped.get(record.serie) ?? []), record]);
  });

  return Array.from(grouped, ([name, group]) => ({
    name,
    aprovacao: average(group.map((record) => record.aprovacao)),
    frequencia: average(group.map((record) => record.frequencia)),
    aprendizagem: average(group.map((record) => record.aprendizagem))
  }));
}

export function getBiAreaChart(filters: BiFilters): BiChartPoint[] {
  const records = filterBiRecords({ ...filters, area: "todos" });
  const grouped = new Map<string, BiRecord[]>();

  records.forEach((record) => {
    grouped.set(record.area, [...(grouped.get(record.area) ?? []), record]);
  });

  return Array.from(grouped, ([name, group]) => ({
    name,
    aprendizagem: average(group.map((record) => record.aprendizagem)),
    simulados: average(group.map((record) => record.simulados)),
    recuperacao: sum(group.map((record) => record.recuperacao))
  }));
}

export function getBiRiskChart(filters: BiFilters): BiChartPoint[] {
  const records = filterBiRecords(filters);
  const grouped = new Map<string, BiRecord[]>();

  records.forEach((record) => {
    grouped.set(record.turma, [...(grouped.get(record.turma) ?? []), record]);
  });

  return Array.from(grouped, ([name, group]) => ({
    name,
    evasao: average(group.map((record) => record.evasao)),
    reprovacao: average(group.map((record) => record.reprovacao)),
    buscaAtiva: sum(group.map((record) => record.buscaAtiva))
  }));
}

export function getBiExportRows(filters: BiFilters) {
  return [
    ["Ano", "Série", "Turma", "Turno", "Área", "Aprovação", "Reprovação", "Evasão", "Frequência", "Aprendizagem", "Busca Ativa", "AEE", "Simulados", "ENEM", "Recuperação"],
    ...filterBiRecords(filters).map((record) => [
      record.anoLetivo,
      record.serie,
      record.turma,
      record.turno,
      record.area,
      String(record.aprovacao),
      String(record.reprovacao),
      String(record.evasao),
      String(record.frequencia),
      String(record.aprendizagem),
      String(record.buscaAtiva),
      String(record.aee),
      String(record.simulados),
      String(record.enem),
      String(record.recuperacao)
    ])
  ];
}
