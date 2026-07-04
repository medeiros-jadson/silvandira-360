export type AssetCategory = "Ar-condicionados" | "Computadores" | "Smart TVs" | "Laboratórios" | "Mobiliário";

export type ConservationState = "Ótimo" | "Bom" | "Regular" | "Crítico";

export type InfrastructureAsset = {
  id: string;
  category: AssetCategory;
  patrimonyNumber: string;
  location: string;
  conservationState: ConservationState;
  lastMaintenance: string;
  responsible: string;
  nextMaintenance: string;
};
