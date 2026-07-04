"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { navigationItems } from "@/config/navigation";
import { getNavigationForRole } from "@/lib/permissions";
import { useAuth } from "@/hooks/use-auth";

type AppShellProps = {
  children: React.ReactNode;
};

function LoadingShell() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-sm rounded-lg border bg-white p-6 text-center shadow-soft">
        <p className="text-sm font-medium text-zinc-950">Silvandira 360º</p>
        <p className="mt-1 text-sm text-muted-foreground">Carregando ambiente seguro</p>
      </div>
    </div>
  );
}

export function AppShell({ children }: AppShellProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const allowedItems = useMemo(() => (user ? getNavigationForRole(user.role) : []), [user]);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, router, user]);

  useEffect(() => {
    if (!user || allowedItems.length === 0) {
      return;
    }

    const currentModule = navigationItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
    const canViewCurrentModule = currentModule ? allowedItems.some((item) => item.id === currentModule.id) : true;

    if (!canViewCurrentModule) {
      router.replace(allowedItems[0].href);
    }
  }, [allowedItems, pathname, router, user]);

  if (loading || !user) {
    return <LoadingShell />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar items={allowedItems} user={user} className="fixed inset-y-0 left-0 z-40 hidden lg:flex" />
      <MobileSidebar open={mobileSidebarOpen} items={allowedItems} user={user} onOpenChange={setMobileSidebarOpen} />

      <div className="min-h-screen lg:pl-72">
        <Topbar onOpenSidebar={() => setMobileSidebarOpen(true)} />
        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
