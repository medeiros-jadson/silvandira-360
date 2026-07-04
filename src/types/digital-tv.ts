export type TvSlideType = "Comunicado" | "Evento" | "Destaque" | "Calendário" | "Medalhista" | "Foto";

export type TvSlide = {
  id: string;
  type: TvSlideType;
  title: string;
  subtitle: string;
  highlight: string;
  date: string;
  tone: "teal" | "amber" | "sky" | "rose" | "indigo";
};

export type TvQueueItem = {
  label: string;
  time: string;
  status: "No ar" | "Na fila" | "Agendado";
};
