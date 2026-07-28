import ScrollFloat from "@/app/ScrollFloat";
import MagneticButton from "@/app/components/motion/MagneticButton";

interface CTAAction {
  label: string;
  href: string;
}

interface CTASectionProps {
  title: string;
  sub: string;
  primary: CTAAction;
  secondary?: CTAAction;
}

export default function CTASection({ title, sub, primary, secondary }: CTASectionProps) {
  return (
    <section className="cta">
      <div className="wrap">
        <ScrollFloat className="cta-title" style={{ marginTop: 22, marginBottom: 30 }}>
          {title}
        </ScrollFloat>
        <p className="cta-sub">{sub}</p>
        <div className="cta-actions">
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
