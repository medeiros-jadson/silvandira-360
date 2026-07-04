"use client";

import { useMemo, useState } from "react";
import { ClipboardList, Plus } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { satisfactionCharts, satisfactionSurveys } from "@/data/satisfaction";
import type { SatisfactionAudience } from "@/types/satisfaction";

const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

export function SatisfactionCenter() {
  const [audience, setAudience] = useState<SatisfactionAudience | "todos">("todos");
  const filteredSurveys = useMemo(
    () => satisfactionSurveys.filter((survey) => audience === "todos" || survey.audience === audience),
    [audience]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 34</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <ClipboardList className="size-4" />
                Pesquisa de Satisfação
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Questionários para estudantes, famílias, professores e servidores com gráficos automáticos.
            </h2>
          </div>
          <Button type="button">
            <Plus className="size-4" />
            Novo questionário
          </Button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[340px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Público</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Label htmlFor="satisfaction-audience">Selecionar público</Label>
            <select id="satisfaction-audience" value={audience} onChange={(event) => setAudience(event.target.value as SatisfactionAudience | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todos</option>
              {satisfactionCharts.map((item) => (
                <option key={item.audience} value={item.audience}>{item.audience}</option>
              ))}
            </select>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Resultados automáticos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={satisfactionCharts} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                  <XAxis dataKey="audience" tickLine={false} axisLine={false} tick={axisTick} />
                  <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="average" name="Média" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="responses" name="Respostas" fill="#A1A1AA" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        {filteredSurveys.map((survey) => (
          <Card key={survey.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{survey.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{survey.audience}</p>
                </div>
                <Badge variant="outline">{survey.status}</Badge>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs text-muted-foreground">Média</p>
                  <p className="mt-1 text-2xl font-semibold">{survey.average.toFixed(1)}</p>
                </div>
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs text-muted-foreground">Respostas</p>
                  <p className="mt-1 text-2xl font-semibold">{survey.responses}</p>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                {survey.questions.map((question) => (
                  <p key={question} className="rounded-md bg-zinc-50 px-3 py-2 text-sm text-zinc-700">{question}</p>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
