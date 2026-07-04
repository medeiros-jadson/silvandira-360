"use client";

import { useMemo, useState } from "react";
import { Download, FileBarChart, GraduationCap, RefreshCw } from "lucide-react";
import { LearningCharts } from "@/components/learning/learning-charts";
import { LearningFiltersBar } from "@/components/learning/learning-filters";
import { LearningHeatmap } from "@/components/learning/learning-heatmap";
import { LearningMetricCard } from "@/components/learning/learning-metric-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  defaultLearningFilters,
  getAttentionStudents,
  getAutomaticReports,
  getEvolutionRanking,
  getInterventionPlans,
  getLearningByArea,
  getLearningBySerie,
  getLearningByTurma,
  getLearningHeatmap,
  getLearningLevelLabel,
  getLearningMetrics
} from "@/data/learning";
import { cn } from "@/lib/utils";
import type { AttentionStudent, InterventionPlan, LearningFilters, LearningLevel } from "@/types/learning";

const levelBadgeStyles: Record<LearningLevel, string> = {
  verde: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amarelo: "border-amber-200 bg-amber-50 text-amber-800",
  vermelho: "border-rose-200 bg-rose-50 text-rose-700"
};

const statusStyles: Record<InterventionPlan["status"], string> = {
  Planejado: "border-sky-200 bg-sky-50 text-sky-700",
  "Em andamento": "border-amber-200 bg-amber-50 text-amber-800",
  Monitoramento: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(
    new Date(date)
  );
}

function exportRows(filename: string, rows: string[][]) {
  const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(";")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function AttentionStudentsList({ students }: { students: AttentionStudent[] }) {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-3">
        <CardTitle>Alunos em atenção</CardTitle>
        <p className="text-sm text-muted-foreground">Estudantes com média abaixo da meta 7.</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {students.length === 0 ? (
            <div className="rounded-md border border-dashed bg-zinc-50 p-5 text-sm text-muted-foreground">
              Nenhum estudante em atenção no filtro selecionado.
            </div>
          ) : (
            students.map((student) => (
              <div key={`${student.enrollmentCode}-${student.area}`} className="rounded-lg border bg-zinc-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">{student.studentName}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {student.enrollmentCode} · {student.serie} · Turma {student.turma} · {student.area}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className={cn(levelBadgeStyles[student.level])}>
                      {getLearningLevelLabel(student.level)} · {student.average.toLocaleString("pt-BR")}
                    </Badge>
                    <Badge variant="secondary">Prioridade {student.priority}</Badge>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function InterventionPlans({ plans }: { plans: InterventionPlan[] }) {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-3">
        <CardTitle>Plano de intervenção pedagógica</CardTitle>
        <p className="text-sm text-muted-foreground">Ações direcionadas aos indicadores amarelos e vermelhos.</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {plans.map((plan) => (
            <div key={plan.id} className="rounded-lg border bg-zinc-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{plan.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{plan.action}</p>
                </div>
                <Badge variant="outline" className={cn("w-fit shrink-0", statusStyles[plan.status])}>
                  {plan.status}
                </Badge>
              </div>
              <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                <span>Área: {plan.area}</span>
                <span>Responsável: {plan.owner}</span>
                <span>Prazo: {formatDate(plan.deadline)}</span>
              </div>
              <p className="mt-2 text-xs font-medium text-zinc-700">{plan.target}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AutomaticReports() {
  const reports = getAutomaticReports();

  return (
    <Card className="bg-white">
      <CardHeader className="pb-3">
        <CardTitle>Relatórios automáticos</CardTitle>
        <p className="text-sm text-muted-foreground">Rotinas de acompanhamento para direção e coordenação.</p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 lg:grid-cols-3">
          {reports.map((report) => (
            <div key={report.id} className="rounded-lg border bg-zinc-50 p-4">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex size-10 items-center justify-center rounded-md bg-secondary">
                  <FileBarChart className="size-5 text-primary" />
                </div>
                <Badge variant={report.status === "Pronto" ? "default" : "secondary"}>{report.status}</Badge>
              </div>
              <p className="text-sm font-semibold text-zinc-950">{report.title}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{report.description}</p>
              <p className="mt-3 text-xs font-medium text-zinc-700">{report.frequency}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function Learning360() {
  const [filters, setFilters] = useState<LearningFilters>(defaultLearningFilters);

  const metrics = useMemo(() => getLearningMetrics(filters), [filters]);
  const byTurma = useMemo(() => getLearningByTurma(filters), [filters]);
  const bySerie = useMemo(() => getLearningBySerie(filters), [filters]);
  const byArea = useMemo(() => getLearningByArea(filters), [filters]);
  const heatmap = useMemo(() => getLearningHeatmap(filters), [filters]);
  const ranking = useMemo(() => getEvolutionRanking(filters), [filters]);
  const attentionStudents = useMemo(() => getAttentionStudents(filters), [filters]);
  const interventionPlans = useMemo(() => getInterventionPlans(filters), [filters]);

  function exportLearningReport() {
    exportRows(`silvandira-aprendizagem-${filters.anoLetivo}.csv`, [
      ["Indicador", "Valor", "Descrição"],
      ...metrics.map((metric) => [metric.title, metric.value, metric.description]),
      [],
      ["Aluno", "Matrícula", "Série", "Turma", "Área", "Média", "Nível"],
      ...attentionStudents.map((student) => [
        student.studentName,
        student.enrollmentCode,
        student.serie,
        student.turma,
        student.area,
        student.average.toLocaleString("pt-BR"),
        getLearningLevelLabel(student.level)
      ])
    ]);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Módulo 03</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <GraduationCap className="size-4" />
                Aprendizagem 360º
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Painel pedagógico para médias, evolução, atenção e intervenção.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => setFilters((current) => ({ ...current }))}>
              <RefreshCw className="size-4" />
              Atualizar
            </Button>
            <Button type="button" onClick={exportLearningReport}>
              <Download className="size-4" />
              Exportar
            </Button>
          </div>
        </div>
      </section>

      <LearningFiltersBar filters={filters} onChange={setFilters} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <LearningMetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      <LearningHeatmap cells={heatmap} />

      <LearningCharts byTurma={byTurma} bySerie={bySerie} byArea={byArea} ranking={ranking} />

      <section className="grid gap-6 xl:grid-cols-[1fr_1.15fr]">
        <AttentionStudentsList students={attentionStudents} />
        <InterventionPlans plans={interventionPlans} />
      </section>

      <AutomaticReports />
    </div>
  );
}
