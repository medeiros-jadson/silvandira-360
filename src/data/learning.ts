import {
  KNOWLEDGE_AREAS,
  type AttentionStudent,
  type EvolutionRankingItem,
  type HeatmapCell,
  type InterventionPlan,
  type LearningAggregate,
  type LearningFilters,
  type LearningLevel,
  type LearningMetric,
  type LearningRecord
} from "@/types/learning";

export const defaultLearningFilters: LearningFilters = {
  anoLetivo: "2026",
  serie: "todos",
  turma: "todos",
  area: "todos"
};

export const learningFilterOptions = {
  anosLetivos: ["2026", "2025"],
  series: ["6º ano", "7º ano", "8º ano", "9º ano"],
  turmas: ["6A", "6B", "7A", "7B", "8A", "8B", "9A", "9B"],
  areas: [...KNOWLEDGE_AREAS]
};

const learningRecords: LearningRecord[] = [
  { id: "l-1", anoLetivo: "2026", studentName: "Ana Clara Silva", enrollmentCode: "2026-000184", serie: "7º ano", turma: "7A", area: "Linguagens", currentAverage: 8.4, previousAverage: 7.6, absences: 2 },
  { id: "l-2", anoLetivo: "2026", studentName: "Ana Clara Silva", enrollmentCode: "2026-000184", serie: "7º ano", turma: "7A", area: "Matemática", currentAverage: 6.1, previousAverage: 5.4, absences: 2 },
  { id: "l-3", anoLetivo: "2026", studentName: "Ana Clara Silva", enrollmentCode: "2026-000184", serie: "7º ano", turma: "7A", area: "Ciências Humanas", currentAverage: 7.2, previousAverage: 6.9, absences: 2 },
  { id: "l-4", anoLetivo: "2026", studentName: "Ana Clara Silva", enrollmentCode: "2026-000184", serie: "7º ano", turma: "7A", area: "Ciências da Natureza", currentAverage: 6.8, previousAverage: 6.0, absences: 2 },
  { id: "l-5", anoLetivo: "2026", studentName: "Bruno Alves", enrollmentCode: "2026-000231", serie: "6º ano", turma: "6A", area: "Linguagens", currentAverage: 7.6, previousAverage: 6.8, absences: 1 },
  { id: "l-6", anoLetivo: "2026", studentName: "Bruno Alves", enrollmentCode: "2026-000231", serie: "6º ano", turma: "6A", area: "Matemática", currentAverage: 5.7, previousAverage: 4.9, absences: 1 },
  { id: "l-7", anoLetivo: "2026", studentName: "Camila Rocha", enrollmentCode: "2026-000312", serie: "6º ano", turma: "6B", area: "Ciências Humanas", currentAverage: 4.8, previousAverage: 4.4, absences: 5 },
  { id: "l-8", anoLetivo: "2026", studentName: "Camila Rocha", enrollmentCode: "2026-000312", serie: "6º ano", turma: "6B", area: "Matemática", currentAverage: 4.3, previousAverage: 4.1, absences: 5 },
  { id: "l-9", anoLetivo: "2026", studentName: "Diego Santos", enrollmentCode: "2026-000401", serie: "7º ano", turma: "7B", area: "Linguagens", currentAverage: 6.7, previousAverage: 5.8, absences: 3 },
  { id: "l-10", anoLetivo: "2026", studentName: "Diego Santos", enrollmentCode: "2026-000401", serie: "7º ano", turma: "7B", area: "Ciências da Natureza", currentAverage: 7.1, previousAverage: 6.2, absences: 3 },
  { id: "l-11", anoLetivo: "2026", studentName: "Elisa Mendes", enrollmentCode: "2026-000515", serie: "8º ano", turma: "8A", area: "Matemática", currentAverage: 8.8, previousAverage: 7.3, absences: 0 },
  { id: "l-12", anoLetivo: "2026", studentName: "Elisa Mendes", enrollmentCode: "2026-000515", serie: "8º ano", turma: "8A", area: "Ciências Humanas", currentAverage: 8.1, previousAverage: 7.6, absences: 0 },
  { id: "l-13", anoLetivo: "2026", studentName: "Felipe Costa", enrollmentCode: "2026-000619", serie: "8º ano", turma: "8B", area: "Linguagens", currentAverage: 5.2, previousAverage: 4.6, absences: 6 },
  { id: "l-14", anoLetivo: "2026", studentName: "Felipe Costa", enrollmentCode: "2026-000619", serie: "8º ano", turma: "8B", area: "Ciências da Natureza", currentAverage: 4.6, previousAverage: 4.0, absences: 6 },
  { id: "l-15", anoLetivo: "2026", studentName: "Gabriela Nunes", enrollmentCode: "2026-000702", serie: "9º ano", turma: "9A", area: "Linguagens", currentAverage: 8.9, previousAverage: 8.2, absences: 1 },
  { id: "l-16", anoLetivo: "2026", studentName: "Gabriela Nunes", enrollmentCode: "2026-000702", serie: "9º ano", turma: "9A", area: "Matemática", currentAverage: 7.8, previousAverage: 6.5, absences: 1 },
  { id: "l-17", anoLetivo: "2026", studentName: "Henrique Lima", enrollmentCode: "2026-000811", serie: "9º ano", turma: "9B", area: "Ciências Humanas", currentAverage: 6.2, previousAverage: 5.2, absences: 4 },
  { id: "l-18", anoLetivo: "2026", studentName: "Henrique Lima", enrollmentCode: "2026-000811", serie: "9º ano", turma: "9B", area: "Ciências da Natureza", currentAverage: 4.9, previousAverage: 4.5, absences: 4 },
  { id: "l-19", anoLetivo: "2025", studentName: "Ana Clara Silva", enrollmentCode: "2025-000184", serie: "7º ano", turma: "7A", area: "Linguagens", currentAverage: 7.4, previousAverage: 6.6, absences: 3 },
  { id: "l-20", anoLetivo: "2025", studentName: "Felipe Costa", enrollmentCode: "2025-000619", serie: "8º ano", turma: "8B", area: "Matemática", currentAverage: 4.7, previousAverage: 4.2, absences: 7 }
];

const interventionPlans: InterventionPlan[] = [
  {
    id: "ip-1",
    title: "Recomposição em matemática",
    area: "Matemática",
    target: "Turmas com média entre 5 e 6,9",
    action: "Aulas de retomada com foco em resolução de problemas e monitoria quinzenal.",
    owner: "Coordenação pedagógica",
    deadline: "2026-07-05",
    status: "Em andamento"
  },
  {
    id: "ip-2",
    title: "Trilha de leitura orientada",
    area: "Linguagens",
    target: "Estudantes com evolução abaixo de 0,5 ponto",
    action: "Sequência de leitura, produção textual curta e devolutiva individual.",
    owner: "Professores de Linguagens",
    deadline: "2026-06-30",
    status: "Monitoramento"
  },
  {
    id: "ip-3",
    title: "Laboratório de investigação",
    area: "Ciências da Natureza",
    target: "Indicadores vermelhos no 8º e 9º ano",
    action: "Roteiros práticos e avaliação formativa por habilidade.",
    owner: "Área de Ciências",
    deadline: "2026-07-12",
    status: "Planejado"
  }
];

const automaticReports = [
  {
    id: "rel-1",
    title: "Boletim pedagógico semanal",
    description: "Resumo de médias, evolução e estudantes em atenção por turma.",
    frequency: "Toda sexta-feira",
    status: "Pronto" as const
  },
  {
    id: "rel-2",
    title: "Relatório de intervenção",
    description: "Acompanha planos, responsáveis, prazos e impacto nas médias.",
    frequency: "Quinzenal",
    status: "Agendado" as const
  },
  {
    id: "rel-3",
    title: "Mapa de aprendizagem por área",
    description: "Exportação consolidada para direção e coordenação.",
    frequency: "Mensal",
    status: "Rascunho" as const
  }
];

function matches(filterValue: string, value: string) {
  return filterValue === "todos" || value === filterValue;
}

function roundAverage(value: number) {
  return Number(value.toFixed(1));
}

function average(records: LearningRecord[], field: "currentAverage" | "previousAverage" = "currentAverage") {
  if (records.length === 0) {
    return 0;
  }

  return roundAverage(records.reduce((sum, record) => sum + record[field], 0) / records.length);
}

function formatAverage(value: number) {
  return value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function getLearningLevel(averageValue: number): LearningLevel {
  if (averageValue >= 7) return "verde";
  if (averageValue >= 5) return "amarelo";
  return "vermelho";
}

export function getLearningLevelLabel(level: LearningLevel) {
  const labels: Record<LearningLevel, string> = {
    verde: "Verde",
    amarelo: "Amarelo",
    vermelho: "Vermelho"
  };

  return labels[level];
}

export function getLearningLevelDescription(level: LearningLevel) {
  const descriptions: Record<LearningLevel, string> = {
    verde: "Média maior ou igual a 7",
    amarelo: "Média entre 5 e 6,9",
    vermelho: "Média abaixo de 5"
  };

  return descriptions[level];
}

export function getTurmasForLearningSerie(serie: string) {
  if (serie === "todos") {
    return learningFilterOptions.turmas;
  }

  return learningFilterOptions.turmas.filter((turma) => turma.startsWith(serie.slice(0, 1)));
}

export function filterLearningRecords(filters: LearningFilters) {
  return learningRecords.filter(
    (record) =>
      record.anoLetivo === filters.anoLetivo &&
      matches(filters.serie, record.serie) &&
      matches(filters.turma, record.turma) &&
      matches(filters.area, record.area)
  );
}

function aggregateBy(records: LearningRecord[], key: keyof Pick<LearningRecord, "turma" | "serie" | "area">) {
  const grouped = new Map<string, LearningRecord[]>();

  records.forEach((record) => {
    const value = record[key];
    grouped.set(value, [...(grouped.get(value) ?? []), record]);
  });

  return Array.from(grouped, ([name, groupRecords]) => {
    const groupAverage = average(groupRecords);

    return {
      name,
      average: groupAverage,
      level: getLearningLevel(groupAverage),
      count: groupRecords.length
    };
  }).sort((a, b) => b.average - a.average);
}

export function getLearningMetrics(filters: LearningFilters): LearningMetric[] {
  const records = filterLearningRecords(filters);
  const geral = average(records);
  const turmas = aggregateBy(records, "turma");
  const series = aggregateBy(records, "serie");
  const areas = aggregateBy(records, "area");
  const attention = records.filter((record) => record.currentAverage < 7).length;

  return [
    {
      id: "media-geral",
      title: "Média geral da escola",
      value: formatAverage(geral),
      description: getLearningLevelDescription(getLearningLevel(geral)),
      level: getLearningLevel(geral),
      icon: "School"
    },
    {
      id: "media-turma",
      title: "Média por turma",
      value: turmas[0] ? `${turmas[0].name} · ${formatAverage(turmas[0].average)}` : "Sem dados",
      description: "Turma com maior média no recorte",
      level: turmas[0] ? turmas[0].level : "vermelho",
      icon: "UsersRound"
    },
    {
      id: "media-serie",
      title: "Média por série",
      value: series[0] ? `${series[0].name} · ${formatAverage(series[0].average)}` : "Sem dados",
      description: "Série com melhor desempenho",
      level: series[0] ? series[0].level : "vermelho",
      icon: "Layers3"
    },
    {
      id: "media-area",
      title: "Média por área",
      value: areas[0] ? `${areas[0].name} · ${formatAverage(areas[0].average)}` : "Sem dados",
      description: `${attention} registros abaixo da meta 7`,
      level: areas[0] ? areas[0].level : "vermelho",
      icon: "BookOpenCheck"
    }
  ];
}

export function getLearningByTurma(filters: LearningFilters): LearningAggregate[] {
  return aggregateBy(filterLearningRecords(filters), "turma");
}

export function getLearningBySerie(filters: LearningFilters): LearningAggregate[] {
  return aggregateBy(filterLearningRecords(filters), "serie");
}

export function getLearningByArea(filters: LearningFilters): LearningAggregate[] {
  return aggregateBy(filterLearningRecords(filters), "area");
}

export function getLearningHeatmap(filters: LearningFilters): HeatmapCell[] {
  const records = filterLearningRecords({ ...filters, serie: "todos", turma: "todos", area: "todos" });

  return learningFilterOptions.series.flatMap((serie) =>
    KNOWLEDGE_AREAS.map((area) => {
      const cellRecords = records.filter((record) => record.serie === serie && record.area === area);
      const cellAverage = average(cellRecords);

      return {
        serie,
        area,
        average: cellAverage,
        level: getLearningLevel(cellAverage)
      };
    })
  );
}

export function getEvolutionRanking(filters: LearningFilters): EvolutionRankingItem[] {
  return filterLearningRecords(filters)
    .map((record) => ({
      studentName: record.studentName,
      turma: record.turma,
      serie: record.serie,
      area: record.area,
      previousAverage: record.previousAverage,
      currentAverage: record.currentAverage,
      evolution: roundAverage(record.currentAverage - record.previousAverage)
    }))
    .sort((a, b) => b.evolution - a.evolution)
    .slice(0, 6);
}

export function getAttentionStudents(filters: LearningFilters): AttentionStudent[] {
  return filterLearningRecords(filters)
    .filter((record) => record.currentAverage < 7)
    .map((record) => {
      const level = getLearningLevel(record.currentAverage);

      return {
        studentName: record.studentName,
        enrollmentCode: record.enrollmentCode,
        turma: record.turma,
        serie: record.serie,
        area: record.area,
        average: record.currentAverage,
        level,
        priority: level === "vermelho" ? "Alta" : "Média"
      };
    })
    .sort((a, b) => a.average - b.average)
    .slice(0, 8);
}

export function getInterventionPlans(filters: LearningFilters): InterventionPlan[] {
  return interventionPlans.filter((plan) => filters.area === "todos" || plan.area === "Geral" || plan.area === filters.area);
}

export function getAutomaticReports() {
  return automaticReports;
}
