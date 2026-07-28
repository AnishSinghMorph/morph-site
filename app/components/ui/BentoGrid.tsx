import type { BentoItem } from "@/lib/types";

export default function BentoGrid({ items }: { items: BentoItem[] }) {
  return (
    <div className="bento-grid">
      {items.map((item, i) => (
        <article className="glass-card bento-item" data-size={item.size} key={item.title}>
          <span className="gc-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}
