import { createFileRoute } from "@tanstack/react-router";
import { CharacterDetail } from "@/features/characters/components/CharacterDetail";

export const Route = createFileRoute("/characters/$id")({
  component: CharacterDetailPage,
});

function CharacterDetailPage() {
  const { id } = Route.useParams();
  const numericId = parseInt(id, 10);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <CharacterDetail id={numericId} />
    </div>
  );
}
