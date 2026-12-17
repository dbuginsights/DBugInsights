import { describe, expect, it } from "vitest";
import {
  DEFAULT_OG_IMAGE,
  ORGANIZATION_LOGO_URL,
  buildPageHead,
  canonicalUrl,
  howToJsonLd,
  organizationJsonLd,
  plansCatalogJsonLd,
} from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

describe("SEO, AEO & GEO metadata", () => {
  it("builds normalized canonical URLs under the production domain", () => {
    expect(canonicalUrl("/")).toBe(`${SITE_URL}/`);
    expect(canonicalUrl("/plans")).toBe(`${SITE_URL}/plans`);
    expect(canonicalUrl("about/")).toBe(`${SITE_URL}/about`);
  });

  it("includes canonical, robots, og:url, og:image, and JSON-LD scripts in buildPageHead", () => {
    const head = buildPageHead({
      path: "/plans",
      title: "Plans | DBugInsights",
      description: "Transparent plans",
      jsonLd: plansCatalogJsonLd(),
    });

    expect(head.links).toContainEqual({ rel: "canonical", href: `${SITE_URL}/plans` });
    expect(head.meta).toContainEqual({ property: "og:url", content: `${SITE_URL}/plans` });
    expect(head.meta).toContainEqual({ property: "og:image", content: DEFAULT_OG_IMAGE });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: DEFAULT_OG_IMAGE });
    expect(head.scripts).toHaveLength(1);
    const parsed = JSON.parse(head.scripts[0]?.children ?? "{}");
    expect(parsed["@type"]).toBe("Service");
    expect(parsed.hasOfferCatalog.itemListElement).toHaveLength(11);
  });

  it("exposes valid Organization (with PNG logo and alternateName) and HowTo structured data", () => {
    const org = organizationJsonLd();
    expect(org["name"]).toBe(SITE_NAME);
    expect(org["@type"]).toBe("ProfessionalService");
    expect(org["alternateName"]).toContain("D Bug Insights");
    expect(org["logo"]).toEqual({
      "@type": "ImageObject",
      url: ORGANIZATION_LOGO_URL,
      width: 512,
      height: 512,
    });
    const howTo = howToJsonLd();
    expect(howTo["@type"]).toBe("HowTo");
    expect(howTo["step"]).toHaveLength(4);
  });
});
