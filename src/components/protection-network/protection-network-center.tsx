"use client";

import { useMemo, useState } from "react";
import { ShieldCheck, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { protectionAgencies, protectionCases } from "@/data/protection-network";
import type { ProtectionAgency, ProtectionCaseStatus } from "@/types/protection-network";

const statusTone: Record<ProtectionCaseStatus, string> = {
  Aberto: "border-rose-200 bg-rose-50 text-rose-700",
  "Em acompanhamento": "border-primary/20 bg-primary/10 text-primary",
  "Aguardando retorno": "border-amber-200 bg-amber-50 text-amber-800",
  Encerrado: "border-emerald-200 bg-emerald-50 text-emerald-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function ProtectionNetworkCenter() {
  const [agency, setAgency] = useState<ProtectionAgency | "todos">("todos");
  const filteredCases = useMemo(
    () => protectionCases.filter((item) => agency === "todos" || item.agencies.includes(agency)),
    [agency]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 33</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <ShieldCheck className="size-4" />
                Rede de Proteção
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Casos acompanhados com histórico completo de encaminhamentos intersetoriais.
            </h2>
          </div>
          <Button type="button">
            <UsersRound className="size-4" />
            Novo encaminhamento
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-5">
        {protectionAgencies.map((item) => (
          <Card key={item} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{item}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{protectionCases.filter((record) => record.agencies.includes(item)).length}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-soft">
        <div className="max-w-sm space-y-2">
          <Label htmlFor="protection-agency">Órgão da rede</Label>
          <select id="protection-agency" value={agency} onChange={(event) => setAgency(event.target.value as ProtectionAgency | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
            <option value="todos">Todos</option>
            {protectionAgencies.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="space-y-4">
        {filteredCases.map((item) => (
          <Card key={item.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{item.student}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Turma {item.classGroup} - Prioridade {item.priority}</p>
                </div>
                <Badge variant="outline" className={statusTone[item.status]}>{item.status}</Badge>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-700">{item.reason}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.agencies.map((agencyItem) => (
                  <Badge key={agencyItem} variant="secondary">{agencyItem}</Badge>
                ))}
              </div>
              <div className="mt-4 grid gap-3 lg:grid-cols-2">
                {item.history.map((history) => (
                  <div key={`${history.agency}-${history.date}`} className="rounded-lg border bg-zinc-50 p-3">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-zinc-950">{history.agency}</p>
                      <Badge variant="outline">{history.document}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(history.date)}</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-700">{history.summary}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm font-medium text-muted-foreground">Próxima ação: {item.nextAction}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
