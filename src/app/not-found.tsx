import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
      <section className="w-full max-w-lg rounded-lg border bg-white p-8 text-center shadow-soft">
        <p className="text-sm font-semibold text-primary">Silvandira 360º</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-normal text-zinc-950">Página não encontrada</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Este módulo não está disponível nesta versão do sistema.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
        >
          Voltar ao dashboard
        </Link>
      </section>
    </main>
  );
}
