import {
  INSTAGRAM_URL,
  PHONE_TEL,
  SITE_NAME,
  SITE_URL,
  combos,
  processSteps,
  socialPlans,
  websitePlans,
} from "./site";

export const ORGANIZATION_LOGO_URL = `${SITE_URL}/logo.png`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

interface PageHeadOptions {
  path: string;
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function canonicalUrl(path: string): string {
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return `${SITE_URL}${normalized === "/" ? "/" : normalized}`;
}

export function buildPageHead({
  path,
  title,
  description,
  keywords,
  image = DEFAULT_OG_IMAGE,
  jsonLd,
}: PageHeadOptions) {
  const url = canonicalUrl(path);
  const schemas = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: `${SITE_NAME} — Website Development & Social Media Management`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schemas.map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
}

export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["D Bug Insights", "D-Bug Insights", "DBug Insights", "dbuginsights"],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: ORGANIZATION_LOGO_URL,
      width: 512,
      height: 512,
    },
    image: ORGANIZATION_LOGO_URL,
    description:
      "DBugInsights builds static, e-commerce, and custom websites and provides 30-day social media management packs for businesses in India.",
    telephone: PHONE_TEL,
    priceRange: "₹3,999 - ₹30,998",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    knowsAbout: [
      "Website Development",
      "Static Website Design",
      "E-Commerce Website Development",
      "Custom Web Development",
      "Social Media Management",
      "Instagram Content Management",
    ],
    sameAs: [INSTAGRAM_URL],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE_TEL,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function websiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function howToJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to launch a website or social media pack with DBugInsights",
    description: "Four simple steps from discussion to launch.",
    step: processSteps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.title,
      text: s.text,
    })),
  };
}

export function plansCatalogJsonLd(): Record<string, unknown> {
  const allOffers = [
    ...websitePlans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.features.join(", "),
      price: String(p.price),
      priceCurrency: "INR",
      url: `${SITE_URL}/plans`,
      availability: "https://schema.org/InStock",
    })),
    ...socialPlans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: `${p.billing}: ${p.features.join(", ")}`,
      price: String(p.price),
      priceCurrency: "INR",
      url: `${SITE_URL}/plans`,
      availability: "https://schema.org/InStock",
    })),
    ...combos.map((c) => ({
      "@type": "Offer",
      name: c.name,
      description: `${c.website} + 1 month Social Media ${c.social}`,
      price: String(c.price),
      priceCurrency: "INR",
      url: `${SITE_URL}/plans`,
      availability: "https://schema.org/InStock",
    })),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Website Development and Social Media Management",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "IN",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "DBugInsights Plans and Combo Packages",
      itemListElement: allOffers,
    },
  };
}
