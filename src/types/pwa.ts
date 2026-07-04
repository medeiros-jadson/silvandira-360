export type PwaCapability = {
  title: string;
  description: string;
  status: "Ativo" | "Preparado" | "Configurar";
};

export type PwaShortcut = {
  name: string;
  url: string;
  description: string;
};
