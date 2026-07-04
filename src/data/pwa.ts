import type { PwaCapability, PwaShortcut } from "@/types/pwa";

export const pwaCapabilities: PwaCapability[] = [
  { title: "Aplicativo instalável", description: "Manifest configurado para instalação no celular e computador.", status: "Ativo" },
  { title: "Notificações", description: "Permissão preparada para avisos de comunicados, frequência e alertas.", status: "Preparado" },
  { title: "Offline parcial", description: "Service worker mantém páginas essenciais em cache.", status: "Ativo" },
  { title: "Atalhos rápidos", description: "Dashboard, Família, Professor e Assistente Silva IA no menu do app.", status: "Ativo" }
];

export const pwaShortcuts: PwaShortcut[] = [
  { name: "Dashboard", url: "/dashboard", description: "Indicadores executivos" },
  { name: "Portal da Família", url: "/portal-familia", description: "Notas, frequência e comunicados" },
  { name: "Portal do Professor", url: "/portal-professor", description: "Turmas, registros e relatórios" },
  { name: "Silva IA", url: "/assistente-silva-ia", description: "Assistente virtual" }
];
