"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { schoolProjects } from "@/data/school-projects";
import { cn } from "@/lib/utils";
import type { SchoolProject, SchoolProjectStatus } from "@/types/school-projects";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const statusTone: Record<SchoolProjectStatus, string> = {
  Planejamento: "border-sky-200 bg-sky-50 text-sky-700",
  "Em execução": "border-primary/20 bg-primary/10 text-primary",
  Monitoramento: "border-amber-200 bg-amber-50 text-amber-800",
  Concluído: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

const milestoneTone = {
  Concluído: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "Em andamento": "border-amber-200 bg-amber-50 text-amber-800",
  Pendente: "border-zinc-200 bg-zinc-50 text-zinc-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function SchoolProjectsManager() {
  const FolderKanban = iconLibrary.FolderKanban ?? iconLibrary.FolderOpen;
  const Plus = iconLibrary.Plus ?? iconLibrary.Circle;
  const [activeProjectId, setActiveProjectId] = useState(schoolProjects[0]?.id ?? "");
  const activeProject = useMemo<SchoolProject>(
    () => schoolProjects.find((project) => project.id === activeProjectId) ?? schoolProjects[0],
    [activeProjectId]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 28</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <FolderKanban className="size-4" />
                Gestão de Projetos Escolares
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Acompanhamento de projetos, equipes, cronogramas, evidências e resultados.
            </h2>
          </div>
          <Button type="button">
            <Plus className="size-4" />
            Novo projeto
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {schoolProjects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setActiveProjectId(project.id)}
            className={cn(
              "rounded-lg border bg-white p-4 text-left shadow-soft transition-colors hover:border-primary/40",
              activeProject.id === project.id ? "border-primary ring-2 ring-primary/10" : "border-border"
            )}
          >
            <Badge variant="outline" className={statusTone[project.status]}>
              {project.status}
            </Badge>
            <p className="mt-4 text-sm font-semibold text-zinc-950">{project.name}</p>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.objective}</p>
            <div className="mt-4 h-2 rounded-full bg-zinc-200">
              <div className="h-2 rounded-full bg-primary" style={{ width: `${project.progress}%` }} />
            </div>
          </button>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>{activeProject.name}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-zinc-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Objetivo</p>
              <p className="mt-2 text-sm leading-6 text-zinc-700">{activeProject.objective}</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Responsável</p>
                <p className="mt-2 text-sm font-semibold text-zinc-950">{activeProject.responsible}</p>
              </div>
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Equipe</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeProject.team.map((member) => (
                    <Badge key={member} variant="secondary">
                      {member}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-lg border bg-zinc-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Resultados</p>
              <p className="mt-2 text-sm leading-6 text-zinc-700">{activeProject.results}</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Cronograma</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeProject.schedule.map((milestone) => (
                <div key={milestone.label} className="rounded-lg border bg-zinc-50 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-zinc-950">{milestone.label}</p>
                    <Badge variant="outline" className={milestoneTone[milestone.status]}>
                      {milestone.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{formatDate(milestone.date)}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Evidências</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeProject.evidences.map((evidence) => (
                <div key={`${evidence.title}-${evidence.date}`} className="rounded-lg border bg-zinc-50 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-zinc-950">{evidence.title}</p>
                    <Badge variant="secondary">{evidence.type}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{formatDate(evidence.date)}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
