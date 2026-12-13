import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/webgl";

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  duration?: number;
  staggerDelay?: number;
}

/**
 * Safely animates elements into view on scroll without ever leaving
 * jumped-past or already-visible sections stuck at opacity 0.
 */
export function revealElementsOnScroll(
  selector: string,
  container: HTMLElement | null,
  options: RevealOptions = {}
) {
  if (!container || prefersReducedMotion()) return;

  const { y = 22, duration = 0.65, staggerDelay = 0.08 } = options;
  const elements = gsap.utils.toArray<HTMLElement>(selector, container);

  elements.forEach((el, idx) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.96) {
      gsap.set(el, { opacity: 1, y: 0, clearProps: "transform,opacity" });
      return;
    }

    gsap.set(el, { opacity: 0, y });

    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration,
        delay: (idx % 4) * staggerDelay,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    };

    ScrollTrigger.create({
      trigger: el,
      start: "top 95%",
      once: true,
      onEnter: play,
      onEnterBack: play,
      onLeave: () => {
        played = true;
        gsap.set(el, { opacity: 1, y: 0, clearProps: "transform,opacity" });
      },
    });
  });

  ScrollTrigger.refresh();
}
