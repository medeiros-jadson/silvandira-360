import type { AttendanceRow, ChartPoint, DashboardFilters, ExecutiveMetric } from "@/types/dashboard";

export const defaultDashboardFilters: DashboardFilters = {
  anoLetivo: "2026",
  serie: "todos",
  turma: "todos",
  turno: "todos"
};

export const dashboardFilterOptions = {
  anosLetivos: ["2026", "2025"],
  series: ["6º ano", "7º ano", "8º ano", "9º ano"],
  turmas: ["6A", "6B", "7A", "7B", "8A", "8B", "9A", "9B"],
  turnos: ["Manhã", "Tarde", "Noite"]
};

const attendanceRows: AttendanceRow[] = [
  { anoLetivo: "2026", serie: "6º ano", turma: "6A", turno: "Manhã", presentes: 82, faltosos: 6, risco: 7 },
  { anoLetivo: "2026", serie: "6º ano", turma: "6B", turno: "Tarde", presentes: 76, faltosos: 10, risco: 12 },
  { anoLetivo: "2026", serie: "7º ano", turma: "7A", turno: "Manhã", presentes: 88, faltosos: 5, risco: 5 },
  { anoLetivo: "2026", serie: "7º ano", turma: "7B", turno: "Tarde", presentes: 79, faltosos: 9, risco: 10 },
  { anoLetivo: "2026", serie: "8º ano", turma: "8A", turno: "Manhã", presentes: 84, faltosos: 7, risco: 8 },
  { anoLetivo: "2026", serie: "8º ano", turma: "8B", turno: "Noite", presentes: 61, faltosos: 12, risco: 16 },
  { anoLetivo: "2026", serie: "9º ano", turma: "9A", turno: "Tarde", presentes: 91, faltosos: 4, risco: 4 },
  { anoLetivo: "2026", serie: "9º ano", turma: "9B", turno: "Noite", presentes: 70, faltosos: 11, risco: 13 },
  { anoLetivo: "2025", serie: "6º ano", turma: "6A", turno: "Manhã", presentes: 78, faltosos: 9, risco: 11 },
  { anoLetivo: "2025", serie: "6º ano", turma: "6B", turno: "Tarde", presentes: 73, faltosos: 11, risco: 13 },
  { anoLetivo: "2025", serie: "7º ano", turma: "7A", turno: "Manhã", presentes: 83, faltosos: 7, risco: 8 },
  { anoLetivo: "2025", serie: "7º ano", turma: "7B", turno: "Tarde", presentes: 77, faltosos: 10, risco: 12 },
  { anoLetivo: "2025", serie: "8º ano", turma: "8A", turno: "Manhã", presentes: 80, faltosos: 8, risco: 9 },
  { anoLetivo: "2025", serie: "8º ano", turma: "8B", turno: "Noite", presentes: 58, faltosos: 14, risco: 18 },
  { anoLetivo: "2025", serie: "9º ano", turma: "9A", turno: "Tarde", presentes: 87, faltosos: 6, risco: 6 },
  { anoLetivo: "2025", serie: "9º ano", turma: "9B", turno: "Noite", presentes: 66, faltosos: 13, risco: 15 }
];

const learningRows = [
  { anoLetivo: "2026", serie: "6º ano", name: "Fev", aprendizagem: 61, meta: 68 },
  { anoLetivo: "2026", serie: "6º ano", name: "Mar", aprendizagem: 64, meta: 70 },
  { anoLetivo: "2026", serie: "6º ano", name: "Abr", aprendizagem: 67, meta: 72 },
  { anoLetivo: "2026", serie: "6º ano", name: "Mai", aprendizagem: 71, meta: 74 },
  { anoLetivo: "2026", serie: "7º ano", name: "Fev", aprendizagem: 65, meta: 70 },
  { anoLetivo: "2026", serie: "7º ano", name: "Mar", aprendizagem: 68, meta: 72 },
  { anoLetivo: "2026", serie: "7º ano", name: "Abr", aprendizagem: 72, meta: 74 },
  { anoLetivo: "2026", serie: "7º ano", name: "Mai", aprendizagem: 75, meta: 76 },
  { anoLetivo: "2026", serie: "8º ano", name: "Fev", aprendizagem: 58, meta: 66 },
  { anoLetivo: "2026", serie: "8º ano", name: "Mar", aprendizagem: 62, meta: 68 },
  { anoLetivo: "2026", serie: "8º ano", name: "Abr", aprendizagem: 66, meta: 70 },
  { anoLetivo: "2026", serie: "8º ano", name: "Mai", aprendizagem: 69, meta: 72 },
  { anoLetivo: "2026", serie: "9º ano", name: "Fev", aprendizagem: 69, meta: 72 },
  { anoLetivo: "2026", serie: "9º ano", name: "Mar", aprendizagem: 73, meta: 74 },
  { anoLetivo: "2026", serie: "9º ano", name: "Abr", aprendizagem: 76, meta: 76 },
  { anoLetivo: "2026", serie: "9º ano", name: "Mai", aprendizagem: 79, meta: 78 },
  { anoLetivo: "2025", serie: "6º ano", name: "Fev", aprendizagem: 57, meta: 66 },
  { anoLetivo: "2025", serie: "7º ano", name: "Fev", aprendizagem: 62, meta: 68 },
  { anoLetivo: "2025", serie: "8º ano", name: "Fev", aprendizagem: 55, meta: 64 },
  { anoLetivo: "2025", serie: "9º ano", name: "Fev", aprendizagem: 66, meta: 70 },
  { anoLetivo: "2025", serie: "6º ano", name: "Mar", aprendizagem: 60, meta: 68 },
  { anoLetivo: "2025", serie: "7º ano", name: "Mar", aprendizagem: 64, meta: 70 },
  { anoLetivo: "2025", serie: "8º ano", name: "Mar", aprendizagem: 58, meta: 66 },
  { anoLetivo: "2025", serie: "9º ano", name: "Mar", aprendizagem: 69, meta: 72 }
];

const occurrenceRows = [
  { anoLetivo: "2026", serie: "6º ano", turma: "6A", turno: "Manhã", name: "Fev", pedagogicas: 8, convivencia: 4, frequenciaOcorrencias: 6 },
  { anoLetivo: "2026", serie: "6º ano", turma: "6B", turno: "Tarde", name: "Fev", pedagogicas: 9, convivencia: 6, frequenciaOcorrencias: 9 },
  { anoLetivo: "2026", serie: "7º ano", turma: "7A", turno: "Manhã", name: "Mar", pedagogicas: 7, convivencia: 3, frequenciaOcorrencias: 5 },
  { anoLetivo: "2026", serie: "7º ano", turma: "7B", turno: "Tarde", name: "Mar", pedagogicas: 10, convivencia: 5, frequenciaOcorrencias: 8 },
  { anoLetivo: "2026", serie: "8º ano", turma: "8A", turno: "Manhã", name: "Abr", pedagogicas: 11, convivencia: 6, frequenciaOcorrencias: 7 },
  { anoLetivo: "2026", serie: "8º ano", turma: "8B", turno: "Noite", name: "Abr", pedagogicas: 13, convivencia: 8, frequenciaOcorrencias: 12 },
  { anoLetivo: "2026", serie: "9º ano", turma: "9A", turno: "Tarde", name: "Mai", pedagogicas: 5, convivencia: 2, frequenciaOcorrencias: 4 },
  { anoLetivo: "2026", serie: "9º ano", turma: "9B", turno: "Noite", name: "Mai", pedagogicas: 12, convivencia: 7, frequenciaOcorrencias: 10 },
  { anoLetivo: "2025", serie: "6º ano", turma: "6A", turno: "Manhã", name: "Fev", pedagogicas: 11, convivencia: 5, frequenciaOcorrencias: 8 },
  { anoLetivo: "2025", serie: "7º ano", turma: "7A", turno: "Manhã", name: "Mar", pedagogicas: 9, convivencia: 4, frequenciaOcorrencias: 7 },
  { anoLetivo: "2025", serie: "8º ano", turma: "8B", turno: "Noite", name: "Abr", pedagogicas: 14, convivencia: 8, frequenciaOcorrencias: 13 },
  { anoLetivo: "2025", serie: "9º ano", turma: "9B", turno: "Noite", name: "Mai", pedagogicas: 13, convivencia: 6, frequenciaOcorrencias: 11 }
];

const weeklyEvents = [
  { anoLetivo: "2026", serie: "todos", turma: "todos", turno: "todos" },
  { anoLetivo: "2026", serie: "6º ano", turma: "6A", turno: "Manhã" },
  { anoLetivo: "2026", serie: "7º ano", turma: "7B", turno: "Tarde" },
  { anoLetivo: "2026", serie: "9º ano", turma: "9B", turno: "Noite" },
  { anoLetivo: "2025", serie: "todos", turma: "todos", turno: "todos" },
  { anoLetivo: "2025", serie: "8º ano", turma: "8B", turno: "Noite" }
];

const scheduledAssessments = [
  { anoLetivo: "2026", serie: "6º ano", turma: "6A", turno: "Manhã" },
  { anoLetivo: "2026", serie: "6º ano", turma: "6B", turno: "Tarde" },
  { anoLetivo: "2026", serie: "7º ano", turma: "7A", turno: "Manhã" },
  { anoLetivo: "2026", serie: "8º ano", turma: "8B", turno: "Noite" },
  { anoLetivo: "2026", serie: "9º ano", turma: "9A", turno: "Tarde" },
  { anoLetivo: "2025", serie: "7º ano", turma: "7A", turno: "Manhã" },
  { anoLetivo: "2025", serie: "8º ano", turma: "8B", turno: "Noite" }
];

const pendingNotices = [
  { anoLetivo: "2026", serie: "6º ano", turma: "6A", turno: "Manhã" },
  { anoLetivo: "2026", serie: "6º ano", turma: "6B", turno: "Tarde" },
  { anoLetivo: "2026", serie: "8º ano", turma: "8B", turno: "Noite" },
  { anoLetivo: "2026", serie: "9º ano", turma: "9B", turno: "Noite" },
  { anoLetivo: "2025", serie: "8º ano", turma: "8B", turno: "Noite" }
];

const staffAbsencesByTurn: Record<string, number> = {
  todos: 7,
  Manhã: 2,
  Tarde: 3,
  Noite: 2
};

const monthOrder = ["Fev", "Mar", "Abr", "Mai"];

function matches(filterValue: string, value: string) {
  return filterValue === "todos" || value === filterValue || value === "todos";
}

function getFrequency(presentes: number, faltosos: number) {
  const total = presentes + faltosos;
  return total === 0 ? 0 : Number(((presentes / total) * 100).toFixed(1));
}

function formatInteger(value: number) {
  return new Intl.NumberFormat("pt-BR").format(value);
}

function formatPercent(value: number) {
  return `${value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

function filterRows(filters: DashboardFilters) {
  return attendanceRows.filter(
    (row) =>
      row.anoLetivo === filters.anoLetivo &&
      matches(filters.serie, row.serie) &&
      matches(filters.turma, row.turma) &&
      matches(filters.turno, row.turno)
  );
}

function filterContextRows<T extends { anoLetivo: string; serie: string; turma?: string; turno: string }>(
  rows: T[],
  filters: DashboardFilters
) {
  return rows.filter(
    (row) =>
      row.anoLetivo === filters.anoLetivo &&
      matches(filters.serie, row.serie) &&
      matches(filters.turma, row.turma ?? "todos") &&
      matches(filters.turno, row.turno)
  );
}

function aggregateFrequency(rows: AttendanceRow[], key: keyof Pick<AttendanceRow, "serie" | "turma" | "turno">) {
  const grouped = new Map<string, { presentes: number; faltosos: number }>();

  rows.forEach((row) => {
    const current = grouped.get(row[key]) ?? { presentes: 0, faltosos: 0 };
    grouped.set(row[key], {
      presentes: current.presentes + row.presentes,
      faltosos: current.faltosos + row.faltosos
    });
  });

  return Array.from(grouped, ([name, totals]) => ({
    name,
    presentes: totals.presentes,
    faltosos: totals.faltosos,
    frequencia: getFrequency(totals.presentes, totals.faltosos)
  }));
}

function aggregateByMonth(rows: ChartPoint[]) {
  return monthOrder.map((name) => {
    const monthRows = rows.filter((row) => row.name === name);

    if (monthRows.length === 0) {
      return { name, pedagogicas: 0, convivencia: 0, frequenciaOcorrencias: 0 };
    }

    return {
      name,
      pedagogicas: monthRows.reduce((sum, row) => sum + (row.pedagogicas ?? 0), 0),
      convivencia: monthRows.reduce((sum, row) => sum + (row.convivencia ?? 0), 0),
      frequenciaOcorrencias: monthRows.reduce((sum, row) => sum + (row.frequenciaOcorrencias ?? 0), 0)
    };
  });
}

export function getTurmasForSerie(serie: string) {
  if (serie === "todos") {
    return dashboardFilterOptions.turmas;
  }

  return dashboardFilterOptions.turmas.filter((turma) => turma.startsWith(serie.slice(0, 1)));
}

export function getExecutiveMetrics(filters: DashboardFilters): ExecutiveMetric[] {
  const rows = filterRows(filters);
  const presentes = rows.reduce((sum, row) => sum + row.presentes, 0);
  const faltosos = rows.reduce((sum, row) => sum + row.faltosos, 0);
  const frequenciaGeral = getFrequency(presentes, faltosos);
  const risco = rows.reduce((sum, row) => sum + row.risco, 0);
  const servidoresAusentes = staffAbsencesByTurn[filters.turno] ?? staffAbsencesByTurn.todos;
  const avaliacoes = filterContextRows(scheduledAssessments, filters).length;
  const eventos = filterContextRows(weeklyEvents, filters).length;
  const comunicados = filterContextRows(pendingNotices, filters).length;

  return [
    {
      id: "presentes",
      title: "Alunos presentes",
      value: formatInteger(presentes),
      detail: "Registros consolidados hoje",
      trend: "+2,4%",
      tone: "teal",
      icon: "UserCheck"
    },
    {
      id: "faltosos",
      title: "Alunos faltosos",
      value: formatInteger(faltosos),
      detail: "Ausências a acompanhar",
      trend: "-1,1%",
      tone: "rose",
      icon: "UserX"
    },
    {
      id: "frequencia",
      title: "Frequência geral",
      value: formatPercent(frequenciaGeral),
      detail: "Média do recorte filtrado",
      trend: "+0,8 p.p.",
      tone: "sky",
      icon: "Activity"
    },
    {
      id: "servidores",
      title: "Servidores ausentes",
      value: formatInteger(servidoresAusentes),
      detail: "Equipe administrativa e docente",
      trend: "Hoje",
      tone: "zinc",
      icon: "BriefcaseBusiness"
    },
    {
      id: "avaliacoes",
      title: "Avaliações programadas",
      value: formatInteger(avaliacoes),
      detail: "Próximos 7 dias",
      trend: "Agenda",
      tone: "indigo",
      icon: "ClipboardCheck"
    },
    {
      id: "eventos",
      title: "Eventos da semana",
      value: formatInteger(eventos),
      detail: "Calendário inteligente",
      trend: "Semana",
      tone: "amber",
      icon: "CalendarDays"
    },
    {
      id: "comunicados",
      title: "Comunicados pendentes",
      value: formatInteger(comunicados),
      detail: "Aguardando envio ou revisão",
      trend: "Fila",
      tone: "sky",
      icon: "MessageSquareWarning"
    },
    {
      id: "risco",
      title: "Alunos em risco",
      value: formatInteger(risco),
      detail: "Frequência, aprendizagem e ocorrências",
      trend: "Prioridade",
      tone: "rose",
      icon: "TriangleAlert"
    }
  ];
}

export function getFrequenciaPorTurma(filters: DashboardFilters) {
  return aggregateFrequency(filterRows(filters), "turma");
}

export function getFrequenciaPorSerie(filters: DashboardFilters) {
  return aggregateFrequency(filterRows(filters), "serie");
}

export function getFrequenciaPorTurno(filters: DashboardFilters) {
  return aggregateFrequency(filterRows(filters), "turno");
}

export function getLearningEvolution(filters: DashboardFilters) {
  const rows = learningRows.filter(
    (row) => row.anoLetivo === filters.anoLetivo && matches(filters.serie, row.serie)
  );

  return monthOrder.map((name) => {
    const monthRows = rows.filter((row) => row.name === name);

    if (monthRows.length === 0) {
      return { name, aprendizagem: 0, meta: 0 };
    }

    return {
      name,
      aprendizagem: Number((monthRows.reduce((sum, row) => sum + row.aprendizagem, 0) / monthRows.length).toFixed(1)),
      meta: Number((monthRows.reduce((sum, row) => sum + row.meta, 0) / monthRows.length).toFixed(1))
    };
  });
}

export function getOcorrenciasPorMes(filters: DashboardFilters) {
  const rows = occurrenceRows.filter(
    (row) =>
      row.anoLetivo === filters.anoLetivo &&
      matches(filters.serie, row.serie) &&
      matches(filters.turma, row.turma) &&
      matches(filters.turno, row.turno)
  );

  return aggregateByMonth(rows);
}

export const chartScaffold = getLearningEvolution(defaultDashboardFilters).map((item) => ({
  label: item.name,
  aprendizagem: item.aprendizagem,
  frequencia: item.meta
}));
