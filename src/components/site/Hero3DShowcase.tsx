import gsap from "gsap";
import { type CSSProperties, type PointerEvent, useEffect, useRef, useState } from "react";
import { formatPrice, socialPlans, websitePlans } from "@/lib/site";

type Phase = "preclick" | "clicking" | "typing-web" | "typing-social" | "settled";

const firstWebsite = websitePlans[0];
const firstSocial = socialPlans[0];
const WEBSITE_PRICE = firstWebsite ? formatPrice(firstWebsite.price) : "";
const SOCIAL_PRICE = firstSocial
  ? `${formatPrice(firstSocial.price)}${firstSocial.priceSuffix}`
  : "";
const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function Hero3DShowcase() {
  const [phase, setPhase] = useState<Phase>("preclick");
  const [webChars, setWebChars] = useState(0);
  const [socialChars, setSocialChars] = useState(0);
  const [rippleKey, setRippleKey] = useState(0);
  const [runId, setRunId] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const quickTiltRef = useRef<{ rx: gsap.QuickToFunc; ry: gsap.QuickToFunc } | null>(null);

  useEffect(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setPhase("settled");
      setWebChars(WEBSITE_PRICE.length);
      setSocialChars(SOCIAL_PRICE.length);
      return;
    }

    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };

    setPhase("preclick");
    setWebChars(0);
    setSocialChars(0);

    // 1. Cursor clicks into the lime disc
    schedule(() => {
      setPhase("clicking");
      setRippleKey((k) => k + 1);
    }, 350);

    // 2. Top-right website price card pops in 3D and types out
    const webStart = 760;
    const webStep = 75;
    schedule(() => setPhase("typing-web"), webStart);
    for (let i = 1; i <= WEBSITE_PRICE.length; i++) {
      schedule(() => setWebChars(i), webStart + i * webStep);
    }

    // 3. Bottom-left social media price card pops in 3D and types out
    const socialStart = webStart + WEBSITE_PRICE.length * webStep + 240;
    const socialStep = 60;
    schedule(() => setPhase("typing-social"), socialStart);
    for (let i = 1; i <= SOCIAL_PRICE.length; i++) {
      schedule(() => setSocialChars(i), socialStart + i * socialStep);
    }

    // 4. Settle in 3D state (one-time per page load/refresh)
    const settledAt = socialStart + SOCIAL_PRICE.length * socialStep + 140;
    schedule(() => setPhase("settled"), settledAt);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [runId]);

  const showWebCard = phase === "typing-web" || phase === "typing-social" || phase === "settled";
  const showSocialCard = phase === "typing-social" || phase === "settled";
  const isClicking = phase === "clicking";

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    const ctx = gsap.context(() => {
      quickTiltRef.current = {
        rx: gsap.quickTo(stage, "rotationX", { duration: 0.5, ease: "power3.out" }),
        ry: gsap.quickTo(stage, "rotationY", { duration: 0.5, ease: "power3.out" }),
      };
    }, stageRef);

    return () => {
      quickTiltRef.current = null;
      ctx.revert();
    };
  }, []);

  function handlePointerMove(e: PointerEvent<HTMLButtonElement>) {
    const q = quickTiltRef.current;
    if (!q) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    q.rx(-y * 16);
    q.ry(x * 18);
  }

  function handlePointerLeave() {
    const q = quickTiltRef.current;
    if (!q) return;
    q.rx(0);
    q.ry(0);
  }

  function handleReplay() {
    setRunId((id) => id + 1);
  }

  return (
    <button
      type="button"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleReplay}
      aria-label={`Websites from ${WEBSITE_PRICE}, Social media from ${SOCIAL_PRICE}. Replay animation.`}
      title="Click to replay animation"
      className="relative mx-auto block aspect-square w-full max-w-sm cursor-pointer select-none rounded-full border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:max-w-md"
      style={{ perspective: "1000px" }}
    >
      <div
        ref={stageRef}
        aria-hidden="true"
        className="relative size-full will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          animation: "hero-float 6s ease-in-out infinite",
        }}
      >
        {/* 3D extruded dark rim behind the lime disc */}
        <div
          className="absolute inset-[8%] rounded-full bg-ink transition-transform duration-200"
          style={{
            transform: isClicking
              ? "translate3d(6px, 8px, -22px) scale(0.96)"
              : "translate3d(10px, 12px, -22px)",
          }}
        />

        {/* Main 3D lime disc with soft specular sheen */}
        <div
          className="absolute inset-[8%] rounded-full border-2 border-ink bg-primary transition-transform duration-200 ease-out"
          style={{
            transform: isClicking ? "translateZ(-6px) scale(0.96)" : "translateZ(0px) scale(1)",
            backgroundImage:
              "radial-gradient(circle at 28% 24%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 58%)",
          }}
        />

        {/* Click ripple & radial spark burst anchored at the cursor tip */}
        {rippleKey > 0 && (
          <div
            key={rippleKey}
            className="pointer-events-none absolute left-[74%] top-[27%]"
            style={{ transform: "translateZ(20px)" }}
          >
            <span
              className="absolute size-14 rounded-full border-[3px] border-ink"
              style={{ animation: "hero-ripple 650ms cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
            />
            <span
              className="absolute size-14 rounded-full border-2 border-card"
              style={{
                animation: "hero-ripple 700ms cubic-bezier(0.16, 1, 0.3, 1) 90ms forwards",
                opacity: 0,
              }}
            />
            {SPARK_ANGLES.map((deg) => (
              <span
                key={deg}
                className="absolute left-0 top-0 h-3 w-0.5 origin-center rounded-full bg-ink"
                style={
                  {
                    "--spark-angle": `${deg}deg`,
                    animation: "hero-spark 520ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}

        {/* 3D Cursor soft shadow on the disc */}
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 size-full transition-transform duration-150 ease-out"
          style={{
            transform: isClicking
              ? "translate3d(4px, 6px, 14px) scale(0.9)"
              : "translate3d(8px, 12px, 14px) scale(1)",
            opacity: 0.22,
          }}
        >
          <path d="M40 78 L150 52 L104 158 L88 122 L52 152 L38 135 L74 105 Z" fill="var(--ink)" />
        </svg>

        {/* 3D Floating Cursor */}
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 size-full transition-transform duration-150 ease-out"
          style={{
            transform: isClicking
              ? "translate3d(3px, -2px, 22px) scale(0.89)"
              : phase === "preclick"
                ? "translate3d(-12px, 10px, 44px) scale(1.03)"
                : "translate3d(0px, 0px, 42px) scale(1)",
          }}
        >
          <path
            d="M40 78 L150 52 L104 158 L88 122 L52 152 L38 135 L74 105 Z"
            fill="var(--ink)"
            stroke="var(--card)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>

        {/* Step 2: Top-right Websites price card popping in 3D & typing out */}
        <div
          className="absolute right-0 top-6 min-w-[152px] rounded-2xl border-2 border-ink bg-card px-4 py-3 shadow-hard transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: showWebCard
              ? "translateZ(62px) rotate(3deg) scale(1)"
              : "translateZ(10px) rotateX(-28deg) rotateY(16deg) scale(0.72)",
            opacity: showWebCard ? 1 : 0,
          }}
        >
          <p className="text-xs font-bold uppercase text-muted-foreground">Websites from</p>
          <p className="mt-0.5 flex min-h-[2rem] items-center font-display text-2xl font-extrabold">
            <span>{WEBSITE_PRICE.slice(0, webChars)}</span>
            {phase === "typing-web" && (
              <span
                className="ml-0.5 inline-block h-6 w-[3px] rounded-full bg-ink"
                style={{ animation: "hero-caret 650ms steps(2, end) infinite" }}
              />
            )}
          </p>
        </div>

        {/* Step 3: Bottom-left Social Media price card popping in 3D & typing out */}
        <div
          className="absolute bottom-4 left-0 min-w-[218px] rounded-2xl border-2 border-ink bg-ink px-4 py-3 text-ink-foreground shadow-hard-lime transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: showSocialCard
              ? "translateZ(74px) rotate(-3deg) scale(1)"
              : "translateZ(10px) rotateX(28deg) rotateY(-16deg) scale(0.72)",
            opacity: showSocialCard ? 1 : 0,
          }}
        >
          <p className="text-xs font-bold uppercase text-primary">Social media from</p>
          <p className="mt-0.5 flex min-h-[2rem] items-center font-display text-2xl font-extrabold">
            <span>{SOCIAL_PRICE.slice(0, socialChars)}</span>
            {phase === "typing-social" && (
              <span
                className="ml-0.5 inline-block h-6 w-[3px] rounded-full bg-primary"
                style={{ animation: "hero-caret 650ms steps(2, end) infinite" }}
              />
            )}
          </p>
        </div>
      </div>
    </button>
  );
}
