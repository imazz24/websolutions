import { Container } from "@/components/ui/Container";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

// What I build — described by type, not by client name.
const buildTypes = [
  "E-commerce Stores",
  "Booking Systems",
  "Gym Platforms",
  "Real Estate Portals",
  "POS Systems",
  "Car Rental Apps",
  "Dashboards",
  "Multilingual Sites",
];

export function TrustMarquee() {
  return (
    <section className="border-y border-border bg-background-subtle py-12">
      <Container className="flex flex-col gap-8">
        <Reveal>
          <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-faint">
            Websites, stores & platforms I build
          </p>
        </Reveal>
        <Marquee>
          {buildTypes.map((c) => (
            <span
              key={c}
              className="select-none px-6 text-2xl font-semibold tracking-tight text-faint transition-colors hover:text-foreground sm:text-3xl"
            >
              {c}
            </span>
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
