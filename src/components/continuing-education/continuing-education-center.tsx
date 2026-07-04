"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { serverTrainingHistory, trainingRecords } from "@/data/continuing-education";
import type { TrainingStatus } from "@/types/continuing-education";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const statusTone: Record<TrainingStatus, string> = {
  Programado: "border-sky-200 bg-sky-50 text-sky-700",
  "Em andamento": "border-amber-200 bg-amber-50 text-amber-800",
  Concluído: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function ContinuingEducationCenter() {
  const GraduationCap = iconLibrary.GraduationCap ?? iconLibrary.BookOpen;
  const Plus = iconLibrary.Plus ?? iconLibrary.Circle;
  const [status, setStatus] = useState<TrainingStatus | "todos">("todos");
  const [area, setArea] = useState("todos");
  const areas = useMemo(() => Array.from(new Set(trainingRecords.map((training) => training.area))), []);
  const filteredTrainings = useMemo(
    () =>
      trainingRecords.filter((training) => {
        const matchesStatus = status === "todos" || training.status === status;
        const matchesArea = area === "todos" || training.area === area;

        return matchesStatus && matchesArea;
      }),
    [area, status]
  );
  const totalHours = trainingRecords.reduce((sum, training) => sum + training.workload, 0);
  const totalParticipants = new Set(trainingRecords.flatMap((training) => training.participants)).size;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 30</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <GraduationCap className="size-4" />
                Gestão de Formação Continuada
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Acompanhamento das formações dos servidores, certificados e histórico individual.
            </h2>
          </div>
          <Button type="button">
            <Plus className="size-4" />
            Nova formação
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Cursos cadastrados</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{trainingRecords.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Carga horária total</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{totalHours}h</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Participantes únicos</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{totalParticipants}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Certificados disponíveis</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{trainingRecords.filter((training) => training.certificate === "Disponível").length}</p>
          </CardContent>
        </Card>
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-soft">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="training-status">Status</Label>
            <select id="training-status" value={status} onChange={(event) => setStatus(event.target.value as TrainingStatus | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todos</option>
              <option value="Programado">Programado</option>
              <option value="Em andamento">Em andamento</option>
              <option value="Concluído">Concluído</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="training-area">Área</Label>
            <select id="training-area" value={area} onChange={(event) => setArea(event.target.value)} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todas</option>
              {areas.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Formações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredTrainings.map((training) => (
              <div key={training.id} className="rounded-lg border bg-zinc-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">{training.course}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {training.area} - {training.workload}h - {formatDate(training.date)}
                    </p>
                  </div>
                  <Badge variant="outline" className={statusTone[training.status]}>{training.status}</Badge>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="secondary">Certificado: {training.certificate}</Badge>
                  {training.participants.map((participant) => (
                    <Badge key={participant} variant="outline">{participant}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Histórico individual por servidor</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {serverTrainingHistory.map((server) => (
              <div key={server.server} className="rounded-lg border bg-zinc-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">{server.server}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{server.role}</p>
                  </div>
                  <Badge variant="secondary">{server.totalHours}h</Badge>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{server.certificates} certificados emitidos</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {server.courses.map((course) => (
                    <Badge key={course} variant="outline">{course}</Badge>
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
