import { createFileRoute } from "@tanstack/react-router";
import { CharacterGrid } from "@/features/characters/components/CharacterGrid";
import { CharacterFiltersPanel, useCharacterFilters } from "@/features/characters/components/CharacterFilters";

export const Route = createFileRoute("/characters/")({
  component: CharactersPage,
});

function CharactersPage() {
  const { filters, setPage } = useCharacterFilters();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page header */}
      <header className="mb-8">
        <h1 className="font-display text-4xl sm:text-5xl tracking-widest text-[rgb(var(--color-text-primary))]">
          CHARACTERS
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))] mt-2 text-sm">
          Browse every being across the Rick & Morty multiverse
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar filters */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="lg:sticky lg:top-24">
            <CharacterFiltersPanel onChange={() => void 0} />
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 min-w-0">
          <CharacterGrid filters={filters} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}
