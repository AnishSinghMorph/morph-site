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
    // Mobile browsers fire resize events when the address bar auto-hides/
    // shows during scroll; without this, ScrollTrigger recalculates every
    // trigger's start/end position mid-scroll, which is what was causing
    // sections like the footprint counters to silently never fire on
    // mobile. Set once, globally, before any other ScrollTrigger mounts.
    ScrollTrigger.config({ ignoreMobileResize: true });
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

    // Delegated on `document` (which persists across client-side route
    // changes in the persistent root layout) instead of bound per-element
    // at mount time — a per-element binding only ever sees the anchors
    // present at first paint and goes stale the moment a route change
    // mounts new ones (e.g. navigating from /services back to Home).
    const anchorClickHandler = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id.length <= 1) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -90, duration: 1.3 });
      else target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", anchorClickHandler);

    ScrollTrigger.refresh();

    return () => {
      document.removeEventListener("click", anchorClickHandler);
      if (tickerRaf) gsap.ticker.remove(tickerRaf);
      if (lenis) {
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, []);

  return null;
}
