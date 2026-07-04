import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ExecutiveMetric, MetricTone } from "@/types/dashboard";

const iconLibrary = Icons as unknown as Record<string, LucideIcon>;

const toneStyles: Record<MetricTone, { icon: string; line: string; badge: string }> = {
  teal: {
    icon: "bg-primary/10 text-primary",
    line: "bg-primary",
    badge: "border-primary/20 bg-primary/10 text-primary"
  },
  sky: {
    icon: "bg-sky-50 text-sky-700",
    line: "bg-sky-500",
    badge: "border-sky-200 bg-sky-50 text-sky-700"
  },
  rose: {
    icon: "bg-rose-50 text-rose-700",
    line: "bg-rose-500",
    badge: "border-rose-200 bg-rose-50 text-rose-700"
  },
  amber: {
    icon: "bg-amber-50 text-amber-700",
    line: "bg-amber-400",
    badge: "border-amber-200 bg-amber-50 text-amber-800"
  },
  indigo: {
    icon: "bg-indigo-50 text-indigo-700",
    line: "bg-indigo-500",
    badge: "border-indigo-200 bg-indigo-50 text-indigo-700"
  },
  zinc: {
    icon: "bg-zinc-100 text-zinc-700",
    line: "bg-zinc-500",
    badge: "border-zinc-200 bg-zinc-50 text-zinc-700"
  }
};

type ExecutiveMetricCardProps = {
  metric: ExecutiveMetric;
};

export function ExecutiveMetricCard({ metric }: ExecutiveMetricCardProps) {
  const Icon = iconLibrary[metric.icon] ?? iconLibrary.Circle;
  const tone = toneStyles[metric.tone];

  return (
    <Card className="overflow-hidden bg-white">
      <div className={cn("h-1 w-full", tone.line)} />
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-md", tone.icon)}>
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <Badge variant="outline" className={cn("shrink-0", tone.badge)}>
            {metric.trend}
          </Badge>
        </div>
        <div className="mt-5">
          <p className="text-sm font-medium text-muted-foreground">{metric.title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-normal text-zinc-950">{metric.value}</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{metric.detail}</p>
        </div>
      </CardContent>
    </Card>
  );
}
