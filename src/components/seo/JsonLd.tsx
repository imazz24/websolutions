import { siteConfig } from "@/config/site";

/**
 * Structured data (schema.org) for rich search results.
 * Rendered as a static <script> — no client JS.
 */
export function JsonLd() {
  // Only include real, non-placeholder social links.
  const sameAs = (Object.values(siteConfig.socials) as string[]).filter(
    (url) => url && url !== "#",
  );

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brand,
    url: siteConfig.url,
    description: siteConfig.description,
    areaServed: "Worldwide",
    sameAs,
    knowsAbout: [
      "Web Development",
      "E-commerce",
      "Booking Systems",
      "Next.js",
      "React",
      "FastAPI",
      "PostgreSQL",
      "Multilingual Websites",
    ],
    founder: {
      "@type": "Person",
      name: siteConfig.brand,
      jobTitle: siteConfig.role,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
