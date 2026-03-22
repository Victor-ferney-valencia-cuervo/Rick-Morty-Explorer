import { useQueryStates, parseAsString, parseAsInteger } from "nuqs";
import { Input } from "@/design-system/atoms/Input";
import { Button } from "@/design-system/atoms/Button";
import type { EpisodeFilters } from "../schemas/episode.schema";

export function EpisodeFiltersPanel({ onChange }: { onChange: (filters: EpisodeFilters) => void }) {
  const [filters, setFilters] = useQueryStates({
    name: parseAsString.withDefault(""),
    episode: parseAsString.withDefault(""),
    page: parseAsInteger.withDefault(1),
  });

  function handleChange(key: string, value: string) {
    const updated = { ...filters, [key]: value, page: 1 };
    void setFilters(updated);
    onChange({
      name: updated.name || undefined,
      episode: updated.episode || undefined,
      page: 1,
    });
  }

  function handleReset() {
    void setFilters({ name: "", episode: "", page: 1 });
    onChange({});
  }

  const hasActiveFilters = filters.name || filters.episode;

  return (
    <aside
      aria-label="Episode filters"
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
        placeholder="Search episode..."
        value={filters.name}
        onChange={(e) => handleChange("name", e.target.value)}
        icon={<SearchIcon />}
      />
      <Input
        label="Episode code"
        placeholder="e.g. S01E01"
        value={filters.episode}
        onChange={(e) => handleChange("episode", e.target.value.toUpperCase())}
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

export function useEpisodeFilters() {
  const [filters, setFilters] = useQueryStates({
    name: parseAsString.withDefault(""),
    episode: parseAsString.withDefault(""),
    page: parseAsInteger.withDefault(1),
  });

  const parsed: EpisodeFilters = {
    name: filters.name || undefined,
    episode: filters.episode || undefined,
    page: filters.page,
  };

  function setPage(page: number) {
    void setFilters((prev) => ({ ...prev, page }));
  }

  return { filters: parsed, setFilters, setPage };
}
