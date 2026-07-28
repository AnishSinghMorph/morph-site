"use client";

import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollFloatProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  style?: CSSProperties;
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
}

export default function ScrollFloat({
  children,
  as: Tag = "h2",
  className = "",
  style,
  animationDuration = 1,
  ease = "back.inOut(2)",
  scrollStart = "top 88%",
  scrollEnd = "top 40%",
  stagger = 0.03,
}: ScrollFloatProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  const tokens = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/(\s+)/).map((tok, ti) => {
      if (/^\s+$/.test(tok)) return <span key={`s${ti}`}> </span>;
      return (
        <span className="word" key={`w${ti}`}>
          {tok.split("").map((c, ci) => (
            <span className="char" key={ci}>
              {c}
            </span>
          ))}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = containerRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const charEls = el.querySelectorAll(".char");

    if (reduced) {
      gsap.set(charEls, { opacity: 1, xPercent: 0, scaleY: 1, scaleX: 1 });
      return;
    }

    const tween = gsap.fromTo(
      charEls,
      { opacity: 0, xPercent: -80, scaleX: 1.8, scaleY: 0.7, transformOrigin: "0% 50%" },
      {
        opacity: 1,
        xPercent: 0,
        scaleY: 1,
        scaleX: 1,
        duration: animationDuration,
        ease,
        stagger,
        scrollTrigger: { trigger: el, start: scrollStart, end: scrollEnd, scrub: true },
      }
    );

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [animationDuration, ease, scrollStart, scrollEnd, stagger]);

  return (
    <Tag ref={containerRef} className={`scroll-float ${className}`} style={style}>
      <span className="scroll-float-inner">{tokens}</span>
    </Tag>
  );
}
