import type { Role } from "@/types/auth";

export type ModuleId =
  | "dashboard"
  | "perfil-360"
  | "aprendizagem-360"
  | "observatorio-aprendizagem"
  | "aee-educacao-inclusiva"
  | "radar-escolar"
  | "busca-ativa"
  | "central-contatos"
  | "painel-diretora"
  | "calendario-inteligente"
  | "assistente-silva-ia"
  | "portal-familia"
  | "portal-professor"
  | "gestao-servidores"
  | "central-ocorrencias"
  | "mural-destaques"
  | "memoria-silvandira"
  | "central-documentos"
  | "estudio-comunicacao"
  | "estudio-relatorios"
  | "central-infraestrutura"
  | "central-intervencao-pedagogica"
  | "central-metas"
  | "tv-digital-silvandira"
  | "aplicativo-mobile-pwa"
  | "bi-educacional"
  | "configuracoes";

export type NavigationItem = {
  id: ModuleId;
  title: string;
  href: string;
  icon: string;
  description: string;
  allowedRoles: Role[];
};
