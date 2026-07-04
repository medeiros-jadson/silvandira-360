"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { chartScaffold } from "@/data/dashboard";

export function ExecutiveChartShell() {
  return (
    <div className="h-72 w-full rounded-lg border bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-zinc-950">Evolução institucional</h2>
          <p className="mt-1 text-sm text-muted-foreground">Série preparada para dados de aprendizagem e frequência.</p>
        </div>
        <div className="flex shrink-0 items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary" />
            Aprendizagem
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-sky-500" />
            Frequência
          </span>
        </div>
      </div>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartScaffold} margin={{ left: -28, right: 4, top: 8, bottom: 0 }}>
            <defs>
              <linearGradient id="aprendizagem" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.24} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="frequencia" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
            <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fill: "#71717A", fontSize: 12 }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fill: "#71717A", fontSize: 12 }} domain={[0, 100]} />
            <Tooltip cursor={{ stroke: "#CBD5E1" }} />
            <Area
              type="monotone"
              dataKey="aprendizagem"
              stroke="hsl(var(--primary))"
              fillOpacity={1}
              fill="url(#aprendizagem)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="frequencia"
              stroke="#0EA5E9"
              fillOpacity={1}
              fill="url(#frequencia)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
