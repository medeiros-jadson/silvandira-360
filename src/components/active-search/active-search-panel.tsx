"use client";

import { useMemo, useState } from "react";
import { MapPinned, PhoneCall, Route, UserRoundSearch } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { activeSearchCases, activeSearchStatuses } from "@/data/active-search";
import type { ActiveSearchStatus } from "@/types/active-search";

const statusStyles: Record<ActiveSearchStatus, string> = {
  Aberto: "border-rose-200 bg-rose-50 text-rose-700",
  "Em acompanhamento": "border-amber-200 bg-amber-50 text-amber-800",
  Resolvido: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function ActiveSearchPanel() {
  const [status, setStatus] = useState<ActiveSearchStatus | "todos">("todos");
  const filteredCases = useMemo(
    () => activeSearchCases.filter((item) => status === "todos" || item.status === status),
    [status]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 18</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <MapPinned className="size-4" />
                Busca Ativa
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Painel de acompanhamento de estudantes com risco de abandono.
            </h2>
          </div>
          <Button type="button">
            <PhoneCall className="size-4" />
            Novo contato
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {activeSearchStatuses.map((item) => (
          <Card key={item} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{item}</p>
              <p className="mt-2 text-3xl font-semibold">{activeSearchCases.filter((record) => record.status === item).length}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Classificação</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="active-search-status">Situação</Label>
              <select
                id="active-search-status"
                value={status}
                onChange={(event) => setStatus(event.target.value as ActiveSearchStatus | "todos")}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm"
              >
                <option value="todos">Todas</option>
                {activeSearchStatuses.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="rounded-lg border bg-zinc-50 p-4 text-sm text-muted-foreground">
              <p className="font-medium text-zinc-950">Fluxo sugerido</p>
              <p className="mt-2">Registrar contato, atualizar encaminhamento, monitorar retorno e encerrar somente após presença regular.</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Casos acompanhados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredCases.map((item) => (
                <div key={item.id} className="rounded-lg border bg-zinc-50 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                        <UserRoundSearch className="size-4 text-primary" />
                        {item.student} · Turma {item.classGroup}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.reason}</p>
                    </div>
                    <Badge variant="outline" className={statusStyles[item.status]}>
                      {item.status}
                    </Badge>
                  </div>
                  <div className="mt-4 grid gap-3 lg:grid-cols-2">
                    <div className="rounded-md border bg-white p-3">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-normal text-muted-foreground">Histórico de contatos</p>
                      {item.contactHistory.map((contact) => (
                        <p key={contact} className="text-sm text-zinc-700">
                          · {contact}
                        </p>
                      ))}
                    </div>
                    <div className="rounded-md border bg-white p-3">
                      <p className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-normal text-muted-foreground">
                        <Route className="size-3" />
                        Encaminhamentos
                      </p>
                      {item.referrals.map((referral) => (
                        <p key={referral} className="text-sm text-zinc-700">
                          · {referral}
                        </p>
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-xs font-medium text-muted-foreground">Último contato: {formatDate(item.lastContact)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
