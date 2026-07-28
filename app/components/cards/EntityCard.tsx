import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";

interface EntityCardProps {
  slug: string;
  title: string;
  summary: string;
  heroImage: string;
  accent: string;
  status: "live" | "coming-soon";
  hrefBase: string;
}

export default function EntityCard({ slug, title, summary, heroImage, accent, status, hrefBase }: EntityCardProps) {
  const style = { "--acc": accent } as CSSProperties;

  const content = (
    <>
      <div className="entity-card-media">
        <Image src={heroImage} alt={title} fill sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw" style={{ objectFit: "cover" }} />
      </div>
      <div className="entity-card-body">
        <h3>{title}</h3>
        <p>{summary}</p>
        {status === "live" ? (
          <span className="entity-card-link">
            Learn More
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
          </span>
        ) : (
          <span className="entity-card-badge">Coming soon</span>
        )}
      </div>
    </>
  );

  if (status === "live") {
    return (
      <Link href={`${hrefBase}/${slug}`} className="entity-card" style={style}>
        {content}
      </Link>
    );
  }

  return (
    <div className="entity-card entity-card-disabled" style={style}>
      {content}
    </div>
  );
}
