"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { reportMetrics, reportPreviewSections, reportTemplates } from "@/data/reports-studio";
import { cn } from "@/lib/utils";
import type { ReportTemplateId } from "@/types/reports-studio";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

export function ReportsStudio() {
  const FileText = iconLibrary.FileText ?? iconLibrary.Circle;
  const FileDown = iconLibrary.FileDown ?? iconLibrary.Download;
  const WandSparkles = iconLibrary.WandSparkles ?? iconLibrary.Sparkles;
  const [selectedTemplateId, setSelectedTemplateId] = useState<ReportTemplateId>("conselho-classe");

  const selectedTemplate = useMemo(
    () => reportTemplates.find((template) => template.id === selectedTemplateId) ?? reportTemplates[0],
    [selectedTemplateId]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 20</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <FileText className="size-4" />
                Estúdio de Relatórios
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Gerador inteligente de relatórios escolares com exportação para PDF.
            </h2>
          </div>
          <Button type="button" onClick={() => window.print()}>
            <FileDown className="size-4" />
            Exportar PDF
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {reportMetrics.map((metric) => (
          <Card key={metric.label} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{metric.value}</p>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Modelos</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="report-model">Modelo do relatório</Label>
              <select
                id="report-model"
                value={selectedTemplateId}
                onChange={(event) => setSelectedTemplateId(event.target.value as ReportTemplateId)}
                className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm"
              >
                {reportTemplates.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              {reportTemplates.map((template) => (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => setSelectedTemplateId(template.id)}
                  className={cn(
                    "w-full rounded-lg border p-3 text-left transition-colors hover:border-primary/40",
                    selectedTemplateId === template.id ? "border-primary bg-primary/5" : "bg-zinc-50"
                  )}
                >
                  <p className="text-sm font-semibold text-zinc-950">{template.title}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{template.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Prévia inteligente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border bg-zinc-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                      <WandSparkles className="size-4 text-primary" />
                      {selectedTemplate.title}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{selectedTemplate.description}</p>
                  </div>
                  <Badge variant="outline">{selectedTemplate.owner}</Badge>
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded-lg border p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-normal text-muted-foreground">Seções</p>
                  <div className="space-y-2">
                    {selectedTemplate.sections.map((section) => (
                      <p key={section} className="rounded-md bg-zinc-50 px-3 py-2 text-sm text-zinc-700">
                        {section}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border p-4">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-normal text-muted-foreground">Indicadores usados</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.indicators.map((indicator) => (
                      <Badge key={indicator} variant="secondary">
                        {indicator}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {reportPreviewSections.map((section) => (
                <div key={section.title} className="rounded-lg border p-4">
                  <p className="text-sm font-semibold text-zinc-950">{section.title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{section.content}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
