import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import logoUrl from "@/assets/dbuginsights-logo.svg";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_NAME,
  WHATSAPP_CHAT_LINK,
  terms,
} from "@/lib/site";
import { InstagramIcon } from "./InstagramIcon";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1fr_1.4fr]">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-3 transition-transform duration-200 hover:scale-[1.02]"
          >
            <span className="inline-flex items-center justify-center rounded-lg bg-white px-2 py-1">
              <img
                src={logoUrl}
                alt={`${SITE_NAME} logo`}
                width={510}
                height={320}
                className="h-7 w-auto"
              />
            </span>
            <span className="font-display text-2xl font-extrabold">
              <span className="text-primary">DBug</span>Insights
            </span>
          </Link>
          <p className="mt-3 text-sm text-ink-foreground/75">
            Websites and social media for your business.
          </p>
          <ul className="mt-5 space-y-3 text-sm font-semibold">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:text-primary">
                <Phone className="size-4 shrink-0" /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_CHAT_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:text-primary"
              >
                <WhatsAppIcon className="size-4 shrink-0" /> WhatsApp
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-all duration-200 hover:translate-x-1 hover:text-primary"
              >
                <InstagramIcon className="size-4 shrink-0" /> {INSTAGRAM_HANDLE}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-bold uppercase tracking-wider text-primary">Pages</p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            <li><Link to="/" className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-primary">Home</Link></li>
            <li><Link to="/plans" className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-primary">Plans</Link></li>
            <li><Link to="/demo-work" className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-primary">Demo Work</Link></li>
            <li><Link to="/about" className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-primary">About</Link></li>
            <li><Link to="/contact" className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-primary">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-primary">Terms</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ink-foreground/85">
            {terms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 pr-24 text-xs text-ink-foreground/70 sm:px-6">
          <p>© {SITE_NAME}</p>
        </div>
      </div>
    </footer>
  );
}
