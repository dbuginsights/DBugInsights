import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Phone } from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { InstagramIcon } from "@/components/site/InstagramIcon";
import { PageHero } from "@/components/site/PageHero";
import { Tilt3D } from "@/components/site/Tilt3D";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { useScroll3DReveal } from "@/lib/motion";
import { buildPageHead } from "@/lib/seo";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_URL,
  WHATSAPP_CHAT_LINK,
  planOptions,
} from "@/lib/site";

const title = "Contact DBugInsights | Phone, WhatsApp & Inquiry Form";
const description =
  "Contact DBugInsights to start your website or social media pack. Fill in the form, call +91 8820163300, chat on WhatsApp or message @dbuginsights on Instagram.";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      path: "/contact",
      title,
      description,
      keywords: "contact DBugInsights, website developer WhatsApp India, +91 8820163300, @dbuginsights",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: title,
        url: `${SITE_URL}/contact`,
        mainEntity: { "@id": `${SITE_URL}/#organization` },
      },
    }),
  component: ContactPage,
});

const empty = { name: "", phone: "", businessName: "", selectedPlan: "", message: "", trap: "" };
type Field = keyof typeof empty;

function ContactPage() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  useScroll3DReveal(pageRef, [
    { trigger: "[data-contact-grid]", items: "[data-contact-card]", stagger: 0.08 },
  ]);

  const submit = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        setValues(empty);
      } else {
        setFailed(true);
      }
    },
    onError: () => setFailed(true),
  });

  const set = (field: Field) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && key in empty && !next[key as Field]) {
          next[key as Field] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  return (
    <div ref={pageRef}>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        highlights={[
          { label: "Call / WhatsApp", value: PHONE_DISPLAY },
          { label: "Instagram", value: INSTAGRAM_HANDLE },
          { label: "WhatsApp", value: "Direct Chat", accent: true },
        ]}
      >
        Send us a message, call us, or chat on WhatsApp.
      </PageHero>

      <div data-contact-grid className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
        <section data-contact-card className="card-hover rounded-3xl border-2 border-ink bg-card p-6 shadow-hard sm:p-8">
          {sent ? (
            <div role="status" className="py-8 text-center">
              <CheckCircle2 className="mx-auto size-14 rounded-full bg-primary p-2" />
              <h2 className="mt-4 text-3xl font-extrabold">Message sent</h2>
              <p className="mt-2 text-muted-foreground">Thank you. We have received your message.</p>
              <button type="button" className="btn btn-light mt-6" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <h2 className="text-2xl font-extrabold sm:text-3xl">Send a message</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-bold">Name</label>
                  <input id="name" className="field" autoComplete="name" maxLength={100} value={values.name} onChange={set("name")} aria-invalid={!!errors.name} />
                  {errors.name && <p className="mt-1 text-sm font-semibold text-destructive">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-bold">Phone</label>
                  <input id="phone" type="tel" className="field" autoComplete="tel" maxLength={20} value={values.phone} onChange={set("phone")} aria-invalid={!!errors.phone} />
                  {errors.phone && <p className="mt-1 text-sm font-semibold text-destructive">{errors.phone}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="businessName" className="mb-1.5 block text-sm font-bold">Business name</label>
                <input id="businessName" className="field" autoComplete="organization" maxLength={150} value={values.businessName} onChange={set("businessName")} />
                {errors.businessName && <p className="mt-1 text-sm font-semibold text-destructive">{errors.businessName}</p>}
              </div>
              <div>
                <label htmlFor="selectedPlan" className="mb-1.5 block text-sm font-bold">Selected plan</label>
                <select id="selectedPlan" className="field" value={values.selectedPlan} onChange={set("selectedPlan")}>
                  <option value="">Choose a plan</option>
                  {planOptions.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-bold">Message</label>
                <textarea id="message" rows={5} className="field" maxLength={2000} value={values.message} onChange={set("message")} />
                {errors.message && <p className="mt-1 text-sm font-semibold text-destructive">{errors.message}</p>}
              </div>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" tabIndex={-1} autoComplete="off" value={values.trap} onChange={set("trap")} />
              </div>
              {failed && (
                <p role="alert" className="rounded-xl border-2 border-destructive p-3 text-sm font-semibold text-destructive">
                  Your message was not sent. Please try again, or contact us on WhatsApp.
                </p>
              )}
              <button type="submit" className="btn btn-lime w-full sm:w-auto" disabled={mutation.isPending}>
                {mutation.isPending ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </section>

        <aside className="space-y-4">
          <div data-contact-card>
            <Tilt3D maxTilt={4.5}>
              <a href={`tel:${PHONE_TEL}`} className="group card-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-3xl border-2 border-ink bg-card p-5 shadow-hard hover:bg-secondary/40">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"><Phone className="size-6" /></span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-muted-foreground">Call</span>
                  <span className="block text-xl font-extrabold">{PHONE_DISPLAY}</span>
                </span>
              </a>
            </Tilt3D>
          </div>
          <div data-contact-card>
            <Tilt3D maxTilt={4.5}>
              <a href={WHATSAPP_CHAT_LINK} target="_blank" rel="noopener noreferrer" className="group card-hover grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-3xl border-2 border-ink bg-card p-5 shadow-hard hover:bg-secondary/40">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"><WhatsAppIcon className="size-6" /></span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-muted-foreground">WhatsApp</span>
                  <span className="block text-xl font-extrabold">Chat with us</span>
                </span>
              </a>
            </Tilt3D>
          </div>
          <div data-contact-card>
            <Tilt3D maxTilt={4.5}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="group card-hover-lime grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-3xl border-2 border-ink bg-ink p-5 text-ink-foreground shadow-hard-lime">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"><InstagramIcon className="size-6" /></span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-primary">Instagram</span>
                  <span className="block truncate text-xl font-extrabold">{INSTAGRAM_HANDLE}</span>
                </span>
              </a>
            </Tilt3D>
          </div>
        </aside>
      </div>
    </div>
  );
}
