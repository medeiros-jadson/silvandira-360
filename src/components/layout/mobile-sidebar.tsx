"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/layout/sidebar";
import type { UserProfile } from "@/types/auth";
import type { NavigationItem } from "@/types/navigation";

type MobileSidebarProps = {
  open: boolean;
  items: NavigationItem[];
  user: UserProfile;
  onOpenChange: (open: boolean) => void;
};

export function MobileSidebar({ open, items, user, onOpenChange }: MobileSidebarProps) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Fechar menu"
        className="absolute inset-0 bg-zinc-950/40"
        onClick={() => onOpenChange(false)}
      />
      <div className="relative h-full w-80 max-w-[86vw] bg-white shadow-2xl">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Fechar menu"
          className="absolute right-3 top-3 z-10"
          onClick={() => onOpenChange(false)}
        >
          <X className="size-4" />
        </Button>
        <Sidebar items={items} user={user} className="w-full border-r-0" onNavigate={() => onOpenChange(false)} />
      </div>
    </div>
  );
}
