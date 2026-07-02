/**
 * Single source of truth for brand + contact details.
 * Edit this file to update the whole site.
 */

export const siteConfig = {
  // Brand (a logo image is used as the mark — see /public/logo.png)
  name: "Web Solutions",
  brand: "Web Solutions",
  role: "Full Stack Web Developer",

  // Change to your production domain before deploying (SEO / OG / sitemap).
  url: "https://websolutions.dev",
  locale: "en_US",

  tagline: "Grow your brand.",
  description:
    "Web Solutions — a full-stack web developer building fast, beautiful websites, online stores, booking systems, and business platforms that help your brand grow.",

  // One-liner under the hero headline
  intro:
    "I'm a full-stack web developer. I build websites, e-commerce stores, booking systems, and management platforms that help your brand grow — designed to feel premium and built to perform.",

  // Primary contact = WhatsApp
  whatsappNumber: "96170858510",
  whatsappDisplay: "+961 70 858 510",
  email: "", // add a business email later if you want an email button
  location: "Lebanon · Available worldwide",
  availability: "Available for freelance projects",

  socials: {
    whatsapp: "https://wa.me/96170858510",
    instagram:
      "https://www.instagram.com/web_solutionslb?igsh=dXM3NHFrc3h0emF1",
    tiktok:
      "https://www.tiktok.com/@web_solutionslb?_r=1&_t=ZS-97glZk4Vilx",
  },

  // Headline stats (capability-based, not project counts)
  stats: [
    { value: 3, suffix: "", label: "Languages (EN·FR·AR)" },
    { value: 24, suffix: "h", label: "Fast reply time" },
    { value: 100, suffix: "%", label: "Responsive & SEO" },
    { value: 100, suffix: "%", label: "Handed over to you" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Prefilled WhatsApp link helper. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
] as const;
