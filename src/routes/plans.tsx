import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { PageHero } from "@/components/site/PageHero";
import { ChoosePlanButton, PlanCard } from "@/components/site/PlanCard";
import { TermsList } from "@/components/site/TermsList";
import { Tilt3D } from "@/components/site/Tilt3D";
import { useScroll3DReveal } from "@/lib/motion";
import { buildPageHead, plansCatalogJsonLd } from "@/lib/seo";
import { combos, formatPrice, socialPlans, websitePlans } from "@/lib/site";

const title = "Plans and Prices | Website & Social Media Packages | DBugInsights";
const description =
  "Website plans from ₹5,999 (Static, E-Commerce ₹14,999, Pro ₹24,999), social media packs from ₹3,999/month, and combo packages from ₹9,998. Choose a plan on WhatsApp.";

export const Route = createFileRoute("/plans")({
  head: () =>
    buildPageHead({
      path: "/plans",
      title,
      description,
      keywords:
        "website design pricing India, ecommerce website cost 14999, static website 5999, social media package 3999, DBugInsights plans",
      jsonLd: plansCatalogJsonLd(),
    }),
  component: PlansPage,
});

function SectionHeading({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
      <h2 className="text-3xl font-extrabold sm:text-5xl">{title}</h2>
      <p className="rounded-full border-2 border-ink bg-primary px-3 py-1 text-sm font-bold">{note}</p>
    </div>
  );
}

function PlansPage() {
  const firstWebsite = websitePlans[0];
  const firstSocial = socialPlans[0];
  const firstCombo = combos[0];
  const pageRef = useRef<HTMLDivElement>(null);

  useScroll3DReveal(pageRef, [
    { trigger: "[data-websites-grid]", items: "[data-website-card]", stagger: 0.08 },
    { trigger: "[data-social-grid]", items: "[data-social-card]", stagger: 0.08 },
    { trigger: "[data-combos-grid]", items: "[data-combo-card]", stagger: 0.07 },
    { trigger: "[data-terms-wrap]", items: "[data-terms-card]" },
  ]);

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow="Plans"
        title="Simple plans. Clear prices."
        highlights={[
          { label: "Websites", value: firstWebsite ? `From ${formatPrice(firstWebsite.price)}` : "Fixed" },
          {
            label: "Social Media",
            value: firstSocial
              ? `From ${formatPrice(firstSocial.price)}${firstSocial.priceSuffix}`
              : "Monthly",
          },
          {
            label: "Combos",
            value: firstCombo ? `From ${formatPrice(firstCombo.price)}` : "Bundles",
            accent: true,
          },
        ]}
      >
        Pick a plan and tap “Choose Plan”. It opens WhatsApp with your plan already written.
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6">
        <section>
          <SectionHeading title="Websites" note="One-time payment" />
          <div data-websites-grid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {websitePlans.map((p) => (
              <div key={p.id} data-website-card className="h-full">
                <PlanCard plan={p} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title="Social Media" note="30 days" />
          <div data-social-grid className="grid gap-6 md:grid-cols-2">
            {socialPlans.map((p) => (
              <div key={p.id} data-social-card className="h-full">
                <PlanCard plan={p} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title="Combos" note="Website + 1 month social" />
          <div data-combos-grid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {combos.map((c) => (
              <div key={c.id} data-combo-card className="h-full">
                <Tilt3D maxTilt={4} className="h-full">
                  <article className="group card-hover flex h-full flex-col rounded-3xl border-2 border-ink bg-card p-6 shadow-hard hover:bg-secondary/40">
                    <h3 className="text-xl font-extrabold">{c.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {c.website} + 1 month Social Media {c.social}
                    </p>
                    <p className="mt-4 flex-1 origin-left font-display text-4xl font-extrabold transition-transform duration-200 group-hover:scale-[1.03]">{formatPrice(c.price)}</p>
                    <ChoosePlanButton name={c.name} priceLabel={formatPrice(c.price)} className="mt-6" />
                  </article>
                </Tilt3D>
              </div>
            ))}
          </div>
        </section>

        <div data-terms-wrap>
          <div data-terms-card>
            <TermsList />
          </div>
        </div>
      </div>
    </div>
  );
}
