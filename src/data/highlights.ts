import type { HighlightCategory, HighlightPost } from "@/types/highlights";

export const highlightCategories: HighlightCategory[] = [
  "Alunos destaque",
  "Medalhistas",
  "Frequência 100%",
  "Projetos escolares",
  "Servidores destaque",
  "Boas práticas"
];

export const highlightPosts: HighlightPost[] = [
  { id: "h-1", category: "Alunos destaque", title: "Leitora do mês", description: "Reconhecimento pelo avanço em leitura e produção textual.", person: "Ana Clara Silva", date: "2026-06-12", photoUrl: "/silvandira-mark.svg", certificateUrl: "#" },
  { id: "h-2", category: "Medalhistas", title: "Medalha em Matemática", description: "Destaque na olimpíada municipal de matemática.", person: "Gabriela Nunes", date: "2026-06-02", photoUrl: "/silvandira-mark.svg", certificateUrl: "#" },
  { id: "h-3", category: "Frequência 100%", title: "Presença exemplar", description: "Estudante manteve presença integral no mês.", person: "Bruno Alves", date: "2026-05-30", photoUrl: "/silvandira-mark.svg" },
  { id: "h-4", category: "Projetos escolares", title: "Horta pedagógica", description: "Projeto interdisciplinar de sustentabilidade.", person: "Turma 8A", date: "2026-05-18", photoUrl: "/silvandira-mark.svg" },
  { id: "h-5", category: "Servidores destaque", title: "Atendimento humanizado", description: "Reconhecimento pela qualidade no atendimento às famílias.", person: "Secretaria Escolar", date: "2026-04-27", photoUrl: "/silvandira-mark.svg", certificateUrl: "#" },
  { id: "h-6", category: "Boas práticas", title: "Rotina de feedback", description: "Prática docente com devolutivas rápidas e acompanhamento individual.", person: "Professor Silvandira", date: "2026-04-14", photoUrl: "/silvandira-mark.svg" }
];
