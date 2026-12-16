import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ChoosePlanButton, PlanCard } from "@/components/site/PlanCard";
import { TermsList } from "@/components/site/TermsList";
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

  return (
    <>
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
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {websitePlans.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title="Social Media" note="30 days" />
          <div className="grid gap-6 md:grid-cols-2">
            {socialPlans.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeading title="Combos" note="Website + 1 month social" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {combos.map((c) => (
              <article key={c.id} className="group card-hover flex flex-col rounded-3xl border-2 border-ink bg-card p-6 shadow-hard hover:bg-secondary/40">
                <h3 className="text-xl font-extrabold">{c.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {c.website} + 1 month Social Media {c.social}
                </p>
                <p className="mt-4 flex-1 origin-left font-display text-4xl font-extrabold transition-transform duration-200 group-hover:scale-[1.03]">{formatPrice(c.price)}</p>
                <ChoosePlanButton name={c.name} priceLabel={formatPrice(c.price)} className="mt-6" />
              </article>
            ))}
          </div>
        </section>

        <TermsList />
      </div>
    </>
  );
}
