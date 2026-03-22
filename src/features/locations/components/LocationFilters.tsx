import { useQueryStates, parseAsString, parseAsInteger } from "nuqs";
import { Input } from "@/design-system/atoms/Input";
import { Button } from "@/design-system/atoms/Button";
import type { LocationFilters } from "../schemas/location.schema";

interface LocationFiltersProps {
  onChange: (filters: LocationFilters) => void;
}

export function LocationFiltersPanel({ onChange }: LocationFiltersProps) {
  const [filters, setFilters] = useQueryStates({
    name: parseAsString.withDefault(""),
    type: parseAsString.withDefault(""),
    dimension: parseAsString.withDefault(""),
    page: parseAsInteger.withDefault(1),
  });

  function handleChange(key: string, value: string) {
    const updated = { ...filters, [key]: value, page: 1 };
    void setFilters(updated);
    onChange({
      name: updated.name || undefined,
      type: updated.type || undefined,
      dimension: updated.dimension || undefined,
      page: 1,
    });
  }

  function handleReset() {
    void setFilters({ name: "", type: "", dimension: "", page: 1 });
    onChange({});
  }

  const hasActiveFilters = filters.name || filters.type || filters.dimension;

  return (
    <aside
      aria-label="Location filters"
      className="bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-xl p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display tracking-wider text-[rgb(var(--color-text-primary))] text-lg">FILTERS</h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleReset}>Clear all</Button>
        )}
      </div>

      <Input
        label="Name"
        placeholder="Search location..."
        value={filters.name}
        onChange={(e) => handleChange("name", e.target.value)}
        icon={<SearchIcon />}
      />
      <Input
        label="Type"
        placeholder="e.g. Planet, Microverse..."
        value={filters.type}
        onChange={(e) => handleChange("type", e.target.value)}
      />
      <Input
        label="Dimension"
        placeholder="e.g. Dimension C-137..."
        value={filters.dimension}
        onChange={(e) => handleChange("dimension", e.target.value)}
      />
    </aside>
  );
}

function SearchIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

export function useLocationFilters() {
  const [filters, setFilters] = useQueryStates({
    name: parseAsString.withDefault(""),
    type: parseAsString.withDefault(""),
    dimension: parseAsString.withDefault(""),
    page: parseAsInteger.withDefault(1),
  });

  const parsed: LocationFilters = {
    name: filters.name || undefined,
    type: filters.type || undefined,
    dimension: filters.dimension || undefined,
    page: filters.page,
  };

  function setPage(page: number) {
    void setFilters((prev) => ({ ...prev, page }));
  }

  return { filters: parsed, setFilters, setPage };
}
