"use client";

import { FileDown, Landmark } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { financeChart, financeEntries } from "@/data/association-finance";

const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = { borderRadius: 8, border: "1px solid #E4E4E7" };

function currency(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function AssociationFinancePanel() {
  const revenue = financeEntries.filter((entry) => entry.kind === "Receita").reduce((sum, entry) => sum + entry.amount, 0);
  const expense = financeEntries.filter((entry) => entry.kind === "Despesa").reduce((sum, entry) => sum + entry.amount, 0);
  const balance = revenue - expense;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 36</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Landmark className="size-4" />
                Painel Financeiro da Associação
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Prestação de contas com receitas, despesas, categorias e documentos comprobatórios.
            </h2>
          </div>
          <Button type="button" onClick={() => window.print()}>
            <FileDown className="size-4" />
            Relatório financeiro
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Receitas</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{currency(revenue)}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Despesas</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{currency(expense)}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Saldo</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{currency(balance)}</p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Receitas e despesas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={financeChart} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={axisTick} />
                  <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => currency(Number(value))} />
                  <Legend iconType="circle" />
                  <Bar dataKey="receita" name="Receita" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="despesa" name="Despesa" fill="#F43F5E" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Lançamentos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {financeEntries.map((entry) => (
              <div key={entry.id} className="rounded-lg border bg-zinc-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">{entry.description}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(entry.date)} - {entry.category}</p>
                  </div>
                  <Badge variant="outline" className={entry.kind === "Receita" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700"}>
                    {entry.kind}
                  </Badge>
                </div>
                <p className="mt-3 text-2xl font-semibold text-zinc-950">{currency(entry.amount)}</p>
                <p className="mt-2 text-xs text-muted-foreground">Documento: {entry.document}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
