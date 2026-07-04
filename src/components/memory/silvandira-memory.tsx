"use client";

import { useMemo, useState } from "react";
import { Archive, CalendarDays, FileUp, Image, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { memoryCategories, memoryRecords, memoryYears } from "@/data/memory";
import type { MemoryAssetType, MemoryCategory } from "@/types/memory";

const typeIcons: Record<MemoryAssetType, React.ElementType> = {
  Foto: Image,
  Vídeo: Video,
  Documento: Archive
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function SilvandiraMemory() {
  const [year, setYear] = useState("todos");
  const [category, setCategory] = useState<MemoryCategory | "todos">("todos");

  const filteredRecords = useMemo(
    () =>
      memoryRecords.filter(
        (record) => (year === "todos" || record.year === year) && (category === "todos" || record.category === category)
      ),
    [category, year]
  );

  const timelineByYear = useMemo(() => {
    const grouped = new Map<string, typeof memoryRecords>();

    filteredRecords.forEach((record) => {
      grouped.set(record.year, [...(grouped.get(record.year) ?? []), record]);
    });

    return Array.from(grouped, ([groupYear, records]) => ({
      year: groupYear,
      records: records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    })).sort((a, b) => Number(b.year) - Number(a.year));
  }, [filteredRecords]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 14</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Archive className="size-4" />
                Memória Silvandira
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Arquivo histórico digital da escola por ano, categoria e mídia.
            </h2>
          </div>
          <Button type="button">
            <FileUp className="size-4" />
            Novo arquivo
          </Button>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_1fr_1.2fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Filtros</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div className="space-y-2">
              <Label htmlFor="memory-year">Ano</Label>
              <select id="memory-year" value={year} onChange={(event) => setYear(event.target.value)} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
                <option value="todos">Todos</option>
                {memoryYears.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="memory-category">Categoria</Label>
              <select id="memory-category" value={category} onChange={(event) => setCategory(event.target.value as MemoryCategory | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
                <option value="todos">Todas</option>
                {memoryCategories.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Upload de acervo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="memory-title">Título</Label>
              <Input id="memory-title" placeholder="Nome do registro histórico" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="memory-file">Fotos, vídeos ou documentos</Label>
              <Input id="memory-file" type="file" />
            </div>
            <Button type="button" variant="outline" className="w-full">
              <FileUp className="size-4" />
              Enviar para curadoria
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Categorias</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 sm:grid-cols-2">
              {memoryCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className="rounded-md border bg-zinc-50 px-3 py-3 text-left text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100"
                >
                  {item}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredRecords.map((record) => {
          const Icon = typeIcons[record.type];

          return (
            <Card key={record.id} className="bg-white">
              <CardContent className="p-4">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex size-10 items-center justify-center rounded-md bg-secondary">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <Badge variant="secondary">{record.type}</Badge>
                </div>
                <p className="text-sm font-semibold text-zinc-950">{record.title}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{record.description}</p>
                <p className="mt-3 text-xs font-medium text-zinc-700">
                  {record.category} · {formatDate(record.date)} · {record.author}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Timeline por ano</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {timelineByYear.map((group) => (
              <div key={group.year} className="rounded-lg border bg-zinc-50 p-4">
                <div className="mb-4 flex items-center gap-2">
                  <CalendarDays className="size-4 text-primary" />
                  <p className="font-semibold text-zinc-950">{group.year}</p>
                </div>
                <div className="space-y-3">
                  {group.records.map((record) => (
                    <div key={record.id} className="rounded-md border bg-white p-3">
                      <p className="text-sm font-semibold text-zinc-950">{record.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{record.category} · {formatDate(record.date)}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
