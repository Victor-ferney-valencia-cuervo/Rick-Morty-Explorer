import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Badge, StatusDot } from "@/design-system/atoms/Badge";
import type { Character } from "../schemas/character.schema";

interface CharacterCardProps {
  character: Character;
  index?: number;
}

export function CharacterCard({ character, index = 0 }: CharacterCardProps) {
  const statusVariant =
    character.status === "Alive"
      ? "alive"
      : character.status === "Dead"
      ? "dead"
      : "unknown";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
    >
      <Link
        to="/characters/$id"
        params={{ id: String(character.id) }}
        className="card block overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
        aria-label={`View details for ${character.name}`}
      >
        {/* Image */}
        <div className="relative overflow-hidden aspect-square">
          <img
            src={character.image}
            alt={character.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            width={300}
            height={300}
          />
          {/* Status overlay */}
          <div className="absolute top-3 left-3">
            <Badge variant={statusVariant} className="backdrop-blur-sm bg-[rgb(var(--color-bg)/0.7)]">
              <StatusDot status={character.status} />
              {character.status}
            </Badge>
          </div>
          {/* ID badge */}
          <div className="absolute top-3 right-3">
            <span className="font-mono text-xs bg-[rgb(var(--color-bg)/0.8)] backdrop-blur-sm text-[rgb(var(--color-text-muted))] px-2 py-0.5 rounded-md border border-[rgb(var(--color-border))]">
              #{character.id}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col gap-2">
          <h3 className="font-display text-lg tracking-wide text-[rgb(var(--color-text-primary))] group-hover:text-portal-400 transition-colors line-clamp-1">
            {character.name}
          </h3>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant="portal">{character.species}</Badge>
            {character.type && (
              <Badge variant="default" className="max-w-[120px] truncate">
                {character.type}
              </Badge>
            )}
            <Badge variant="default">{character.gender}</Badge>
          </div>

          <div className="mt-1 pt-2 border-t border-[rgb(var(--color-border-subtle))] space-y-1">
            <InfoRow label="Origin" value={character.origin.name} />
            <InfoRow label="Location" value={character.location.name} />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 text-xs">
      <span className="text-[rgb(var(--color-text-muted))] flex-shrink-0 w-14">{label}</span>
      <span className="text-[rgb(var(--color-text-secondary))] truncate">{value || "Unknown"}</span>
    </div>
  );
}
