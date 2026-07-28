import ScrollFloat from "@/app/ScrollFloat";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  sub?: string;
  onDark?: boolean;
}

export default function SectionHeading({ eyebrow, title, sub, onDark = false }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div>
        <span className={`eyebrow${onDark ? " on-dark" : ""}`}>{eyebrow}</span>
        <ScrollFloat className="section-title" style={{ marginTop: 16 }}>
          {title}
        </ScrollFloat>
      </div>
      {sub && <p className="section-sub reveal">{sub}</p>}
    </div>
  );
}
