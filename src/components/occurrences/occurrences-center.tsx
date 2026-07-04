"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, FileDown, Plus } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { occurrenceCharts, occurrenceRecords } from "@/data/occurrences-center";
import type { OccurrenceCategory, OccurrenceStatus } from "@/types/occurrences-center";

const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

const statusTone: Record<OccurrenceStatus, string> = {
  Registrada: "border-sky-200 bg-sky-50 text-sky-700",
  Encaminhada: "border-amber-200 bg-amber-50 text-amber-800",
  "Em acompanhamento": "border-primary/20 bg-primary/10 text-primary",
  Resolvida: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function OccurrencesCenter() {
  const [category, setCategory] = useState<OccurrenceCategory | "todos">("todos");
  const filteredOccurrences = useMemo(
    () => occurrenceRecords.filter((item) => category === "todos" || item.category === category),
    [category]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 32</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <AlertTriangle className="size-4" />
                Central de Ocorrências
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Registro, encaminhamento, acompanhamento e relatórios de ocorrências escolares.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => window.print()}>
              <FileDown className="size-4" />
              Relatório
            </Button>
            <Button type="button">
              <Plus className="size-4" />
              Nova ocorrência
            </Button>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Filtro por categoria</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Label htmlFor="occurrence-category">Categoria</Label>
            <select id="occurrence-category" value={category} onChange={(event) => setCategory(event.target.value as OccurrenceCategory | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todas</option>
              {occurrenceCharts.map((item) => (
                <option key={item.category} value={item.category}>{item.category}</option>
              ))}
            </select>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Ocorrências por categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={occurrenceCharts} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                  <XAxis dataKey="category" tickLine={false} axisLine={false} tick={axisTick} />
                  <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="total" name="Total" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-3">
        {filteredOccurrences.map((occurrence) => (
          <Card key={occurrence.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{occurrence.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {occurrence.student} - Turma {occurrence.classGroup} - {formatDate(occurrence.date)}
                  </p>
                </div>
                <Badge variant="outline" className={statusTone[occurrence.status]}>{occurrence.status}</Badge>
              </div>
              <div className="mt-4 grid gap-3 lg:grid-cols-3">
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Registro</p>
                  <p className="mt-2 text-sm text-zinc-700">{occurrence.description}</p>
                </div>
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Encaminhamento</p>
                  <p className="mt-2 text-sm text-zinc-700">{occurrence.referral}</p>
                </div>
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Acompanhamento</p>
                  <p className="mt-2 text-sm text-zinc-700">{occurrence.followUp}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">{occurrence.category}</Badge>
                <Badge variant="outline">Gravidade: {occurrence.severity}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
