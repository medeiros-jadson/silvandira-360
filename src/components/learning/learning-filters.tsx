"use client";

import { Filter, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { defaultLearningFilters, getTurmasForLearningSerie, learningFilterOptions } from "@/data/learning";
import { cn } from "@/lib/utils";
import type { LearningFilters } from "@/types/learning";

type LearningFiltersBarProps = {
  filters: LearningFilters;
  onChange: (filters: LearningFilters) => void;
};

type FilterSelectProps = {
  id: keyof LearningFilters;
  label: string;
  value: string;
  options: string[];
  includeAll?: boolean;
  onChange: (value: string) => void;
};

function FilterSelect({ id, label, value, options, includeAll = true, onChange }: FilterSelectProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "h-10 w-full rounded-md border border-input bg-white px-3 text-sm shadow-sm outline-none transition-colors",
          "focus-visible:ring-2 focus-visible:ring-ring"
        )}
      >
        {includeAll ? <option value="todos">Todos</option> : null}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export function LearningFiltersBar({ filters, onChange }: LearningFiltersBarProps) {
  const turmaOptions = getTurmasForLearningSerie(filters.serie);

  function updateFilter(key: keyof LearningFilters, value: string) {
    const nextFilters = {
      ...filters,
      [key]: value
    };

    if (key === "serie" && value !== "todos" && !getTurmasForLearningSerie(value).includes(nextFilters.turma)) {
      nextFilters.turma = "todos";
    }

    onChange(nextFilters);
  }

  return (
    <section className="rounded-lg border bg-white p-4 shadow-soft">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-md bg-secondary">
            <Filter className="size-4 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-zinc-950">Filtros pedagógicos</h2>
            <p className="text-xs text-muted-foreground">Ano letivo, série, turma e área</p>
          </div>
        </div>
        <Button type="button" variant="outline" size="sm" onClick={() => onChange(defaultLearningFilters)}>
          <RotateCcw className="size-4" />
          Limpar
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <FilterSelect
          id="anoLetivo"
          label="Ano letivo"
          value={filters.anoLetivo}
          options={learningFilterOptions.anosLetivos}
          includeAll={false}
          onChange={(value) => updateFilter("anoLetivo", value)}
        />
        <FilterSelect
          id="serie"
          label="Série"
          value={filters.serie}
          options={learningFilterOptions.series}
          onChange={(value) => updateFilter("serie", value)}
        />
        <FilterSelect
          id="turma"
          label="Turma"
          value={filters.turma}
          options={turmaOptions}
          onChange={(value) => updateFilter("turma", value)}
        />
        <FilterSelect
          id="area"
          label="Área"
          value={filters.area}
          options={learningFilterOptions.areas}
          onChange={(value) => updateFilter("area", value)}
        />
      </div>
    </section>
  );
}
