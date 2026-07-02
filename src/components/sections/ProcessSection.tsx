"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/process";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Check } from "@/components/ui/icons";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function ProcessSection() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A process built for
              <br /> <span className="text-gradient-accent">momentum</span>
            </>
          }
          description="No mystery, no black boxes. A clear, collaborative path from first call to launch — and beyond."
        />

        <div className="relative mt-16">
          {/* Connecting line */}
          <div
            aria-hidden
            className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-accent/40 via-border to-transparent lg:block"
          />

          <motion.ol
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            className="flex flex-col gap-6"
          >
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.number}
                  variants={fadeUp}
                  className="card-hover group relative flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-start sm:gap-8 sm:p-8 lg:pl-24"
                >
                  {/* Node marker */}
                  <div className="absolute left-8 top-8 hidden -translate-x-1/2 lg:block">
                    <div className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                    </div>
                  </div>

                  <div className="flex items-center gap-5 sm:w-56 sm:shrink-0 sm:flex-col sm:items-start">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background-subtle text-accent transition-colors group-hover:border-accent/30">
                      <Icon width={26} height={26} />
                    </div>
                    <div>
                      <span className="font-mono text-sm text-faint">
                        {step.number}
                      </span>
                      <h3 className="text-2xl font-semibold">{step.title}</h3>
                      <span className="text-xs font-medium text-accent">
                        {step.duration}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <p className="leading-relaxed text-muted">
                      {step.description}
                    </p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {step.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm text-foreground/90"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                            <Check width={13} height={13} />
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>
      </Container>
    </Section>
  );
}
