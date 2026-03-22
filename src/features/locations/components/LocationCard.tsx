import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Badge } from "@/design-system/atoms/Badge";
import type { Location } from "../schemas/location.schema";

interface LocationCardProps {
  location: Location;
  index?: number;
}

export function LocationCard({ location, index = 0 }: LocationCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
    >
      <Link
        to="/locations/$id"
        params={{ id: String(location.id) }}
        className="card block p-5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
        aria-label={`View details for ${location.name}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <span className="font-mono text-xs text-[rgb(var(--color-text-muted))]">#{location.id}</span>
            <h3 className="font-display text-lg tracking-wide text-[rgb(var(--color-text-primary))] group-hover:text-portal-400 transition-colors truncate mt-0.5">
              {location.name}
            </h3>
          </div>
          {/* Decorative planet icon */}
          <div className="w-10 h-10 rounded-full bg-[rgb(var(--color-surface-2))] border border-[rgb(var(--color-border))] flex items-center justify-center flex-shrink-0 text-lg group-hover:border-portal-500/50 transition-colors">
            🌍
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {location.type && <Badge variant="portal">{location.type}</Badge>}
          {location.dimension && (
            <Badge variant="plasma" className="truncate max-w-[200px]">
              {location.dimension}
            </Badge>
          )}
        </div>

        {/* Residents count */}
        <div className="flex items-center gap-1.5 text-xs text-[rgb(var(--color-text-muted))]">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{location.residents.length} resident{location.residents.length !== 1 ? "s" : ""}</span>
        </div>
      </Link>
    </motion.article>
  );
}
