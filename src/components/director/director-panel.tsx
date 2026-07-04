"use client";

import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  directorAutomaticAlerts,
  directorClassAlerts,
  directorGoals,
  directorIndicators,
  directorRiskStudents
} from "@/data/director-panel";
import { cn } from "@/lib/utils";
import type { DirectorAutomaticAlert, DirectorIndicator, DirectorRiskStudent } from "@/types/director-panel";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;
const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const severityStyles: Record<DirectorIndicator["severity"], string> = {
  critical: "border-rose-200 bg-rose-50 text-rose-700",
  attention: "border-amber-200 bg-amber-50 text-amber-800",
  stable: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

const priorityStyles: Record<DirectorRiskStudent["priority"], string> = {
  Alta: "border-rose-200 bg-rose-50 text-rose-700",
  Média: "border-amber-200 bg-amber-50 text-amber-800",
  Monitorar: "border-sky-200 bg-sky-50 text-sky-700"
};

const alertStyles: Record<DirectorAutomaticAlert["severity"], string> = {
  critical: "border-l-rose-500",
  attention: "border-l-amber-400",
  info: "border-l-primary"
};

function formatDateTime(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(date));
}

export function DirectorPanel() {
  const ShieldAlert = iconLibrary.ShieldAlert ?? iconLibrary.AlertTriangle;
  const Bell = iconLibrary.Bell ?? iconLibrary.Circle;
  const Target = iconLibrary.Target ?? iconLibrary.Circle;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 22</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <ShieldAlert className="size-4" />
                Painel da Diretora
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Área exclusiva para gestão com indicadores críticos, metas e alertas automáticos.
            </h2>
          </div>
          <Button type="button" variant="outline">
            <Bell className="size-4" />
            Alertas automáticos
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {directorIndicators.map((indicator) => (
          <Card key={indicator.id} className="bg-white">
            <CardContent className="p-4">
              <Badge variant="outline" className={severityStyles[indicator.severity]}>
                Gestão
              </Badge>
              <p className="mt-5 text-sm text-muted-foreground">{indicator.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{indicator.value}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{indicator.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Turmas críticas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={directorClassAlerts} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                  <XAxis dataKey="classGroup" tickLine={false} axisLine={false} tick={axisTick} />
                  <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="attendance" name="Frequência" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="occurrences" name="Ocorrências" fill="#F43F5E" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 space-y-3">
              {directorClassAlerts.map((item) => (
                <div key={item.classGroup} className="rounded-lg border bg-zinc-50 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-zinc-950">{item.classGroup}</p>
                    <Badge variant="outline">{item.learning.toFixed(1)} média</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.action}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Alunos em risco</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {directorRiskStudents.map((student) => (
              <div key={student.id} className="rounded-lg border bg-zinc-50 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">{student.student}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Turma {student.classGroup} - {student.risk}</p>
                  </div>
                  <Badge variant="outline" className={priorityStyles[student.priority]}>
                    {student.priority}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-700">{student.reason}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Metas da escola</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {directorGoals.map((goal) => {
              const progress = Math.min(100, Math.round((goal.current / goal.target) * 100));

              return (
                <div key={goal.title} className="rounded-lg border bg-zinc-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                      <Target className="size-4 text-primary" />
                      {goal.title}
                    </p>
                    <span className="text-sm text-muted-foreground">
                      {goal.current}{goal.unit}
                    </span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-zinc-200">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Alertas automáticos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {directorAutomaticAlerts.map((alert) => (
              <div key={alert.id} className={cn("rounded-lg border border-l-4 bg-zinc-50 p-4", alertStyles[alert.severity])}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <p className="text-sm font-semibold text-zinc-950">{alert.title}</p>
                  <span className="text-xs text-muted-foreground">{formatDateTime(alert.createdAt)}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{alert.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
