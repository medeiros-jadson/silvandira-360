"use client";

import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { institutionalDocuments, institutionalDocumentTypes } from "@/data/documents";
import type { InstitutionalDocumentType } from "@/types/documents";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function DocumentsCenter() {
  const Library = iconLibrary.LibraryBig ?? iconLibrary.FolderOpen;
  const Search = iconLibrary.Search ?? iconLibrary.Circle;
  const Upload = iconLibrary.Upload ?? iconLibrary.FileUp;
  const [query, setQuery] = useState("");
  const [type, setType] = useState<InstitutionalDocumentType | "todos">("todos");
  const [year, setYear] = useState("todos");
  const [status, setStatus] = useState("todos");

  const years = useMemo(() => Array.from(new Set(institutionalDocuments.map((document) => document.year))).sort().reverse(), []);
  const filteredDocuments = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return institutionalDocuments.filter((document) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [document.title, document.summary, document.department, ...document.tags].some((field) =>
          field.toLowerCase().includes(normalizedQuery)
        );
      const matchesType = type === "todos" || document.type === type;
      const matchesYear = year === "todos" || document.year === year;
      const matchesStatus = status === "todos" || document.status === status;

      return matchesQuery && matchesType && matchesYear && matchesStatus;
    });
  }, [query, status, type, year]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 21</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Library className="size-4" />
                Central de Documentos
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Biblioteca institucional com pesquisa avançada e organização por tipo documental.
            </h2>
          </div>
          <Button type="button">
            <Upload className="size-4" />
            Novo documento
          </Button>
        </div>
      </section>

      <section className="rounded-lg border bg-white p-4 shadow-soft">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-md bg-secondary">
            <Search className="size-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-950">Pesquisa avançada</h2>
            <p className="text-xs text-muted-foreground">Título, tipo, ano, status, departamento e etiquetas</p>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          <div className="space-y-2 xl:col-span-2">
            <Label htmlFor="document-query">Buscar</Label>
            <Input id="document-query" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex.: calendário, ofício, recuperação" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="document-type">Tipo</Label>
            <select id="document-type" value={type} onChange={(event) => setType(event.target.value as InstitutionalDocumentType | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todos</option>
              {institutionalDocumentTypes.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="document-year">Ano</Label>
            <select id="document-year" value={year} onChange={(event) => setYear(event.target.value)} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todos</option>
              {years.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="document-status">Status</Label>
            <select id="document-status" value={status} onChange={(event) => setStatus(event.target.value)} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
              <option value="todos">Todos</option>
              <option value="Publicado">Publicado</option>
              <option value="Em revisão">Em revisão</option>
              <option value="Arquivado">Arquivado</option>
            </select>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Documentos encontrados</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{filteredDocuments.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Tipos cadastrados</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{institutionalDocumentTypes.length}</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Publicados</p>
            <p className="mt-2 text-3xl font-semibold text-zinc-950">{institutionalDocuments.filter((document) => document.status === "Publicado").length}</p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        {filteredDocuments.map((document) => (
          <Card key={document.id} className="bg-white">
            <CardContent className="p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{document.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{document.department} - Atualizado em {formatDate(document.updatedAt)}</p>
                </div>
                <Badge variant="outline">{document.status}</Badge>
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-700">{document.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">{document.type}</Badge>
                <Badge variant="secondary">{document.year}</Badge>
                {document.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
