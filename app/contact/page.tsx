import type { Metadata } from "next";
import HeroSection from "@/app/components/ui/HeroSection";
import SectionHeading from "@/app/components/ui/SectionHeading";
import { IMG } from "@/lib/site-data";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch with Morph Digital Solutions — call us or reach out on Instagram and LinkedIn.",
  path: "/contact",
});

export default function ContactPage() {
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Contact" }];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />

      <HeroSection
        eyebrow="Get In Touch"
        title="Let's Build Something"
        tagline="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        image={`${IMG}/content_4.png`}
        imageAlt="Contact Morph Digital Solutions"
        breadcrumbs={breadcrumbs}
        primary={{ label: "Call us", href: "tel:+917568756800" }}
        secondary={{ label: "Our Services", href: "/services" }}
      />

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Reach Us" title="Talk to the studio" />
          <div className="capability-grid">
            <a href="tel:+917568756800" className="capability-card" style={{ display: "block" }}>
              <span className="capability-num">01</span>
              <h3>Phone</h3>
              <p>+91 7568 7568 00</p>
            </a>
            <a
              href="https://www.instagram.com/morph.digital.solutions/"
              target="_blank"
              rel="noopener"
              className="capability-card"
              style={{ display: "block" }}
            >
              <span className="capability-num">02</span>
              <h3>Instagram</h3>
              <p>@morph.digital.solutions</p>
            </a>
            <a
              href="https://www.linkedin.com/company/getmorph/"
              target="_blank"
              rel="noopener"
              className="capability-card"
              style={{ display: "block" }}
            >
              <span className="capability-num">03</span>
              <h3>LinkedIn</h3>
              <p>Morph Digital Solutions</p>
            </a>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2 className="cta-title" style={{ marginTop: 22, marginBottom: 30 }}>Drop a line if you want to collab.</h2>
          <p className="cta-sub">One studio, six disciplines, worldwide delivery. Tell us what needs to move.</p>
          <div className="cta-actions">
            <a href="tel:+917568756800" className="btn">+91 7568 7568 00
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
