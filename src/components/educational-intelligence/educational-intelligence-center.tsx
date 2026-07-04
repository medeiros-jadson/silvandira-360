"use client";

import { BrainCircuit, Sparkles } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { intelligenceCharts, intelligenceMetrics, intelligenceSignals } from "@/data/educational-intelligence";
import type { IntelligenceSignal } from "@/types/educational-intelligence";

const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const severityTone: Record<IntelligenceSignal["severity"], string> = {
  Crítico: "border-rose-200 bg-rose-50 text-rose-700",
  Alto: "border-amber-200 bg-amber-50 text-amber-800",
  Atenção: "border-primary/20 bg-primary/10 text-primary"
};

export function EducationalIntelligenceCenter() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 40</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <BrainCircuit className="size-4" />
                Centro de Inteligência Educacional
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Integra aprendizagem, frequência, busca ativa, ocorrências, AEE e simulados para gerar alertas e recomendações.
            </h2>
          </div>
          <Button type="button">
            <Sparkles className="size-4" />
            Gerar recomendações
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {intelligenceMetrics.map((metric) => (
          <Card key={metric.label} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{metric.value}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_440px]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Alertas por módulo integrado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={intelligenceCharts} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                  <XAxis dataKey="module" tickLine={false} axisLine={false} tick={axisTick} />
                  <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconType="circle" />
                  <Bar dataKey="alerts" name="Alertas" fill="#F43F5E" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="resolved" name="Resolvidos" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Integrações analisadas</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {["Aprendizagem", "Frequência", "Busca Ativa", "Ocorrências", "AEE", "Simulados"].map((module) => (
              <Badge key={module} variant="secondary">{module}</Badge>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        {intelligenceSignals.map((signal) => (
          <Card key={signal.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{signal.student}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Turma {signal.classGroup} - {signal.risk}</p>
                </div>
                <Badge variant="outline" className={severityTone[signal.severity]}>{signal.severity}</Badge>
              </div>
              <div className="mt-4 grid gap-3 lg:grid-cols-2">
                <div className="rounded-lg border bg-zinc-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Evidências</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">{signal.evidence}</p>
                </div>
                <div className="rounded-lg border bg-zinc-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Recomendação para gestão</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">{signal.recommendation}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {signal.modules.map((module) => (
                  <Badge key={module} variant="outline">{module}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
