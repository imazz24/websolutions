"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ArrowRight, ArrowUpRight, Sparkles } from "@/components/ui/icons";
import { easeOut } from "@/lib/motion";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <AuroraBackground />

      <Container className="relative">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={item}>
            <Badge dot>{siteConfig.availability}</Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 max-w-4xl text-balance text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl sm:leading-[0.98] md:text-7xl lg:text-[5.25rem]"
          >
            I build websites that
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient-accent">grow your brand.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {siteConfig.intro}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button href="/contact" size="lg" className="w-full sm:w-auto">
              Start a project
              <ArrowRight width={18} height={18} />
            </Button>
            <Button
              href="/portfolio"
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              View my work
              <ArrowUpRight width={18} height={18} />
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={item}
            className="mt-8 flex items-center gap-3 text-sm text-muted"
          >
            <div className="flex -space-x-2.5">
              {["#5b5bd6", "#8b5cf6", "#06b6d4", "#10b981"].map((c, i) => (
                <span
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-background"
                  style={{ background: c }}
                />
              ))}
            </div>
            <span className="flex items-center gap-1.5">
              <Sparkles width={15} height={15} className="text-accent" />
              Trusted by <span className="font-semibold text-foreground">brands &amp; local businesses</span>
            </span>
          </motion.div>

          {/* Stats strip */}
          <motion.dl
            variants={item}
            className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
          >
            {siteConfig.stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center gap-1 bg-background px-4 py-6"
              >
                <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <dt className="text-center text-xs text-muted">{s.label}</dt>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-border-strong p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1 rounded-full bg-muted"
          />
        </div>
      </motion.div>
    </section>
  );
}
