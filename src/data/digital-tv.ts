import type { TvQueueItem, TvSlide } from "@/types/digital-tv";

export const tvSlides: TvSlide[] = [
  {
    id: "tv-comunicado",
    type: "Comunicado",
    title: "Reunião de responsáveis",
    subtitle: "Quinta-feira, 19h, auditório principal",
    highlight: "Família e escola juntas",
    date: "2026-06-20",
    tone: "teal"
  },
  {
    id: "tv-evento",
    type: "Evento",
    title: "Feira de Ciências",
    subtitle: "Apresentações das turmas do 8º e 9º ano",
    highlight: "Projetos em exposição",
    date: "2026-06-24",
    tone: "sky"
  },
  {
    id: "tv-medalhistas",
    type: "Medalhista",
    title: "Olimpíada de Matemática",
    subtitle: "Estudantes classificados para a próxima fase",
    highlight: "Parabéns, medalhistas",
    date: "2026-06-17",
    tone: "amber"
  },
  {
    id: "tv-destaque",
    type: "Destaque",
    title: "Frequência 100%",
    subtitle: "Turmas com presença integral na semana",
    highlight: "6º A e 8º B",
    date: "2026-06-17",
    tone: "indigo"
  },
  {
    id: "tv-fotos",
    type: "Foto",
    title: "Memória da semana",
    subtitle: "Registros dos projetos, visitas e apresentações",
    highlight: "Galeria Silvandira",
    date: "2026-06-17",
    tone: "rose"
  }
];

export const tvQueue: TvQueueItem[] = [
  { label: "Comunicados", time: "Agora", status: "No ar" },
  { label: "Eventos", time: "10:15", status: "Na fila" },
  { label: "Destaques", time: "10:30", status: "Agendado" },
  { label: "Calendário", time: "10:45", status: "Agendado" },
  { label: "Fotos", time: "11:00", status: "Agendado" }
];
