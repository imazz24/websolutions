import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { AuroraBackground } from "@/components/ui/AuroraBackground";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
}

/** Consistent hero header for interior pages. */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden pb-8 pt-36 sm:pt-44">
      <AuroraBackground />
      <Container className="relative flex flex-col items-center text-center">
        <Reveal>
          <Badge>{eyebrow}</Badge>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-4xl text-balance text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl sm:leading-[1.02] md:text-7xl">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {description}
          </p>
        </Reveal>
        {children && (
          <Reveal delay={0.15} className="mt-9">
            {children}
          </Reveal>
        )}
      </Container>
    </header>
  );
}
