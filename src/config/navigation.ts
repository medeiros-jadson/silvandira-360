import type { NavigationItem } from "@/types/navigation";

const allRoles = ["administrador", "direcao", "coordenacao", "professor", "secretaria", "responsavel", "estudante"] as const;
const allOperationalRoles = ["administrador", "direcao", "coordenacao", "professor", "secretaria"] as const;
const leadershipRoles = ["administrador", "direcao", "coordenacao"] as const;

export const navigationItems: NavigationItem[] = [
  {
    id: "dashboard",
    title: "Dashboard Executivo",
    href: "/dashboard",
    icon: "LayoutDashboard",
    description: "Indicadores de gestão e visão consolidada.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor", "secretaria"]
  },
  {
    id: "perfil-360",
    title: "Perfil 360º do Estudante",
    href: "/perfil-360",
    icon: "UserRoundSearch",
    description: "Acompanhamento integral da trajetória estudantil.",
    allowedRoles: [...allRoles]
  },
  {
    id: "aprendizagem-360",
    title: "Aprendizagem 360º",
    href: "/aprendizagem-360",
    icon: "BookOpenCheck",
    description: "Evolução pedagógica, habilidades e intervenções.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor", "estudante"]
  },
  {
    id: "observatorio-aprendizagem",
    title: "Observatório da Aprendizagem",
    href: "/observatorio-aprendizagem",
    icon: "Telescope",
    description: "Evolução por bimestre, turma, área, estudante, ENEM, SAEB e simulados.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor"]
  },
  {
    id: "aee-educacao-inclusiva",
    title: "AEE e Educação Inclusiva",
    href: "/aee-educacao-inclusiva",
    icon: "Accessibility",
    description: "Planos individuais, atendimentos e evolução inclusiva.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor", "secretaria"]
  },
  {
    id: "radar-escolar",
    title: "Radar Escolar",
    href: "/radar-escolar",
    icon: "Radar",
    description: "Frequência, riscos, busca ativa e alertas.",
    allowedRoles: [...allOperationalRoles]
  },
  {
    id: "busca-ativa",
    title: "Busca Ativa",
    href: "/busca-ativa",
    icon: "MapPinned",
    description: "Acompanhamento de estudantes com risco de abandono.",
    allowedRoles: [...allOperationalRoles]
  },
  {
    id: "central-contatos",
    title: "Central de Contatos",
    href: "/central-contatos",
    icon: "ContactRound",
    description: "Responsáveis, canais e histórico de comunicação.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor", "secretaria", "responsavel"]
  },
  {
    id: "painel-diretora",
    title: "Painel da Diretora",
    href: "/painel-diretora",
    icon: "ShieldAlert",
    description: "Indicadores críticos, metas e alertas da gestão.",
    allowedRoles: ["administrador", "direcao"]
  },
  {
    id: "calendario-inteligente",
    title: "Calendário Inteligente",
    href: "/calendario-inteligente",
    icon: "CalendarDays",
    description: "Eventos, prazos, reuniões e rotinas escolares.",
    allowedRoles: [...allRoles]
  },
  {
    id: "assistente-silva-ia",
    title: "Assistente Silva IA",
    href: "/assistente-silva-ia",
    icon: "Sparkles",
    description: "Assistência inteligente para decisões escolares.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor", "secretaria", "estudante"]
  },
  {
    id: "portal-familia",
    title: "Portal da Família",
    href: "/portal-familia",
    icon: "Home",
    description: "Atendimento familiar, comunicados e acompanhamento.",
    allowedRoles: ["administrador", "direcao", "secretaria", "responsavel"]
  },
  {
    id: "portal-professor",
    title: "Portal do Professor",
    href: "/portal-professor",
    icon: "Presentation",
    description: "Registros docentes, turmas e planejamento.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor"]
  },
  {
    id: "gestao-servidores",
    title: "Gestão de Servidores",
    href: "/gestao-servidores",
    icon: "BriefcaseBusiness",
    description: "Acompanhamento funcional, horários, faltas e afastamentos.",
    allowedRoles: ["administrador", "direcao", "secretaria"]
  },
  {
    id: "central-ocorrencias",
    title: "Central de Ocorrências",
    href: "/central-ocorrencias",
    icon: "AlertTriangle",
    description: "Registro, encaminhamento e relatórios de ocorrências.",
    allowedRoles: [...allOperationalRoles]
  },
  {
    id: "mural-destaques",
    title: "Mural de Destaques",
    href: "/mural-destaques",
    icon: "Megaphone",
    description: "Reconhecimentos, campanhas e avisos internos.",
    allowedRoles: [...allRoles]
  },
  {
    id: "memoria-silvandira",
    title: "Memória Silvandira",
    href: "/memoria-silvandira",
    icon: "Archive",
    description: "Histórico institucional e acervo da escola.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor", "secretaria", "estudante"]
  },
  {
    id: "central-documentos",
    title: "Central de Documentos",
    href: "/central-documentos",
    icon: "LibraryBig",
    description: "Biblioteca institucional com pesquisa avançada.",
    allowedRoles: [...allRoles]
  },
  {
    id: "estudio-comunicacao",
    title: "Estúdio de Comunicação",
    href: "/estudio-comunicacao",
    icon: "Send",
    description: "Campanhas, comunicados e peças de comunicação.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "secretaria"]
  },
  {
    id: "estudio-relatorios",
    title: "Estúdio de Relatórios",
    href: "/estudio-relatorios",
    icon: "FileText",
    description: "Gerador inteligente de relatórios em PDF.",
    allowedRoles: [...allOperationalRoles]
  },
  {
    id: "central-infraestrutura",
    title: "Central de Infraestrutura",
    href: "/central-infraestrutura",
    icon: "Wrench",
    description: "Ambientes, chamados e recursos escolares.",
    allowedRoles: ["administrador", "direcao", "secretaria"]
  },
  {
    id: "central-intervencao-pedagogica",
    title: "Central de Intervenção Pedagógica",
    href: "/central-intervencao-pedagogica",
    icon: "ClipboardCheck",
    description: "Ações pedagógicas do diagnóstico ao resultado.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "professor"]
  },
  {
    id: "central-metas",
    title: "Central de Metas",
    href: "/central-metas",
    icon: "Target",
    description: "Metas escolares e progresso em tempo real.",
    allowedRoles: [...leadershipRoles]
  },
  {
    id: "tv-digital-silvandira",
    title: "TV Digital Silvandira",
    href: "/tv-digital-silvandira",
    icon: "Monitor",
    description: "Painel de exibição para TVs da escola.",
    allowedRoles: ["administrador", "direcao", "coordenacao", "secretaria"]
  },
  {
    id: "aplicativo-mobile-pwa",
    title: "Aplicativo Mobile PWA",
    href: "/aplicativo-mobile-pwa",
    icon: "Smartphone",
    description: "Instalação, notificações, offline parcial e atalhos.",
    allowedRoles: [...allRoles]
  },
  {
    id: "bi-educacional",
    title: "BI Educacional",
    href: "/bi-educacional",
    icon: "ChartNoAxesCombined",
    description: "Análises avançadas e cruzamentos de dados.",
    allowedRoles: [...leadershipRoles]
  },
  {
    id: "configuracoes",
    title: "Configurações",
    href: "/configuracoes",
    icon: "Settings",
    description: "Perfis, permissões, integrações e parâmetros.",
    allowedRoles: ["administrador"]
  }
];
