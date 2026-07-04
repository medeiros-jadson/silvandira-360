import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getLearningLevelLabel } from "@/data/learning";
import { cn } from "@/lib/utils";
import type { LearningLevel, LearningMetric } from "@/types/learning";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const levelStyles: Record<LearningLevel, { icon: string; line: string; badge: string }> = {
  verde: {
    icon: "bg-emerald-50 text-emerald-700",
    line: "bg-emerald-500",
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700"
  },
  amarelo: {
    icon: "bg-amber-50 text-amber-700",
    line: "bg-amber-400",
    badge: "border-amber-200 bg-amber-50 text-amber-800"
  },
  vermelho: {
    icon: "bg-rose-50 text-rose-700",
    line: "bg-rose-500",
    badge: "border-rose-200 bg-rose-50 text-rose-700"
  }
};

type LearningMetricCardProps = {
  metric: LearningMetric;
};

export function LearningMetricCard({ metric }: LearningMetricCardProps) {
  const Icon = iconLibrary[metric.icon] ?? iconLibrary.Circle;
  const level = levelStyles[metric.level];

  return (
    <Card className="overflow-hidden bg-white">
      <div className={cn("h-1 w-full", level.line)} />
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-md", level.icon)}>
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <Badge variant="outline" className={cn("shrink-0", level.badge)}>
            {getLearningLevelLabel(metric.level)}
          </Badge>
        </div>
        <div className="mt-5">
          <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-normal text-zinc-950">{metric.value}</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
