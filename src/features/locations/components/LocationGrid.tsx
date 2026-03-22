import { ListItemSkeleton } from "@/design-system/atoms/Skeleton";
import { ErrorState, EmptyState } from "@/design-system/molecules/ErrorState";
import { Pagination } from "@/design-system/molecules/Pagination";
import { LocationCard } from "./LocationCard";
import { useLocations } from "../hooks/useLocations";
import type { LocationFilters } from "../schemas/location.schema";

interface LocationGridProps {
  filters: LocationFilters;
  onPageChange: (page: number) => void;
}

export function LocationGrid({ filters, onPageChange }: LocationGridProps) {
  const { data, isLoading, isError, error, refetch } = useLocations(filters);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading locations">
        {Array.from({ length: 10 }).map((_, i) => <ListItemSkeleton key={i} />)}
      </div>
    );
  }

  if (isError) {
    const message = error instanceof Error ? error.message : "Unknown error";
    if (message.includes("No results")) {
      return <EmptyState title="No locations found" message="Try different filters or search terms." />;
    }
    return <ErrorState title="Failed to load locations" message={message} onRetry={() => void refetch()} />;
  }

  if (!data || data.results.length === 0) {
    return <EmptyState title="No locations found" message="Try different filters or search terms." />;
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-[rgb(var(--color-text-muted))] font-mono" aria-live="polite">
        {data.info.count.toLocaleString()} locations found
      </p>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        role="list"
        aria-label={`${data.results.length} locations`}
      >
        {data.results.map((location, i) => (
          <div key={location.id} role="listitem">
            <LocationCard location={location} index={i} />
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
