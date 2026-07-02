import { siteConfig, whatsappLink } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ArrowRight, Whatsapp } from "@/components/ui/icons";

export function CTA() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl border border-border bg-surface px-6 py-20 text-center sm:px-16">
            {/* Ambient background */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10"
            >
              <div className="absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]" />
              <div className="absolute bottom-0 left-1/4 h-56 w-72 rounded-full bg-accent-3/15 blur-[100px]" />
              <div className="absolute inset-0 grid-bg opacity-40" />
            </div>

            <div className="mx-auto flex max-w-2xl flex-col items-center">
              <Badge dot>{siteConfig.availability}</Badge>
              <h2 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">
                Let&apos;s build something
                <br />
                <span className="text-gradient-accent">worth remembering.</span>
              </h2>
              <p className="mt-6 text-lg text-muted">
                Tell me about your project. I&apos;ll reply within a few hours
                with honest thoughts and clear next steps.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact" size="lg">
                  Start a project
                  <ArrowRight width={18} height={18} />
                </Button>
                <Button
                  href={whatsappLink(
                    "Hi Web Solutions! I'd like to discuss a project.",
                  )}
                  size="lg"
                  variant="secondary"
                >
                  <Whatsapp width={18} height={18} />
                  {siteConfig.whatsappDisplay}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
