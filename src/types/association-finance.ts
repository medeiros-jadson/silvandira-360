export type FinanceKind = "Receita" | "Despesa";

export type FinanceEntry = {
  id: string;
  kind: FinanceKind;
  description: string;
  category: string;
  amount: number;
  date: string;
  document: string;
};

export type FinanceChartPoint = {
  month: string;
  receita: number;
  despesa: number;
};
