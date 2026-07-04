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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  learningAnnualComparison,
  learningAreaEvolution,
  learningClassEvolution,
  learningGrowthRegression,
  learningObservationMetrics,
  learningObservationPeriods,
  learningStudentEvolution
} from "@/data/learning-observatory";
import {
  externalAssessmentGoals,
  externalAssessmentIndicators,
  externalAssessmentTrends
} from "@/data/external-assessments";
import type { ExternalAssessmentIndicator } from "@/types/external-assessments";
import type { LearningObservatoryMetric, LearningPeriod, LearningStudentEvolution } from "@/types/learning-observatory";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;
const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const metricTone: Record<LearningObservatoryMetric["tone"], string> = {
  teal: "border-primary/20 bg-primary/10 text-primary",
  sky: "border-sky-200 bg-sky-50 text-sky-700",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  rose: "border-rose-200 bg-rose-50 text-rose-700"
};

const statusTone: Record<LearningStudentEvolution["status"], string> = {
  Crescimento: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Estável: "border-sky-200 bg-sky-50 text-sky-700",
  Regressão: "border-rose-200 bg-rose-50 text-rose-700"
};

const externalStatusTone: Record<ExternalAssessmentIndicator["status"], string> = {
  "Acima da meta": "border-emerald-200 bg-emerald-50 text-emerald-700",
  "No ritmo": "border-primary/20 bg-primary/10 text-primary",
  Atenção: "border-amber-200 bg-amber-50 text-amber-800"
};

function ChartCard({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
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

export function LearningObservatory() {
  const Telescope = iconLibrary.Telescope ?? iconLibrary.Search;
  const Filter = iconLibrary.Filter ?? iconLibrary.Circle;
  const GraduationCap = iconLibrary.GraduationCap ?? iconLibrary.BookOpenCheck ?? iconLibrary.Circle;
  const [period, setPeriod] = useState<LearningPeriod>("2º bimestre");
  const [classGroup, setClassGroup] = useState("todos");
  const [area, setArea] = useState("todos");

  const classOptions = useMemo(() => learningClassEvolution.map((item) => item.classGroup), []);
  const areaOptions = useMemo(() => learningAreaEvolution.map((item) => item.area), []);
  const filteredStudents = useMemo(
    () =>
      learningStudentEvolution.filter((student) => {
        const matchesClass = classGroup === "todos" || student.classGroup === classGroup;
        const matchesArea = area === "todos" || student.area === area;

        return matchesClass && matchesArea;
      }),
    [area, classGroup]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Prompt 26</Badge>
            <span className="flex items-center gap-2 text-sm font-medium text-primary">
              <Telescope className="size-4" />
              Observatório da Aprendizagem
            </span>
          </div>
          <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
            Monitoramento contínuo da evolução, crescimento e regressão da aprendizagem.
          </h2>
        </div>
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-soft">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-md bg-secondary">
            <Filter className="size-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-950">Filtros pedagógicos</h2>
            <p className="text-xs text-muted-foreground">Bimestre, turma, área e estudante</p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="learning-period">Bimestre</Label>
            <select id="learning-period" value={period} onChange={(event) => setPeriod(event.target.value as LearningPeriod)} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              {learningObservationPeriods.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="learning-class">Turma</Label>
            <select id="learning-class" value={classGroup} onChange={(event) => setClassGroup(event.target.value)} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todas</option>
              {classOptions.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="learning-area">Área</Label>
            <select id="learning-area" value={area} onChange={(event) => setArea(event.target.value)} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todas</option>
              {areaOptions.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {learningObservationMetrics.map((metric) => (
          <Card key={metric.label} className="bg-white">
            <CardContent className="p-4">
              <Badge variant="outline" className={metricTone[metric.tone]}>
                {period}
              </Badge>
              <p className="mt-5 text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{metric.value}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Crescimento e regressão" description="Evolução por bimestre com sinalização de queda.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={learningGrowthRegression} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="period" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
              <Line dataKey="atual" name="Média atual" stroke="hsl(var(--primary))" strokeWidth={2} />
              <Line dataKey="anterior" name="Média anterior" stroke="#71717A" strokeWidth={2} />
              <Line dataKey="regressao" name="Regressões" stroke="#F43F5E" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Evolução por turma" description="Comparativo de média atual, anterior e regressões detectadas.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={learningClassEvolution} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="classGroup" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
              <Bar dataKey="current" name="Atual" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              <Bar dataKey="previous" name="Anterior" fill="#A1A1AA" radius={[6, 6, 0, 0]} />
              <Bar dataKey="regression" name="Regressões" fill="#F43F5E" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Evolução por área" description="Crescimento por área do conhecimento.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={learningAreaEvolution} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="area" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="current" name="Média atual" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Comparativo entre anos" description="Série histórica da aprendizagem escolar.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={learningAnnualComparison} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="year" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line dataKey="average" name="Média anual" stroke="hsl(var(--primary))" strokeWidth={2} />
              <Line dataKey="growth" name="Crescimento" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Evolução por estudante</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredStudents.map((student) => (
            <div key={student.id} className="rounded-lg border bg-zinc-50 p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{student.student}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Turma {student.classGroup} - {student.area}
                  </p>
                </div>
                <Badge variant="outline" className={statusTone[student.status]}>
                  {student.status}
                </Badge>
              </div>
              <div className="mt-3 h-2 rounded-full bg-zinc-200">
                <div className="h-2 rounded-full bg-primary" style={{ width: `${Math.min(100, student.current * 10)}%` }} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                Média anterior {student.previous.toFixed(1)} - média atual {student.current.toFixed(1)}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">ENEM e SAEB</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <GraduationCap className="size-4" />
                Avaliações externas e simulados
              </span>
            </div>
            <h3 className="text-lg font-semibold text-zinc-950">Acompanhamento integrado da aprendizagem</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              O antigo Painel ENEM e SAEB agora fica dentro do Observatório, junto da evolução pedagógica.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {externalAssessmentIndicators.map((indicator) => (
            <div key={indicator.assessment} className="rounded-lg border bg-zinc-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-zinc-950">{indicator.assessment}</p>
                <Badge variant="outline" className={externalStatusTone[indicator.status]}>
                  {indicator.status}
                </Badge>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Participação</p>
                  <p className="mt-1 text-xl font-semibold text-zinc-950">{indicator.participation}%</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Desempenho</p>
                  <p className="mt-1 text-xl font-semibold text-zinc-950">{indicator.performance}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Evolução +{indicator.evolution} | Meta {indicator.target}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_420px]">
          <ChartCard title="Evolução ENEM, SAEB e simulados" description="Tendência das avaliações externas e internas.">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={externalAssessmentTrends} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                <XAxis dataKey="period" tickLine={false} axisLine={false} tick={axisTick} />
                <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend iconType="circle" />
                <Line dataKey="enem" name="ENEM" stroke="hsl(var(--primary))" strokeWidth={2} />
                <Line dataKey="saeb" name="SAEB" stroke="#4F46E5" strokeWidth={2} />
                <Line dataKey="aprovaBrasil" name="Aprova Brasil" stroke="#F59E0B" strokeWidth={2} />
                <Line dataKey="simulados" name="Simulados internos" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Metas de avaliações</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {externalAssessmentGoals.map((goal) => {
                const progress = Math.min(100, Math.round((goal.current / goal.target) * 100));
                const valueSuffix = goal.unit === "pontos" ? " pontos" : "%";

                return (
                  <div key={goal.title} className="rounded-lg border bg-zinc-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-zinc-950">{goal.title}</p>
                      <span className="text-sm text-muted-foreground">
                        {goal.current}
                        {valueSuffix}
                      </span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-zinc-200">
                      <div className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Meta: {goal.target}
                      {valueSuffix}
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
