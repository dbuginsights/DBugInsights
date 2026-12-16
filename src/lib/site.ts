export const SITE_NAME = "DBugInsights";
export const SITE_URL = "https://www.dbuginsights.in";
export const PHONE_DISPLAY = "+91 8820163300";
export const PHONE_TEL = "+918820163300";
export const WHATSAPP_NUMBER = "918820163300";
export const INSTAGRAM_HANDLE = "@dbuginsights";
export const INSTAGRAM_URL = "https://www.instagram.com/dbuginsights";

export function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  /** Shown after the price, e.g. "/month". */
  priceSuffix: string;
  billing: string;
  features: string[];
  notIncluded: string[];
  featured: boolean;
}

export const websitePlans: Plan[] = [
  {
    id: "static",
    name: "Static Website",
    price: 5999,
    priceSuffix: "",
    billing: "One-time",
    features: [
      "Up to 5 pages (Home, About, Services, Gallery, Contact)",
      "WhatsApp chat",
      "Call button",
      "Inquiry form",
    ],
    notIncluded: ["No payment gateway", "No product category"],
    featured: false,
  },
  {
    id: "ecommerce",
    name: "Premium E-Commerce Website",
    price: 14999,
    priceSuffix: "",
    billing: "One-time",
    features: [
      "Product categories",
      "Cart",
      "Payment gateway (UPI, cards, netbanking)",
      "Upload of up to 15 products",
      "Admin panel to add more products",
    ],
    notIncluded: [],
    featured: true,
  },
  {
    id: "pro",
    name: "Pro Website",
    price: 24999,
    priceSuffix: "",
    billing: "One-time",
    features: [
      "Custom design and features as per your choice",
      "Priority support",
      "Speed optimization",
      "Custom integrations",
    ],
    notIncluded: [],
    featured: false,
  },
];

export const socialPlans: Plan[] = [
  {
    id: "social-premium",
    name: "Social Media Premium Pack",
    price: 3999,
    priceSuffix: "/month",
    billing: "30 days",
    features: ["10 static posts", "5 HQ reels", "Captions", "Hashtags"],
    notIncluded: [],
    featured: false,
  },
  {
    id: "social-pro",
    name: "Social Media Pro Pack",
    price: 5999,
    priceSuffix: "/month",
    billing: "30 days",
    features: ["10 static posts", "10 HQ reels", "Content strategy", "Captions", "Hashtags"],
    notIncluded: [],
    featured: true,
  },
];

export interface Combo {
  id: string;
  name: string;
  website: string;
  social: string;
  price: number;
}

export const combos: Combo[] = [
  { id: "static-premium", name: "Static + Premium Combo", website: "Static website", social: "Premium Pack", price: 9998 },
  { id: "static-pro", name: "Static + Pro Combo", website: "Static website", social: "Pro Pack", price: 11998 },
  { id: "ecommerce-premium", name: "E-Commerce + Premium Combo", website: "E-Commerce website", social: "Premium Pack", price: 18998 },
  { id: "ecommerce-pro", name: "E-Commerce + Pro Combo", website: "E-Commerce website", social: "Pro Pack", price: 20998 },
  { id: "custom-premium", name: "Custom + Premium Combo", website: "Custom (Pro) website", social: "Premium Pack", price: 28998 },
  { id: "custom-pro", name: "Custom + Pro Combo", website: "Custom (Pro) website", social: "Pro Pack", price: 30998 },
];

export function planPriceLabel(plan: Pick<Plan, "price" | "priceSuffix">): string {
  return `${formatPrice(plan.price)}${plan.priceSuffix}`;
}

/** WhatsApp link with a pre-filled message naming the plan and its price. */
export function choosePlanLink(planName: string, priceLabel: string): string {
  const text = `Hi DBugInsights, I want to choose this plan: ${planName} - ${priceLabel}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_CHAT_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi DBugInsights, I want to know more about your services.",
)}`;

/** Options for the "selected plan" field of the contact form. */
export const planOptions: string[] = [
  ...websitePlans.map((p) => `${p.name} - ${planPriceLabel(p)}`),
  ...socialPlans.map((p) => `${p.name} - ${planPriceLabel(p)}`),
  ...combos.map((c) => `${c.name} - ${formatPrice(c.price)}`),
  "Not sure yet",
];

export const terms: string[] = [
  "Domain and hosting are extra, about ₹1,000-5,000 per year, paid by the client.",
  "50% advance, 50% before final delivery.",
  "Up to 2 minor revisions per design/page.",
  "No refund once the project has started.",
];

export const processSteps = [
  { title: "Discuss", text: "Tell us about your business and choose a plan." },
  { title: "Build", text: "We design and build your website or your social media content." },
  { title: "Revise", text: "You check the work. Up to 2 minor revisions per design or page." },
  { title: "Launch", text: "After the final payment, we deliver and your project goes live." },
] as const;
