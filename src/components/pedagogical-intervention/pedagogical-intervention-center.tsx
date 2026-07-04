"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { interventionCases, interventionMetrics, interventionStages } from "@/data/pedagogical-intervention";
import { cn } from "@/lib/utils";
import type { InterventionStage } from "@/types/pedagogical-intervention";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;
const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const stageStyles: Record<InterventionStage, string> = {
  Diagnóstico: "border-sky-200 bg-sky-50 text-sky-700",
  "Plano de ação": "border-indigo-200 bg-indigo-50 text-indigo-700",
  Intervenção: "border-amber-200 bg-amber-50 text-amber-800",
  Reavaliação: "border-primary/20 bg-primary/10 text-primary",
  Resultado: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

export function PedagogicalInterventionCenter() {
  const ClipboardCheck = iconLibrary.ClipboardCheck ?? iconLibrary.FileText;
  const Route = iconLibrary.Route ?? iconLibrary.ArrowRight;
  const [activeCaseId, setActiveCaseId] = useState(interventionCases[0]?.id ?? "");
  const activeCase = useMemo(
    () => interventionCases.find((item) => item.id === activeCaseId) ?? interventionCases[0],
    [activeCaseId]
  );
  const activeStageIndex = interventionStages.indexOf(activeCase.stage);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 23</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <ClipboardCheck className="size-4" />
                Central de Intervenção Pedagógica
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Acompanhamento das ações pedagógicas do diagnóstico ao resultado.
            </h2>
          </div>
          <Button type="button">
            <Route className="size-4" />
            Nova intervenção
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {interventionMetrics.map((metric) => (
          <Card key={metric.label} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{metric.value}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-soft">
        <div className="grid gap-3 md:grid-cols-5">
          {interventionStages.map((stage, index) => (
            <div key={stage} className={cn("rounded-lg border p-3", index <= activeStageIndex ? "border-primary bg-primary/5" : "bg-zinc-50")}>
              <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Etapa {index + 1}</p>
              <p className="mt-2 text-sm font-semibold text-zinc-950">{stage}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Ações em acompanhamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {interventionCases.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveCaseId(item.id)}
                className={cn(
                  "w-full rounded-lg border p-4 text-left transition-colors hover:border-primary/40",
                  activeCase.id === item.id ? "border-primary bg-primary/5" : "bg-zinc-50"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">{item.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.scope}: {item.target}</p>
                  </div>
                  <Badge variant="outline" className={stageStyles[item.stage]}>
                    {item.stage}
                  </Badge>
                </div>
                <div className="mt-3 h-2 rounded-full bg-zinc-200">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${item.progress}%` }} />
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>{activeCase.title}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Diagnóstico</p>
                <p className="mt-2 text-sm leading-6 text-zinc-700">{activeCase.diagnostic}</p>
              </div>
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Plano de ação</p>
                <p className="mt-2 text-sm leading-6 text-zinc-700">{activeCase.actionPlan}</p>
              </div>
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Intervenção</p>
                <p className="mt-2 text-sm leading-6 text-zinc-700">{activeCase.intervention}</p>
              </div>
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Resultado</p>
                <p className="mt-2 text-sm leading-6 text-zinc-700">{activeCase.result}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Evolução de estudantes e turmas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activeCase.evolution} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axisTick} />
                    <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line type="monotone" dataKey="score" name="Média" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">Responsável: {activeCase.responsible} - Área: {activeCase.area}</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
