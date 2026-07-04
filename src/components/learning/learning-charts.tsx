"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { EvolutionRankingItem, LearningAggregate, LearningLevel } from "@/types/learning";

const axisTick = { fill: "#71717A", fontSize: 12 };
const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid #E4E4E7",
  boxShadow: "0 12px 30px -24px rgba(15, 23, 42, 0.4)"
};

const levelColor: Record<LearningLevel, string> = {
  verde: "#10B981",
  amarelo: "#F59E0B",
  vermelho: "#F43F5E"
};

type ChartCardProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

type LearningChartsProps = {
  byTurma: LearningAggregate[];
  bySerie: LearningAggregate[];
  byArea: LearningAggregate[];
  ranking: EvolutionRankingItem[];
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

function AggregateBarChart({ data, barSize = 38 }: { data: LearningAggregate[]; barSize?: number }) {
  if (data.length === 0) {
    return <ChartEmpty />;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} />
        <YAxis tickLine={false} axisLine={false} tick={axisTick} domain={[0, 10]} />
        <Tooltip contentStyle={tooltipStyle} formatter={(value) => [Number(value).toLocaleString("pt-BR"), "Média"]} />
        <Bar dataKey="average" name="Média" radius={[6, 6, 0, 0]} barSize={barSize}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={levelColor[entry.level]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function RankingChart({ data }: { data: EvolutionRankingItem[] }) {
  if (data.length === 0) {
    return <ChartEmpty />;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
        <XAxis dataKey="studentName" tickLine={false} axisLine={false} tick={axisTick} interval={0} height={56} />
        <YAxis tickLine={false} axisLine={false} tick={axisTick} domain={[0, 10]} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend iconType="circle" />
        <Line type="monotone" dataKey="previousAverage" name="Média anterior" stroke="#94A3B8" strokeWidth={2} />
        <Line type="monotone" dataKey="currentAverage" name="Média atual" stroke="hsl(var(--primary))" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function LearningCharts({ byTurma, bySerie, byArea, ranking }: LearningChartsProps) {
  return (
    <section className="grid gap-6 xl:grid-cols-2">
      <ChartCard title="Média por turma" description="Indicadores Verde, Amarelo e Vermelho por turma.">
        <AggregateBarChart data={byTurma} />
      </ChartCard>

      <ChartCard title="Média por série" description="Comparativo de aprendizagem por etapa escolar.">
        <AggregateBarChart data={bySerie} barSize={48} />
      </ChartCard>

      <ChartCard title="Média por área do conhecimento" description="Mapa sintético por área curricular.">
        <AggregateBarChart data={byArea} barSize={44} />
      </ChartCard>

      <ChartCard title="Ranking de evolução" description="Estudantes com maior crescimento entre ciclos.">
        <RankingChart data={ranking} />
      </ChartCard>
    </section>
  );
}
