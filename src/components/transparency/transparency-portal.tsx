import { CalendarDays, FileText, GraduationCap, Landmark, LayoutDashboard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { transparencyIndicators, transparencyItems } from "@/data/transparency";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(date));
}

const sectionIcons = {
  Projetos: GraduationCap,
  Eventos: CalendarDays,
  Indicadores: LayoutDashboard,
  Calendário: CalendarDays,
  "Prestação de contas": Landmark
};

export function TransparencyPortal() {
  return (
    <main className="min-h-screen bg-zinc-50">
      <section className="border-b bg-white">
        <div className="mx-auto flex min-h-[360px] max-w-7xl flex-col justify-center px-6 py-12">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Badge variant="secondary">Prompt 37</Badge>
            <span className="flex items-center gap-2 text-sm font-medium text-primary">
              <FileText className="size-4" />
              Portal de Transparência
            </span>
          </div>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-normal text-zinc-950 sm:text-5xl">
            Silvandira 360º aberto à comunidade escolar.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
            Projetos, eventos, indicadores, calendário e prestação de contas em uma área pública de consulta.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {transparencyIndicators.map((indicator) => (
            <Card key={indicator.label} className="bg-white">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">{indicator.label}</p>
                <p className="mt-2 text-3xl font-semibold text-zinc-950">{indicator.value}</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{indicator.detail}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          {transparencyItems.map((item) => {
            const Icon = sectionIcons[item.section];

            return (
              <Card key={item.id} className="bg-white">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-secondary">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <Badge variant="secondary">{item.section}</Badge>
                        <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
                      </div>
                      <h2 className="text-base font-semibold text-zinc-950">{item.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </section>
      </div>
    </main>
  );
}
