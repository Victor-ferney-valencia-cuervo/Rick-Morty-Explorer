interface PortalIconProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export function PortalIcon({ size = 40, className = "", animated = true }: PortalIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="rgb(34 197 94 / 0.6)"
        strokeWidth="2"
        strokeDasharray="8 4"
        style={animated ? { animation: "portalSpin 8s linear infinite" } : {}}
      />
      {/* Middle ring */}
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        stroke="rgb(34 197 94 / 0.4)"
        strokeWidth="1.5"
        strokeDasharray="6 3"
        style={animated ? { animation: "portalSpin 5s linear infinite reverse" } : {}}
      />
      {/* Inner portal glow */}
      <circle
        cx="50"
        cy="50"
        r="26"
        fill="rgb(34 197 94 / 0.08)"
        stroke="rgb(34 197 94 / 0.5)"
        strokeWidth="1"
      />
      {/* Core */}
      <circle cx="50" cy="50" r="14" fill="rgb(34 197 94 / 0.15)" />
      <circle cx="50" cy="50" r="6" fill="rgb(34 197 94 / 0.5)" />
    </svg>
  );
}
