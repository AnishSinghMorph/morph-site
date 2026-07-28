import type { Metadata } from "next";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import SectionHeading from "@/app/components/ui/SectionHeading";
import AnimatedCounter from "@/app/components/ui/AnimatedCounter";
import Timeline from "@/app/components/ui/Timeline";
import TechnologyCloud from "@/app/components/ui/TechnologyCloud";
import FeatureCard from "@/app/components/cards/FeatureCard";
import { IMG } from "@/lib/site-data";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Morph is a creative technology studio built around Illuminum — a fusion of illumination and momentum — turning content, media and presentation into one experience.",
  path: "/about",
});

const pillars = [
  { title: "Concept", body: "Crafting innovative ideas and strategies to engage audiences and deliver impactful messages." },
  { title: "Media", body: "Providing diverse digital display solutions for distributing content and reaching target audiences effectively." },
  { title: "Content", body: "Creating engaging and compelling material to convey the messages and captivate audiences." },
];

const spaces = [
  "Storefronts",
  "Building Façades",
  "Digital Out-of-Home",
  "Art Installations",
  "Technovation Centres",
  "Engagement Experiences",
  "Office Spaces",
  "Events",
  "Shopping Malls",
  "Airports",
  "Bus Terminals",
  "Railway Stations",
];

const process = [
  { title: "Define", body: "We dig deep to understand your brief, audience and the landscape you're moving into." },
  { title: "Design", body: "We craft strategy and concepts that shape the whole experience end to end." },
  { title: "Build", body: "We bring ideas to life with pixel-perfect design and clean, robust production." },
  { title: "Launch", body: "We launch, optimise and support you every step of the way after go-live." },
];

const benefits = [
  { value: "24+", label: "Experiences delivered" },
  { value: "6", label: "Service pillars" },
  { value: "8+", label: "Cities worldwide" },
];

export default function AboutPage() {
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "About" }];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />

      <HeroSection
        eyebrow="Who We Are"
        title="About Morph"
        tagline="A creative technology company driven by a deep understanding of the relationship between content, media, and presentation."
        image={`${IMG}/content_1.png`}
        imageAlt="Morph Digital Solutions"
        breadcrumbs={breadcrumbs}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "Our Services", href: "/services" }}
      />

      <section className="services">
        <div className="wrap">
          <div className="alt-block-list">
            <div className="alt-block">
              <div className="alt-block-media">
                <img src={`${IMG}/content_1.png`} alt="Illuminum" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div className="alt-block-body">
                <h3>Illuminum: Illumination and Momentum</h3>
                <p>
                  Morph is a leader in innovative digital media solutions, built on a deep understanding of the
                  relationship between content, media and presentation. Illuminum — a fusion of illumination and
                  momentum — is the idea at the centre of everything we build: dynamic installations that capture the
                  imagination and inspire wonder.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How We Work" title="Three pillars, one studio" />
          <div className="capability-grid">
            {pillars.map((p, i) => (
              <FeatureCard key={p.title} index={i} title={p.title} body={p.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Where We Work" title="Spaces we transform" />
          <TechnologyCloud items={spaces} />
        </div>
      </section>

      <section className="footprint">
        <div className="wrap benefits-row">
          {benefits.map((b) => (
            <AnimatedCounter key={b.label} value={b.value} label={b.label} />
          ))}
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <SectionHeading eyebrow="How We Deliver" title="Our Process" />
          <Timeline steps={process} />
        </div>
      </section>

      <CTASection
        title="Let's build your next experience."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "Call us", href: "tel:+917568756800" }}
      />
    </main>
  );
}
