"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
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
  externalAssessmentGoals,
  externalAssessmentIndicators,
  externalAssessmentReports,
  externalAssessmentTrends,
  externalAssessmentTypes
} from "@/data/external-assessments";
import type { ExternalAssessmentIndicator, ExternalAssessmentType } from "@/types/external-assessments";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;
const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const statusTone: Record<ExternalAssessmentIndicator["status"], string> = {
  "Acima da meta": "border-emerald-200 bg-emerald-50 text-emerald-700",
  "No ritmo": "border-primary/20 bg-primary/10 text-primary",
  Atenção: "border-amber-200 bg-amber-50 text-amber-800"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function ExternalAssessmentPanel() {
  const GraduationCap = iconLibrary.GraduationCap ?? iconLibrary.FileText;
  const FileDown = iconLibrary.FileDown ?? iconLibrary.Download;
  const [assessment, setAssessment] = useState<ExternalAssessmentType>("ENEM");
  const selectedIndicator = useMemo(
    () => externalAssessmentIndicators.find((item) => item.assessment === assessment) ?? externalAssessmentIndicators[0],
    [assessment]
  );
  const selectedGoals = useMemo(() => externalAssessmentGoals.filter((goal) => goal.assessment === assessment), [assessment]);
  const selectedReports = useMemo(() => externalAssessmentReports.filter((report) => report.assessment === assessment), [assessment]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 27</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <GraduationCap className="size-4" />
                Painel ENEM e SAEB
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Monitoramento das avaliações externas, participação, desempenho, evolução e metas.
            </h2>
          </div>
          <Button type="button" onClick={() => window.print()}>
            <FileDown className="size-4" />
            Relatório automático
          </Button>
        </div>
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-soft">
        <div className="max-w-xs space-y-2">
          <Label htmlFor="external-assessment">Avaliação</Label>
          <select
            id="external-assessment"
            value={assessment}
            onChange={(event) => setAssessment(event.target.value as ExternalAssessmentType)}
            className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm"
          >
            {externalAssessmentTypes.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Participação</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{selectedIndicator.participation}%</p>
            <Badge variant="outline" className={statusTone[selectedIndicator.status]}>{selectedIndicator.status}</Badge>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Desempenho</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{selectedIndicator.performance}</p>
            <p className="mt-2 text-xs text-muted-foreground">Meta: {selectedIndicator.target}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Evolução</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">+{selectedIndicator.evolution}</p>
            <p className="mt-2 text-xs text-muted-foreground">Comparado ao ciclo anterior</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Metas vinculadas</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{selectedGoals.length}</p>
            <p className="mt-2 text-xs text-muted-foreground">Com acompanhamento automático</p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Evolução das avaliações</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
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
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Metas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {selectedGoals.map((goal) => {
              const progress = Math.min(100, Math.round((goal.current / goal.target) * 100));

              return (
                <div key={goal.title} className="rounded-lg border bg-zinc-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-zinc-950">{goal.title}</p>
                    <span className="text-sm text-muted-foreground">{goal.current}{goal.unit}</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-zinc-200">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Meta: {goal.target}{goal.unit}</p>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </section>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Relatórios automáticos</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 xl:grid-cols-3">
          {(selectedReports.length > 0 ? selectedReports : externalAssessmentReports).map((report) => (
            <div key={report.id} className="rounded-lg border bg-zinc-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-zinc-950">{report.title}</p>
                <Badge variant="outline">{report.status}</Badge>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{formatDate(report.lastGenerated)}</p>
              <p className="mt-3 text-sm leading-6 text-zinc-700">{report.summary}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
