import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export interface RevealGroup {
  trigger: string;
  items: string;
  stagger?: number;
  start?: string;
}

/**
 * Registers grounded, tactile 3D perspective reveals for card/grid groups
 * within a scoped container, automatically honoring prefers-reduced-motion.
 */
export function useScroll3DReveal(scope: RefObject<HTMLElement | null>, groups: RevealGroup[]) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        for (const group of groups) {
          const targets = gsap.utils.toArray<HTMLElement>(group.items);
          if (targets.length === 0) continue;

          gsap.from(targets, {
            y: 22,
            rotateX: 6,
            opacity: 0,
            duration: 0.65,
            stagger: group.stagger ?? 0.08,
            ease: "power2.out",
            transformPerspective: 1100,
            transformOrigin: "50% 80%",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group.trigger,
              start: group.start ?? "top 86%",
              once: true,
            },
          });
        }
      });
    },
    { scope },
  );
}
