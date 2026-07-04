"use client";

import { useState } from "react";
import { Bell, Download, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pwaCapabilities, pwaShortcuts } from "@/data/pwa";

export function PwaInstallCenter() {
  const [notificationStatus, setNotificationStatus] = useState(
    typeof Notification === "undefined" ? "Não suportado" : Notification.permission
  );

  async function requestNotifications() {
    if (typeof Notification === "undefined") {
      setNotificationStatus("Não suportado");
      return;
    }

    const permission = await Notification.requestPermission();
    setNotificationStatus(permission);
  }

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Prompt 39</Badge>
              <span className="flex items-center gap-2 text-sm font-medium text-primary">
                <Smartphone className="size-4" />
                Aplicativo Mobile PWA
              </span>
            </div>
            <h2 className="text-2xl font-semibold tracking-normal text-zinc-950 sm:text-3xl">
              Sistema instalável com notificações, acesso offline parcial e atalhos rápidos.
            </h2>
          </div>
          <Button type="button" onClick={requestNotifications}>
            <Bell className="size-4" />
            Ativar notificações
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {pwaCapabilities.map((capability) => (
          <Card key={capability.title} className="bg-white">
            <CardContent className="p-4">
              <Badge variant="outline">{capability.status}</Badge>
              <p className="mt-4 text-sm font-semibold text-zinc-950">{capability.title}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{capability.description}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Status do aplicativo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg border bg-zinc-50 p-4">
              <p className="text-sm text-muted-foreground">Permissão de notificações</p>
              <p className="mt-2 text-2xl font-semibold text-zinc-950">{notificationStatus}</p>
            </div>
            <div className="rounded-lg border bg-zinc-50 p-4">
              <p className="text-sm text-muted-foreground">Instalação</p>
              <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-zinc-950">
                <Download className="size-4 text-primary" />
                Disponível pelo navegador
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Atalhos rápidos</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            {pwaShortcuts.map((shortcut) => (
              <div key={shortcut.url} className="rounded-lg border bg-zinc-50 p-4">
                <p className="text-sm font-semibold text-zinc-950">{shortcut.name}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{shortcut.description}</p>
                <p className="mt-3 text-xs text-muted-foreground">{shortcut.url}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
