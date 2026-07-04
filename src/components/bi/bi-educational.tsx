"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  biFilterOptions,
  defaultBiFilters,
  getBiAreaChart,
  getBiExportRows,
  getBiIndicatorComparison,
  getBiMetrics,
  getBiRiskChart,
  getBiSeriesChart,
  getBiTurmasForSerie
} from "@/data/bi";
import { cn } from "@/lib/utils";
import type { BiChartPoint, BiFilters, BiMetric } from "@/types/bi";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;
const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const toneStyles: Record<BiMetric["tone"], { icon: string; line: string; badge: string }> = {
  teal: { icon: "bg-primary/10 text-primary", line: "bg-primary", badge: "border-primary/20 bg-primary/10 text-primary" },
  sky: { icon: "bg-sky-50 text-sky-700", line: "bg-sky-500", badge: "border-sky-200 bg-sky-50 text-sky-700" },
  rose: { icon: "bg-rose-50 text-rose-700", line: "bg-rose-500", badge: "border-rose-200 bg-rose-50 text-rose-700" },
  amber: { icon: "bg-amber-50 text-amber-700", line: "bg-amber-400", badge: "border-amber-200 bg-amber-50 text-amber-800" },
  indigo: { icon: "bg-indigo-50 text-indigo-700", line: "bg-indigo-500", badge: "border-indigo-200 bg-indigo-50 text-indigo-700" },
  emerald: { icon: "bg-emerald-50 text-emerald-700", line: "bg-emerald-500", badge: "border-emerald-200 bg-emerald-50 text-emerald-700" },
  zinc: { icon: "bg-zinc-100 text-zinc-700", line: "bg-zinc-500", badge: "border-zinc-200 bg-zinc-50 text-zinc-700" }
};

type FilterSelectProps = {
  id: keyof BiFilters;
  label: string;
  value: string;
  options: string[];
  includeAll?: boolean;
  onChange: (value: string) => void;
};

type ChartCardProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

function exportExcel(filename: string, rows: string[][]) {
  const tableRows = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</td>`).join("")}</tr>`)
    .join("");
  const workbook = `<html><head><meta charset="utf-8" /></head><body><table>${tableRows}</table></body></html>`;
  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function FilterSelect({ id, label, value, options, includeAll = true, onChange }: FilterSelectProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {includeAll ? <option value="todos">Todos</option> : null}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function BiFiltersBar({ filters, onChange }: { filters: BiFilters; onChange: (filters: BiFilters) => void }) {
  const turmaOptions = getBiTurmasForSerie(filters.serie);

  function updateFilter(key: keyof BiFilters, value: string) {
    const nextFilters = { ...filters, [key]: value };

    if (key === "serie" && value !== "todos" && !getBiTurmasForSerie(value).includes(nextFilters.turma)) {
      nextFilters.turma = "todos";
    }

    onChange(nextFilters);
  }

  return (
    <section className="rounded-lg border bg-white p-4 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <div className="flex size-9 items-center justify-center rounded-md bg-secondary">
          <Icons.Filter className="size-4 text-primary" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-zinc-950">Filtros estratégicos</h2>
          <p className="text-xs text-muted-foreground">Ano, série, turma, turno e área do conhecimento</p>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <FilterSelect id="anoLetivo" label="Ano letivo" value={filters.anoLetivo} options={biFilterOptions.anosLetivos} includeAll={false} onChange={(value) => updateFilter("anoLetivo", value)} />
        <FilterSelect id="serie" label="Série" value={filters.serie} options={biFilterOptions.series} onChange={(value) => updateFilter("serie", value)} />
        <FilterSelect id="turma" label="Turma" value={filters.turma} options={turmaOptions} onChange={(value) => updateFilter("turma", value)} />
        <FilterSelect id="turno" label="Turno" value={filters.turno} options={biFilterOptions.turnos} onChange={(value) => updateFilter("turno", value)} />
        <FilterSelect id="area" label="Área" value={filters.area} options={biFilterOptions.areas} onChange={(value) => updateFilter("area", value)} />
      </div>
    </section>
  );
}

function BiMetricCard({ metric }: { metric: BiMetric }) {
  const Icon = iconLibrary[metric.icon] ?? iconLibrary.Circle;
  const tone = toneStyles[metric.tone];

  return (
    <Card className="overflow-hidden bg-white">
      <div className={cn("h-1 w-full", tone.line)} />
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className={cn("flex size-10 items-center justify-center rounded-md", tone.icon)}>
            <Icon className="size-5" />
          </div>
          <Badge variant="outline" className={tone.badge}>
            BI
          </Badge>
        </div>
        <p className="mt-5 text-sm font-medium text-muted-foreground">{metric.title}</p>
        <p className="mt-2 text-3xl font-semibold tracking-normal text-zinc-950">{metric.value}</p>
        <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.description}</p>
      </CardContent>
    </Card>
  );
}

function ChartCard({ title, description, children }: ChartCardProps) {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="h-72 w-full">{children}</div>
      </CardContent>
    </Card>
  );
}

function BarDashboard({ data }: { data: BiChartPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
        <YAxis tickLine={false} axisLine={false} tick={axisTick} />
        <Tooltip contentStyle={tooltipStyle} />
        <Bar dataKey="value" name="Indicador" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function BiEducational() {
  const [filters, setFilters] = useState<BiFilters>(defaultBiFilters);
  const metrics = useMemo(() => getBiMetrics(filters), [filters]);
  const comparison = useMemo(() => getBiIndicatorComparison(filters), [filters]);
  const series = useMemo(() => getBiSeriesChart(filters), [filters]);
  const areas = useMemo(() => getBiAreaChart(filters), [filters]);
  const risks = useMemo(() => getBiRiskChart(filters), [filters]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 11</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Icons.ChartNoAxesCombined className="size-4" />
                BI Educacional
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Indicadores estratégicos para transformar dados escolares em decisão.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => window.print()}>
              <Icons.FileDown className="size-4" />
              PDF
            </Button>
            <Button type="button" onClick={() => exportExcel(`bi-educacional-${filters.anoLetivo}.xls`, getBiExportRows(filters))}>
              <Icons.Table className="size-4" />
              Excel
            </Button>
          </div>
        </div>
      </section>

      <BiFiltersBar filters={filters} onChange={setFilters} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => (
          <BiMetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Painel geral de indicadores" description="Aprovação, reprovação, evasão, frequência e demais dashboards.">
          <BarDashboard data={comparison} />
        </ChartCard>

        <ChartCard title="Séries estratégicas" description="Aprovação, frequência e aprendizagem por série.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
              <Line dataKey="aprovacao" name="Aprovação" stroke="#10B981" strokeWidth={2} />
              <Line dataKey="frequencia" name="Frequência" stroke="hsl(var(--primary))" strokeWidth={2} />
              <Line dataKey="aprendizagem" name="Aprendizagem" stroke="#4F46E5" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Aprendizagem, simulados e recuperação" description="Cruzamento por área do conhecimento.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={areas} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
              <Bar dataKey="aprendizagem" name="Aprendizagem" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="simulados" name="Simulados" fill="#0EA5E9" radius={[6, 6, 0, 0]} />
              <Bar dataKey="recuperacao" name="Recuperação" fill="#F59E0B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Risco escolar" description="Evasão, reprovação e busca ativa por turma.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={risks} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
              <Bar dataKey="evasao" name="Evasão" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              <Bar dataKey="reprovacao" name="Reprovação" fill="#F43F5E" radius={[6, 6, 0, 0]} />
              <Bar dataKey="buscaAtiva" name="Busca ativa" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>
    </div>
  );
}
