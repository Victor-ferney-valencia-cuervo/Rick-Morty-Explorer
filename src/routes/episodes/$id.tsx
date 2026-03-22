import { createFileRoute } from "@tanstack/react-router";
import { EpisodeDetail } from "@/features/episodes/components/EpisodeDetail";

export const Route = createFileRoute("/episodes/$id")({
  component: EpisodeDetailPage,
});

function EpisodeDetailPage() {
  const { id } = Route.useParams();
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <EpisodeDetail id={parseInt(id, 10)} />
    </div>
  );
}
