import Reveal from "@/app/components/motion/Reveal";
import type { ProcessStep } from "@/lib/types";

export default function Timeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="timeline">
      {steps.map((step, i) => (
        <Reveal as="div" className="timeline-step" delay={i * 0.08} key={step.title}>
          <span className="timeline-dot">{String(i + 1).padStart(2, "0")}</span>
          <div className="timeline-body">
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
