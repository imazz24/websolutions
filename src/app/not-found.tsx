import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { ArrowRight } from "@/components/ui/icons";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden">
      <AuroraBackground />
      <Container className="relative flex flex-col items-center text-center">
        <span className="bg-gradient-to-br from-accent to-accent-2 bg-clip-text font-display text-[8rem] font-bold leading-none text-transparent sm:text-[12rem]">
          404
        </span>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">
          This page wandered off.
        </h1>
        <p className="mt-4 max-w-md text-muted">
          The link may be broken, or the page may have moved. Let&apos;s get you
          back on track.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back home
            <ArrowRight width={18} height={18} />
          </Button>
          <Button href="/portfolio" size="lg" variant="secondary">
            View my work
          </Button>
        </div>
      </Container>
    </section>
  );
}
