import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { PortalIcon } from "@/design-system/atoms/PortalIcon";
import { Button } from "@/design-system/atoms/Button";

export const Route = createFileRoute("*")({
  component: NotFoundPage,
});

function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, type: "spring" }}
        className="mb-8"
      >
        <PortalIcon size={100} animated />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex flex-col items-center gap-4"
      >
        <h1 className="font-display text-6xl sm:text-8xl tracking-widest text-[rgb(var(--color-text-primary))]">
          <span className="text-portal-500">4</span>0<span className="text-portal-500">4</span>
        </h1>
        <p className="font-display text-xl tracking-wider text-[rgb(var(--color-text-secondary))]">
          DIMENSION NOT FOUND
        </p>
        <p className="text-[rgb(var(--color-text-muted))] max-w-sm text-sm">
          Looks like you got lost in the multiverse. This portal leads nowhere — or maybe it leads somewhere worse.
        </p>
        <Link to="/" className="mt-4">
          <Button variant="primary" size="lg">
            ← Back to safety
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
