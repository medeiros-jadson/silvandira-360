"use client";

import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { tvQueue, tvSlides } from "@/data/digital-tv";
import { cn } from "@/lib/utils";
import type { TvSlide } from "@/types/digital-tv";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const toneStyles: Record<TvSlide["tone"], { panel: string; badge: string; accent: string }> = {
  teal: { panel: "bg-primary text-primary-foreground", badge: "bg-white/15 text-white", accent: "bg-primary" },
  amber: { panel: "bg-amber-500 text-white", badge: "bg-white/15 text-white", accent: "bg-amber-500" },
  sky: { panel: "bg-sky-600 text-white", badge: "bg-white/15 text-white", accent: "bg-sky-600" },
  rose: { panel: "bg-rose-600 text-white", badge: "bg-white/15 text-white", accent: "bg-rose-600" },
  indigo: { panel: "bg-indigo-600 text-white", badge: "bg-white/15 text-white", accent: "bg-indigo-600" }
};

const queueStyles = {
  "No ar": "border-primary/20 bg-primary/10 text-primary",
  "Na fila": "border-amber-200 bg-amber-50 text-amber-800",
  Agendado: "border-zinc-200 bg-zinc-50 text-zinc-700"
};

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long" }).format(new Date(date));
}

export function DigitalTvPanel() {
  const Monitor = iconLibrary.Monitor ?? iconLibrary.Tv;
  const Radio = iconLibrary.Radio ?? iconLibrary.Activity;
  const CalendarDays = iconLibrary.CalendarDays ?? iconLibrary.Calendar;
  const ImageIcon = iconLibrary.Image ?? iconLibrary.Circle;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastSync, setLastSync] = useState("sincronizando");
  const activeSlide = tvSlides[activeIndex] ?? tvSlides[0];
  const tone = toneStyles[activeSlide.tone];

  useEffect(() => {
    function rotateSlide() {
      setActiveIndex((current) => (current + 1) % tvSlides.length);
      setLastSync(new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date()));
    }

    setLastSync(new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date()));
    const interval = window.setInterval(rotateSlide, 6000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 25</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Monitor className="size-4" />
                TV Digital Silvandira
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Painel para TVs da escola com comunicados, eventos, destaques, calendário, medalhistas e fotos.
            </h2>
          </div>
          <Button type="button" variant="outline">
            <Radio className="size-4" />
            Atualizado às {lastSync}
          </Button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className={cn("min-h-[520px] overflow-hidden rounded-lg border shadow-soft", tone.panel)}>
          <div className="flex h-full min-h-[520px] flex-col justify-between p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Badge className={tone.badge}>{activeSlide.type}</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-white/85">
                <CalendarDays className="size-4" />
                {formatDate(activeSlide.date)}
              </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_260px] lg:items-end">
              <div>
                <p className="text-xl font-semibold text-white/80">{activeSlide.highlight}</p>
                <h3 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal sm:text-5xl">{activeSlide.title}</h3>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/85">{activeSlide.subtitle}</p>
              </div>
              <div className="grid aspect-square place-items-center rounded-lg bg-white/15 p-6">
                <div className="grid size-36 place-items-center rounded-lg bg-white/20">
                  <ImageIcon className="size-16 text-white" />
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              {tvSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={slide.title}
                  onClick={() => setActiveIndex(index)}
                  className={cn("h-2 flex-1 rounded-full bg-white/30", index === activeIndex ? "bg-white" : "hover:bg-white/50")}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Fila de exibição</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tvQueue.map((item) => (
                <div key={`${item.label}-${item.time}`} className="rounded-lg border bg-zinc-50 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-zinc-950">{item.label}</p>
                    <Badge variant="outline" className={queueStyles[item.status]}>
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{item.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Conteúdos ativos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tvSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="flex w-full items-center gap-3 rounded-lg border bg-zinc-50 p-3 text-left transition-colors hover:border-primary/40"
                >
                  <span className={cn("size-3 rounded-full", toneStyles[slide.tone].accent)} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-zinc-950">{slide.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{slide.type}</span>
                  </span>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
