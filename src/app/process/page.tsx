import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup } from "@/components/ui/Reveal";
import { RevealItem } from "@/components/ui/RevealItem";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/sections/CTA";
import { ArrowRight, Check } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Process",
  description:
    "A transparent, collaborative process — Discover, Design, Build, Launch — that keeps projects on time and free of surprises.",
};

const principles = [
  {
    title: "Clear scope & timeline",
    body: "You get a clear plan and timeline up front, agreed before we start — no scope creep and no surprises along the way.",
  },
  {
    title: "Weekly demos",
    body: "Every week you see real, working progress on a live preview link. You're never left wondering where things stand.",
  },
  {
    title: "Async-friendly",
    body: "I default to clear written updates and recorded walkthroughs, so we spend less time in meetings and more time shipping.",
  },
  {
    title: "You own everything",
    body: "Code, designs, accounts — it's all yours from day one. Clean handover with documentation, always.",
  },
];

const guarantees = [
  "Green Core Web Vitals on every build",
  "WCAG-minded, accessible by default",
  "SEO best-practices baked in",
  "Responsive from 320px to ultrawide",
  "Documented, maintainable codebase",
  "Post-launch support included",
];

export default function ProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="How I work"
        title={
          <>
            A process that
            <br />
            <span className="text-gradient-accent">respects your time.</span>
          </>
        }
        description="Great products aren't an accident. Here's the proven, transparent process I use to consistently deliver work that ships and performs."
      >
        <Button href="/contact" size="lg">
          Let&apos;s begin
          <ArrowRight width={18} height={18} />
        </Button>
      </PageHeader>

      <ProcessSection />

      {/* Principles */}
      <Section className="border-y border-border bg-background-subtle">
        <Container>
          <SectionHeading
            eyebrow="Working principles"
            title={
              <>
                Built on <span className="text-gradient-accent">trust</span>
              </>
            }
            description="The commitments that make working together feel effortless from kickoff to launch."
          />
          <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <RevealItem
                key={p.title}
                className="rounded-2xl border border-border bg-surface p-7 card-hover"
              >
                <h3 className="text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Guarantees */}
      <Section>
        <Container>
          <div className="relative overflow-hidden rounded-4xl border border-border bg-surface p-10 sm:p-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
            />
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <span className="text-sm font-medium uppercase tracking-wider text-accent">
                  Every single time
                </span>
                <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                  What you can
                  <br />
                  <span className="text-gradient-accent">count on</span>
                </h2>
                <p className="mt-5 max-w-md text-muted">
                  These aren&apos;t upsells or add-ons. They&apos;re the standard
                  every project ships with.
                </p>
              </div>
              <RevealGroup className="grid gap-3 sm:grid-cols-2">
                {guarantees.map((g) => (
                  <RevealItem
                    key={g}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background-subtle p-4"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check width={14} height={14} />
                    </span>
                    <span className="text-sm font-medium text-foreground/90">
                      {g}
                    </span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </Container>
      </Section>

      <CTA />
    </>
  );
}
