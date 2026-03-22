import { useQueryStates, parseAsString, parseAsInteger } from "nuqs";
import { Input } from "@/design-system/atoms/Input";
import { Select } from "@/design-system/atoms/Select";
import { Button } from "@/design-system/atoms/Button";
import type { CharacterFilters } from "../schemas/character.schema";

const STATUS_OPTIONS = [
  { value: "Alive", label: "Alive" },
  { value: "Dead", label: "Dead" },
  { value: "unknown", label: "Unknown" },
];

const GENDER_OPTIONS = [
  { value: "Female", label: "Female" },
  { value: "Male", label: "Male" },
  { value: "Genderless", label: "Genderless" },
  { value: "unknown", label: "Unknown" },
];

interface CharacterFiltersProps {
  onChange: (filters: CharacterFilters) => void;
}

export function CharacterFiltersPanel({ onChange }: CharacterFiltersProps) {
  const [filters, setFilters] = useQueryStates({
    name: parseAsString.withDefault(""),
    status: parseAsString.withDefault(""),
    species: parseAsString.withDefault(""),
    type: parseAsString.withDefault(""),
    gender: parseAsString.withDefault(""),
    page: parseAsInteger.withDefault(1),
  });

  function handleChange(key: string, value: string) {
    const updated = { ...filters, [key]: value, page: 1 };
    void setFilters(updated);
    onChange({
      name: updated.name || undefined,
      status: (updated.status as CharacterFilters["status"]) || undefined,
      species: updated.species || undefined,
      type: updated.type || undefined,
      gender: (updated.gender as CharacterFilters["gender"]) || undefined,
      page: 1,
    });
  }

  function handleReset() {
    void setFilters({ name: "", status: "", species: "", type: "", gender: "", page: 1 });
    onChange({});
  }

  const hasActiveFilters =
    filters.name || filters.status || filters.species || filters.type || filters.gender;

  return (
    <aside
      aria-label="Character filters"
      className="bg-[rgb(var(--color-surface))] border border-[rgb(var(--color-border))] rounded-xl p-5 flex flex-col gap-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display tracking-wider text-[rgb(var(--color-text-primary))] text-lg">
          FILTERS
        </h2>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleReset} aria-label="Clear all filters">
            Clear all
          </Button>
        )}
      </div>

      <Input
        label="Name"
        placeholder="Search character..."
        value={filters.name}
        onChange={(e) => handleChange("name", e.target.value)}
        icon={<SearchIcon />}
        aria-label="Filter by name"
      />

      <Select
        label="Status"
        options={STATUS_OPTIONS}
        placeholder="Any status"
        value={filters.status}
        onChange={(e) => handleChange("status", e.target.value)}
        aria-label="Filter by status"
      />

      <Select
        label="Gender"
        options={GENDER_OPTIONS}
        placeholder="Any gender"
        value={filters.gender}
        onChange={(e) => handleChange("gender", e.target.value)}
        aria-label="Filter by gender"
      />

      <Input
        label="Species"
        placeholder="e.g. Human, Alien..."
        value={filters.species}
        onChange={(e) => handleChange("species", e.target.value)}
        aria-label="Filter by species"
      />

      <Input
        label="Type"
        placeholder="e.g. Superhuman..."
        value={filters.type}
        onChange={(e) => handleChange("type", e.target.value)}
        aria-label="Filter by type"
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

export function useCharacterFilters() {
  const [filters, setFilters] = useQueryStates({
    name: parseAsString.withDefault(""),
    status: parseAsString.withDefault(""),
    species: parseAsString.withDefault(""),
    type: parseAsString.withDefault(""),
    gender: parseAsString.withDefault(""),
    page: parseAsInteger.withDefault(1),
  });

  const parsed: CharacterFilters = {
    name: filters.name || undefined,
    status: (filters.status as CharacterFilters["status"]) || undefined,
    species: filters.species || undefined,
    type: filters.type || undefined,
    gender: (filters.gender as CharacterFilters["gender"]) || undefined,
    page: filters.page,
  };

  function setPage(page: number) {
    void setFilters((prev) => ({ ...prev, page }));
  }

  return { filters: parsed, rawFilters: filters, setFilters, setPage };
}
