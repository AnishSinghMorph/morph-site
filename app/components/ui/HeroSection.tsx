import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";
import MagneticButton from "@/app/components/motion/MagneticButton";
import type { BreadcrumbEntry } from "@/lib/seo";

interface HeroAction {
  label: string;
  href: string;
}

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbEntry[];
  primary: HeroAction;
  secondary?: HeroAction;
}

export default function HeroSection({
  eyebrow,
  title,
  tagline,
  image,
  imageAlt,
  breadcrumbs,
  primary,
  secondary,
}: HeroSectionProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-media">
        <Image src={image} alt={imageAlt} fill sizes="100vw" priority style={{ objectFit: "cover" }} />
        <div className="page-hero-shade" aria-hidden="true" />
      </div>
      <div className="wrap page-hero-content">
        <Breadcrumbs items={breadcrumbs} />
        <span className="eyebrow on-dark">{eyebrow}</span>
        <h1 className="page-hero-title">{title}</h1>
        <p className="page-hero-tagline">{tagline}</p>
        <div className="page-hero-ctas">
          <MagneticButton href={primary.href} className="btn">
            {primary.label}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
          </MagneticButton>
          {secondary && (
            <MagneticButton href={secondary.href} className="btn btn-outline">
              {secondary.label}
            </MagneticButton>
          )}
        </div>
      </div>
    </section>
  );
}
