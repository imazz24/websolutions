"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { BrowserMockup } from "./BrowserMockup";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Check, Code } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import { fadeUp, viewportOnce } from "@/lib/motion";

/** Full-width alternating case-study layout for a featured project. */
export function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const flipped = index % 2 === 1;

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      {/* Visual */}
      <motion.div
        variants={fadeUp}
        className={cn("relative", flipped && "lg:order-2")}
      >
        <div
          aria-hidden
          className="absolute -inset-6 -z-10 rounded-[2rem] opacity-40 blur-3xl"
          style={{
            backgroundImage: `linear-gradient(135deg, ${project.visual.from}, ${project.visual.to})`,
          }}
        />
        <div className="overflow-hidden rounded-2xl border border-border shadow-2xl shadow-black/20">
          <BrowserMockup project={project} />
          <div className="border-x border-b border-border bg-surface p-4">
            <div className="flex items-center justify-between text-xs text-faint">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <div className={cn(flipped && "lg:order-1")}>
        <motion.span
          variants={fadeUp}
          className="text-sm font-medium uppercase tracking-wider text-accent"
        >
          {project.category}
        </motion.span>
        <motion.h3
          variants={fadeUp}
          className="mt-3 text-3xl font-semibold sm:text-4xl"
        >
          {project.title}
        </motion.h3>
        <motion.p variants={fadeUp} className="mt-2 text-lg text-muted">
          {project.tagline}
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="mt-5 leading-relaxed text-muted"
        >
          {project.description}
        </motion.p>

        {/* Features */}
        <motion.ul variants={fadeUp} className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/90">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                <Check width={13} height={13} />
              </span>
              {f}
            </li>
          ))}
        </motion.ul>

        {/* Metrics */}
        <motion.dl
          variants={fadeUp}
          className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-border bg-surface p-5"
        >
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-2xl font-semibold text-gradient-accent">
                {m.value}
              </dd>
              <p className="mt-1 text-xs text-muted">{m.label}</p>
            </div>
          ))}
        </motion.dl>

        {/* Actions */}
        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <Button href={project.liveUrl}>
              View live demo
              <ArrowUpRight width={18} height={18} />
            </Button>
          )}
          {project.sourceUrl && (
            <Button href={project.sourceUrl} variant="secondary">
              <Code width={18} height={18} />
              Source code
            </Button>
          )}
        </motion.div>
      </div>
    </motion.article>
  );
}
