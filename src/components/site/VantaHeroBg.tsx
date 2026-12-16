import { useEffect, useRef } from "react";

interface VantaInstance {
  destroy: () => void;
}

type VantaFactory = (options: Record<string, unknown>) => VantaInstance;

function resolveVantaFactory(mod: unknown): VantaFactory | null {
  if (typeof mod === "function") return mod as VantaFactory;
  if (mod && typeof mod === "object" && "default" in mod) {
    return resolveVantaFactory((mod as { default: unknown }).default);
  }
  return null;
}

/**
 * Subtle sunlit paper-cream + sage/lime Vanta.js FOG WebGL atmosphere paired
 * with an architectural drafting grid for natural tactile depth.
 * Strictly client-only and skipped when prefers-reduced-motion is enabled.
 */
export function VantaHeroBg() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let cancelled = false;
    let instance: VantaInstance | null = null;

    async function init() {
      const [THREE, vantaModule] = await Promise.all([
        import("three"),
        import("vanta/dist/vanta.fog.min.js"),
      ]);
      if (cancelled || !containerRef.current) return;

      const winVanta = (window as unknown as { VANTA?: { FOG?: VantaFactory } }).VANTA?.FOG;
      const createEffect = resolveVantaFactory(vantaModule) ?? winVanta ?? null;
      if (!createEffect) return;

      instance = createEffect({
        el: containerRef.current,
        THREE,
        mouseControls: true,
        touchControls: false,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        highlightColor: 0xcbe87b,
        midtoneColor: 0xeaf4d3,
        lowlightColor: 0xf4f7ec,
        baseColor: 0xfcfcf8,
        blurFactor: 0.78,
        speed: 0.8,
        zoom: 0.9,
      });
    }

    init().catch(() => {
      // Fall back cleanly to the CSS paper-cream background if WebGL is unavailable.
    });

    return () => {
      cancelled = true;
      instance?.destroy();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div ref={containerRef} className="size-full opacity-90" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.2 0.006 100 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.2 0.006 100 / 0.04) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
