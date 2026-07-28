"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface AnimatedCounterProps {
  value: string;
  label: string;
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const numRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = numRef.current;
    if (!el) return;
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      el.textContent = value;
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.textContent = target + suffix;
      return;
    }
    let tween: gsap.core.Tween | null = null;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter() {
        el.textContent = "0";
        tween = gsap.to(
          { val: 0 },
          {
            val: target,
            duration: 1.4,
            ease: "power2.out",
            onUpdate() {
              el.textContent = Math.round(this.targets()[0].val) + suffix;
            },
          }
        );
      },
    });
    return () => {
      st.kill();
      tween?.kill();
    };
  }, [value]);

  return (
    <div className="fp-stat">
      <div className="fp-num" ref={numRef}>{value}</div>
      <div className="fp-label">{label}</div>
    </div>
  );
}
