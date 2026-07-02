import { services } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup } from "@/components/ui/Reveal";
import { ServiceCard } from "./ServiceCard";

export function ServicesPreview() {
  return (
    <Section className="border-y border-border bg-background-subtle">
      <Container>
        <SectionHeading
          eyebrow="What I do"
          title={
            <>
              Everything you need to
              <br /> <span className="text-gradient-accent">launch and grow</span>
            </>
          }
          description="Design and engineering under one roof — so nothing gets lost in translation between the two."
        />

        <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
