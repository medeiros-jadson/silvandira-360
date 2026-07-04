import type { FinanceChartPoint, FinanceEntry } from "@/types/association-finance";

export const financeEntries: FinanceEntry[] = [
  { id: "fin-1", kind: "Receita", description: "Repasse associação", category: "Repasse", amount: 12500, date: "2026-06-01", document: "comprovante-repasse.pdf" },
  { id: "fin-2", kind: "Despesa", description: "Materiais de laboratório", category: "Pedagógico", amount: 3280, date: "2026-06-05", document: "nota-laboratorio.pdf" },
  { id: "fin-3", kind: "Despesa", description: "Manutenção de ar-condicionados", category: "Infraestrutura", amount: 2140, date: "2026-06-08", document: "nota-manutencao.pdf" },
  { id: "fin-4", kind: "Receita", description: "Doação para projetos", category: "Projetos", amount: 4200, date: "2026-06-12", document: "termo-doacao.pdf" }
];

export const financeChart: FinanceChartPoint[] = [
  { month: "Mar", receita: 9800, despesa: 7200 },
  { month: "Abr", receita: 10400, despesa: 8100 },
  { month: "Mai", receita: 11800, despesa: 9600 },
  { month: "Jun", receita: 16700, despesa: 5420 }
];
