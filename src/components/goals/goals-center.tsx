"use client";

import { useEffect, useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { schoolGoals } from "@/data/school-goals";
import type { GoalStatus } from "@/types/school-goals";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;
const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const statusStyles: Record<GoalStatus, string> = {
  "No prazo": "border-emerald-200 bg-emerald-50 text-emerald-700",
  Atenção: "border-amber-200 bg-amber-50 text-amber-800",
  Crítico: "border-rose-200 bg-rose-50 text-rose-700",
  Concluída: "border-primary/20 bg-primary/10 text-primary"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function GoalsCenter() {
  const Target = iconLibrary.Target ?? iconLibrary.Circle;
  const Radio = iconLibrary.Radio ?? iconLibrary.Activity;
  const [lastUpdate, setLastUpdate] = useState("sincronizando");
  const chartData = useMemo(
    () =>
      schoolGoals.map((goal) => ({
        name: goal.area,
        atual: goal.current,
        meta: goal.target
      })),
    []
  );

  useEffect(() => {
    function updateClock() {
      setLastUpdate(new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date()));
    }

    updateClock();
    const interval = window.setInterval(updateClock, 15000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 24</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Target className="size-4" />
                Central de Metas
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Metas escolares com acompanhamento de progresso em tempo real.
            </h2>
          </div>
          <Button type="button" variant="outline">
            <Radio className="size-4" />
            Atualizado às {lastUpdate}
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {schoolGoals.map((goal) => {
          const progress = Math.min(100, Math.round((goal.current / goal.target) * 100));

          return (
            <Card key={goal.id} className="bg-white">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <Badge variant="outline" className={statusStyles[goal.status]}>
                    {goal.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{formatDate(goal.deadline)}</span>
                </div>
                <p className="mt-5 text-sm font-semibold text-zinc-950">{goal.title}</p>
                <p className="mt-2 text-3xl font-semibold text-zinc-950">
                  {goal.current}{goal.unit}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Meta: {goal.target}{goal.unit}
                </p>
                <div className="mt-4 h-2 rounded-full bg-zinc-200">
                  <div className="h-2 rounded-full bg-primary" style={{ width: `${progress}%` }} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Progresso por meta</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                  <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
                  <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend iconType="circle" />
                  <Bar dataKey="atual" name="Atual" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="meta" name="Meta" fill="#A1A1AA" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Ações vinculadas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {schoolGoals.map((goal) => (
              <div key={goal.id} className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-sm font-semibold text-zinc-950">{goal.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">Responsável: {goal.owner}</p>
                <div className="mt-3 space-y-2">
                  {goal.actions.map((action) => (
                    <p key={action} className="rounded-md bg-white px-3 py-2 text-sm text-zinc-700">
                      {action}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
