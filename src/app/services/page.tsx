import type { Metadata } from "next";
import { services } from "@/data/services";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, Reveal } from "@/components/ui/Reveal";
import { RevealItem } from "@/components/ui/RevealItem";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CTA } from "@/components/sections/CTA";
import { ArrowRight, Check } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, online stores, booking systems, and business management platforms — full-stack web development that helps your brand grow.",
};

const packages = [
  {
    name: "Websites & Stores",
    tagline: "Get online & sell",
    description:
      "A fast, beautiful website or online store that shows off your brand and turns visitors into customers.",
    features: [
      "Custom, responsive design",
      "Online store: cart & checkout",
      "Secure admin to manage it",
      "SEO so customers find you",
      "Multilingual (EN · FR · AR)",
    ],
    featured: false,
  },
  {
    name: "Web Apps & Platforms",
    tagline: "Most requested",
    description:
      "A full web application — booking systems, dashboards, and management platforms built end to end.",
    features: [
      "Booking & scheduling systems",
      "Management dashboards & POS",
      "Logins, roles & databases",
      "WhatsApp & integrations",
      "Desktop + web when needed",
    ],
    featured: true,
  },
  {
    name: "Ongoing Support",
    tagline: "Keep growing",
    description:
      "Already have something built? I add features, fix issues, improve speed, and keep your product growing.",
    features: [
      "New features & improvements",
      "Performance & SEO tuning",
      "Bug fixes & maintenance",
      "Design refreshes",
      "Work on existing codebases",
    ],
    featured: false,
  },
];

const faqs = [
  {
    q: "How do we get started?",
    a: "Just send me a message on WhatsApp with a bit about your idea. We'll have a quick chat, and if we're a good fit I'll map out a clear plan and timeline.",
  },
  {
    q: "What's your typical timeline?",
    a: "A website usually takes a couple of weeks; full platforms run a bit longer. I always give you a clear timeline before we begin.",
  },
  {
    q: "Do you work with existing codebases?",
    a: "Absolutely. I regularly join existing projects to add features, improve performance, or level up the design.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes post-launch support, and many clients move onto a retainer so we can keep iterating together.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={
          <>
            Design &amp; engineering,
            <br />
            <span className="text-gradient-accent">done right.</span>
          </>
        }
        description="From first pixel to production. I offer a focused set of services designed to take your product from idea to impact."
      >
        <Button href="/contact" size="lg">
          Book a discovery call
          <ArrowRight width={18} height={18} />
        </Button>
      </PageHeader>

      {/* Service grid */}
      <Section className="pt-16">
        <Container>
          <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Packages */}
      <Section className="border-y border-border bg-background-subtle">
        <Container>
          <SectionHeading
            eyebrow="Ways I can help"
            title={
              <>
                What I can
                <br /> <span className="text-gradient-accent">build for you</span>
              </>
            }
            description="Whatever stage you're at — a first website, a full platform, or improving something you already have — there's a way to work together."
          />

          <RevealGroup className="mt-16 grid items-start gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <RevealItem
                key={pkg.name}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  pkg.featured
                    ? "border-accent/40 bg-surface shadow-2xl shadow-accent/10 lg:-translate-y-4"
                    : "border-border bg-surface card-hover"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="border-accent/40 bg-accent/10 text-accent">
                      {pkg.tagline}
                    </Badge>
                  </div>
                )}
                {!pkg.featured && (
                  <span className="text-sm font-medium text-muted">
                    {pkg.tagline}
                  </span>
                )}
                <h3 className="mt-2 text-2xl font-semibold">{pkg.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pkg.description}
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-border pt-6">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
                        <Check width={13} height={13} />
                      </span>
                      <span className="text-foreground/90">{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    href="/contact"
                    variant={pkg.featured ? "primary" : "secondary"}
                    className="w-full"
                  >
                    Let&apos;s talk
                  </Button>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1} className="mt-8 text-center">
            <p className="text-sm text-muted">
              Not sure which fits? Send me a message and we&apos;ll figure out
              the best approach together.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container size="narrow">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            description="Everything you might be wondering before we start working together."
          />
          <RevealGroup className="mt-14 space-y-4">
            {faqs.map((faq) => (
              <RevealItem
                key={faq.q}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <h3 className="text-lg font-semibold">{faq.q}</h3>
                <p className="mt-2 leading-relaxed text-muted">{faq.a}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CTA />
    </>
  );
}
