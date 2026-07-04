export type HighlightCategory =
  | "Alunos destaque"
  | "Medalhistas"
  | "Frequência 100%"
  | "Projetos escolares"
  | "Servidores destaque"
  | "Boas práticas";

export type HighlightPost = {
  id: string;
  category: HighlightCategory;
  title: string;
  description: string;
  person: string;
  date: string;
  photoUrl: string;
  certificateUrl?: string;
};
