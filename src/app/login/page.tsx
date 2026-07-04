import Image from "next/image";
import { LoginForm } from "@/components/auth/login-form";
import { Badge } from "@/components/ui/badge";

const signals = [
  { label: "Aprendizagem", color: "bg-primary" },
  { label: "Frequência", color: "bg-sky-500" },
  { label: "Comunicação", color: "bg-rose-500" },
  { label: "Indicadores", color: "bg-amber-400" }
];

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden border-r bg-white px-10 py-12 lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/silvandira-mark.svg" alt="Silvandira 360º" width={52} height={52} priority />
          <div>
            <p className="text-lg font-semibold text-zinc-950">Silvandira 360º</p>
            <p className="text-sm text-muted-foreground">Centro Inteligente de Gestão Escolar</p>
          </div>
        </div>

        <div className="max-w-2xl">
          <Badge variant="secondary" className="mb-5">
            Gestão conectada
          </Badge>
          <h1 className="text-5xl font-semibold leading-tight tracking-normal text-zinc-950">
            Centro inteligente para acompanhar estudantes, aprendizagem e decisões escolares.
          </h1>
          <div className="mt-8 grid max-w-xl grid-cols-2 gap-3">
            {signals.map((signal) => (
              <div key={signal.label} className="flex items-center gap-3 rounded-lg border bg-zinc-50 p-4">
                <span className={`size-3 rounded-full ${signal.color}`} />
                <span className="text-sm font-medium text-zinc-800">{signal.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <div className="h-2 rounded-full bg-primary" />
          <div className="h-2 rounded-full bg-sky-500" />
          <div className="h-2 rounded-full bg-rose-500" />
          <div className="h-2 rounded-full bg-amber-400" />
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <Image src="/silvandira-mark.svg" alt="Silvandira 360º" width={44} height={44} priority />
            <div>
              <p className="font-semibold text-zinc-950">Silvandira 360º</p>
              <p className="text-sm text-muted-foreground">Gestão Escolar</p>
            </div>
          </div>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
