import type { Metadata } from "next";
import { siteConfig, whatsappLink } from "@/config/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { Whatsapp, socialIcons, socialLabels, Check } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with ${siteConfig.name}. Tell me about your idea and I'll get back to you within 24 hours.`,
};

const expectations = [
  "A reply within 24 hours",
  "An honest take on your project",
  "Clear next steps — no pressure",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s make it
            <br />
            <span className="text-gradient-accent">happen.</span>
          </>
        }
        description="Whether you have a fully-formed brief or just the spark of an idea, I'd love to hear about it. Drop me a line below."
      />

      <Section className="pt-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            {/* Left — info */}
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <h2 className="text-2xl font-semibold">
                  Prefer to chat? Message me on WhatsApp.
                </h2>
                <a
                  href={whatsappLink(
                    "Hi Web Solutions! I'd like to discuss a project.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4 text-lg font-medium transition-colors hover:border-border-strong"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-500">
                    <Whatsapp width={20} height={20} />
                  </span>
                  {siteConfig.whatsappDisplay}
                </a>

                <div className="mt-8 space-y-3">
                  {expectations.map((e) => (
                    <div key={e} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                        <Check width={14} height={14} />
                      </span>
                      <span className="text-muted">{e}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 border-t border-border pt-8">
                  <p className="text-sm font-medium text-faint">
                    {siteConfig.location}
                  </p>
                  <div className="mt-4 flex gap-3">
                    {(
                      Object.entries(siteConfig.socials) as [
                        keyof typeof socialIcons,
                        string,
                      ][]
                    ).map(([key, href]) => {
                      const Icon = socialIcons[key];
                      return (
                        <a
                          key={key}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={socialLabels[key]}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
                        >
                          {Icon && <Icon width={19} height={19} />}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right — form */}
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
