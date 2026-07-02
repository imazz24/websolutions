"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/lib/theme-provider";
import { Moon, Sun } from "@/components/ui/icons";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated/60 text-foreground backdrop-blur transition-colors hover:border-border-strong"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -12, opacity: 0, rotate: -30 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 12, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.2 }}
          className="absolute"
        >
          {isDark ? <Moon width={18} height={18} /> : <Sun width={18} height={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
