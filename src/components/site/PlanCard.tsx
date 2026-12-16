import { Check, X } from "lucide-react";
import { Tilt3D } from "@/components/site/Tilt3D";
import { cn } from "@/lib/utils";
import { type Plan, choosePlanLink, formatPrice, planPriceLabel } from "@/lib/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function ChoosePlanButton({ name, priceLabel, className }: { name: string; priceLabel: string; className?: string }) {
  return (
    <a
      href={choosePlanLink(name, priceLabel)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Choose Plan: ${name}, ${priceLabel}`}
      className={cn("btn btn-lime w-full", className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" /> Choose Plan
    </a>
  );
}

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <Tilt3D maxTilt={4} className="h-full">
      <article
        className={cn(
          "group flex h-full flex-col rounded-3xl border-2 border-ink p-6 shadow-hard sm:p-7",
          plan.featured
            ? "bg-ink text-ink-foreground shadow-hard-lime card-hover-lime"
            : "bg-card card-hover hover:bg-secondary/40",
        )}
      >
        <p
          className={cn(
            "text-xs font-bold uppercase tracking-wider",
            plan.featured ? "text-primary" : "text-muted-foreground",
          )}
        >
          {plan.billing}
        </p>
        <h3 className="mt-1 text-2xl font-extrabold">{plan.name}</h3>
        <p className="mt-4 font-display text-5xl font-extrabold">
          {formatPrice(plan.price)}
          {plan.priceSuffix && <span className="text-lg font-bold">{plan.priceSuffix}</span>}
        </p>
        <ul className="mt-6 flex-1 space-y-3 text-sm">
          {plan.features.map((f) => (
            <li key={f} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
              <Check className="mt-0.5 size-4 shrink-0 rounded-full bg-primary p-0.5 text-primary-foreground transition-transform duration-200 group-hover:scale-110" />
              <span className="min-w-0">{f}</span>
            </li>
          ))}
          {plan.notIncluded.map((f) => (
            <li key={f} className="grid grid-cols-[auto_minmax(0,1fr)] gap-2 opacity-70">
              <X className="mt-0.5 size-4 shrink-0" />
              <span className="min-w-0">{f}</span>
            </li>
          ))}
        </ul>
        <ChoosePlanButton name={plan.name} priceLabel={planPriceLabel(plan)} className="mt-7" />
      </article>
    </Tilt3D>
  );
}
