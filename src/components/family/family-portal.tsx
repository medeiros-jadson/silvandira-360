"use client";

import { useState } from "react";
import {
  Bell,
  CalendarDays,
  ClipboardList,
  FileCheck2,
  FilePlus2,
  MessageSquareText,
  Send,
  UserRoundCheck
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { familyPortalData } from "@/data/family";

const tabs = ["Resumo", "Frequência", "Notas", "Ocorrências", "Calendário", "Solicitações"] as const;
type FamilyTab = (typeof tabs)[number];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

function InfoCard({ title, value, icon: Icon }: { title: string; value: string; icon: React.ElementType }) {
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

function RecordList({ children }: { children: React.ReactNode }) {
  return <div className="space-y-3">{children}</div>;
}

function RecordItem({ title, description, meta, badge }: { title: string; description: string; meta: string; badge: string }) {
  return (
    <div className="rounded-lg border bg-zinc-50 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-950">{title}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <Badge variant="secondary" className="w-fit shrink-0">
          {badge}
        </Badge>
      </div>
      <p className="mt-3 text-xs font-medium text-muted-foreground">{meta}</p>
    </div>
  );
}

function FamilyContent({ activeTab }: { activeTab: FamilyTab }) {
  if (activeTab === "Frequência") {
    return (
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Frequência</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={familyPortalData.attendance} margin={{ left: -24, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E4E4E7" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="presence" name="Presença" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (activeTab === "Notas") {
    return (
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Notas</CardTitle>
        </CardHeader>
        <CardContent>
          <RecordList>
            {familyPortalData.grades.map((grade) => (
              <RecordItem key={grade.component} title={grade.component} description={`Nota ${grade.score.toLocaleString("pt-BR")} · ${grade.cycle}`} meta="Registro pedagógico" badge={grade.status} />
            ))}
          </RecordList>
        </CardContent>
      </Card>
    );
  }

  if (activeTab === "Ocorrências") {
    return (
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Ocorrências</CardTitle>
        </CardHeader>
        <CardContent>
          <RecordList>
            {familyPortalData.occurrences.map((occurrence) => (
              <RecordItem key={`${occurrence.date}-${occurrence.type}`} title={occurrence.type} description={occurrence.description} meta={formatDate(occurrence.date)} badge={occurrence.status} />
            ))}
          </RecordList>
        </CardContent>
      </Card>
    );
  }

  if (activeTab === "Calendário") {
    return (
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Calendário</CardTitle>
        </CardHeader>
        <CardContent>
          <RecordList>
            {familyPortalData.calendar.map((event) => (
              <RecordItem key={`${event.date}-${event.title}`} title={event.title} description={event.type} meta={formatDate(event.date)} badge="Agenda" />
            ))}
          </RecordList>
        </CardContent>
      </Card>
    );
  }

  if (activeTab === "Solicitações") {
    return (
      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Justificar falta</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="absence-date">Data</Label>
              <Input id="absence-date" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="absence-reason">Justificativa</Label>
              <Input id="absence-reason" placeholder="Motivo da ausência" />
            </div>
            <Button type="button" className="w-full">
              <Send className="size-4" />
              Enviar justificativa
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Documentos e atendimento</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button type="button" variant="outline" className="w-full justify-start">
              <FilePlus2 className="size-4" />
              Solicitar documento
            </Button>
            <Button type="button" variant="outline" className="w-full justify-start">
              <CalendarDays className="size-4" />
              Agendar atendimento
            </Button>
            {familyPortalData.documents.map((doc) => (
              <RecordItem key={doc.title} title={doc.title} description={doc.status} meta={`Prazo: ${formatDate(doc.deadline)}`} badge="Documento" />
            ))}
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Comunicados recebidos</CardTitle>
        </CardHeader>
        <CardContent>
          <RecordList>
            {familyPortalData.notices.map((notice) => (
              <RecordItem key={notice.id} title={notice.title} description={notice.message} meta="Central de comunicados" badge={notice.status} />
            ))}
          </RecordList>
        </CardContent>
      </Card>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Notificações automáticas</CardTitle>
        </CardHeader>
        <CardContent>
          <RecordList>
            {familyPortalData.notifications.map((notification) => (
              <RecordItem key={notification.id} title={notification.title} description={notification.message} meta={`${notification.channel} · ${formatDate(notification.createdAt)}`} badge={notification.priority} />
            ))}
          </RecordList>
        </CardContent>
      </Card>
    </section>
  );
}

export function FamilyPortal() {
  const [activeTab, setActiveTab] = useState<FamilyTab>("Resumo");

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 12</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <UserRoundCheck className="size-4" />
                Portal da Família
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Área exclusiva para responsáveis acompanharem a vida escolar.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {familyPortalData.guardianName} · {familyPortalData.studentName} · {familyPortalData.grade} · Turma {familyPortalData.classGroup}
            </p>
          </div>
          <Button type="button">
            <Bell className="size-4" />
            Ativar alertas
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard title="Frequência atual" value="92%" icon={CalendarDays} />
        <InfoCard title="Média em atenção" value="Matemática" icon={ClipboardList} />
        <InfoCard title="Comunicados" value="2" icon={MessageSquareText} />
        <InfoCard title="Documentos" value="2" icon={FileCheck2} />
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

      <FamilyContent activeTab={activeTab} />
    </div>
  );
}
