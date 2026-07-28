import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import SectionHeading from "@/app/components/ui/SectionHeading";
import AnimatedCounter from "@/app/components/ui/AnimatedCounter";
import FAQAccordion from "@/app/components/ui/FAQAccordion";
import FeatureCard from "@/app/components/cards/FeatureCard";
import CaseStudyCard from "@/app/components/cards/CaseStudyCard";
import { useCases } from "../data";
import { works } from "@/lib/site-data";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

const WorkflowDiagram = dynamic(() => import("@/app/components/ui/WorkflowDiagram"));

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) return {};
  return buildMetadata({
    title: useCase.title,
    description: useCase.summary,
    path: `/use-cases/${useCase.slug}`,
    image: useCase.heroImage,
  });
}

export default async function UseCaseDetailPage({ params }: Params) {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) notFound();

  const caseStudy = works.find((w) => w.slug === useCase.caseStudyWorkSlug);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Use Cases", href: "/use-cases" },
    { label: useCase.title },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />

      <HeroSection
        eyebrow="Use Case"
        title={useCase.title}
        tagline={useCase.tagline}
        image={useCase.heroImage}
        imageAlt={useCase.title}
        breadcrumbs={breadcrumbs}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "All Use Cases", href: "/use-cases" }}
      />

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Industry Challenges" title="What this industry runs into" />
          <div className="alt-block-list">
            {useCase.challenges.map((block, i) => (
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
          <SectionHeading eyebrow="How Morph Helps" title="Built for this industry" />
          <div className="capability-grid">
            {useCase.howMorphHelps.map((c, i) => (
              <FeatureCard key={c.title} index={i} title={c.title} body={c.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How It Runs" title="From brief to live experience" />
          <WorkflowDiagram steps={useCase.workflow} />
        </div>
      </section>

      <section className="footprint">
        <div className="wrap benefits-row">
          {useCase.successMetrics.map((b) => (
            <AnimatedCounter key={b.label} value={b.value} label={b.label} />
          ))}
        </div>
      </section>

      {caseStudy && (
        <section className="work">
          <div className="wrap">
            <SectionHeading eyebrow="Proof" title="Case Study" onDark />
            <div className="case-study-rail">
              <CaseStudyCard work={caseStudy} />
            </div>
          </div>
        </section>
      )}

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Questions" title="FAQ" />
          <FAQAccordion items={useCase.faqs} />
        </div>
      </section>

      <CTASection
        title="Let's build for your industry."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "Call us", href: "tel:+917568756800" }}
      />
    </main>
  );
}
