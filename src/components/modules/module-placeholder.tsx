import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { navigationItems } from "@/config/navigation";
import type { ModuleId } from "@/types/navigation";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

type ModulePlaceholderProps = {
  moduleId: ModuleId;
};

const moduleReadiness = ["Base de dados", "Permissões", "Indicadores", "Comunicação"];

export function ModulePlaceholder({ moduleId }: ModulePlaceholderProps) {
  const navigationItem = navigationItems.find((item) => item.id === moduleId);

  if (!navigationItem) {
    return null;
  }

  const Icon = iconLibrary[navigationItem.icon] ?? iconLibrary.Circle;

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-primary">
              <Icon className="size-4" />
              {navigationItem.title}
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              {navigationItem.description}
            </h2>
          </div>
          <Badge variant="secondary">Módulo inicial</Badge>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {moduleReadiness.map((item) => (
          <div key={item} className="rounded-lg border bg-white p-5 shadow-soft">
            <div className="mb-5 h-2 w-16 rounded-full bg-primary/20" />
            <p className="text-sm font-semibold text-zinc-950">{item}</p>
            <p className="mt-1 text-sm text-muted-foreground">Preparado para configuração.</p>
          </div>
        ))}
      </section>

      <section className="grid min-h-72 place-items-center rounded-lg border border-dashed bg-white p-8 text-center">
        <div className="max-w-lg">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-secondary">
            <Icon className="size-5 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-zinc-950">Área reservada para o próximo módulo</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            A estrutura já está ligada ao menu, ao perfil de acesso e ao layout principal.
          </p>
        </div>
      </section>
    </div>
  );
}
