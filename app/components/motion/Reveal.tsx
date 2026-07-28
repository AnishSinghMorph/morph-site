"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RevealProps {
  children: ReactNode;
  as?: "div" | "span" | "article" | "li";
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
}

export default function Reveal({ children, as = "div", className = "", style, delay = 0, y = 40 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(el, { opacity: 1, y: 0, filter: "blur(0px)" });
      return;
    }
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [delay, y]);

  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={`reveal-init${className ? ` ${className}` : ""}`} style={style}>
      {children}
    </Tag>
  );
}
