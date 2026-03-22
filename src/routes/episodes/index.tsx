import { createFileRoute } from "@tanstack/react-router";
import { EpisodeGrid } from "@/features/episodes/components/EpisodeGrid";
import { EpisodeFiltersPanel, useEpisodeFilters } from "@/features/episodes/components/EpisodeFilters";

export const Route = createFileRoute("/episodes/")({
  component: EpisodesPage,
});

function EpisodesPage() {
  const { filters, setPage } = useEpisodeFilters();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8">
        <h1 className="font-display text-4xl sm:text-5xl tracking-widest text-[rgb(var(--color-text-primary))]">
          EPISODES
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))] mt-2 text-sm">
          All 51 episodes from 5 seasons of interdimensional chaos
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <div className="lg:sticky lg:top-24">
            <EpisodeFiltersPanel onChange={() => void 0} />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <EpisodeGrid filters={filters} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}
