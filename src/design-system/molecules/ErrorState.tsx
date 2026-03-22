import { Button } from "@/design-system/atoms/Button";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  message = "We couldn't load the data. Please try again.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-6 py-20 text-center"
      role="alert"
      aria-live="polite"
    >
      {/* Glitchy portal */}
      <div className="relative">
        <svg width="80" height="80" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(239 68 68 / 0.4)" strokeWidth="2" strokeDasharray="8 4" />
          <circle cx="50" cy="50" r="32" fill="rgb(239 68 68 / 0.06)" stroke="rgb(239 68 68 / 0.3)" strokeWidth="1" />
          <text x="50" y="57" textAnchor="middle" fontSize="24" fill="rgb(239 68 68 / 0.8)">!</text>
        </svg>
      </div>

      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl tracking-wider text-[rgb(var(--color-text-primary))]">
          {title}
        </h2>
        <p className="text-[rgb(var(--color-text-secondary))] max-w-sm text-sm">
          {message}
        </p>
      </div>

      {onRetry && (
        <Button variant="secondary" onClick={onRetry} size="md">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          Try again
        </Button>
      )}
    </div>
  );
}

export function EmptyState({
  title = "No results found",
  message = "Try adjusting your filters or search terms.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 py-20 text-center"
      aria-live="polite"
    >
      <svg width="64" height="64" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="44" fill="none" stroke="rgb(var(--color-border))" strokeWidth="2" strokeDasharray="6 3" />
        <circle cx="50" cy="50" r="28" fill="rgb(var(--color-surface-2))" stroke="rgb(var(--color-border))" strokeWidth="1" />
        <text x="50" y="57" textAnchor="middle" fontSize="20" fill="rgb(var(--color-text-muted))">∅</text>
      </svg>
      <h3 className="font-display text-xl tracking-wider text-[rgb(var(--color-text-secondary))]">
        {title}
      </h3>
      <p className="text-[rgb(var(--color-text-muted))] text-sm max-w-xs">{message}</p>
    </div>
  );
}
