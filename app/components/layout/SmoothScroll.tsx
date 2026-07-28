"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tickerRaf: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tickerRaf = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tickerRaf);
      gsap.ticker.lagSmoothing(0);
      window.__lenis = lenis;
    }

    const anchorHandlers: [Element, EventListener][] = [];
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      const handler = (e: Event) => {
        const id = a.getAttribute("href");
        if (!id || id.length <= 1) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -90, duration: 1.3 });
        else target.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      a.addEventListener("click", handler);
      anchorHandlers.push([a, handler]);
    });

    ScrollTrigger.refresh();

    return () => {
      anchorHandlers.forEach(([a, h]) => a.removeEventListener("click", h));
      if (tickerRaf) gsap.ticker.remove(tickerRaf);
      if (lenis) {
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, []);

  return null;
}
