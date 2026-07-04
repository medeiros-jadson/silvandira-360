"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { roleLabels, roleTone } from "@/config/roles";
import { cn } from "@/lib/utils";
import type { UserProfile } from "@/types/auth";
import type { NavigationItem } from "@/types/navigation";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

type SidebarProps = {
  items: NavigationItem[];
  user: UserProfile;
  className?: string;
  onNavigate?: () => void;
};

export function Sidebar({ items, user, className, onNavigate }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className={cn("flex h-full w-72 flex-col border-r bg-white", className)}>
      <div className="flex h-20 items-center gap-3 border-b px-5">
        <Image src="/silvandira-mark.svg" alt="Silvandira 360º" width={42} height={42} priority />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">Silvandira 360º</p>
          <p className="truncate text-xs text-muted-foreground">Gestão Escolar</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {items.map((item) => {
          const Icon = iconLibrary[item.icon] ?? iconLibrary.Circle;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t p-4">
        <div className="flex items-center gap-3 rounded-lg bg-zinc-50 p-3">
          <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-md text-xs font-bold", roleTone[user.role])}>
            {user.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-zinc-900">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{roleLabels[user.role]}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
