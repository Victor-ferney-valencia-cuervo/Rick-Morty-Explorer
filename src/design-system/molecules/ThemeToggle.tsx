import { motion } from "framer-motion";
import { useTheme } from "@/store/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="relative w-12 h-6 rounded-full bg-[rgb(var(--color-surface-3))] border border-[rgb(var(--color-border))] transition-all duration-300 hover:border-portal-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-500 cursor-pointer"
    >
      <motion.div
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full flex items-center justify-center text-xs"
        animate={{
          x: isDark ? 0 : 24,
          backgroundColor: isDark
            ? "rgb(34 197 94)"
            : "rgb(234 179 8)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <span aria-hidden="true">{isDark ? "🌙" : "☀️"}</span>
      </motion.div>
    </button>
  );
}
