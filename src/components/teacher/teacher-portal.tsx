"use client";

import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { BookOpenCheck, CalendarCheck, ClipboardList, FileBarChart, GraduationCap, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teacherPortalData } from "@/data/teacher";
import type { TeacherTaskRecord } from "@/types/teacher";

const tabs = ["Minhas turmas", "Frequência", "Notas", "Planejamento", "Avaliações", "Ocorrências", "Intervenções", "Relatórios"] as const;
type TeacherTab = (typeof tabs)[number];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

function SummaryCard({ title, value, icon: Icon }: { title: string; value: string; icon: React.ElementType }) {
  return (
    <Card className="bg-white">
      <CardContent className="p-4">
        <div className="mb-4 flex size-10 items-center justify-center rounded-md bg-secondary">
          <Icon className="size-5 text-primary" />
        </div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="mt-2 text-2xl font-semibold tracking-normal text-zinc-950">{value}</p>
      </CardContent>
    </Card>
  );
}

function TaskList({ records }: { records: TeacherTaskRecord[] }) {
  return (
    <div className="space-y-3">
      {records.map((record) => (
        <div key={record.id} className="rounded-lg border bg-zinc-50 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-zinc-950">{record.title}</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{record.description}</p>
            </div>
            <Badge variant="secondary" className="w-fit shrink-0">
              {record.status}
            </Badge>
          </div>
          <p className="mt-3 text-xs font-medium text-muted-foreground">
            {record.classGroup} · {formatDate(record.dueDate)}
          </p>
        </div>
      ))}
    </div>
  );
}

function PerformancePanel() {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>Painel de desempenho das turmas</CardTitle>
        <p className="text-sm text-muted-foreground">Frequência, média e intervenções pedagógicas por turma.</p>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={teacherPortalData.classes} margin={{ left: -24, right: 8, top: 8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
              <XAxis dataKey="classGroup" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Legend iconType="circle" />
              <Bar dataKey="attendance" name="Frequência" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              <Bar dataKey="average" name="Média" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="interventions" name="Intervenções" fill="#F59E0B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

function TeacherContent({ activeTab }: { activeTab: TeacherTab }) {
  if (activeTab === "Planejamento") return <TaskCard title="Planejamento" records={teacherPortalData.lessonPlans} />;
  if (activeTab === "Avaliações") return <TaskCard title="Avaliações" records={teacherPortalData.assessments} />;
  if (activeTab === "Ocorrências") return <TaskCard title="Ocorrências" records={teacherPortalData.occurrences} />;
  if (activeTab === "Intervenções") return <TaskCard title="Intervenções pedagógicas" records={teacherPortalData.interventions} />;
  if (activeTab === "Relatórios") return <TaskCard title="Relatórios" records={teacherPortalData.reports} />;

  if (activeTab === "Minhas turmas") {
    return (
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {teacherPortalData.classes.map((schoolClass) => (
          <Card key={schoolClass.classGroup} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm font-semibold text-zinc-950">{schoolClass.grade} · Turma {schoolClass.classGroup}</p>
              <p className="mt-2 text-sm text-muted-foreground">{schoolClass.students} estudantes</p>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <span className="rounded-md bg-zinc-50 p-2">Freq. {schoolClass.attendance}%</span>
                <span className="rounded-md bg-zinc-50 p-2">Média {schoolClass.average}</span>
                <span className="rounded-md bg-zinc-50 p-2">Int. {schoolClass.interventions}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    );
  }

  return <PerformancePanel />;
}

function TaskCard({ title, records }: { title: string; records: TeacherTaskRecord[] }) {
  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <TaskList records={records} />
      </CardContent>
    </Card>
  );
}

export function TeacherPortal() {
  const [activeTab, setActiveTab] = useState<TeacherTab>("Minhas turmas");

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 13</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <GraduationCap className="size-4" />
                Portal do Professor
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Área exclusiva para rotina docente, registros e desempenho das turmas.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {teacherPortalData.teacherName} · {teacherPortalData.component}
            </p>
          </div>
          <Button type="button">
            <ClipboardList className="size-4" />
            Novo registro
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard title="Minhas turmas" value={String(teacherPortalData.classes.length)} icon={UsersRound} />
        <SummaryCard title="Frequência média" value="89%" icon={CalendarCheck} />
        <SummaryCard title="Média geral" value="6,2" icon={BookOpenCheck} />
        <SummaryCard title="Relatórios" value={String(teacherPortalData.reports.length)} icon={FileBarChart} />
      </section>

      <div className="rounded-lg border bg-white p-2 shadow-soft">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`h-10 shrink-0 rounded-md px-3 text-sm font-medium transition-colors ${
                activeTab === tab ? "bg-primary text-primary-foreground" : "text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <TeacherContent activeTab={activeTab} />
    </div>
  );
}
