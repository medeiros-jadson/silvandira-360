"use client";

import { useMemo, useState } from "react";
import { AirVent, AlertTriangle, Laptop, Monitor, Sofa, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { assetCategories, getMaintenanceAlerts, infrastructureAssets } from "@/data/infrastructure";
import type { AssetCategory, ConservationState } from "@/types/infrastructure";

const categoryIcons: Record<AssetCategory, React.ElementType> = {
  "Ar-condicionados": AirVent,
  Computadores: Laptop,
  "Smart TVs": Monitor,
  Laboratórios: Wrench,
  Mobiliário: Sofa
};

const stateStyles: Record<ConservationState, string> = {
  Ótimo: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Bom: "border-sky-200 bg-sky-50 text-sky-700",
  Regular: "border-amber-200 bg-amber-50 text-amber-800",
  Crítico: "border-rose-200 bg-rose-50 text-rose-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function InfrastructureCenter() {
  const [category, setCategory] = useState<AssetCategory | "todos">("todos");
  const filteredAssets = useMemo(
    () => infrastructureAssets.filter((asset) => category === "todos" || asset.category === category),
    [category]
  );
  const alerts = getMaintenanceAlerts();

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 16</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Wrench className="size-4" />
                Central de Infraestrutura
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Controle de patrimônio escolar e alertas de manutenção.
            </h2>
          </div>
          <Button type="button">
            <Wrench className="size-4" />
            Novo chamado
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card className="bg-white"><CardContent className="p-4"><p className="text-sm text-muted-foreground">Itens cadastrados</p><p className="mt-2 text-3xl font-semibold">{infrastructureAssets.length}</p></CardContent></Card>
        <Card className="bg-white"><CardContent className="p-4"><p className="text-sm text-muted-foreground">Alertas</p><p className="mt-2 text-3xl font-semibold">{alerts.length}</p></CardContent></Card>
        <Card className="bg-white"><CardContent className="p-4"><p className="text-sm text-muted-foreground">Categorias</p><p className="mt-2 text-3xl font-semibold">{assetCategories.length}</p></CardContent></Card>
        <Card className="bg-white"><CardContent className="p-4"><p className="text-sm text-muted-foreground">Críticos</p><p className="mt-2 text-3xl font-semibold">{infrastructureAssets.filter((asset) => asset.conservationState === "Crítico").length}</p></CardContent></Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Card className="bg-white">
          <CardHeader><CardTitle>Filtro</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="asset-category">Categoria</Label>
              <select id="asset-category" value={category} onChange={(event) => setCategory(event.target.value as AssetCategory | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
                <option value="todos">Todas</option>
                {assetCategories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className="rounded-lg border bg-amber-50 p-4 text-sm text-amber-900">
              <div className="mb-2 flex items-center gap-2 font-semibold"><AlertTriangle className="size-4" /> Alertas de manutenção</div>
              {alerts.map((asset) => <p key={asset.id} className="mt-1">{asset.patrimonyNumber} · {asset.location}</p>)}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader><CardTitle>Patrimônio escolar</CardTitle></CardHeader>
          <CardContent>
            <div className="grid gap-3 lg:grid-cols-2">
              {filteredAssets.map((asset) => {
                const Icon = categoryIcons[asset.category];
                return (
                  <div key={asset.id} className="rounded-lg border bg-zinc-50 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-md bg-white"><Icon className="size-5 text-primary" /></div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-950">{asset.category}</p>
                          <p className="text-xs text-muted-foreground">{asset.patrimonyNumber}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className={stateStyles[asset.conservationState]}>{asset.conservationState}</Badge>
                    </div>
                    <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                      <span>Localização: {asset.location}</span>
                      <span>Última manutenção: {formatDate(asset.lastMaintenance)}</span>
                      <span>Próxima manutenção: {formatDate(asset.nextMaintenance)}</span>
                      <span>Responsável: {asset.responsible}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
