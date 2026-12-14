import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ChoosePlanButton, PlanCard } from "@/components/site/PlanCard";
import { TermsList } from "@/components/site/TermsList";
import { combos, formatPrice, socialPlans, websitePlans } from "@/lib/site";

const title = "Plans and Prices | DBugInsights";
const description =
  "Website plans from ₹5,999, social media packs from ₹3,999/month, and combo packages. Choose a plan on WhatsApp.";

export const Route = createFileRoute("/plans")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
