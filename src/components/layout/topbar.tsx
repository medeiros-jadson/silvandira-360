"use client";

import { Bell, LogOut, Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { roleLabels } from "@/config/roles";
import { navigationItems } from "@/config/navigation";
import { useAuth } from "@/hooks/use-auth";

type TopbarProps = {
  onOpenSidebar: () => void;
};

export function Topbar({ onOpenSidebar }: TopbarProps) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const currentItem = navigationItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Button type="button" variant="ghost" size="icon" className="lg:hidden" onClick={onOpenSidebar} aria-label="Abrir menu">
          <Menu className="size-5" />
        </Button>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium uppercase tracking-normal text-muted-foreground">Centro Inteligente</p>
          <h1 className="truncate text-lg font-semibold text-zinc-950 sm:text-xl">
            {currentItem?.title ?? "Silvandira 360º"}
          </h1>
        </div>
      </div>

      <div className="hidden w-full max-w-md items-center gap-2 rounded-md border bg-zinc-50 px-3 md:flex">
        <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <Input
          aria-label="Buscar"
          placeholder="Buscar estudante, turma ou indicador"
          className="h-10 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
        />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Button type="button" variant="ghost" size="icon" aria-label="Notificações">
          <Bell className="size-5" />
        </Button>
        {user ? (
          <div className="hidden min-w-0 text-right sm:block">
            <p className="truncate text-sm font-medium text-zinc-950">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{roleLabels[user.role]}</p>
          </div>
        ) : null}
        <Button type="button" variant="outline" size="icon" aria-label="Sair" onClick={() => void signOut()}>
          <LogOut className="size-4" />
        </Button>
      </div>
    </header>
  );
}
