import Image from "next/image";
import { IMG } from "@/lib/site-data";
import type { WorkItem } from "@/lib/types";

export default function CaseStudyCard({ work }: { work: WorkItem }) {
  return (
    <article className="case-study-card">
      <div className="case-study-media">
        <Image src={`${IMG}/${work.img}`} alt={work.name} fill sizes="320px" style={{ objectFit: "cover" }} />
      </div>
      <div className="case-study-body">
        <h3>{work.name}</h3>
        <p className="case-study-result">{work.tag} — {work.loc}</p>
        <a href="/#work" className="case-study-link">
          Read More
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
        </a>
      </div>
    </article>
  );
}
