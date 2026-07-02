"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { cn } from "@/lib/utils";
import { viewportOnce } from "@/lib/motion";

/** Derive top-level categories (before the "·") for the filter chips. */
function baseCategory(category: string) {
  return category.split("·")[0].trim();
}

export function PortfolioGrid() {
  const categories = useMemo(() => {
    const set = new Set(projects.map((p) => baseCategory(p.category)));
    return ["All", ...Array.from(set)];
  }, []);

  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => baseCategory(p.category) === active),
    [active],
  );

  return (
    <div>
      {/* Filter chips */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
              active === cat
                ? "text-background"
                : "text-muted hover:text-foreground",
            )}
          >
            {active === cat && (
              <motion.span
                layoutId="filter-active"
                className="absolute inset-0 -z-10 rounded-full bg-foreground"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={viewportOnce}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
