import { createFileRoute } from "@tanstack/react-router";
import { LocationGrid } from "@/features/locations/components/LocationGrid";
import { LocationFiltersPanel, useLocationFilters } from "@/features/locations/components/LocationFilters";

export const Route = createFileRoute("/locations/")({
  component: LocationsPage,
});

function LocationsPage() {
  const { filters, setPage } = useLocationFilters();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8">
        <h1 className="font-display text-4xl sm:text-5xl tracking-widest text-[rgb(var(--color-text-primary))]">
          LOCATIONS
        </h1>
        <p className="text-[rgb(var(--color-text-secondary))] mt-2 text-sm">
          Planets, dimensions, pocket universes and more
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-64 flex-shrink-0">
          <div className="lg:sticky lg:top-24">
            <LocationFiltersPanel onChange={() => void 0} />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <LocationGrid filters={filters} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}
