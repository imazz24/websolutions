import type { Metadata } from "next";
import { featuredProjects } from "@/data/projects";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { PortfolioGrid } from "@/components/projects/PortfolioGrid";
import { Button } from "@/components/ui/Button";
import { CTA } from "@/components/sections/CTA";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A selection of case studies — SaaS dashboards, e-commerce storefronts, AI products, and marketing sites — with the design decisions and results behind them.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected work"
        title={
          <>
            Work I&apos;m
            <br />
            <span className="text-gradient-accent">proud of.</span>
          </>
        }
        description="A look at real websites, stores and platforms I've designed and built — and what they do for the businesses behind them."
      >
        <Button href="/contact" size="lg">
          Start your project
          <ArrowRight width={18} height={18} />
        </Button>
      </PageHeader>

      {/* Case studies */}
      <Section className="pt-16">
        <Container>
          <div className="flex flex-col gap-28">
            {featuredProjects.map((project, i) => (
              <ProjectShowcase key={project.slug} project={project} index={i} />
            ))}
          </div>
        </Container>
      </Section>

      {/* All projects grid */}
      <Section className="border-t border-border bg-background-subtle">
        <Container>
          <SectionHeading
            eyebrow="The archive"
            title={
              <>
                Explore <span className="text-gradient-accent">everything</span>
              </>
            }
            description="Filter by discipline to browse the full body of work."
          />
          <div className="mt-14">
            <PortfolioGrid />
          </div>
        </Container>
      </Section>

      <CTA />
    </>
  );
}
