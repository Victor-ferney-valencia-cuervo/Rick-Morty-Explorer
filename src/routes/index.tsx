import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PortalIcon } from "@/design-system/atoms/PortalIcon";
import { Button } from "@/design-system/atoms/Button";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const FEATURE_CARDS = [
  {
    to: "/characters",
    icon: "👤",
    title: "Characters",
    description: "Explore 826 unique characters across the multiverse — from Rick and Morty to alien species you've never imagined.",
    accent: "portal",
    count: "826+",
  },
  {
    to: "/locations",
    icon: "🌍",
    title: "Locations",
    description: "Discover 126 locations from Earth to alien planets, pocket dimensions, and post-apocalyptic wastelands.",
    accent: "plasma",
    count: "126+",
  },
  {
    to: "/episodes",
    icon: "📺",
    title: "Episodes",
    description: "Browse all 51 episodes across 5 seasons. Filter by code, search by name, explore the cast of each adventure.",
    accent: "portal",
    count: "51",
  },
] as const;

function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgb(34 197 94) 1px, transparent 1px), linear-gradient(90deg, rgb(34 197 94) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-portal-500/5 blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-plasma-500/5 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <PortalIcon size={120} animated />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-widest text-[rgb(var(--color-text-primary))] mb-4"
        >
          RICK <span className="text-portal-500">&</span> MORTY
          <br />
          <span className="text-[rgb(var(--color-text-secondary))]">EXPLORER</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-[rgb(var(--color-text-secondary))] text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Wubba lubba dub dub! Explore the entire Rick & Morty universe — every character, location, and episode across the multiverse.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <Link to="/characters">
            <Button size="lg" variant="primary">Explore Characters</Button>
          </Link>
          <Link to="/episodes">
            <Button size="lg" variant="secondary">Browse Episodes</Button>
          </Link>
        </motion.div>
      </section>

      {/* Feature cards */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
        aria-label="Main features"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURE_CARDS.map(({ to, icon, title, description, count }, i) => (
            <motion.div
              key={to}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
            >
              <Link
                to={to}
                className="card block p-6 h-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500"
                aria-label={`Browse ${title}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl" aria-hidden="true">{icon}</span>
                  <span className="font-mono text-2xl font-bold text-[rgb(var(--color-text-muted))]">
                    {count}
                  </span>
                </div>
                <h2 className="font-display text-2xl tracking-wider text-[rgb(var(--color-text-primary))] group-hover:text-portal-400 transition-colors mb-2">
                  {title}
                </h2>
                <p className="text-sm text-[rgb(var(--color-text-secondary))] leading-relaxed">
                  {description}
                </p>
                <div className="mt-4 flex items-center gap-1 text-portal-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore</span>
                  <span aria-hidden="true">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats bar */}
      <section
        className="border-t border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]"
        aria-label="API statistics"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { label: "Characters", value: "826" },
              { label: "Locations", value: "126" },
              { label: "Episodes", value: "51" },
            ].map(({ label, value }) => (
              <div key={label}>
                <div className="font-display text-3xl sm:text-4xl text-portal-400 tracking-wider">{value}</div>
                <div className="text-xs text-[rgb(var(--color-text-muted))] uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
