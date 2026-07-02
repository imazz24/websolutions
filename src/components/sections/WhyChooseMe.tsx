import { whyChooseMe } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup } from "@/components/ui/Reveal";
import { RevealItem } from "@/components/ui/RevealItem";

export function WhyChooseMe() {
  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Why me"
          title={
            <>
              The difference is in
              <br /> <span className="text-gradient-accent">the details</span>
            </>
          }
          description="Anyone can write code. I care about the things that actually make a product succeed — and I sweat every one of them."
        />

        <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2">
          {whyChooseMe.map((item) => {
            const Icon = item.icon;
            return (
              <RevealItem
                key={item.title}
                className="group relative flex items-start gap-5 overflow-hidden rounded-2xl border border-border bg-surface p-7 card-hover"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/15 to-accent-2/10 text-accent">
                  <Icon width={24} height={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </Section>
  );
}
