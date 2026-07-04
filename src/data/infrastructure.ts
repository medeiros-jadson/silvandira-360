import type { AssetCategory, InfrastructureAsset } from "@/types/infrastructure";

export const assetCategories: AssetCategory[] = ["Ar-condicionados", "Computadores", "Smart TVs", "Laboratórios", "Mobiliário"];

export const infrastructureAssets: InfrastructureAsset[] = [
  { id: "asset-1", category: "Ar-condicionados", patrimonyNumber: "PAT-AC-001", location: "Sala 7A", conservationState: "Bom", lastMaintenance: "2026-04-12", responsible: "Secretaria", nextMaintenance: "2026-07-12" },
  { id: "asset-2", category: "Computadores", patrimonyNumber: "PAT-PC-014", location: "Laboratório 1", conservationState: "Regular", lastMaintenance: "2026-03-02", responsible: "TI Escolar", nextMaintenance: "2026-06-25" },
  { id: "asset-3", category: "Smart TVs", patrimonyNumber: "PAT-TV-008", location: "Sala 8B", conservationState: "Ótimo", lastMaintenance: "2026-05-20", responsible: "Coordenação", nextMaintenance: "2026-09-20" },
  { id: "asset-4", category: "Laboratórios", patrimonyNumber: "PAT-LAB-002", location: "Laboratório de Ciências", conservationState: "Crítico", lastMaintenance: "2026-01-15", responsible: "Direção", nextMaintenance: "2026-06-18" },
  { id: "asset-5", category: "Mobiliário", patrimonyNumber: "PAT-MOB-121", location: "Biblioteca", conservationState: "Bom", lastMaintenance: "2026-02-27", responsible: "Secretaria", nextMaintenance: "2026-08-27" },
  { id: "asset-6", category: "Computadores", patrimonyNumber: "PAT-PC-021", location: "Secretaria", conservationState: "Bom", lastMaintenance: "2026-05-04", responsible: "TI Escolar", nextMaintenance: "2026-08-04" }
];

export function getMaintenanceAlerts() {
  return infrastructureAssets.filter((asset) => asset.conservationState === "Regular" || asset.conservationState === "Crítico");
}
