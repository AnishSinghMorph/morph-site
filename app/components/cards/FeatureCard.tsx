import Reveal from "@/app/components/motion/Reveal";

interface FeatureCardProps {
  index: number;
  title: string;
  body: string;
}

export default function FeatureCard({ index, title, body }: FeatureCardProps) {
  return (
    <Reveal as="article" className="capability-card" delay={index * 0.06}>
      <span className="capability-num">{String(index + 1).padStart(2, "0")}</span>
      <h3>{title}</h3>
      <p>{body}</p>
    </Reveal>
  );
}
