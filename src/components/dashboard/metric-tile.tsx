import { cn } from "@/lib/utils";

type MetricTileProps = {
  title: string;
  state: string;
  value: string;
  tone: string;
};

export function MetricTile({ title, state, value, tone }: MetricTileProps) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <span className={cn("size-3 rounded-full", tone)} aria-hidden="true" />
        <p className="text-2xl font-semibold tracking-normal text-zinc-950">{value}</p>
      </div>
      <div className="mt-5">
        <p className="text-sm font-semibold text-zinc-950">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{state}</p>
      </div>
    </div>
  );
}
