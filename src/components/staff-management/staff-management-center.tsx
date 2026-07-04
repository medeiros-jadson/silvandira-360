"use client";

import { useMemo, useState } from "react";
import { BriefcaseBusiness, FileDown, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { staffMembers, staffMetrics } from "@/data/staff-management";
import type { StaffAbsenceStatus } from "@/types/staff-management";

const statusTone: Record<StaffAbsenceStatus, string> = {
  Regular: "border-emerald-200 bg-emerald-50 text-emerald-700",
  "Faltas recorrentes": "border-amber-200 bg-amber-50 text-amber-800",
  Afastado: "border-rose-200 bg-rose-50 text-rose-700",
  Atenção: "border-sky-200 bg-sky-50 text-sky-700"
};

export function StaffManagementCenter() {
  const [status, setStatus] = useState<StaffAbsenceStatus | "todos">("todos");
  const filteredStaff = useMemo(
    () => staffMembers.filter((member) => status === "todos" || member.status === status),
    [status]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 31</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <BriefcaseBusiness className="size-4" />
                Gestão de Servidores
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Acompanhamento funcional de servidores, horários, formação, faltas e afastamentos.
            </h2>
          </div>
          <Button type="button" onClick={() => window.print()}>
            <FileDown className="size-4" />
            Relatório gerencial
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {staffMetrics.map((metric) => (
          <Card key={metric.label} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{metric.value}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-soft">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-md bg-secondary">
            <Filter className="size-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-950">Filtros funcionais</h2>
            <p className="text-xs text-muted-foreground">Situação de faltas e afastamentos</p>
          </div>
        </div>
        <div className="max-w-xs space-y-2">
          <Label htmlFor="staff-status">Situação</Label>
          <select id="staff-status" value={status} onChange={(event) => setStatus(event.target.value as StaffAbsenceStatus | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
            <option value="todos">Todas</option>
            <option value="Regular">Regular</option>
            <option value="Faltas recorrentes">Faltas recorrentes</option>
            <option value="Afastado">Afastado</option>
            <option value="Atenção">Atenção</option>
          </select>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        {filteredStaff.map((member) => (
          <Card key={member.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{member.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {member.role} - {member.discipline}
                  </p>
                </div>
                <Badge variant="outline" className={statusTone[member.status]}>
                  {member.status}
                </Badge>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Carga horária e horário</p>
                  <p className="mt-2 text-sm text-zinc-700">{member.workload}h - {member.schedule}</p>
                </div>
                <div className="rounded-md border bg-zinc-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Formação</p>
                  <p className="mt-2 text-sm text-zinc-700">{member.education}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">{member.absences} faltas</Badge>
                {member.leaves.length > 0 ? member.leaves.map((leave) => <Badge key={leave} variant="outline">{leave}</Badge>) : <Badge variant="outline">Sem afastamentos</Badge>}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
