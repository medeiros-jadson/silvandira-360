"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { meetingRecords, meetingTypes } from "@/data/meetings";
import { cn } from "@/lib/utils";
import type { MeetingRecord, MeetingType } from "@/types/meetings";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const referralTone = {
  Aberto: "border-rose-200 bg-rose-50 text-rose-700",
  "Em andamento": "border-amber-200 bg-amber-50 text-amber-800",
  Concluído: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

function formatDateTime(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(date));
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function MeetingsCenter() {
  const UsersRound = iconLibrary.UsersRound ?? iconLibrary.Users;
  const FileText = iconLibrary.FileText ?? iconLibrary.ClipboardList;
  const [type, setType] = useState<MeetingType | "todos">("todos");
  const [activeMeetingId, setActiveMeetingId] = useState(meetingRecords[0]?.id ?? "");

  const filteredMeetings = useMemo(
    () => meetingRecords.filter((meeting) => type === "todos" || meeting.type === type),
    [type]
  );
  const activeMeeting = useMemo<MeetingRecord>(
    () => filteredMeetings.find((meeting) => meeting.id === activeMeetingId) ?? filteredMeetings[0] ?? meetingRecords[0],
    [activeMeetingId, filteredMeetings]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 29</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <UsersRound className="size-4" />
                Central de Reuniões
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Gestão de reuniões com presença, ata automática, encaminhamentos e plano de ação.
            </h2>
          </div>
          <Button type="button" onClick={() => window.print()}>
            <FileText className="size-4" />
            Gerar ata
          </Button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[340px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Agenda</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="meeting-type">Tipo</Label>
              <select id="meeting-type" value={type} onChange={(event) => setType(event.target.value as MeetingType | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
                <option value="todos">Todos</option>
                {meetingTypes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              {filteredMeetings.map((meeting) => (
                <button
                  key={meeting.id}
                  type="button"
                  onClick={() => setActiveMeetingId(meeting.id)}
                  className={cn(
                    "w-full rounded-lg border p-3 text-left transition-colors hover:border-primary/40",
                    activeMeeting.id === meeting.id ? "border-primary bg-primary/5" : "bg-zinc-50"
                  )}
                >
                  <p className="text-sm font-semibold text-zinc-950">{meeting.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{formatDateTime(meeting.date)}</p>
                  <Badge variant="secondary" className="mt-3">{meeting.type}</Badge>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>{activeMeeting.title}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-3">
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Data e local</p>
                <p className="mt-2 text-sm font-semibold text-zinc-950">{formatDateTime(activeMeeting.date)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{activeMeeting.location}</p>
              </div>
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Participantes</p>
                <p className="mt-2 text-3xl font-semibold text-zinc-950">{activeMeeting.participants.length}</p>
              </div>
              <div className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Encaminhamentos</p>
                <p className="mt-2 text-3xl font-semibold text-zinc-950">{activeMeeting.referrals.length}</p>
              </div>
            </CardContent>
          </Card>

          <section className="grid gap-6 xl:grid-cols-2">
            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Lista de presença</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {activeMeeting.attendanceList.map((person) => (
                  <div key={`${person.name}-${person.role}`} className="flex items-center justify-between gap-3 rounded-lg border bg-zinc-50 p-3">
                    <div>
                      <p className="text-sm font-semibold text-zinc-950">{person.name}</p>
                      <p className="text-xs text-muted-foreground">{person.role}</p>
                    </div>
                    <Badge variant="outline" className={person.present ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700"}>
                      {person.present ? "Presente" : "Ausente"}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardHeader>
                <CardTitle>Ata automática</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border bg-zinc-50 p-4">
                  <p className="text-sm leading-6 text-zinc-700">{activeMeeting.automaticMinutes}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeMeeting.actionPlan.map((action) => (
                    <Badge key={action} variant="secondary">{action}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Encaminhamentos e plano de ação</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-2">
              {activeMeeting.referrals.map((referral) => (
                <div key={referral.description} className="rounded-lg border bg-zinc-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-zinc-950">{referral.description}</p>
                    <Badge variant="outline" className={referralTone[referral.status]}>{referral.status}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Responsável: {referral.owner}</p>
                  <p className="mt-1 text-xs text-muted-foreground">Prazo: {formatDate(referral.deadline)}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
