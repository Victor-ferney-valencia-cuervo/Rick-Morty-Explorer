import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Badge, StatusDot } from "@/design-system/atoms/Badge";
import { Button } from "@/design-system/atoms/Button";
import { DetailSkeleton } from "@/design-system/atoms/Skeleton";
import { ErrorState } from "@/design-system/molecules/ErrorState";
import { useCharacter, useMultipleCharacters } from "../hooks/useCharacters";
import { extractIdFromUrl, formatDate } from "@/shared/utils/helpers";

interface CharacterDetailProps {
  id: number;
}

export function CharacterDetail({ id }: CharacterDetailProps) {
  const { data: character, isLoading, isError, error, refetch } = useCharacter(id);

  if (isLoading) return <DetailSkeleton />;
  if (isError || !character) {
    return (
      <ErrorState
        title="Character not found"
        message={error instanceof Error ? error.message : "This character does not exist."}
        onRetry={() => void refetch()}
      />
    );
  }

  const statusVariant =
    character.status === "Alive" ? "alive" : character.status === "Dead" ? "dead" : "unknown";

  const episodeIds = character.episode.map(extractIdFromUrl);
  const firstEpisodeId = episodeIds[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto"
    >
      {/* Back button */}
      <Link to="/characters">
        <Button variant="ghost" size="sm" className="mb-6">
          ← Back to Characters
        </Button>
      </Link>

      <div className="card overflow-hidden">
        {/* Hero section */}
        <div className="flex flex-col sm:flex-row">
          {/* Image */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="sm:w-72 flex-shrink-0"
          >
            <img
              src={character.image}
              alt={character.name}
              className="w-full h-64 sm:h-full object-cover"
              width={288}
              height={288}
            />
          </motion.div>

          {/* Info */}
          <div className="p-6 flex flex-col gap-4 flex-1">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <span className="font-mono text-xs text-[rgb(var(--color-text-muted))]">#{character.id}</span>
                <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-[rgb(var(--color-text-primary))] mt-0.5">
                  {character.name}
                </h1>
              </div>
              <Badge variant={statusVariant} className="flex-shrink-0 mt-1">
                <StatusDot status={character.status} />
                {character.status}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="portal">{character.species}</Badge>
              {character.type && <Badge variant="default">{character.type}</Badge>}
              <Badge variant="default">{character.gender}</Badge>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mt-2">
              <DetailItem label="Origin" value={character.origin.name} />
              <DetailItem label="Last location" value={character.location.name} />
              <DetailItem label="First seen in" value={`Episode #${firstEpisodeId ?? "?"}`} />
              <DetailItem label="Episodes" value={`${character.episode.length} episodes`} />
              <DetailItem label="Created" value={formatDate(character.created)} />
            </dl>
          </div>
        </div>

        {/* Episodes section */}
        <div className="border-t border-[rgb(var(--color-border))] p-6">
          <h2 className="font-display text-xl tracking-wider text-[rgb(var(--color-text-primary))] mb-4">
            APPEARS IN
          </h2>
          <EpisodeList episodeIds={episodeIds} />
        </div>
      </div>
    </motion.div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-[rgb(var(--color-text-muted))] uppercase tracking-wider mb-0.5">{label}</dt>
      <dd className="text-sm text-[rgb(var(--color-text-secondary))] font-medium">{value || "Unknown"}</dd>
    </div>
  );
}

function EpisodeList({ episodeIds }: { episodeIds: number[] }) {
  const { data: characters, isLoading } = useMultipleCharacters(
    episodeIds.slice(0, 20)
  );

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton h-8 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {episodeIds.map((epId) => (
        <Link
          key={epId}
          to="/episodes/$id"
          params={{ id: String(epId) }}
          className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[rgb(var(--color-surface-2))] border border-[rgb(var(--color-border))] text-[rgb(var(--color-text-secondary))] hover:border-portal-500 hover:text-portal-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
        >
          EP {epId}
        </Link>
      ))}
      {characters && episodeIds.length > 20 && (
        <span className="text-xs text-[rgb(var(--color-text-muted))] self-center">
          +{episodeIds.length - 20} more
        </span>
      )}
    </div>
  );
}
