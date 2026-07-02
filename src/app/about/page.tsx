import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealGroup } from "@/components/ui/Reveal";
import { RevealItem } from "@/components/ui/RevealItem";
import { Counter } from "@/components/ui/Counter";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/sections/CTA";
import { ArrowRight, Bolt, Palette, Search, Sparkles } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${siteConfig.name} — a ${siteConfig.role.toLowerCase()} helping brands and businesses grow online with custom websites and platforms.`,
};

const values = [
  {
    icon: Sparkles,
    title: "Craft over quantity",
    body: "I take on a handful of projects at a time so each one gets the obsessive attention it deserves.",
  },
  {
    icon: Bolt,
    title: "Ship fast, ship right",
    body: "Momentum matters. I move quickly without cutting the corners that come back to bite you later.",
  },
  {
    icon: Palette,
    title: "Design is not decoration",
    body: "Good design is how it works. Every choice serves clarity, usability, and the bottom line.",
  },
  {
    icon: Search,
    title: "Curiosity first",
    body: "I ask a lot of questions. Understanding the 'why' is what separates good work from forgettable work.",
  },
];

const timeline = [
  {
    year: "E-com",
    title: "Online stores",
    body: "Storefronts, carts, checkout and admin panels — including an online store with live delivery tracking on a map.",
  },
  {
    year: "SaaS",
    title: "Booking platforms",
    body: "A white-label, multi-tenant booking system that reserves real slots and hands off to WhatsApp in seconds.",
  },
  {
    year: "Ops",
    title: "Management systems",
    body: "Gym platforms, real-estate portals, car-rental apps and a lounge POS — full dashboards that run a business.",
  },
  {
    year: "i18n",
    title: "Built for the region",
    body: "Everything ships in Arabic, French and English with full RTL — ready for local and global audiences alike.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Web Solutions"
        title={
          <>
            I build websites
            <br />
            <span className="text-gradient-accent">
              that grow brands.
            </span>
          </>
        }
        description={siteConfig.description}
      >
        <Button href="/contact" size="lg">
          Work with me
          <ArrowRight width={18} height={18} />
        </Button>
      </PageHeader>

      {/* Story + portrait */}
      <Section className="pt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
            <Reveal>
              <div className="space-y-5 text-lg leading-relaxed text-muted">
                <p>
                  I&apos;m a freelance full-stack developer and the person
                  behind <span className="text-foreground">Web Solutions</span>.
                  I help brands and local businesses come online with websites,
                  online stores, booking systems and management platforms that
                  actually move the needle.
                </p>
                <p>
                  I build the whole thing —{" "}
                  <span className="text-foreground">
                    design, frontend, backend, database and deployment
                  </span>
                  . That means one point of contact, faster decisions, and
                  nothing lost between hand-offs. From a perfume storefront to a
                  full gym platform, I&apos;ve shipped it end to end.
                </p>
                <p>
                  Because I work with businesses across the region, everything I
                  build can speak{" "}
                  <span className="text-foreground">
                    Arabic, French and English
                  </span>{" "}
                  with full right-to-left support — and it&apos;s always handed
                  over to you, fully yours to keep.
                </p>
              </div>
            </Reveal>

            {/* Brand plaque */}
            <Reveal delay={0.1}>
              <div className="relative mx-auto w-full max-w-md">
                <div
                  aria-hidden
                  className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-accent/30 to-accent-3/20 blur-2xl"
                />
                <div className="overflow-hidden rounded-[2rem] border border-border bg-surface p-3 shadow-2xl shadow-black/20">
                  <div className="flex items-center justify-center rounded-[1.4rem] bg-gradient-to-br from-[#0a0a12] to-[#12121c] p-10">
                    <Image
                      src="/logo.png"
                      alt={`${siteConfig.brand} — ${siteConfig.tagline} — ${siteConfig.role}`}
                      width={708}
                      height={593}
                      priority
                      className="w-full max-w-[18rem] object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between px-3 py-3">
                    <span className="text-sm font-medium text-muted">
                      {siteConfig.location}
                    </span>
                    <span className="flex items-center gap-2 text-sm font-medium text-emerald-500">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-emerald-500 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      </span>
                      Available
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Stats */}
          <RevealGroup className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {siteConfig.stats.map((s) => (
              <RevealItem
                key={s.label}
                className="flex flex-col items-center gap-1 bg-background px-4 py-8 text-center"
              >
                <span className="text-4xl font-semibold tracking-tight">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="text-sm text-muted">{s.label}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Values */}
      <Section className="border-y border-border bg-background-subtle">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <span className="text-sm font-medium uppercase tracking-wider text-accent">
                  What I value
                </span>
                <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                  Principles I
                  <br />
                  <span className="text-gradient-accent">work by</span>
                </h2>
                <p className="mt-5 max-w-md text-muted">
                  These aren&apos;t buzzwords on a wall — they&apos;re the
                  filters I run every decision through.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="grid gap-4 sm:grid-cols-2">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <RevealItem
                    key={v.title}
                    className="rounded-2xl border border-border bg-surface p-6 card-hover"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/12 text-accent">
                      <Icon width={22} height={22} />
                    </div>
                    <h3 className="text-lg font-semibold">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {v.body}
                    </p>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* Timeline */}
      <Section>
        <Container size="narrow">
          <Reveal>
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-wider text-accent">
                What I build
              </span>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                From stores to systems
              </h2>
            </div>
          </Reveal>

          <div className="relative mt-14">
            <div
              aria-hidden
              className="absolute left-[7px] top-2 h-full w-px bg-gradient-to-b from-accent/50 via-border to-transparent sm:left-1/2"
            />
            <RevealGroup className="space-y-10">
              {timeline.map((t, i) => (
                <RevealItem
                  key={t.year}
                  className={`relative pl-8 sm:w-1/2 ${
                    i % 2 === 0
                      ? "sm:pr-12 sm:pl-0 sm:text-right"
                      : "sm:ml-auto sm:pl-12"
                  }`}
                >
                  <span
                    className={`absolute top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background left-0 ${
                      i % 2 === 0
                        ? "sm:left-auto sm:-right-2"
                        : "sm:-left-2"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <span className="font-mono text-sm text-accent">{t.year}</span>
                  <h3 className="mt-1 text-xl font-semibold">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t.body}
                  </p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      <CTA />
    </>
  );
}
