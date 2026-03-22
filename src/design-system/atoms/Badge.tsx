import type { ReactNode } from "react";

type BadgeVariant = "default" | "alive" | "dead" | "unknown" | "portal" | "plasma";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "bg-[rgb(var(--color-surface-2))] text-[rgb(var(--color-text-secondary))] border border-[rgb(var(--color-border))]",
  alive: "status-alive",
  dead: "status-dead",
  unknown: "status-unknown",
  portal:
    "bg-portal-500/10 text-portal-400 border border-portal-500/30",
  plasma:
    "bg-plasma-500/10 text-plasma-400 border border-plasma-500/30",
};

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium",
        variantClasses[variant],
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}

export function StatusDot({ status }: { status: "Alive" | "Dead" | "unknown" }) {
  const colors = {
    Alive: "bg-portal-500",
    Dead: "bg-red-500",
    unknown: "bg-yellow-500",
  };
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full ${colors[status]}`}
      aria-hidden="true"
    />
  );
}
