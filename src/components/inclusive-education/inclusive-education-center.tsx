"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { aeeMetrics, aeeRecords, aeeStatuses } from "@/data/inclusive-education";
import { cn } from "@/lib/utils";
import type { AeeMetric, AeeStatus } from "@/types/inclusive-education";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;
const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const metricTone: Record<AeeMetric["tone"], string> = {
  teal: "border-primary/20 bg-primary/10 text-primary",
  sky: "border-sky-200 bg-sky-50 text-sky-700",
  amber: "border-amber-200 bg-amber-50 text-amber-800",
  rose: "border-rose-200 bg-rose-50 text-rose-700"
};

const statusTone: Record<AeeStatus, string> = {
  Planejado: "border-sky-200 bg-sky-50 text-sky-700",
  "Em atendimento": "border-amber-200 bg-amber-50 text-amber-800",
  "Evolução positiva": "border-emerald-200 bg-emerald-50 text-emerald-700",
  Reavaliar: "border-rose-200 bg-rose-50 text-rose-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function InclusiveEducationCenter() {
  const Accessibility = iconLibrary.Accessibility ?? iconLibrary.Circle;
  const FileDown = iconLibrary.FileDown ?? iconLibrary.FileText;
  const HeartHandshake = iconLibrary.HeartHandshake ?? iconLibrary.Users;
  const ClipboardList = iconLibrary.ClipboardList ?? iconLibrary.FileText;
  const [status, setStatus] = useState<AeeStatus | "todos">("todos");
  const [activeRecordId, setActiveRecordId] = useState(aeeRecords[0]?.id ?? "");

  const filteredRecords = useMemo(
    () => aeeRecords.filter((record) => status === "todos" || record.status === status),
    [status]
  );

  const activeRecord = useMemo(
    () => aeeRecords.find((record) => record.id === activeRecordId) ?? filteredRecords[0] ?? aeeRecords[0],
    [activeRecordId, filteredRecords]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 19</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Accessibility className="size-4" />
                AEE e Educação Inclusiva
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Acompanhamento individualizado, atendimentos e evolução dos estudantes.
            </h2>
          </div>
          <Button type="button" onClick={() => window.print()}>
            <FileDown className="size-4" />
            Emitir relatório
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {aeeMetrics.map((metric) => (
          <Card key={metric.id} className="bg-white">
            <CardContent className="p-4">
              <Badge variant="outline" className={metricTone[metric.tone]}>
                AEE
              </Badge>
              <p className="mt-5 text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{metric.value}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Filtros do acompanhamento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="aee-status">Situação</Label>
              <select
                id="aee-status"
                value={status}
                onChange={(event) => setStatus(event.target.value as AeeStatus | "todos")}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm"
              >
                <option value="todos">Todas</option>
                {aeeStatuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="rounded-lg border bg-zinc-50 p-4">
              <p className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                <HeartHandshake className="size-4 text-primary" />
                Preparado para Supabase
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Registros de laudo, plano individual, atendimentos e evolução ficam separados para relatórios e permissões.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {filteredRecords.map((record) => (
            <button
              key={record.id}
              type="button"
              onClick={() => setActiveRecordId(record.id)}
              className={cn(
                "w-full rounded-lg border bg-white p-4 text-left shadow-soft transition-colors hover:border-primary/40",
                activeRecord?.id === record.id ? "border-primary ring-2 ring-primary/10" : "border-border"
              )}
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{record.student}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Matrícula {record.registration} - {record.grade} - Turma {record.classGroup}
                  </p>
                </div>
                <Badge variant="outline" className={statusTone[record.status]}>
                  {record.status}
                </Badge>
              </div>
              <div className="mt-4 grid gap-3 lg:grid-cols-3">
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Laudo</p>
                  <p className="mt-2 text-sm text-zinc-800">{record.report}</p>
                </div>
                <div className="rounded-md border bg-zinc-50 p-3 lg:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Necessidades específicas</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {record.specificNeeds.map((need) => (
                      <Badge key={need} variant="secondary">
                        {need}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {activeRecord ? (
        <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Plano individual e atendimentos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-950">
                  <ClipboardList className="size-4 text-primary" />
                  Plano individual
                </p>
                <p className="text-sm leading-6 text-muted-foreground">{activeRecord.individualPlan}</p>
              </div>
              {activeRecord.services.map((service) => (
                <div key={`${service.date}-${service.type}`} className="rounded-lg border p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-semibold text-zinc-950">{service.type}</p>
                    <Badge variant="outline">{formatDate(service.date)}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{service.professional}</p>
                  <p className="mt-2 text-sm leading-6 text-zinc-700">{service.summary}</p>
                </div>
              ))}
              <p className="text-xs font-medium text-muted-foreground">Próxima reavaliação: {formatDate(activeRecord.nextReview)}</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Evolução do estudante</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activeRecord.evolution} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                    <XAxis dataKey="period" tickLine={false} axisLine={false} tick={axisTick} />
                    <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Line type="monotone" dataKey="progress" name="Evolução" stroke="hsl(var(--primary))" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 space-y-3">
                {activeRecord.evolution.map((item) => (
                  <div key={item.period} className="rounded-md border bg-zinc-50 p-3">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-zinc-950">{item.focus}</span>
                      <span className="text-muted-foreground">{item.progress}%</span>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-zinc-200">
                      <div className="h-2 rounded-full bg-primary" style={{ width: `${item.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      ) : null}
    </div>
  );
}
