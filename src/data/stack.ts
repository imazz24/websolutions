/** Tech stack shown in the marquee + stack grid. Grouped by discipline. */

export interface TechItem {
  name: string;
  category: string;
}

export const techStack: TechItem[] = [
  { name: "TypeScript", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "Next.js", category: "Framework" },
  { name: "React", category: "Frontend" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Framer Motion", category: "Animation" },
  { name: "FastAPI", category: "Backend" },
  { name: "Flask", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "SQLAlchemy", category: "ORM" },
  { name: "Docker", category: "Infra" },
  { name: "next-intl", category: "i18n" },
  { name: "Leaflet", category: "Maps" },
  { name: "Flet", category: "Apps" },
  { name: "WhatsApp API", category: "Messaging" },
  { name: "Vercel", category: "Platform" },
];

export const techGroups: { label: string; items: string[] }[] = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    label: "Backend & Data",
    items: ["FastAPI", "Flask", "Python", "PostgreSQL", "SQLAlchemy"],
  },
  {
    label: "Platform & Tooling",
    items: ["Docker", "next-intl (i18n / RTL)", "Leaflet", "Flet", "Vercel"],
  },
];
