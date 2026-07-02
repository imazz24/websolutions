/**
 * Projects described by what they are (not by client / project names).
 * Each renders as an interactive card and a full case-study section.
 * `visual` drives the generated browser mockup (no external images required —
 * keeps the site fast and fully static). Add `liveUrl` / `sourceUrl` whenever
 * a project has a public link.
 */

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  description: string;
  features: string[];
  /** Honest highlight chips (not fabricated business metrics). */
  metrics: { value: string; label: string }[];
  liveUrl?: string;
  sourceUrl?: string;
  featured: boolean;
  visual: {
    from: string;
    to: string;
    kind: "dashboard" | "commerce" | "landing" | "app";
  };
}

export const projects: Project[] = [
  {
    slug: "booking-system",
    title: "Booking System",
    tagline: "A white-label booking platform that runs on WhatsApp",
    category: "SaaS · Booking",
    year: "2025",
    description:
      "A premium, multi-tenant booking platform for appointment businesses — salons, barbershops, clinics, spas and gyms. Customers book in seconds on a fully branded page; the slot is reserved in the database (no double-bookings) and handed off as a pre-filled WhatsApp message. No online payments required.",
    features: [
      "Multi-tenant with per-brand theming",
      "WhatsApp-native booking flow",
      "Real DB slot reservation (no clashes)",
      "EN · FR · AR with full RTL support",
    ],
    metrics: [
      { value: "3", label: "Languages + RTL" },
      { value: "Multi", label: "Tenant SaaS" },
      { value: "0", label: "Double-bookings" },
    ],
    featured: true,
    visual: { from: "#5b5bd6", to: "#06b6d4", kind: "app" },
  },
  {
    slug: "ecommerce-store",
    title: "E-commerce Store",
    tagline: "A luxury online store, end to end",
    category: "E-commerce · Storefront",
    year: "2025",
    description:
      "A complete online store for a fragrance business — a polished storefront, product catalog, cart and checkout, plus a secure admin panel to manage products, images and orders, all in a fast and fully responsive experience.",
    features: [
      "Product catalog with rich detail pages",
      "Cart & streamlined checkout",
      "Secure admin dashboard & order management",
      "SEO-ready, fast, fully responsive",
    ],
    metrics: [
      { value: "Full", label: "Store + admin" },
      { value: "SEO", label: "Optimized" },
      { value: "100%", label: "Responsive" },
    ],
    featured: true,
    visual: { from: "#8b5cf6", to: "#ec4899", kind: "commerce" },
  },
  {
    slug: "gym-platform",
    title: "Gym Management Platform",
    tagline: "Everything to run a gym, in one place",
    category: "Platform · Fitness",
    year: "2025",
    description:
      "A full gym management platform available as both a desktop app and a matching web app that share one design and feature set: members, payments, check-in, leave, expenses, maintenance, employees, activity tracking, products, finance, reports and audit logs — everything a gym needs to run.",
    features: [
      "Members, payments & check-in tracking",
      "Finance, expenses & reporting",
      "Birthday alerts & broadcast messaging",
      "Desktop + web, one shared design",
    ],
    metrics: [
      { value: "15+", label: "Modules" },
      { value: "2", label: "Apps, one design" },
      { value: "Full", label: "Audit trail" },
    ],
    featured: true,
    visual: { from: "#ef4444", to: "#f59e0b", kind: "dashboard" },
  },
  {
    slug: "fashion-delivery",
    title: "Fashion Store + Delivery",
    tagline: "E-commerce with live delivery tracking",
    category: "E-commerce · Delivery",
    year: "2025",
    description:
      "An online fashion store with a full delivery workflow — customers order and track their delivery on a live map, drivers get their own view, and admins manage products, orders and drivers from a single dashboard.",
    features: [
      "Storefront, cart & checkout",
      "Live order tracking on a map",
      "Dedicated driver & admin views",
      "CSV import & bulk image tools",
    ],
    metrics: [
      { value: "3", label: "Roles: shop·driver·admin" },
      { value: "Live", label: "Map tracking" },
      { value: "Bulk", label: "Product tools" },
    ],
    featured: false,
    visual: { from: "#10b981", to: "#06b6d4", kind: "app" },
  },
  {
    slug: "real-estate-platform",
    title: "Real Estate Platform",
    tagline: "Bilingual platform to rent & sell property",
    category: "PropTech · Web",
    year: "2025",
    description:
      "A bilingual (Arabic / English) real-estate platform where companies manage their properties, rentals, buyers, renters and agents from their own logins, while a platform admin oversees everything. Interactive maps make browsing listings effortless.",
    features: [
      "Company logins & role-based access",
      "Property, rental & client management",
      "Interactive map listings",
      "Full Arabic / English RTL-LTR",
    ],
    metrics: [
      { value: "AR·EN", label: "Bilingual" },
      { value: "Maps", label: "Interactive" },
      { value: "Multi", label: "Company roles" },
    ],
    featured: false,
    visual: { from: "#6366f1", to: "#a78bfa", kind: "landing" },
  },
  {
    slug: "car-rental",
    title: "Car Rental System",
    tagline: "Manage fleets, clients & rentals",
    category: "Web App · Booking",
    year: "2024",
    description:
      "A bilingual (English / Arabic) car-rental management app that tracks companies, their fleets, clients and rental contracts — linking clients to cars and companies with clean, reliable data and a fast RTL-aware interface.",
    features: [
      "Fleet & vehicle management",
      "Client & license tracking",
      "Rental contracts & scheduling",
      "English / Arabic RTL interface",
    ],
    metrics: [
      { value: "EN·AR", label: "Bilingual" },
      { value: "Fleet", label: "Management" },
      { value: "Fast", label: "Lightweight" },
    ],
    featured: false,
    visual: { from: "#f59e0b", to: "#ef4444", kind: "dashboard" },
  },
  {
    slug: "pos-system",
    title: "Point-of-Sale System",
    tagline: "POS for mobile & desktop",
    category: "POS · Retail",
    year: "2024",
    description:
      "An async point-of-sale system for a lounge, running on both mobile and desktop. Staff accounts, a full audit trail, loyalty discounts, receipt printing, CSV/PDF reports and WhatsApp broadcast to saved clients — a complete counter-to-back-office toolkit.",
    features: [
      "Staff accounts & audit trail",
      "Loyalty discounts & receipts",
      "CSV / PDF reporting",
      "WhatsApp broadcast to clients",
    ],
    metrics: [
      { value: "2", label: "Mobile + desktop" },
      { value: "Audit", label: "Full trail" },
      { value: "PDF", label: "Reports" },
    ],
    featured: false,
    visual: { from: "#06b6d4", to: "#5b5bd6", kind: "app" },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
