"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Project } from "@/data/projects";
import { BrowserMockup } from "./BrowserMockup";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Code } from "@/components/ui/icons";
import { fadeUp } from "@/lib/motion";

/** Interactive, 3D-tilt project card used in the portfolio grid. */
export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function reset() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.article
      variants={fadeUp}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="card-hover group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface"
    >
      {/* Visual */}
      <div className="relative overflow-hidden p-3 pb-0">
        <div className="overflow-hidden rounded-xl">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <BrowserMockup project={project} />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-accent">
            {project.category}
          </span>
          <span className="text-xs text-faint">{project.year}</span>
        </div>

        <h3 className="mt-3 text-xl font-semibold">{project.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {project.tagline}
        </p>

        {/* Metrics */}
        <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-base font-semibold text-gradient-accent">
                {m.value}
              </dd>
              <p className="mt-0.5 text-[10px] leading-tight text-faint">
                {m.label}
              </p>
            </div>
          ))}
        </dl>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-2">
          {project.liveUrl && (
            <Button href={project.liveUrl} size="sm" className="flex-1">
              Live demo
              <ArrowUpRight width={16} height={16} />
            </Button>
          )}
          {project.sourceUrl && (
            <Button
              href={project.sourceUrl}
              size="sm"
              variant="secondary"
              aria-label={`${project.title} source code`}
            >
              <Code width={16} height={16} />
              Code
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
