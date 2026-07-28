"use client";

import { useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const IMG = "https://www.getmorph.com/images/illuminum";

export default function Footer() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to("#footerLetters img", {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: "#footerLetters", start: "top 92%" },
    });
    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, []);

  return (
    <footer>
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="logo">
              <span className="dot" />
              <span className="logo-img">
                {["M", "O", "R", "P", "H"].map((l) => (
                  <img src={`/assets/logo/${l}.png`} alt={l} key={l} />
                ))}
              </span>
            </div>
            <p>A Creative Technology Company producing next-gen experiences for brands and enterprises worldwide.</p>
            <div className="footer-social" style={{ marginTop: 20 }}>
              <a href="https://www.instagram.com/morph.digital.solutions/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /></svg></a>
              <a href="https://www.linkedin.com/company/getmorph/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v1.5A6 6 0 0 1 16 8z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg></a>
            </div>
          </div>
          <div className="footer-cols">
            <div className="footer-col"><h4>Studio</h4>
              <a href="https://www.getmorph.com/concept.html">Concept</a>
              <Link href="/services">Services</Link>
              <Link href="/use-cases">Use Cases</Link>
            </div>
            <div className="footer-col"><h4>Company</h4>
              <a href="https://www.getmorph.com/experience-centers.html">Experience Centers</a>
              <a href="https://www.getmorph.com/warranty.html">Warranty</a>
              <a href="https://www.getmorph.com/contact.html">Contact</a>
            </div>
            <div className="footer-col"><h4>Direct</h4>
              <a href="tel:+917568756800">+91 7568 7568 00</a>
              <a href="https://www.getmorph.com/contact.html">Drop a line</a>
            </div>
          </div>
        </div>

        <div className="letters" id="footerLetters">
          {["M", "O", "R", "P", "H"].map((l) => (
            <img src={`${IMG}/${l}.png`} alt={l} key={l} />
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 Morph Digital Solutions. All rights reserved.</span>
          <span>Blueprint-style refresh — built for getmorph.com</span>
        </div>
      </div>
    </footer>
  );
}
