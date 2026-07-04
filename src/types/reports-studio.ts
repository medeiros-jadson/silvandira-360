export type ReportTemplateId =
  | "conselho-classe"
  | "pre-conselho"
  | "busca-ativa"
  | "aprendizagem"
  | "frequencia"
  | "ocorrencias"
  | "aee";

export type ReportTemplate = {
  id: ReportTemplateId;
  title: string;
  description: string;
  sections: string[];
  indicators: string[];
  owner: string;
};

export type ReportMetric = {
  label: string;
  value: string;
  detail: string;
};

export type ReportPreviewSection = {
  title: string;
  content: string;
};
