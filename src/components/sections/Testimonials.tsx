import { testimonials } from "@/data/testimonials";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup } from "@/components/ui/Reveal";
import { RevealItem } from "@/components/ui/RevealItem";
import { Quote } from "@/components/ui/icons";

export function Testimonials() {
  return (
    <Section className="border-y border-border bg-background-subtle">
      <Container>
        <SectionHeading
          eyebrow="Kind words"
          title={
            <>
              Businesses I&apos;ve
              <br /> <span className="text-gradient-accent">worked with</span>
            </>
          }
          description="Don't take my word for it — here's what the people who bet on me have to say."
        />

        <RevealGroup className="mt-16 grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <RevealItem
              key={t.name}
              className="relative flex flex-col rounded-2xl border border-border bg-surface p-8 card-hover"
            >
              <Quote className="text-accent/20" width={36} height={36} />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-foreground/90">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-3.5 border-t border-border pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-sm font-semibold text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
