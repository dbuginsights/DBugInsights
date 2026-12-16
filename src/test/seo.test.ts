import { describe, expect, it } from "vitest";
import {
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
    expect(canonicalUrl("demo-work/")).toBe(`${SITE_URL}/demo-work`);
  });

  it("includes canonical, robots, og:url, and JSON-LD scripts in buildPageHead", () => {
    const head = buildPageHead({
      path: "/plans",
      title: "Plans | DBugInsights",
      description: "Transparent plans",
      jsonLd: plansCatalogJsonLd(),
    });

    expect(head.links).toContainEqual({ rel: "canonical", href: `${SITE_URL}/plans` });
    expect(head.meta).toContainEqual({ property: "og:url", content: `${SITE_URL}/plans` });
    expect(head.scripts).toHaveLength(1);
    const parsed = JSON.parse(head.scripts[0]?.children ?? "{}");
    expect(parsed["@type"]).toBe("Service");
    expect(parsed.hasOfferCatalog.itemListElement).toHaveLength(11);
  });

  it("exposes valid Organization and HowTo structured data", () => {
    const org = organizationJsonLd();
    expect(org["name"]).toBe(SITE_NAME);
    expect(org["@type"]).toBe("ProfessionalService");
    const howTo = howToJsonLd();
    expect(howTo["@type"]).toBe("HowTo");
    expect(howTo["step"]).toHaveLength(4);
  });
});
