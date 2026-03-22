import { ListItemSkeleton } from "@/design-system/atoms/Skeleton";
import { ErrorState, EmptyState } from "@/design-system/molecules/ErrorState";
import { Pagination } from "@/design-system/molecules/Pagination";
import { EpisodeCard } from "./EpisodeCard";
import { useEpisodes } from "../hooks/useEpisodes";
import type { EpisodeFilters } from "../schemas/episode.schema";

interface EpisodeGridProps {
  filters: EpisodeFilters;
  onPageChange: (page: number) => void;
}

export function EpisodeGrid({ filters, onPageChange }: EpisodeGridProps) {
  const { data, isLoading, isError, error, refetch } = useEpisodes(filters);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading episodes">
        {Array.from({ length: 10 }).map((_, i) => <ListItemSkeleton key={i} />)}
      </div>
    );
  }

  if (isError) {
    const message = error instanceof Error ? error.message : "Unknown error";
    if (message.includes("No results")) {
      return <EmptyState title="No episodes found" message="Try different filters or search terms." />;
    }
    return <ErrorState title="Failed to load episodes" message={message} onRetry={() => void refetch()} />;
  }

  if (!data || data.results.length === 0) {
    return <EmptyState title="No episodes found" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-[rgb(var(--color-text-muted))] font-mono" aria-live="polite">
        {data.info.count.toLocaleString()} episodes found
      </p>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        role="list"
        aria-label={`${data.results.length} episodes`}
      >
        {data.results.map((episode, i) => (
          <div key={episode.id} role="listitem">
            <EpisodeCard episode={episode} index={i} />
          </div>
        ))}
      </div>
      <Pagination
        currentPage={filters.page ?? 1}
        totalPages={data.info.pages}
        onPageChange={onPageChange}
      />
    </div>
  );
}
