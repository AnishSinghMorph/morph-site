"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "motion";

const NAV_LINKS = [
  { key: "home", label: "Home", href: "/" },
  { key: "services", label: "Services", href: "/services" },
  { key: "use-cases", label: "Use Cases", href: "/use-cases" },
  { key: "about", label: "About", href: "https://www.getmorph.com/concept.html" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeMenu(); };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest?.(".menu-wrap")) closeMenu();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const st = ScrollTrigger.create({
      start: 20,
      end: 99999,
      onUpdate: (self) => header.classList.toggle("scrolled", self.scroll() > 20),
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    const pill = document.querySelector<HTMLElement>(".nav-pill");
    if (!pill) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const indicator = document.createElement("span");
    indicator.className = "nav-pill-indicator";
    pill.prepend(indicator);
    const links = Array.from(pill.querySelectorAll<HTMLAnchorElement>("a[data-key]"));

    const activeKey = pathname === "/" ? "home" : pathname.split("/")[1];
    const activeLink = () => links.find((l) => l.dataset.key === activeKey) || links[0];

    const moveIndicatorTo = (link: HTMLAnchorElement | undefined, withSpring = true) => {
      if (!link) return;
      const pr = pill.getBoundingClientRect();
      const lr = link.getBoundingClientRect();
      const x = lr.left - pr.left - 5;
      const w = lr.width;
      if (!reduced && withSpring) {
        animate(indicator, { x, width: w }, { type: "spring", stiffness: 260, damping: 26 });
      } else {
        indicator.style.transform = `translateX(${x}px)`;
        indicator.style.width = `${w}px`;
      }
    };

    links.forEach((l) => l.classList.toggle("active", l === activeLink()));
    requestAnimationFrame(() => moveIndicatorTo(activeLink(), false));

    const enters: [HTMLAnchorElement, EventListener][] = [];
    links.forEach((link) => {
      const h = () => moveIndicatorTo(link);
      link.addEventListener("mouseenter", h);
      enters.push([link, h]);
    });
    const onLeave = () => moveIndicatorTo(activeLink());
    pill.addEventListener("mouseleave", onLeave);
    const onResize = () => moveIndicatorTo(activeLink(), false);
    window.addEventListener("resize", onResize);

    return () => {
      enters.forEach(([l, h]) => l.removeEventListener("mouseenter", h));
      pill.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
      indicator.remove();
    };
  }, [pathname]);

  return (
    <header id="siteHeader">
      <div className="wrap">
        <div className="nav-shell liquid-glass">
          <Link href="/" className="logo">
            <span className="dot" />
            <span className="logo-img">
              {["M", "O", "R", "P", "H"].map((l) => (
                <img src={`/assets/logo/${l}.png`} alt={l} key={l} />
              ))}
            </span>
          </Link>
          <div className="nav-pill">
            {NAV_LINKS.map((link) =>
              link.href.startsWith("/") ? (
                <Link href={link.href} data-key={link.key} key={link.key}>{link.label}</Link>
              ) : (
                <a href={link.href} data-key={link.key} key={link.key}>{link.label}</a>
              )
            )}
          </div>
          <div className="nav-cta">
            <div className="nav-social">
              <a href="https://www.instagram.com/morph.digital.solutions/" target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /></svg>
              </a>
              <a href="https://www.linkedin.com/company/getmorph/" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v1.5A6 6 0 0 1 16 8z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
            </div>
            <div className="menu-wrap">
              <button
                type="button"
                className="menu-btn"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
              >
                <span /><span />
              </button>
              <div className={`nav-dropdown${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
                {NAV_LINKS.map((link) =>
                  link.href.startsWith("/") ? (
                    <Link href={link.href} onClick={closeMenu} key={link.key}>{link.label}</Link>
                  ) : (
                    <a href={link.href} onClick={closeMenu} key={link.key}>{link.label}</a>
                  )
                )}
                <a href="https://www.getmorph.com/contact.html" onClick={closeMenu}>Contact</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
