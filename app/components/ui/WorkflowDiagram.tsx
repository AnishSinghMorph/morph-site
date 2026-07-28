"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { WorkflowStep } from "@/lib/types";

export default function WorkflowDiagram({ steps }: { steps: WorkflowStep[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const fill = fillRef.current;
    if (!root || !fill) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepEls = root.querySelectorAll<HTMLElement>(".workflow-step");

    if (reduced) {
      gsap.set(stepEls, { opacity: 1, y: 0 });
      gsap.set(fill, { scaleX: 1 });
      return;
    }

    const revealTween = gsap.fromTo(
      stepEls,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 82%", once: true },
      }
    );

    const fillTween = gsap.fromTo(
      fill,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
      }
    );

    return () => {
      if (revealTween.scrollTrigger) revealTween.scrollTrigger.kill();
      revealTween.kill();
      if (fillTween.scrollTrigger) fillTween.scrollTrigger.kill();
      fillTween.kill();
    };
  }, [steps]);

  return (
    <div className="workflow-diagram" ref={rootRef}>
      <div className="workflow-line" aria-hidden="true">
        <span className="workflow-line-fill" ref={fillRef} />
      </div>
      {steps.map((step, i) => (
        <div className="workflow-step" key={step.label}>
          <span className="workflow-step-dot">{String(i + 1).padStart(2, "0")}</span>
          <span className="workflow-step-label">{step.label}</span>
        </div>
      ))}
    </div>
  );
}
