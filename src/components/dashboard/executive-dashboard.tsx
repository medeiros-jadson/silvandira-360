"use client";

import { useMemo, useState } from "react";
import { Download, PanelsTopLeft, RefreshCw } from "lucide-react";
import { ExecutiveDashboardCharts } from "@/components/charts/executive-dashboard-charts";
import { DashboardFiltersBar } from "@/components/dashboard/dashboard-filters";
import { ExecutiveMetricCard } from "@/components/dashboard/executive-metric-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  defaultDashboardFilters,
  getExecutiveMetrics,
  getFrequenciaPorSerie,
  getFrequenciaPorTurma,
  getFrequenciaPorTurno,
  getLearningEvolution,
  getOcorrenciasPorMes
} from "@/data/dashboard";
import type { DashboardFilters } from "@/types/dashboard";

export function ExecutiveDashboard() {
  const [filters, setFilters] = useState<DashboardFilters>(defaultDashboardFilters);

  const metrics = useMemo(() => getExecutiveMetrics(filters), [filters]);
  const frequenciaPorTurma = useMemo(() => getFrequenciaPorTurma(filters), [filters]);
  const frequenciaPorSerie = useMemo(() => getFrequenciaPorSerie(filters), [filters]);
  const frequenciaPorTurno = useMemo(() => getFrequenciaPorTurno(filters), [filters]);
  const evolucaoAprendizagem = useMemo(() => getLearningEvolution(filters), [filters]);
  const ocorrenciasPorMes = useMemo(() => getOcorrenciasPorMes(filters), [filters]);

  function exportMetrics() {
    const rows = [
      ["Indicador", "Valor", "Detalhe", "Tendencia"],
      ...metrics.map((metric) => [metric.title, metric.value, metric.detail, metric.trend])
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell.replaceAll('"', '""')}"`).join(";")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `silvandira-dashboard-${filters.anoLetivo}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Módulo 01</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <PanelsTopLeft className="size-4" />
                Dashboard Executivo
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Indicadores essenciais para acompanhamento diário da escola.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => setFilters((current) => ({ ...current }))}>
              <RefreshCw className="size-4" />
              Atualizar
            </Button>
            <Button type="button" onClick={exportMetrics}>
              <Download className="size-4" />
              Exportar
            </Button>
          </div>
        </div>
      </section>

      <DashboardFiltersBar filters={filters} onChange={setFilters} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <ExecutiveMetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      <ExecutiveDashboardCharts
        frequenciaPorTurma={frequenciaPorTurma}
        frequenciaPorSerie={frequenciaPorSerie}
        frequenciaPorTurno={frequenciaPorTurno}
        evolucaoAprendizagem={evolucaoAprendizagem}
        ocorrenciasPorMes={ocorrenciasPorMes}
      />
    </div>
  );
}
