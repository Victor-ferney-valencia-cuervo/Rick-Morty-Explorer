import { CardSkeleton } from "@/design-system/atoms/Skeleton";
import { ErrorState, EmptyState } from "@/design-system/molecules/ErrorState";
import { Pagination } from "@/design-system/molecules/Pagination";
import { CharacterCard } from "./CharacterCard";
import { useCharacters } from "../hooks/useCharacters";
import type { CharacterFilters } from "../schemas/character.schema";

interface CharacterGridProps {
  filters: CharacterFilters;
  onPageChange: (page: number) => void;
}

export function CharacterGrid({ filters, onPageChange }: CharacterGridProps) {
  const { data, isLoading, isError, error, refetch } = useCharacters(filters);

  if (isLoading) {
    return (
      <>
        <ResultsCount count={null} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" aria-busy="true" aria-label="Loading characters">
          {Array.from({ length: 20 }).map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      </>
    );
  }

  if (isError) {
    const message = error instanceof Error ? error.message : "Unknown error";
    const isNotFound = message.includes("No results");
    if (isNotFound) {
      return <EmptyState title="No characters found" message="Try different filters or search terms." />;
    }
    return (
      <ErrorState
        title="Failed to load characters"
        message={message}
        onRetry={() => void refetch()}
      />
    );
  }

  if (!data || data.results.length === 0) {
    return <EmptyState title="No characters found" message="Try different filters or search terms." />;
  }

  const currentPage = filters.page ?? 1;

  return (
    <div className="flex flex-col gap-6">
      <ResultsCount count={data.info.count} />
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        role="list"
        aria-label={`${data.results.length} characters`}
      >
        {data.results.map((character, i) => (
          <div key={character.id} role="listitem">
            <CharacterCard character={character} index={i} />
          </div>
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={data.info.pages}
        onPageChange={onPageChange}
      />
    </div>
  );
}

function ResultsCount({ count }: { count: number | null }) {
  return (
    <p className="text-sm text-[rgb(var(--color-text-muted))] font-mono" aria-live="polite">
      {count === null ? (
        <span className="inline-block w-24 h-4 skeleton" />
      ) : (
        <>{count.toLocaleString()} characters found</>
      )}
    </p>
  );
}
