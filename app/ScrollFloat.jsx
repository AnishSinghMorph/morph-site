"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP char-by-char "float in on scroll" heading.
 * Adapted from reactbits.dev/text-animations/scroll-float.
 */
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
}) {
  const containerRef = useRef(null);

  const tokens = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    // split but keep the whitespace tokens so lines can wrap between words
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
      gsap.set(charEls, { opacity: 1, yPercent: 0, scaleY: 1, scaleX: 1 });
      return;
    }

    const tween = gsap.fromTo(
      charEls,
      { opacity: 0, yPercent: 120, scaleY: 2.3, scaleX: 0.7, transformOrigin: "50% 0%" },
      {
        opacity: 1,
        yPercent: 0,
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
