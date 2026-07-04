"use client";

import { useMemo, useState } from "react";
import { FileSignature, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { officialDocuments, officialDocumentTypes } from "@/data/official-documents";
import type { OfficialDocumentType } from "@/types/official-documents";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function OfficialDocumentsCenter() {
  const [type, setType] = useState<OfficialDocumentType | "todos">("todos");
  const filteredDocuments = useMemo(
    () => officialDocuments.filter((document) => type === "todos" || document.type === type),
    [type]
  );
  const nextNumber = `OF-2026-${String(officialDocuments.length + 19).padStart(4, "0")}`;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 35</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <FileSignature className="size-4" />
                Central de Ofícios e Memorandos
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Emissão e arquivamento de ofícios, memorandos, circulares e comunicados internos.
            </h2>
          </div>
          <Button type="button">
            <Plus className="size-4" />
            Emitir documento
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {officialDocumentTypes.map((item) => (
          <Card key={item} className="bg-white">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{item}</p>
              <p className="mt-2 text-3xl font-semibold text-zinc-950">{officialDocuments.filter((document) => document.type === item).length}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[340px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Numeração automática</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-zinc-50 p-4">
              <p className="text-sm text-muted-foreground">Próximo número sugerido</p>
              <p className="mt-2 text-2xl font-semibold text-zinc-950">{nextNumber}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="official-type">Tipo</Label>
              <select id="official-type" value={type} onChange={(event) => setType(event.target.value as OfficialDocumentType | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
                <option value="todos">Todos</option>
                {officialDocumentTypes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Arquivo oficial</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredDocuments.map((document) => (
              <div key={document.id} className="rounded-lg border bg-zinc-50 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">{document.subject}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{document.number} - {document.recipient}</p>
                  </div>
                  <Badge variant="outline">{document.status}</Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-700">{document.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="secondary">{document.type}</Badge>
                  <Badge variant="outline">{formatDate(document.issuedAt)}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
