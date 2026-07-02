import type { ComponentType, SVGProps } from "react";
import { Search, PenTool, Code, Rocket } from "@/components/ui/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export interface ProcessStep {
  number: string;
  icon: Icon;
  title: string;
  description: string;
  bullets: string[];
  duration: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "We start with your goals, users, and constraints. I dig into the problem before writing a line of code so we build the right thing.",
    bullets: [
      "Goals & success metrics workshop",
      "User & competitor research",
      "Scope, timeline & fixed quote",
    ],
    duration: "Week 1",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design",
    description:
      "I translate strategy into interfaces — wireframes to polished, interactive prototypes you can click through before we build.",
    bullets: [
      "Wireframes & information architecture",
      "High-fidelity UI & design system",
      "Interactive prototype & sign-off",
    ],
    duration: "Weeks 2–3",
  },
  {
    number: "03",
    icon: Code,
    title: "Build",
    description:
      "Clean, typed, well-tested code shipped in weekly increments. You see real progress every week — no black boxes.",
    bullets: [
      "Component-driven development",
      "Weekly demos & preview links",
      "Performance & accessibility baked in",
    ],
    duration: "Weeks 3–6",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & Scale",
    description:
      "We ship to production with monitoring, docs, and a plan. Then I stick around to iterate based on real-world data.",
    bullets: [
      "Production deployment & QA",
      "Analytics, SEO & handover docs",
      "Post-launch support & iteration",
    ],
    duration: "Week 6+",
  },
];
