import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Layers, Monitor, Smartphone } from "lucide-react";
import { Hero3DShowcase } from "@/components/site/Hero3DShowcase";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { WHATSAPP_CHAT_LINK, formatPrice, processSteps } from "@/lib/site";

const title = "DBugInsights | Websites and Social Media for Your Business";
const description =
  "DBugInsights builds websites and manages social media. See our plans or chat with us on WhatsApp.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const services = [
  {
    icon: Monitor,
    title: "Websites",
    text: "Static websites, e-commerce stores with cart and payment gateway, and fully custom websites.",
    price: `From ${formatPrice(5999)} one-time`,
  },
  {
    icon: Smartphone,
    title: "Social Media",
    text: "30-day packs with static posts, HQ reels, captions and hashtags.",
    price: `From ${formatPrice(3999)}/month`,
  },
  {
    icon: Layers,
    title: "Combos",
    text: "A website plus 1 month of social media in one package.",
    price: `From ${formatPrice(9998)}`,
  },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="text-5xl font-extrabold leading-[0.98] sm:text-7xl">
              Websites and social media for your business.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              DBugInsights builds websites and manages social media. Pick a plan, tell us what you
              need, and we take it from there.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/plans" className="btn btn-lime">
                See Plans <ArrowRight className="size-5" />
              </Link>
              <a
                href={WHATSAPP_CHAT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-light"
              >
                <WhatsAppIcon className="size-5" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <Hero3DShowcase />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-3xl font-extrabold sm:text-5xl">What we do</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="group card-hover flex flex-col rounded-3xl border-2 border-ink bg-card p-6 shadow-hard hover:bg-secondary/40">
              <span className="inline-flex size-12 items-center justify-center rounded-full border-2 border-ink bg-primary transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                <s.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-2xl font-extrabold">{s.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{s.text}</p>
              <p className="mt-4 font-bold">{s.price}</p>
            </article>
          ))}
        </div>
        <Link to="/plans" className="btn btn-light mt-10">
          View all plans and prices <ArrowRight className="size-5" />
        </Link>
      </section>

      <section className="border-y-2 border-ink bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-extrabold sm:text-5xl">
            How we work<span className="text-primary">.</span>
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li
                key={step.title}
                className="group rounded-3xl border-2 border-ink-foreground/30 p-6 transition-all duration-200 hover:-translate-y-1.5 hover:border-primary hover:bg-ink-foreground/5 hover:shadow-[5px_5px_0_0_var(--primary)]"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary font-display text-xl font-extrabold text-primary-foreground transition-transform duration-200 group-hover:scale-110">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-2xl font-extrabold">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-foreground/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="card-hover rounded-3xl border-2 border-ink bg-primary p-8 shadow-hard sm:p-12">
          <h2 className="max-w-2xl text-3xl font-extrabold sm:text-5xl">Ready to start?</h2>
          <p className="mt-3 max-w-xl text-lg">Choose a plan or send us a message on WhatsApp.</p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row">
            <Link to="/plans" className="btn btn-ink shadow-hard">
              See Plans <ArrowRight className="size-5" />
            </Link>
            <a href={WHATSAPP_CHAT_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
