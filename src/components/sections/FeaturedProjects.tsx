import { featuredProjects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";

export function FeaturedProjects() {
  return (
    <Section id="work">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Projects that moved
              <br /> the <span className="text-gradient-accent">metrics</span>
            </>
          }
          description="A few recent builds where thoughtful design and solid engineering translated directly into growth."
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </RevealGroup>

        <Reveal delay={0.1} className="mt-14 flex justify-center">
          <Button href="/portfolio" variant="outline" size="lg">
            Explore all work
            <ArrowRight width={18} height={18} />
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
