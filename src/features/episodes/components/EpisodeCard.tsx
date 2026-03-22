import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Badge } from "@/design-system/atoms/Badge";
import { formatEpisodeCode } from "@/shared/utils/helpers";
import type { Episode } from "../schemas/episode.schema";

interface EpisodeCardProps {
  episode: Episode;
  index?: number;
}

export function EpisodeCard({ episode, index = 0 }: EpisodeCardProps) {
  const parsed = formatEpisodeCode(episode.episode);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
    >
      <Link
        to="/episodes/$id"
        params={{ id: String(episode.id) }}
        className="card block p-5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
        aria-label={`View details for ${episode.name}`}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="plasma" className="font-mono text-xs shrink-0">
                {episode.episode}
              </Badge>
              {parsed && (
                <span className="text-xs text-[rgb(var(--color-text-muted))] font-mono">
                  S{String(parsed.season).padStart(2, "0")} · E{String(parsed.episode).padStart(2, "0")}
                </span>
              )}
            </div>
            <h3 className="font-display text-lg tracking-wide text-[rgb(var(--color-text-primary))] group-hover:text-portal-400 transition-colors line-clamp-2">
              {episode.name}
            </h3>
          </div>
          {/* TV icon */}
          <div className="w-10 h-10 rounded-lg bg-[rgb(var(--color-surface-2))] border border-[rgb(var(--color-border))] flex items-center justify-center text-lg flex-shrink-0 group-hover:border-plasma-500/50 transition-colors">
            📺
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[rgb(var(--color-text-muted))]">
          <span>{episode.air_date}</span>
          <div className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{episode.characters.length} characters</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
