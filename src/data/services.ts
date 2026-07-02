import type { ComponentType, SVGProps } from "react";
import {
  Bolt,
  Code,
  Gauge,
  Layers,
  Palette,
  Rocket,
  Search,
  Shield,
} from "@/components/ui/icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

export interface Service {
  icon: Icon;
  title: string;
  description: string;
  deliverables: string[];
  featured?: boolean;
}

export const services: Service[] = [
  {
    icon: Rocket,
    title: "E-commerce Stores",
    description:
      "Online stores that sell — polished storefronts with cart, checkout, and a secure admin panel to manage products, orders and images.",
    deliverables: [
      "Custom storefront & product pages",
      "Cart, checkout & order management",
      "Admin dashboard & inventory",
    ],
    featured: true,
  },
  {
    icon: Bolt,
    title: "Booking & SaaS Platforms",
    description:
      "Multi-tenant booking and subscription platforms — white-label branding, real slot reservations, and WhatsApp-native flows.",
    deliverables: [
      "Multi-tenant, white-label setup",
      "Booking / scheduling engine",
      "WhatsApp & notification flows",
    ],
    featured: true,
  },
  {
    icon: Layers,
    title: "Business Management Systems",
    description:
      "Dashboards and POS tools that run the whole operation — members, payments, finance, reports, audit trails and more.",
    deliverables: [
      "Custom dashboards & POS",
      "Finance, reports & analytics",
      "Roles, permissions & audit logs",
    ],
  },
  {
    icon: Code,
    title: "Full-Stack Web Development",
    description:
      "End-to-end web apps built with Next.js, FastAPI and PostgreSQL — typed, reliable, and architected to grow with your business.",
    deliverables: [
      "Next.js / React frontends",
      "FastAPI / Python backends & APIs",
      "PostgreSQL data modeling",
    ],
  },
  {
    icon: Palette,
    title: "Web Design & Multilingual",
    description:
      "Premium, responsive interfaces — with first-class Arabic, French and English support and full right-to-left layouts when you need them.",
    deliverables: [
      "Modern, responsive UI design",
      "EN · FR · AR with full RTL",
      "Dark / light theming",
    ],
  },
  {
    icon: Gauge,
    title: "SEO & Performance",
    description:
      "Fast sites that rank. Metadata, structured data, sitemaps and Core Web Vitals tuning so customers actually find and enjoy your site.",
    deliverables: [
      "On-page & technical SEO",
      "Structured data & sitemaps",
      "Core Web Vitals optimization",
    ],
  },
];

export const whyChooseMe: { icon: Icon; title: string; description: string }[] =
  [
    {
      icon: Bolt,
      title: "You work directly with me",
      description:
        "No agencies, no middlemen. You talk straight to the developer building your product — faster decisions, clearer communication.",
    },
    {
      icon: Layers,
      title: "Full-stack, end to end",
      description:
        "Frontend, backend, database and deployment — I handle the whole build, so nothing falls through the cracks between hand-offs.",
    },
    {
      icon: Palette,
      title: "Multilingual & RTL ready",
      description:
        "Arabic, French and English as first-class citizens with full right-to-left support — perfect for regional and global brands.",
    },
    {
      icon: Search,
      title: "Built to grow your brand",
      description:
        "Every project is fast, SEO-ready and made to convert visitors into customers — and it's fully handed over to you.",
    },
  ];
