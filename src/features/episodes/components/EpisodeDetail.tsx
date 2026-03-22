import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/design-system/atoms/Badge";
import { Button } from "@/design-system/atoms/Button";
import { DetailSkeleton } from "@/design-system/atoms/Skeleton";
import { ErrorState } from "@/design-system/molecules/ErrorState";
import { useEpisode } from "../hooks/useEpisodes";
import { useMultipleCharacters } from "@/features/characters/hooks/useCharacters";
import { extractIdFromUrl, formatEpisodeCode, formatDate } from "@/shared/utils/helpers";

interface EpisodeDetailProps {
  id: number;
}

export function EpisodeDetail({ id }: EpisodeDetailProps) {
  const { data: episode, isLoading, isError, error, refetch } = useEpisode(id);

  if (isLoading) return <DetailSkeleton />;
  if (isError || !episode) {
    return (
      <ErrorState
        title="Episode not found"
        message={error instanceof Error ? error.message : "This episode does not exist."}
        onRetry={() => void refetch()}
      />
    );
  }

  const parsed = formatEpisodeCode(episode.episode);
  const characterIds = episode.characters.map(extractIdFromUrl);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto"
    >
      <Link to="/episodes">
        <Button variant="ghost" size="sm" className="mb-6">← Back to Episodes</Button>
      </Link>

      <div className="card overflow-hidden">
        {/* Header */}
        <div className="relative p-6 border-b border-[rgb(var(--color-border))]">
          <div
            className="absolute inset-0 opacity-5"
            style={{ background: "radial-gradient(circle at 20% 50%, rgb(217 70 239), transparent 60%)" }}
            aria-hidden="true"
          />
          <div className="relative">
            <div className="flex items-center gap-3 mb-2">
              <Badge variant="plasma" className="font-mono">{episode.episode}</Badge>
              {parsed && (
                <span className="text-sm text-[rgb(var(--color-text-muted))] font-mono">
                  Season {parsed.season} · Episode {parsed.episode}
                </span>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-[rgb(var(--color-text-primary))]">
              {episode.name}
            </h1>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-px bg-[rgb(var(--color-border))]">
          {[
            { label: "Air Date", value: episode.air_date },
            { label: "Characters", value: `${characterIds.length}` },
            { label: "Created", value: formatDate(episode.created) },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[rgb(var(--color-surface))] p-4">
              <dt className="text-xs text-[rgb(var(--color-text-muted))] uppercase tracking-wider mb-1">{label}</dt>
              <dd className="font-medium text-sm text-[rgb(var(--color-text-primary))]">{value}</dd>
            </div>
          ))}
        </div>

        {/* Characters in episode */}
        {characterIds.length > 0 && (
          <div className="p-6">
            <h2 className="font-display text-xl tracking-wider text-[rgb(var(--color-text-primary))] mb-4">
              CHARACTERS
            </h2>
            <CharacterCast characterIds={characterIds} />
          </div>
        )}
      </div>
    </motion.div>
  );
}

function CharacterCast({ characterIds }: { characterIds: number[] }) {
  const previewIds = characterIds.slice(0, 20);
  const { data: characters, isLoading } = useMultipleCharacters(previewIds);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton h-16 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {(characters ?? []).map((char, i) => (
          <motion.div
            key={char.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <Link
              to="/characters/$id"
              params={{ id: String(char.id) }}
              className="flex items-center gap-2 p-2 rounded-xl bg-[rgb(var(--color-surface-2))] border border-[rgb(var(--color-border))] hover:border-portal-500/50 hover:bg-[rgb(var(--color-surface-3))] transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
              aria-label={`View ${char.name}`}
            >
              <img src={char.image} alt={char.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" width={40} height={40} />
              <span className="text-xs text-[rgb(var(--color-text-secondary))] group-hover:text-portal-400 transition-colors truncate font-medium">
                {char.name}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
      {characterIds.length > 20 && (
        <p className="text-xs text-[rgb(var(--color-text-muted))] mt-3">
          +{characterIds.length - 20} more characters
        </p>
      )}
    </>
  );
}
