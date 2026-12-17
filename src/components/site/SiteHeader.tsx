import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logoUrl from "@/assets/dbuginsights-logo.svg";
import { SITE_NAME } from "@/lib/site";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/plans", label: "Plans" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-primary">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 transition-transform duration-200 hover:-translate-y-0.5"
          onClick={() => setOpen(false)}
        >
          <span className="inline-flex h-11 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-card px-2.5 py-1 shadow-[3px_3px_0_0_var(--ink)] transition-shadow duration-200 group-hover:shadow-[4px_4px_0_0_var(--ink)] sm:h-12">
            <img
              src={logoUrl}
              alt={`${SITE_NAME} logo`}
              width={510}
              height={320}
              fetchPriority="high"
              className="h-full w-auto object-contain"
            />
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
            {SITE_NAME}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1.5 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="rounded-full border-2 px-4 py-1.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5"
              activeProps={{
                className: "border-ink bg-ink text-primary shadow-[2px_2px_0_0_var(--card)]",
              }}
              inactiveProps={{
                className:
                  "border-transparent text-ink hover:border-ink hover:bg-card hover:shadow-[2px_2px_0_0_var(--ink)]",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-xl border-2 border-ink bg-card text-ink shadow-[2px_2px_0_0_var(--ink)] transition-colors hover:bg-ink hover:text-primary md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t-2 border-ink bg-primary md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  className="block rounded-xl border-2 px-4 py-2.5 text-base font-bold transition-colors"
                  activeProps={{ className: "border-ink bg-ink text-primary" }}
                  inactiveProps={{
                    className: "border-transparent text-ink hover:border-ink hover:bg-card",
                  }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
