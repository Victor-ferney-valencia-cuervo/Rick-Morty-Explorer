import { createFileRoute } from "@tanstack/react-router";
import { LocationDetail } from "@/features/locations/components/LocationDetail";

export const Route = createFileRoute("/locations/$id")({
  component: LocationDetailPage,
});

function LocationDetailPage() {
  const { id } = Route.useParams();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <LocationDetail id={parseInt(id, 10)} />
    </div>
  );
}
