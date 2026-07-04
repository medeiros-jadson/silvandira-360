import type { MemoryCategory, MemoryRecord } from "@/types/memory";

export const memoryCategories: MemoryCategory[] = [
  "Eventos",
  "Projetos",
  "Formaturas",
  "Premiações",
  "Visitas técnicas",
  "Olimpíadas"
];

export const memoryYears = ["2026", "2025", "2024", "2023"];

export const memoryRecords: MemoryRecord[] = [
  { id: "mem-1", year: "2026", category: "Eventos", title: "Feira Cultural Silvandira", description: "Mostra de trabalhos interdisciplinares com participação das famílias.", type: "Foto", date: "2026-05-18", author: "Coordenação" },
  { id: "mem-2", year: "2026", category: "Projetos", title: "Leitura que Transforma", description: "Projeto de leitura orientada com produção de resenhas e mural literário.", type: "Documento", date: "2026-04-10", author: "Linguagens" },
  { id: "mem-3", year: "2026", category: "Olimpíadas", title: "Olimpíada de Matemática", description: "Participação dos estudantes na etapa municipal.", type: "Foto", date: "2026-06-02", author: "Matemática" },
  { id: "mem-4", year: "2025", category: "Formaturas", title: "Formatura 9º Ano", description: "Cerimônia de conclusão com entrega de certificados.", type: "Vídeo", date: "2025-12-12", author: "Direção" },
  { id: "mem-5", year: "2025", category: "Premiações", title: "Prêmio Jovem Cientista", description: "Reconhecimento por projeto de sustentabilidade.", type: "Foto", date: "2025-09-20", author: "Ciências" },
  { id: "mem-6", year: "2024", category: "Visitas técnicas", title: "Visita ao Museu Histórico", description: "Aula de campo sobre patrimônio e memória local.", type: "Documento", date: "2024-08-14", author: "Ciências Humanas" },
  { id: "mem-7", year: "2023", category: "Projetos", title: "Horta Escolar", description: "Implantação de canteiros pedagógicos com estudantes.", type: "Foto", date: "2023-06-05", author: "Equipe escolar" }
];
