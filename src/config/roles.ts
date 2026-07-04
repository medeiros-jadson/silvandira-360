import type { Role, UserProfile } from "@/types/auth";

export const roleLabels: Record<Role, string> = {
  administrador: "Administrador",
  direcao: "Direção",
  coordenacao: "Coordenação",
  professor: "Professor",
  secretaria: "Secretaria",
  responsavel: "Responsável",
  estudante: "Estudante"
};

export const roleDescriptions: Record<Role, string> = {
  administrador: "Gestão completa da plataforma, dados e integrações.",
  direcao: "Visão executiva da escola, indicadores e tomada de decisão.",
  coordenacao: "Acompanhamento pedagógico, aprendizagem e alertas.",
  professor: "Rotina docente, turmas, registros e comunicação.",
  secretaria: "Atendimento, cadastros, contatos e fluxo escolar.",
  responsavel: "Acompanhamento familiar, comunicados e calendário.",
  estudante: "Trilha escolar, agenda, mural e aprendizagem."
};

export const roleTone: Record<Role, string> = {
  administrador: "bg-zinc-900 text-white",
  direcao: "bg-teal-700 text-white",
  coordenacao: "bg-sky-600 text-white",
  professor: "bg-indigo-600 text-white",
  secretaria: "bg-amber-500 text-zinc-950",
  responsavel: "bg-rose-500 text-white",
  estudante: "bg-emerald-500 text-zinc-950"
};

export const demoUsers: Record<Role, UserProfile> = {
  administrador: {
    id: "demo-administrador",
    name: "Admin Silvandira",
    email: "admin@silvandira.edu.br",
    role: "administrador"
  },
  direcao: {
    id: "demo-direcao",
    name: "Direção Escolar",
    email: "direcao@silvandira.edu.br",
    role: "direcao"
  },
  coordenacao: {
    id: "demo-coordenacao",
    name: "Coordenação Pedagógica",
    email: "coordenacao@silvandira.edu.br",
    role: "coordenacao"
  },
  professor: {
    id: "demo-professor",
    name: "Professor Silvandira",
    email: "professor@silvandira.edu.br",
    role: "professor"
  },
  secretaria: {
    id: "demo-secretaria",
    name: "Secretaria Escolar",
    email: "secretaria@silvandira.edu.br",
    role: "secretaria"
  },
  responsavel: {
    id: "demo-responsavel",
    name: "Responsável Familiar",
    email: "familia@silvandira.edu.br",
    role: "responsavel"
  },
  estudante: {
    id: "demo-estudante",
    name: "Estudante Silvandira",
    email: "estudante@silvandira.edu.br",
    role: "estudante"
  }
};
