import type { Metadata } from "next";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import IndustryCard from "@/app/components/cards/IndustryCard";
import { useCaseSummaries } from "./data";
import { IMG } from "@/lib/site-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Use Cases",
  description: "Real industries, real clients — from pharma VR experiences to airport terminals and global trade exhibitions.",
  path: "/use-cases",
});

export default function UseCasesHubPage() {
  return (
    <main>
      <HeroSection
        eyebrow="Who We Work With"
        title="Use Cases"
        tagline="Real industries, real clients — the experiences we've built span pharma, aviation, retail, finance and public infrastructure."
        image={`${IMG}/cw15.png`}
        imageAlt="Morph client industries"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Use Cases" }]}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
      />
      <section className="services">
        <div className="wrap">
          <div className="card-grid">
            {useCaseSummaries.map((item) => (
              <IndustryCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Let's build for your industry."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "View Services", href: "/services" }}
      />
    </main>
  );
}
