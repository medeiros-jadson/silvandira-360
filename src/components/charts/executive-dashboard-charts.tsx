"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ChartPoint } from "@/types/dashboard";

const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid #E4E4E7",
  boxShadow: "0 12px 30px -24px rgba(15, 23, 42, 0.4)"
};

type ChartCardProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

type DashboardChartsProps = {
  frequenciaPorTurma: ChartPoint[];
  frequenciaPorSerie: ChartPoint[];
  frequenciaPorTurno: ChartPoint[];
  evolucaoAprendizagem: ChartPoint[];
  ocorrenciasPorMes: ChartPoint[];
};

function ChartCard({ title, description, children }: ChartCardProps) {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-2">
        <CardTitle>{title}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="h-72 w-full">{children}</div>
      </CardContent>
    </Card>
  );
}

function ChartEmpty() {
  return (
    <div className="grid h-full place-items-center rounded-md border border-dashed bg-zinc-50 text-sm text-muted-foreground">
      Sem dados para o filtro selecionado
    </div>
  );
}

function hasVisibleData(data: ChartPoint[], keys: (keyof ChartPoint)[]) {
  return data.some((item) => keys.some((key) => Number(item[key] ?? 0) > 0));
}

export function ExecutiveDashboardCharts({
  frequenciaPorTurma,
  frequenciaPorSerie,
  frequenciaPorTurno,
  evolucaoAprendizagem,
  ocorrenciasPorMes
}: DashboardChartsProps) {
  return (
    <section className="grid gap-6 xl:grid-cols-2">
      <ChartCard title="Frequência por turma" description="Percentual de presença por turma no recorte atual.">
        {hasVisibleData(frequenciaPorTurma, ["frequencia"]) ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={frequenciaPorTurma} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, "Frequência"]} />
              <Bar dataKey="frequencia" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} barSize={34} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ChartEmpty />
        )}
      </ChartCard>

      <ChartCard title="Frequência por série" description="Comparativo consolidado entre etapas escolares.">
        {hasVisibleData(frequenciaPorSerie, ["frequencia"]) ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={frequenciaPorSerie} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, "Frequência"]} />
              <Bar dataKey="frequencia" fill="#0EA5E9" radius={[6, 6, 0, 0]} barSize={42} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ChartEmpty />
        )}
      </ChartCard>

      <ChartCard title="Frequência por turno" description="Presenças e faltas agrupadas por turno.">
        {hasVisibleData(frequenciaPorTurno, ["presentes", "faltosos"]) ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={frequenciaPorTurno} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" />
              <Bar dataKey="presentes" name="Presentes" stackId="turno" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              <Bar dataKey="faltosos" name="Faltosos" stackId="turno" fill="#FB7185" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <ChartEmpty />
        )}
      </ChartCard>

      <ChartCard title="Evolução da aprendizagem" description="Proficiência média frente à meta do período.">
        {hasVisibleData(evolucaoAprendizagem, ["aprendizagem", "meta"]) ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={evolucaoAprendizagem} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="aprendizagem-dashboard" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
              <YAxis tickLine={false} axisLine={false} tick={axisTick} domain={[0, 100]} />
              <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, ""]} />
              <Legend iconType="circle" />
              <Area
                type="monotone"
                dataKey="aprendizagem"
                name="Aprendizagem"
                stroke="hsl(var(--primary))"
                fill="url(#aprendizagem-dashboard)"
                strokeWidth={2}
              />
              <Line type="monotone" dataKey="meta" name="Meta" stroke="#F59E0B" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <ChartEmpty />
        )}
      </ChartCard>

      <div className="xl:col-span-2">
        <ChartCard title="Ocorrências por mês" description="Ocorrências pedagógicas, convivência e frequência.">
          {hasVisibleData(ocorrenciasPorMes, ["pedagogicas", "convivencia", "frequenciaOcorrencias"]) ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ocorrenciasPorMes} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
                <YAxis tickLine={false} axisLine={false} tick={axisTick} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend iconType="circle" />
                <Bar dataKey="pedagogicas" name="Pedagógicas" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="convivencia" name="Convivência" fill="#F59E0B" radius={[6, 6, 0, 0]} />
                <Bar dataKey="frequenciaOcorrencias" name="Frequência" fill="#FB7185" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ChartEmpty />
          )}
        </ChartCard>
      </div>
    </section>
  );
}
