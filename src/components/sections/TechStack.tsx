import { techStack, techGroups } from "@/data/stack";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/ui/Marquee";
import { RevealGroup } from "@/components/ui/Reveal";
import { RevealItem } from "@/components/ui/RevealItem";

export function TechStack() {
  return (
    <Section className="overflow-hidden border-y border-border bg-background-subtle">
      <Container>
        <SectionHeading
          eyebrow="Tech stack"
          title={
            <>
              Modern tools,
              <br /> <span className="text-gradient-accent">battle-tested</span>
            </>
          }
          description="A carefully chosen stack that balances developer velocity with the performance and reliability your product needs."
        />
      </Container>

      {/* Marquee rows */}
      <div className="mt-14 flex flex-col gap-4">
        <Marquee>
          {techStack.map((t) => (
            <TechPill key={t.name} name={t.name} />
          ))}
        </Marquee>
        <Marquee reverse>
          {[...techStack].reverse().map((t) => (
            <TechPill key={t.name} name={t.name} />
          ))}
        </Marquee>
      </div>

      {/* Grouped grid */}
      <Container className="mt-16">
        <RevealGroup className="grid gap-4 md:grid-cols-3">
          {techGroups.map((group) => (
            <RevealItem
              key={group.label}
              className="rounded-2xl border border-border bg-surface p-6"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                {group.label}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-background-subtle px-3 py-1.5 text-sm text-foreground/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}

function TechPill({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-base font-medium text-foreground/90">
      <span className="h-2 w-2 rounded-full bg-gradient-to-br from-accent to-accent-2" />
      {name}
    </span>
  );
}
