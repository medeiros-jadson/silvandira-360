import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KNOWLEDGE_AREAS, type HeatmapCell, type LearningLevel } from "@/types/learning";
import { learningFilterOptions } from "@/data/learning";
import { cn } from "@/lib/utils";

const levelCellStyles: Record<LearningLevel, string> = {
  verde: "border-emerald-200 bg-emerald-50 text-emerald-800",
  amarelo: "border-amber-200 bg-amber-50 text-amber-900",
  vermelho: "border-rose-200 bg-rose-50 text-rose-800"
};

type LearningHeatmapProps = {
  cells: HeatmapCell[];
};

function getCell(cells: HeatmapCell[], serie: string, area: string) {
  return cells.find((cell) => cell.serie === serie && cell.area === area);
}

export function LearningHeatmap({ cells }: LearningHeatmapProps) {
  return (
    <Card className="bg-white">
      <CardHeader className="pb-3">
        <CardTitle>Mapa de Aprendizagem</CardTitle>
        <p className="text-sm text-muted-foreground">Linguagens, Matemática, Ciências Humanas e Ciências da Natureza.</p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="min-w-[720px] space-y-2">
            <div className="grid grid-cols-[92px_repeat(4,minmax(130px,1fr))] gap-2 text-xs font-medium text-muted-foreground">
              <div>Série</div>
              {KNOWLEDGE_AREAS.map((area) => (
                <div key={area}>{area}</div>
              ))}
            </div>
            {learningFilterOptions.series.map((serie) => (
              <div key={serie} className="grid grid-cols-[92px_repeat(4,minmax(130px,1fr))] gap-2">
                <div className="flex h-16 items-center rounded-md border bg-zinc-50 px-3 text-sm font-semibold text-zinc-950">
                  {serie}
                </div>
                {KNOWLEDGE_AREAS.map((area) => {
                  const cell = getCell(cells, serie, area);
                  const value = cell?.average ?? 0;
                  const level = cell?.level ?? "vermelho";

                  return (
                    <div
                      key={`${serie}-${area}`}
                      className={cn("flex h-16 flex-col justify-center rounded-md border px-3", levelCellStyles[level])}
                    >
                      <span className="text-lg font-semibold tracking-normal">
                        {value.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                      </span>
                      <span className="text-xs">média</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
