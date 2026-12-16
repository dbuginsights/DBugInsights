import gsap from "gsap";
import { type PointerEvent, type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Tilt3DProps {
  children: ReactNode;
  className?: string | undefined;
  maxTilt?: number | undefined;
  perspective?: number | undefined;
}

/**
 * Physical, spring-damped 3D tilt wrapper driven by GSAP quickTo.
 * Only activates on fine-pointer hover devices and respects prefers-reduced-motion.
 */
export function Tilt3D({ children, className, maxTilt = 4.5, perspective = 1000 }: Tilt3DProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const quickRef = useRef<{
    rx: gsap.QuickToFunc;
    ry: gsap.QuickToFunc;
    gx: gsap.QuickToFunc | null;
    gy: gsap.QuickToFunc | null;
    go: gsap.QuickToFunc | null;
  } | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const glare = glareRef.current;
    if (!stage) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    const ctx = gsap.context(() => {
      quickRef.current = {
        rx: gsap.quickTo(stage, "rotationX", { duration: 0.45, ease: "power3.out" }),
        ry: gsap.quickTo(stage, "rotationY", { duration: 0.45, ease: "power3.out" }),
        gx: glare ? gsap.quickTo(glare, "xPercent", { duration: 0.45, ease: "power3.out" }) : null,
        gy: glare ? gsap.quickTo(glare, "yPercent", { duration: 0.45, ease: "power3.out" }) : null,
        go: glare ? gsap.quickTo(glare, "opacity", { duration: 0.3, ease: "power2.out" }) : null,
      };
    }, outerRef);

    return () => {
      quickRef.current = null;
      ctx.revert();
    };
  }, []);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const q = quickRef.current;
    const el = outerRef.current;
    if (!q || !el) return;

    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    q.rx(-ny * maxTilt * 2);
    q.ry(nx * maxTilt * 2);
    q.gx?.(nx * 40);
    q.gy?.(ny * 40);
    q.go?.(1);
  }

  function handlePointerLeave() {
    const q = quickRef.current;
    if (!q) return;

    q.rx(0);
    q.ry(0);
    q.go?.(0);
  }

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn("relative", className)}
      style={{ perspective: `${perspective}px` }}
    >
      <div
        ref={stageRef}
        className="relative h-full will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl opacity-0"
          style={{
            background:
              "radial-gradient(closest-side at 50% 45%, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>
    </div>
  );
}
