"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Award, BadgeCheck, Camera, FileBadge, Megaphone, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { highlightCategories, highlightPosts } from "@/data/highlights";
import type { HighlightCategory } from "@/types/highlights";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" }).format(new Date(date));
}

export function HighlightsWall() {
  const [category, setCategory] = useState<HighlightCategory | "todos">("todos");
  const filteredPosts = useMemo(
    () => highlightPosts.filter((post) => category === "todos" || post.category === category),
    [category]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 17</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Megaphone className="size-4" />
                Mural de Destaques
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Mural institucional para conquistas, boas práticas e certificados.
            </h2>
          </div>
          <Button type="button">
            <Upload className="size-4" />
            Nova publicação
          </Button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[320px_1fr]">
        <Card className="bg-white">
          <CardHeader><CardTitle>Publicar destaque</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="highlight-category">Categoria</Label>
              <select id="highlight-category" value={category} onChange={(event) => setCategory(event.target.value as HighlightCategory | "todos")} className="h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm">
                <option value="todos">Todas</option>
                {highlightCategories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="highlight-photo">Foto</Label>
              <Input id="highlight-photo" type="file" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="highlight-certificate">Certificado</Label>
              <Input id="highlight-certificate" type="file" />
            </div>
            <Button type="button" variant="outline" className="w-full">
              <Camera className="size-4" />
              Enviar para publicação
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="overflow-hidden bg-white">
              <div className="relative h-44 bg-secondary">
                <Image src={post.photoUrl} alt={post.title} fill className="object-contain p-10" />
              </div>
              <CardContent className="p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <Badge variant="secondary">{post.category}</Badge>
                  {post.certificateUrl ? <FileBadge className="size-5 text-amber-500" /> : <Award className="size-5 text-primary" />}
                </div>
                <p className="text-sm font-semibold text-zinc-950">{post.title}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{post.description}</p>
                <div className="mt-4 flex items-center justify-between gap-3 text-xs font-medium text-zinc-700">
                  <span>{post.person}</span>
                  <span>{formatDate(post.date)}</span>
                </div>
                {post.certificateUrl ? (
                  <Button type="button" variant="outline" size="sm" className="mt-4 w-full">
                    <BadgeCheck className="size-4" />
                    Ver certificado
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
