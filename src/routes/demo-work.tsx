import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import carnivalLogo from "@/assets/demos/carnival-celebrations.png";
import cerebralLogo from "@/assets/demos/cerebral-compass.png";
import corporateLogo from "@/assets/demos/corporate-giftings.png";
import flowraLogo from "@/assets/demos/flowra-art.svg";
import lunchbagLogo from "@/assets/demos/lunchbag.png";
import mkLogo from "@/assets/demos/mk-enterprises.png";
import { PageHero } from "@/components/site/PageHero";
import { buildPageHead, demoWorkJsonLd } from "@/lib/seo";

const title = "Demo Work & Live Portfolio | DBugInsights";
const description =
  "Explore live websites and e-commerce stores built by DBugInsights across consultancy, Ayurveda, festive gifting, food delivery, and handmade art.";

interface DemoProject {
  name: string;
  url: string;
  text: string;
  logo: string;
  circleBg: string;
}

const demos: DemoProject[] = [
  {
    name: "Cerebral Compass",
    url: "https://www.cerebralcompass.in/",
    text: "Educational consultancy and admissions counselling platform for Medical, Engineering, Management, and Study Abroad programs.",
    logo: cerebralLogo,
    circleBg: "bg-white",
  },
  {
    name: "MK Enterprises",
    url: "https://www.mkenterprises.org/",
    text: "Online Ayurvedic and herbal wellness supplement store featuring oils, syrups, tablets, capsules, and pan-India delivery.",
    logo: mkLogo,
    circleBg: "bg-zinc-950",
  },
  {
    name: "Carnival Celebrations",
    url: "https://carnivalcelebrations.vercel.app/",
    text: "Online gifting store for luxury festive hampers, dry fruits, sweets, home decor, and bulk corporate or wedding gifts.",
    logo: carnivalLogo,
    circleBg: "bg-purple-50",
  },
  {
    name: "LunchBag",
    url: "https://www.lunchbag.in/",
    text: "Pure veg homemade lunch delivery service in Hyderabad bringing fresh homestyle meals straight to your desk.",
    logo: lunchbagLogo,
    circleBg: "bg-[#faf6ed]",
  },
  {
    name: "Corporate Giftings",
    url: "https://corporate-giftings.vercel.app/",
    text: "B2B corporate and Diwali gifting showcase for customizable bulk hampers with a quote enquiry workflow.",
    logo: corporateLogo,
    circleBg: "bg-white",
  },
  {
    name: "Flowra Art",
    url: "https://flowraart.in/",
    text: "Handcrafted resin art studio showcase featuring ocean-inspired keychains, jewellery, coasters, trays, and custom orders.",
    logo: flowraLogo,
    circleBg: "bg-cyan-50",
  },
];

export const Route = createFileRoute("/demo-work")({
  head: () =>
    buildPageHead({
      path: "/demo-work",
      title,
      description,
      keywords:
        "DBugInsights portfolio, live website projects India, ecommerce portfolio, Cerebral Compass, MK Enterprises, Carnival Celebrations, LunchBag, Flowra Art",
      jsonLd: demoWorkJsonLd(demos),
    }),
  component: DemoWorkPage,
});

function DemoWorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Demo Work"
        title="Live websites & projects."
        highlights={[
          { label: "Live Projects", value: `${demos.length} Websites` },
          { label: "Categories", value: "Sites & Stores" },
          { label: "Direct Preview", value: "Click to Visit", accent: true },
        ]}
      >
        Click any project box below to visit the live website directly.
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {demos.map((d) => (
            <a
              key={d.url}
              href={d.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${d.name} - Click to visit`}
              className="group card-hover flex flex-col rounded-3xl border-2 border-ink bg-card p-6 shadow-hard hover:bg-secondary/40 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span
                className={`inline-flex size-14 items-center justify-center overflow-hidden rounded-full border-2 border-ink p-1.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 ${d.circleBg}`}
              >
                <img
                  src={d.logo}
                  alt={`${d.name} logo`}
                  loading="lazy"
                  className="size-full object-contain"
                />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold">{d.name}</h2>
              <p className="mt-2 flex-1 text-muted-foreground">{d.text}</p>
              <p className="mt-4 inline-flex items-center gap-1 font-bold transition-transform duration-200 group-hover:translate-x-1">
                Click to visit <ArrowUpRight className="size-4" />
              </p>
            </a>
          ))}
        </div>
        <Link to="/plans" className="btn btn-lime mt-10">
          See Plans
        </Link>
      </section>
    </>
  );
}
