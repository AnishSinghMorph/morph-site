import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import SectionHeading from "@/app/components/ui/SectionHeading";
import AnimatedCounter from "@/app/components/ui/AnimatedCounter";
import Timeline from "@/app/components/ui/Timeline";
import TechnologyCloud from "@/app/components/ui/TechnologyCloud";
import FAQAccordion from "@/app/components/ui/FAQAccordion";
import FeatureCard from "@/app/components/cards/FeatureCard";
import CaseStudyCard from "@/app/components/cards/CaseStudyCard";
import ServiceCard from "@/app/components/cards/ServiceCard";
import { services, serviceSummaries } from "../data";
import { works } from "@/lib/site-data";
import { buildMetadata, buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

const BentoGrid = dynamic(() => import("@/app/components/ui/BentoGrid"));
const WorkflowDiagram = dynamic(() => import("@/app/components/ui/WorkflowDiagram"));

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.heroImage,
  });
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const caseStudies = works.filter((w) => service.caseStudyWorkSlugs.includes(w.slug));
  const related = serviceSummaries.filter((s) => service.relatedServiceSlugs.includes(s.slug) && s.status === "live");
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceJsonLd(service)) }}
      />

      <HeroSection
        eyebrow="Service"
        title={service.title}
        tagline={service.tagline}
        image={service.heroImage}
        imageAlt={service.title}
        breadcrumbs={breadcrumbs}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "All Services", href: "/services" }}
      />

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="The Problem" title="What most teams run into" />
          <div className="alt-block-list">
            {service.problem.map((block, i) => (
              <div className={`alt-block${i % 2 === 1 ? " reverse" : ""}`} key={block.heading}>
                <div className="alt-block-media">
                  <Image src={block.image} alt={block.heading} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                </div>
                <div className="alt-block-body">
                  <h3>{block.heading}</h3>
                  <p>{block.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How Morph Solves It" title="Built around your brief" />
          <div className="capability-grid">
            {service.capabilities.map((c, i) => (
              <FeatureCard key={c.title} index={i} title={c.title} body={c.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How It Runs" title="From brief to live experience" />
          <WorkflowDiagram steps={service.workflow} />
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="What's Included" title="Everything under this discipline" />
          <BentoGrid items={service.bento} />
        </div>
      </section>

      <section className="footprint">
        <div className="wrap benefits-row">
          {service.benefits.map((b) => (
            <AnimatedCounter key={b.label} value={b.value} label={b.label} />
          ))}
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <SectionHeading eyebrow="How We Work" title="Our Process" />
          <Timeline steps={service.process} />
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Tools" title="Technologies we work in" />
          <TechnologyCloud items={service.technologies} />
        </div>
      </section>

      {caseStudies.length > 0 && (
        <section className="work">
          <div className="wrap">
            <SectionHeading eyebrow="Selected Work" title="Case Studies" onDark />
            <div className="case-study-rail">
              {caseStudies.map((w) => (
                <CaseStudyCard work={w} key={w.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Questions" title="FAQ" />
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="services">
          <div className="wrap">
            <SectionHeading eyebrow="Related" title="You might also be interested in" />
            <div className="card-grid">
              {related.map((item) => (
                <ServiceCard item={item} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Let's build your next experience."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "Call us", href: "tel:+917568756800" }}
      />
    </main>
  );
}
