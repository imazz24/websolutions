import Link from "next/link";
import { navLinks, siteConfig, whatsappLink } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import {
  ArrowUpRight,
  Whatsapp,
  socialIcons,
  socialLabels,
} from "@/components/ui/icons";

export function Footer() {
  const year = 2026; // static build — avoids hydration mismatch from new Date()

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background-subtle">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
      />
      <Container className="relative py-16 sm:py-20">
        {/* Top CTA row */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-border pb-12 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-muted">
              Let&apos;s build something your competitors will wish they had.
            </p>
          </div>
          <Button href="/contact" size="lg">
            Start a project
            <ArrowUpRight width={18} height={18} />
          </Button>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-10 py-12 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.role} building fast, beautiful websites, stores and
              platforms that help brands grow.
            </p>
            <a
              href={whatsappLink("Hi Web Solutions! I'd like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent"
            >
              <Whatsapp width={16} height={16} />
              {siteConfig.whatsappDisplay}
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-faint">
              Navigate
            </h3>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-faint">
              Connect
            </h3>
            <ul className="mt-4 space-y-3">
              {(
                Object.entries(siteConfig.socials) as [
                  keyof typeof socialIcons,
                  string,
                ][]
              ).map(([key, href]) => {
                const Icon = socialIcons[key];
                return (
                  <li key={key}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {Icon && <Icon width={16} height={16} />}
                      {socialLabels[key]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-faint sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {siteConfig.availability}
          </p>
        </div>
      </Container>
    </footer>
  );
}
