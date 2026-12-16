import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef } from "react";
import { PageHero } from "@/components/site/PageHero";
import { Tilt3D } from "@/components/site/Tilt3D";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useScroll3DReveal } from "@/lib/motion";
import { buildPageHead } from "@/lib/seo";
import { SITE_URL, processSteps } from "@/lib/site";

const title = "About and FAQs | DBugInsights";
const description =
  "About DBugInsights — websites and social media management, with answers to common questions on prices, payment and revisions.";

const faqs = [
  {
    q: "What services do you offer?",
    a: "We build websites (Static, Premium E-Commerce and Pro) and we offer 30-day social media packs. You can also take a combo of a website plus 1 month of social media.",
  },
  {
    q: "How much does a website cost?",
    a: "Static is ₹5,999, Premium E-Commerce is ₹14,999 and Pro is ₹24,999. These are one-time prices.",
  },
  {
    q: "What do I get in the Static plan?",
    a: "Up to 5 pages (Home, About, Services, Gallery, Contact), WhatsApp chat, a call button and an inquiry form. It does not include a payment gateway or product categories.",
  },
  {
    q: "Which plan do I need to sell products online?",
    a: "The Premium E-Commerce plan. It has product categories, a cart, a payment gateway (UPI, cards, netbanking), upload of up to 15 products, and an admin panel so you can add more.",
  },
  {
    q: "What is in the social media packs?",
    a: "Premium Pack (₹3,999/month): 10 static posts and 5 HQ reels with captions and hashtags. Pro Pack (₹5,999/month): 10 static posts and 10 HQ reels with content strategy, captions and hashtags. Each pack is for 30 days.",
  },
  {
    q: "Are domain and hosting included?",
    a: "No. Domain and hosting are extra, about ₹1,000-5,000 per year, and are paid by the client.",
  },
  {
    q: "How do I pay?",
    a: "50% advance, and 50% before final delivery.",
  },
  {
    q: "How many revisions do I get?",
    a: "Up to 2 minor revisions per design/page.",
  },
  {
    q: "Can I get a refund?",
    a: "There is no refund once the project has started.",
  },
  {
    q: "How do I start?",
    a: "Tap “Choose Plan” on the Plans page to message us on WhatsApp, call us, or fill in the form on the Contact page.",
  },
];

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      path: "/about",
      title,
      description,
      keywords:
        "About DBugInsights, website pricing FAQ, ecommerce store features, social media pack details, revisions policy",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: title,
          url: `${SITE_URL}/about`,
          mainEntity: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useScroll3DReveal(pageRef, [
    { trigger: "[data-about-intro]", items: "[data-about-card]", stagger: 0.1 },
    { trigger: "[data-about-faqs]", items: "[data-about-faq-box]" },
  ]);

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow="About"
        title="About DBugInsights."
        highlights={[
          { label: "Pricing", value: "100% Fixed" },
          { label: "Revisions", value: "Up to 2 / page" },
          { label: "Workflow", value: "4 Clear Steps", accent: true },
        ]}
      >
        We build websites and manage social media for your business.
      </PageHero>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6">
        <section data-about-intro className="grid gap-8 lg:grid-cols-2">
          <div data-about-card className="h-full">
            <Tilt3D maxTilt={3.5} className="h-full">
              <div className="card-hover h-full rounded-3xl border-2 border-ink bg-card p-6 shadow-hard sm:p-8">
                <h2 className="text-3xl font-extrabold sm:text-4xl">What we do</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  DBugInsights offers three website plans and two social media packs, with fixed prices
                  that you can see before you start. You can also combine a website with 1 month of
                  social media.
                </p>
                <p className="mt-4 text-lg text-muted-foreground">
                  We keep things simple: you choose a plan, we talk about what you need, and we build it.
                </p>
                <Link to="/plans" className="btn btn-lime mt-6">
                  See Plans
                </Link>
              </div>
            </Tilt3D>
          </div>
          <div data-about-card className="h-full">
            <Tilt3D maxTilt={3.5} className="h-full">
              <div className="card-hover-lime h-full rounded-3xl border-2 border-ink bg-ink p-6 text-ink-foreground shadow-hard-lime sm:p-8">
                <h2 className="text-2xl font-extrabold">Our process</h2>
                <ol className="mt-5 space-y-2">
                  {processSteps.map((s, i) => (
                    <li
                      key={s.title}
                      className="group -mx-2 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl px-2 py-2 transition-colors duration-200 hover:bg-ink-foreground/10"
                    >
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary font-extrabold text-primary-foreground transition-transform duration-200 group-hover:scale-110">
                        {i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="font-bold">{s.title}.</span>{" "}
                        <span className="text-ink-foreground/80">{s.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Tilt3D>
          </div>
        </section>

        <section data-about-faqs>
          <h2 className="text-3xl font-extrabold sm:text-4xl">FAQs</h2>
          <div data-about-faq-box>
            <Accordion type="single" collapsible className="card-hover mt-6 rounded-3xl border-2 border-ink bg-card px-5 shadow-hard sm:px-7">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="border-ink/20">
                  <AccordionTrigger className="-mx-2 rounded-xl px-2 text-left text-base font-bold transition-colors hover:bg-secondary/60 hover:no-underline sm:text-lg">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </div>
    </div>
  );
}
