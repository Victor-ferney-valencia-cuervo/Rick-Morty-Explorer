import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ThemeToggle } from "@/design-system/molecules/ThemeToggle";
import { PortalIcon } from "@/design-system/atoms/PortalIcon";

const navLinks = [
  { to: "/characters", label: "Characters", icon: "👤" },
  { to: "/locations", label: "Locations", icon: "🌍" },
  { to: "/episodes", label: "Episodes", icon: "📺" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg)/0.85)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500 rounded-lg"
            aria-label="Rick & Morty Explorer — Home"
          >
            <PortalIcon size={32} animated />
            <span className="font-display text-xl tracking-widest text-[rgb(var(--color-text-primary))] group-hover:text-portal-400 transition-colors">
              R&M<span className="text-portal-500">_</span>EXPLORER
            </span>
          </Link>

          {/* Nav links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navLinks.map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                className="group relative px-4 py-2 rounded-lg text-sm font-medium text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
                activeProps={{
                  className:
                    "group relative px-4 py-2 rounded-lg text-sm font-medium text-portal-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500",
                }}
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-1.5">
                      <span aria-hidden="true">{icon}</span>
                      {label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute inset-0 rounded-lg bg-portal-500/10 border border-portal-500/20"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* Mobile menu toggle — simplified */}
            <nav
              aria-label="Mobile navigation"
              className="flex md:hidden items-center gap-1"
            >
              {navLinks.map(({ to, icon, label }) => (
                <Link
                  key={to}
                  to={to}
                  aria-label={label}
                  className="p-2 rounded-lg text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-text-primary))] hover:bg-[rgb(var(--color-surface-2))] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
                  activeProps={{
                    className:
                      "p-2 rounded-lg text-portal-400 bg-portal-500/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500",
                  }}
                >
                  <span aria-hidden="true" className="text-lg">{icon}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
