import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Badge } from "@/design-system/atoms/Badge";
import { Button } from "@/design-system/atoms/Button";
import { DetailSkeleton } from "@/design-system/atoms/Skeleton";
import { ErrorState } from "@/design-system/molecules/ErrorState";
import { useLocation } from "../hooks/useLocations";
import { useMultipleCharacters } from "@/features/characters/hooks/useCharacters";
import { extractIdFromUrl, formatDate } from "@/shared/utils/helpers";

interface LocationDetailProps {
  id: number;
}

export function LocationDetail({ id }: LocationDetailProps) {
  const { data: location, isLoading, isError, error, refetch } = useLocation(id);

  if (isLoading) return <DetailSkeleton />;
  if (isError || !location) {
    return (
      <ErrorState
        title="Location not found"
        message={error instanceof Error ? error.message : "This location does not exist."}
        onRetry={() => void refetch()}
      />
    );
  }

  const residentIds = location.residents.map(extractIdFromUrl);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto"
    >
      <Link to="/locations">
        <Button variant="ghost" size="sm" className="mb-6">← Back to Locations</Button>
      </Link>

      <div className="card overflow-hidden">
        {/* Header */}
        <div className="relative p-6 border-b border-[rgb(var(--color-border))]">
          {/* Decorative bg */}
          <div
            className="absolute inset-0 opacity-5"
            style={{ background: "radial-gradient(circle at 80% 50%, rgb(34 197 94), transparent 60%)" }}
            aria-hidden="true"
          />
          <div className="relative">
            <span className="font-mono text-xs text-[rgb(var(--color-text-muted))]">#{location.id}</span>
            <h1 className="font-display text-3xl sm:text-4xl tracking-wide text-[rgb(var(--color-text-primary))] mt-0.5 mb-4">
              {location.name}
            </h1>
            <div className="flex flex-wrap gap-2">
              {location.type && <Badge variant="portal">{location.type}</Badge>}
              {location.dimension && <Badge variant="plasma">{location.dimension}</Badge>}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[rgb(var(--color-border))]">
          {[
            { label: "Type", value: location.type || "Unknown" },
            { label: "Dimension", value: location.dimension || "Unknown" },
            { label: "Residents", value: `${location.residents.length}` },
          ].map(({ label, value }) => (
            <div key={label} className="bg-[rgb(var(--color-surface))] p-4">
              <dt className="text-xs text-[rgb(var(--color-text-muted))] uppercase tracking-wider mb-1">{label}</dt>
              <dd className="font-medium text-[rgb(var(--color-text-primary))]">{value}</dd>
            </div>
          ))}
        </div>

        {/* Residents */}
        {residentIds.length > 0 && (
          <div className="p-6">
            <h2 className="font-display text-xl tracking-wider text-[rgb(var(--color-text-primary))] mb-4">
              RESIDENTS
            </h2>
            <ResidentsList residentIds={residentIds} />
          </div>
        )}

        <div className="px-6 pb-4">
          <p className="text-xs text-[rgb(var(--color-text-muted))] font-mono">
            Created {formatDate(location.created)}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function ResidentsList({ residentIds }: { residentIds: number[] }) {
  const previewIds = residentIds.slice(0, 12);
  const { data: residents, isLoading } = useMultipleCharacters(previewIds);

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
        {(residents ?? []).map((char) => (
          <Link
            key={char.id}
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
        ))}
      </div>
      {residentIds.length > 12 && (
        <p className="text-xs text-[rgb(var(--color-text-muted))] mt-3">
          +{residentIds.length - 12} more residents
        </p>
      )}
    </>
  );
}
