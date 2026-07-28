import type { Metadata } from "next";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import ServiceCard from "@/app/components/cards/ServiceCard";
import { serviceSummaries } from "./data";
import { IMG } from "@/lib/site-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description: "Six disciplines under one roof — media, software, films, engagement, technovation centres and restoration.",
  path: "/services",
});

export default function ServicesHubPage() {
  return (
    <main>
      <HeroSection
        eyebrow="What We Do"
        title="Services"
        tagline="Six disciplines under one roof, built to move together on a single brief — from first concept through live commissioning."
        image={`${IMG}/content_1.png`}
        imageAlt="Morph service disciplines"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
      />
      <section className="services">
        <div className="wrap">
          <div className="card-grid">
            {serviceSummaries.map((item) => (
              <ServiceCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Let's build your next experience."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "View Use Cases", href: "/use-cases" }}
      />
    </main>
  );
}
