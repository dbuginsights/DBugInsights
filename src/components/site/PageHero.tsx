import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from "react";

gsap.registerPlugin(useGSAP);

export interface HeroHighlight {
  label: string;
  value: string;
  accent?: boolean;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlights?: HeroHighlight[];
  children?: ReactNode;
}

function PageHeroCard({
  highlights,
  animateKey,
}: {
  highlights: HeroHighlight[];
  animateKey: string;
}) {
  const [cursorPhase, setCursorPhase] = useState<"hover" | "click" | "done">("hover");
  const [rippleKey, setRippleKey] = useState(0);
  const [activeRow, setActiveRow] = useState(-1);
  const [typedCount, setTypedCount] = useState(0);
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const quickTiltRef = useRef<{ rx: gsap.QuickToFunc; ry: gsap.QuickToFunc } | null>(null);

  const highlightsKey = `${animateKey}|${highlights.map((h) => `${h.label}:${h.value}`).join("|")}`;

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setCursorPhase("done");
      setActiveRow(highlights.length);
      return;
    }

    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    setCursorPhase("hover");
    setActiveRow(-1);
    setTypedCount(0);

    // 1. One-time click on load/refresh
    schedule(() => {
      setCursorPhase("click");
      setRippleKey((k) => k + 1);
    }, 240);

    schedule(() => {
      setCursorPhase("done");
    }, 620);

    // 2. Pop in each row in 3D and type out its value sequentially
    let cursorMs = 520;
    const charStep = 34;

    highlights.forEach((item, rowIndex) => {
      const rowStart = cursorMs;
      schedule(() => {
        setActiveRow(rowIndex);
        setTypedCount(0);
      }, rowStart);

      for (let i = 1; i <= item.value.length; i++) {
        schedule(() => {
          setTypedCount(i);
        }, rowStart + i * charStep);
      }

      cursorMs = rowStart + item.value.length * charStep + 130;
    });

    schedule(() => {
      setActiveRow(highlights.length);
    }, cursorMs);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [highlightsKey]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.set(stage, { rotationX: 2, rotationY: -4 });
    if (!canHover || reducedMotion) return;

    const ctx = gsap.context(() => {
      quickTiltRef.current = {
        rx: gsap.quickTo(stage, "rotationX", { duration: 0.45, ease: "power3.out" }),
        ry: gsap.quickTo(stage, "rotationY", { duration: 0.45, ease: "power3.out" }),
      };
    }, outerRef);

    return () => {
      quickTiltRef.current = null;
      ctx.revert();
    };
  }, []);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const q = quickTiltRef.current;
    if (!q) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    q.rx(-y * 12);
    q.ry(x * 14);
  }

  function handlePointerLeave() {
    const q = quickTiltRef.current;
    if (!q) return;
    q.rx(2);
    q.ry(-4);
  }

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative hidden select-none md:block"
      style={{ perspective: "1000px" }}
    >
      <div
        ref={stageRef}
        className="relative will-change-transform"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {/* 3D extruded dark backing card */}
        <div
          className="absolute inset-0 rounded-2xl bg-ink transition-transform duration-200"
          style={{
            transform:
              cursorPhase === "click"
                ? "translate3d(4px, 4px, -18px)"
                : "translate3d(7px, 7px, -18px)",
          }}
        />

        {/* Main 3D window frame */}
        <div
          className="relative overflow-hidden rounded-2xl border-2 border-ink bg-card"
          style={{ transform: "translateZ(0px)" }}
        >
          <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-2.5 text-ink-foreground">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-primary" />
              <span className="size-2.5 rounded-full bg-ink-foreground/40" />
              <span className="size-2.5 rounded-full bg-ink-foreground/20" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
              DBugInsights
            </span>
          </div>

          <div className="space-y-2.5 p-4" style={{ transformStyle: "preserve-3d" }}>
            {highlights.map((item, idx) => {
              const isVisible = idx <= activeRow;
              const isTyping = idx === activeRow;
              const displayValue = isTyping
                ? item.value.slice(0, typedCount)
                : idx < activeRow
                  ? item.value
                  : "";

              return (
                <div
                  key={item.label}
                  className={`flex items-center justify-between gap-3 rounded-xl border-2 border-ink px-3.5 py-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    item.accent ? "bg-primary" : "bg-background"
                  }`}
                  style={{
                    opacity: isVisible ? 1 : 0.14,
                    transform: isVisible
                      ? item.accent
                        ? "translateZ(24px) scale(1)"
                        : "translateZ(14px) scale(1)"
                      : "translateZ(0px) translateY(6px) scale(0.96)",
                  }}
                >
                  <span className="text-xs font-bold uppercase tracking-wide text-foreground/80">
                    {item.label}
                  </span>
                  <span className="flex min-h-[1.25rem] items-center font-display text-sm font-extrabold text-foreground">
                    <span>{displayValue}</span>
                    {isTyping && (
                      <span
                        className="ml-0.5 inline-block h-4 w-[2px] rounded-full bg-ink"
                        style={{ animation: "hero-caret 650ms steps(2, end) infinite" }}
                      />
                    )}
                  </span>
                </div>
              );
            })}
          </div>

          {/* One-time click ripple */}
          {rippleKey > 0 && (
            <span
              key={rippleKey}
              className="pointer-events-none absolute left-1/2 top-1/2 size-16 rounded-full border-[3px] border-ink"
              style={{
                transform: "translate(-50%, -50%) translateZ(30px)",
                animation: "hero-ripple 650ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            />
          )}
        </div>

        {/* One-time 3D mini cursor */}
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute left-1/2 top-1/2 size-12 transition-all duration-200 ease-out"
          style={{
            opacity: cursorPhase === "done" ? 0 : 1,
            transform:
              cursorPhase === "click"
                ? "translate(-50%, -50%) translateZ(24px) scale(0.84)"
                : cursorPhase === "done"
                  ? "translate(-50%, -50%) translateZ(48px) scale(0.9)"
                  : "translate(-58%, -40%) translateZ(44px) scale(1)",
          }}
        >
          <path
            d="M40 78 L150 52 L104 158 L88 122 L52 152 L38 135 L74 105 Z"
            fill="var(--ink)"
            stroke="var(--card)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function PageHero({ eyebrow, title, highlights, children }: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-page-hero-stagger]", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b-2 border-ink bg-secondary"
      style={{
        backgroundImage:
          "linear-gradient(to right, oklch(0.2 0.006 100 / 0.055) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.2 0.006 100 / 0.055) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-[1.25fr_minmax(280px,360px)]">
        <div>
          <p
            data-page-hero-stagger
            className="inline-block rounded-full border-2 border-ink bg-primary px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider shadow-[2px_2px_0_0_var(--ink)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            {eyebrow}
          </p>
          <h1
            data-page-hero-stagger
            className="mt-4 max-w-2xl text-4xl font-extrabold leading-[1.04] sm:text-6xl"
          >
            {title}
          </h1>
          {children && (
            <div
              data-page-hero-stagger
              className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg"
            >
              {children}
            </div>
          )}
        </div>

        {highlights && highlights.length > 0 && (
          <PageHeroCard highlights={highlights} animateKey={title} />
        )}
      </div>
    </section>
  );
}
