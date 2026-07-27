"use client";

import { useEffect, useRef, useState, forwardRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { animate } from "motion";
import ScrollFloat from "./ScrollFloat";
import GlassCursor from "./GlassCursor";
import ScrollCinema from "./ScrollCinema";

const InfiniteMenu = dynamic(() => import("./InfiniteMenu"), { ssr: false });

const menuItems = [
  { image: "/assets/work/cw5.png", link: "#work", title: "Wipro", description: "Silicon Valley Innovation Centre" },
  { image: "/assets/work/cw15.png", link: "#work", title: "AstraZeneca", description: "Virtual Reality — Dubai" },
  { image: "/assets/work/cw6.png", link: "#work", title: "Mall of Asia", description: "Abstract Media" },
  { image: "/assets/work/cw12.png", link: "#work", title: "BLR Pulse", description: "App Promotion" },
  { image: "/assets/work/cw9.png", link: "#work", title: "Wipro", description: "Brand Experience Centre" },
  { image: "/assets/work/cw18.png", link: "#work", title: "Wipro · MWC", description: "5G Connectivity — Barcelona" },
  { image: "/assets/work/cw21.png", link: "#work", title: "GITEX", description: "Multiple Brands — Dubai" },
  { image: "/assets/work/cw22.png", link: "#work", title: "SGP", description: "CES Las Vegas" },
];

const IMG = "https://www.getmorph.com/images/illuminum";

const works = [
  { img: "cw1.png", tag: "Experiences", name: "Baxter", loc: "Bengaluru", cat: "experience" },
  { img: "cw2.png", tag: "Experiences", name: "RMZ Ecoworld 30", loc: "Bengaluru", cat: "experience" },
  { img: "cw3.png", tag: "Space & Experiences", name: "Business Sweden", loc: "Delhi", cat: "experience" },
  { img: "cw4.png", tag: "Experiences", name: "Tata Elxsi", loc: "Bengaluru", cat: "experience" },
  { img: "cw5.png", tag: "Silicon Valley Innovation Centre", name: "Wipro", loc: "California", cat: "experience" },
  { img: "cw9.png", tag: "Brand Experience Centre", name: "Wipro", loc: "Bengaluru", cat: "experience" },
  { img: "cw8.png", tag: "Dynamic", name: "Bangalore Airport", loc: "Bengaluru", cat: "experience" },
  { img: "cw6.png", tag: "Abstract", name: "Mall of Asia", loc: "Bengaluru", cat: "media" },
  { img: "cw7.png", tag: "Nature", name: "Mall of Asia", loc: "Bengaluru", cat: "media" },
  { img: "cw10.png", tag: "Interactive Cycling", name: "Herbalife", loc: "Bengaluru", cat: "engagement" },
  { img: "cw11.png", tag: "IPL Cricket Mania", name: "International Airport", loc: "Bengaluru", cat: "engagement" },
  { img: "cw15.png", tag: "Virtual Reality", name: "AstraZeneca", loc: "Dubai", cat: "engagement" },
  { img: "cw12.png", tag: "App Promotion", name: "BLR Pulse", loc: "Bengaluru", cat: "software" },
  { img: "cw13.png", tag: "Website", name: "Glance", loc: "Bengaluru", cat: "software" },
  { img: "cw14.png", tag: "Smart Mirror & Ecommerce", name: "Liphue", loc: "Hyderabad", cat: "software" },
  { img: "cw16.png", tag: "Virtual Onboarding", name: "Infosys BPM", loc: "Bengaluru", cat: "software" },
  { img: "cw20.png", tag: "Product Video", name: "V-Guard", loc: "India", cat: "films" },
  { img: "cw19.png", tag: "Testimonial Video", name: "ADNIC", loc: "Abu Dhabi", cat: "films" },
  { img: "cw17.png", tag: "Etihad Guest", name: "Etihad", loc: "UAE", cat: "films" },
  { img: "cw18.png", tag: "5G Connectivity", name: "Wipro · MWC", loc: "Barcelona", cat: "events" },
  { img: "cw21.png", tag: "GITEX", name: "Multiple Brands", loc: "Dubai", cat: "events" },
  { img: "cw22.png", tag: "CES Las Vegas", name: "SGP", loc: "Hyderabad", cat: "events" },
  { img: "cw23.png", tag: "Middle East Electricity", name: "Alfanar", loc: "Dubai", cat: "events" },
  { img: "cw24.png", tag: "Arab Health", name: "Informa", loc: "Dubai", cat: "events" },
];

const services = [
  { n: "01 / 06", img: "content_1.png", title: "Media Creatives", desc: "Motion graphics and screen content designed for large-format displays and video walls.", acc: "#FF8800" },
  { n: "02 / 06", img: "content_2.png", title: "Software & Applications", desc: "Custom apps, kiosks, and interactive tools that run the experience day to day.", acc: "#2f6fed" },
  { n: "03 / 06", img: "content_3.png", title: "Films & Content Creation", desc: "Brand films, product videos, and testimonials — shot, edited, delivered end to end.", acc: "#22d3b0" },
  { n: "04 / 06", img: "content_4.png", title: "Engagement Experiences", desc: "Interactive installations built to get people participating, not just watching.", acc: "#FF8800" },
  { n: "05 / 06", img: "content_5.png", title: "Technovation Centres", desc: "Full innovation and experience centers, from first concept through commissioning.", acc: "#ffb238" },
  { n: "06 / 06", img: "content_6.png", title: "Film Digitization & Restoration", desc: "Archival footage cleaned up, restored, and made ready for a new life on screen.", acc: "#6bcf63" },
];

const processSteps = [
  { n: "01", title: "Define", desc: "We dig deep to understand your brief, audience and the landscape you're moving into.", acc: "#FF8800" },
  { n: "02", title: "Design", desc: "We craft strategy and concepts that shape the whole experience end to end.", acc: "#2f6fed" },
  { n: "03", title: "Build", desc: "We bring ideas to life with pixel-perfect design and clean, robust production.", acc: "#22d3b0" },
  { n: "04", title: "Launch", desc: "We launch, optimise and support you every step of the way after go-live.", acc: "#FF8800" },
];

const whyItems = [
  { n: "01", title: "One studio, six disciplines", desc: "Media, software, films, engagement, technovation centres and restoration — under a single brief, one team, one point of contact.", acc: "#FF8800" },
  { n: "02", title: "24+ experiences shipped", desc: "From Wipro's Silicon Valley innovation centre to airport terminals in Bengaluru — real, delivered work across 8+ cities worldwide.", acc: "#2f6fed" },
  { n: "03", title: "Concept through commissioning", desc: "We don't hand off after the pitch. Every experience centre we design, we also build, install, and support live.", acc: "#22d3b0" },
  { n: "04", title: "Trusted by global brands", desc: "Wipro, AstraZeneca, Etihad, Herbalife and more already run on experiences we built for them.", acc: "#FF8800" },
];

const filters = [
  ["all", "All"], ["experience", "Experience Centers"], ["media", "Media Creatives"],
  ["engagement", "Engagement"], ["software", "Software & Apps"], ["films", "Films"], ["events", "Events"],
];

const clientBrands = [
  "Wipro", "AstraZeneca", "Tata Elxsi", "Etihad", "Baxter", "Herbalife",
  "Infosys BPM", "Glance", "Business Sweden", "Bangalore Airport", "V-Guard", "ADNIC", "Informa", "Alfanar",
];

export default function Page() {
  const morphStripRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeMenu(); };
    const onClick = (e) => { if (!e.target.closest(".menu-wrap")) closeMenu(); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {});
    let lenis = null;
    let tickerRaf = null;

    /* ---- Lenis smooth scroll synced with GSAP ticker ---- */
    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tickerRaf = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerRaf);
      gsap.ticker.lagSmoothing(0);
      window.__lenis = lenis;
    }

    /* ---- anchor links scroll through Lenis ---- */
    const anchorHandlers = [];
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      const handler = (e) => {
        const id = a.getAttribute("href");
        if (id.length <= 1) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -90, duration: 1.3 });
        else target.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      a.addEventListener("click", handler);
      anchorHandlers.push([a, handler]);
    });

    /* ---- header on scroll ---- */
    const header = document.getElementById("siteHeader");
    ScrollTrigger.create({
      start: 20, end: 99999,
      onUpdate: (self) => header.classList.toggle("scrolled", self.scroll() > 20),
    });

    /* ---- scrollspy ---- */
    const setActiveNav = (key) => {
      document.querySelectorAll(".nav-pill a[data-section]").forEach((a) => {
        a.classList.toggle("active", a.dataset.section === key);
      });
      window.dispatchEvent(new CustomEvent("navchange"));
    };
    [
      { el: document.getElementById("reel"), key: "top" },
      { el: document.getElementById("services"), key: "services" },
      { el: document.getElementById("work"), key: "work" },
    ].forEach(({ el, key }) => {
      if (!el) return;
      ScrollTrigger.create({
        trigger: el, start: "top 45%", end: "bottom 45%",
        onEnter: () => setActiveNav(key), onEnterBack: () => setActiveNav(key),
      });
    });

    if (!reduced) {
      if (morphStripRef.current) {
        const strip = morphStripRef.current;
        gsap.fromTo(strip,
          { x: -60, opacity: 0.45 },
          {
            x: 0, opacity: 1, ease: "none",
            scrollTrigger: {
              trigger: strip,
              start: "top bottom",
              end: "top 78%",
              scrub: 1,
            },
          }
        );
      }
    }

    /* ---- shared reveal engine: depth + blur wipe, lightly scrubbed to scroll
       so content keeps surfacing as you scroll rather than just fading in once ---- */
    const revealFrom = { autoAlpha: 0, x: -60, scale: 0.95, filter: "blur(12px)" };
    const revealTo = { autoAlpha: 1, x: 0, scale: 1, filter: "blur(0px)", ease: "power3.out" };

    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.fromTo(el, revealFrom, {
        ...revealTo,
        duration: 1.1,
        scrollTrigger: { trigger: el, start: "top 92%", end: "top 62%", scrub: 0.6 },
      });
    });

    /* one ScrollTrigger per group + GSAP stagger, instead of one per card */
    const revealGroup = (containerSelector, itemSelector, stagger = 0.08) => {
      document.querySelectorAll(containerSelector).forEach((container) => {
        const items = container.querySelectorAll(itemSelector);
        if (!items.length) return;
        gsap.fromTo(items, revealFrom, {
          ...revealTo,
          duration: 0.95,
          stagger,
          scrollTrigger: { trigger: container, start: "top 88%", end: "bottom 55%", scrub: 0.6 },
        });
      });
    };
    revealGroup(".feature-list", ".feature-item", 0.06);
    revealGroup("#workGrid", ".work-row", 0.03);

    /* ---- WHY MORPH: spotlight follows scroll onto the active answer ---- */
    gsap.utils.toArray(".why-item").forEach((el) => {
      ScrollTrigger.create({
        trigger: el, start: "top 60%", end: "bottom 60%",
        onEnter: () => el.classList.add("active"),
        onEnterBack: () => el.classList.add("active"),
        onLeave: () => el.classList.remove("active"),
        onLeaveBack: () => el.classList.remove("active"),
      });
    });

    /* ---- work: hover-to-preview showcase ---- */
    const workRows = Array.from(document.querySelectorAll(".work-row"));
    const workImgs = Array.from(document.querySelectorAll(".wp-img"));
    const setActivePreview = (idx) => {
      workRows.forEach((r) => r.classList.toggle("active", r.dataset.idx === String(idx)));
      workImgs.forEach((img) => img.classList.toggle("active", img.dataset.idx === String(idx)));
    };
    const rowEnterHandlers = workRows.map((row) => {
      const handler = () => setActivePreview(row.dataset.idx);
      row.addEventListener("mouseenter", handler);
      row.addEventListener("focus", handler);
      return [row, handler];
    });

    /* ---- filters ---- */
    const filtersEl = document.getElementById("filters");
    const filterHandler = (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.f;
      let firstVisibleIdx = null;
      workRows.forEach((row) => {
        const show = f === "all" || row.dataset.cat === f;
        if (show && firstVisibleIdx === null) firstVisibleIdx = row.dataset.idx;
        gsap.to(row, {
          opacity: show ? 1 : 0, scale: show ? 1 : 0.92, duration: 0.35, ease: "power2.out",
          onStart() { if (show) row.style.display = "flex"; },
          onComplete() { if (!show) row.style.display = "none"; },
        });
      });
      if (firstVisibleIdx !== null) setActivePreview(firstVisibleIdx);
    };
    filtersEl.addEventListener("click", filterHandler);

    /* ---- footprint counters ---- */
    document.querySelectorAll(".fp-num").forEach((el) => {
      const t = parseInt(el.dataset.count, 10);
      ScrollTrigger.create({
        trigger: el, start: "top 90%", once: true,
        onEnter() {
          gsap.to({ val: 0 }, { val: t, duration: 1.4, ease: "power2.out", onUpdate() { el.textContent = Math.round(this.targets()[0].val) + "+"; } });
        },
      });
    });

    /* ---- footer letters ---- */
    gsap.to("#footerLetters img", { opacity: 1, x: 0, duration: 1, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: "#footerLetters", start: "top 92%" } });

    /* ---- lightbox ---- */
    const lightbox = document.getElementById("lightbox");
    const lightboxVideo = document.getElementById("lightboxVideo");
    const openHandler = (e) => {
      if (e.target.closest("#showreelBtn")) { lightbox.classList.add("open"); lightboxVideo.play().catch(() => {}); }
    };
    document.addEventListener("click", openHandler);
    const closeBtn = document.getElementById("lightboxClose");
    const closeHandler = () => { lightbox.classList.remove("open"); lightboxVideo.pause(); };
    closeBtn.addEventListener("click", closeHandler);
    const bgHandler = (e) => { if (e.target === lightbox) { lightbox.classList.remove("open"); lightboxVideo.pause(); } };
    lightbox.addEventListener("click", bgHandler);

    /* ===== Motion (Framer) — spring hover + sliding nav-pill indicator ===== */
    let cleanupMotion = () => {};
    if (!reduced) {
      const spring = { type: "spring", stiffness: 340, damping: 24 };
      const springSoft = { type: "spring", stiffness: 260, damping: 26 };
      const hoverCleanups = [];
      const springHover = (selector, { scale = 1.03, y = -3 } = {}) => {
        document.querySelectorAll(selector).forEach((el) => {
          const enter = () => animate(el, { scale, y }, spring);
          const leave = () => animate(el, { scale: 1, y: 0 }, spring);
          const down = () => animate(el, { scale: scale - 0.04 }, { type: "spring", stiffness: 420, damping: 22 });
          const up = () => animate(el, { scale }, spring);
          el.addEventListener("pointerenter", enter);
          el.addEventListener("pointerleave", leave);
          el.addEventListener("pointerdown", down);
          el.addEventListener("pointerup", up);
          hoverCleanups.push(() => {
            el.removeEventListener("pointerenter", enter);
            el.removeEventListener("pointerleave", leave);
            el.removeEventListener("pointerdown", down);
            el.removeEventListener("pointerup", up);
          });
        });
      };
      springHover(".btn", { scale: 1.045, y: -3 });
      springHover(".footer-social a, .nav-social a", { scale: 1.14, y: 0 });
      springHover(".svc-card", { scale: 1.015, y: -8 });
      springHover(".work-row", { scale: 1.0, y: 0 });
      springHover(".chip", { scale: 1.03, y: -2 });
      springHover(".filter-btn", { scale: 1.05, y: 0 });

      const pill = document.querySelector(".nav-pill");
      let navMove = null, navResize = null;
      if (pill) {
        const indicator = document.createElement("span");
        indicator.className = "nav-pill-indicator";
        pill.prepend(indicator);
        const links = pill.querySelectorAll("a[data-section]");
        const moveIndicatorTo = (link, withSpring = true) => {
          if (!link) return;
          const pr = pill.getBoundingClientRect();
          const lr = link.getBoundingClientRect();
          const x = lr.left - pr.left - 5;
          const w = lr.width;
          if (withSpring) animate(indicator, { x, width: w }, springSoft);
          else { indicator.style.transform = `translateX(${x}px)`; indicator.style.width = w + "px"; }
        };
        const activeLink = () => pill.querySelector("a.active") || links[0];
        requestAnimationFrame(() => moveIndicatorTo(activeLink(), false));
        navMove = () => moveIndicatorTo(activeLink());
        navResize = () => moveIndicatorTo(activeLink(), false);
        window.addEventListener("navchange", navMove);
        window.addEventListener("resize", navResize);
        const linkEnters = [];
        links.forEach((link) => {
          const h = () => moveIndicatorTo(link);
          link.addEventListener("mouseenter", h);
          linkEnters.push([link, h]);
        });
        const pillLeave = () => moveIndicatorTo(activeLink());
        pill.addEventListener("mouseleave", pillLeave);
        hoverCleanups.push(() => {
          linkEnters.forEach(([l, h]) => l.removeEventListener("mouseenter", h));
          pill.removeEventListener("mouseleave", pillLeave);
          indicator.remove();
        });
      }
      cleanupMotion = () => {
        hoverCleanups.forEach((fn) => fn());
        if (navMove) window.removeEventListener("navchange", navMove);
        if (navResize) window.removeEventListener("resize", navResize);
      };
    }

    ScrollTrigger.refresh();

    /* ================= cleanup ================= */
    return () => {
      anchorHandlers.forEach(([a, h]) => a.removeEventListener("click", h));
      rowEnterHandlers.forEach(([row, h]) => { row.removeEventListener("mouseenter", h); row.removeEventListener("focus", h); });
      filtersEl.removeEventListener("click", filterHandler);
      document.removeEventListener("click", openHandler);
      closeBtn.removeEventListener("click", closeHandler);
      lightbox.removeEventListener("click", bgHandler);
      cleanupMotion();
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.globalTimeline.clear();
      if (tickerRaf) gsap.ticker.remove(tickerRaf);
      if (lenis) { lenis.destroy(); window.__lenis = null; }
      ctx.revert();
    };
  }, []);

  return (
    <>
      {/* SVG displacement filter powering the liquid-glass refraction (simeydotme technique) */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="liquid-glass" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="2" seed="92" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="60" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="liquid-glass-nav" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.005 0.012" numOctaves="3" seed="92" result="noise">
            <animate attributeName="baseFrequency" dur="18s" values="0.005 0.012;0.008 0.009;0.005 0.012" repeatCount="indefinite" />
          </feTurbulence>
          <feGaussianBlur in="noise" stdDeviation="2.5" result="blurred" />
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="72" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <GlassCursor />

      <header id="siteHeader">
        <div className="wrap">
          <div className="nav-shell liquid-glass">
            <a href="#top" className="logo">
              <span className="dot" />
              <span className="logo-img">
                {["M","O","R","P","H"].map((l) => (
                  <img src={`/assets/logo/${l}.png`} alt={l} key={l} />
                ))}
              </span>
            </a>
            <div className="nav-pill">
              <a href="#top" className="active" data-section="top">Home</a>
              <a href="#services" data-section="services">Service</a>
              <a href="#work" data-section="work">Cases</a>
              <a href="https://www.getmorph.com/concept.html">About</a>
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
              <a href="https://www.getmorph.com/contact.html" className="btn" style={{ display: "none" }} id="navCtaDesktop">Contact us</a>
              <div className="menu-wrap">
                <button
                  type="button"
                  className="menu-btn"
                  id="menuToggle"
                  aria-label="Open menu"
                  aria-expanded={menuOpen}
                  onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
                >
                  <span /><span />
                </button>
                <div className={`nav-dropdown${menuOpen ? " open" : ""}`} id="drawer" aria-hidden={!menuOpen}>
                  <a href="#top" onClick={closeMenu}>Home</a>
                  <a href="#services" onClick={closeMenu}>Service</a>
                  <a href="#work" onClick={closeMenu}>Cases</a>
                  <a href="https://www.getmorph.com/concept.html" onClick={closeMenu}>About</a>
                  <a href="https://www.getmorph.com/contact.html" onClick={closeMenu}>Contact</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main id="top">
        {/* SCROLL CINEMA — hero.mp4 scrubs with scroll and is the page's hero */}
        <ScrollCinema />

        {/* MORPH MARQUEE STRIP */}
        <MorphStrip ref={morphStripRef} />

        {/* WHY MORPH — sticky question, rotating answers as you scroll */}
        <section className="why">
          <div className="wrap why-grid">
            <div className="why-sticky">
              <span className="eyebrow on-dark">Why Morph</span>
              <h2 className="why-title">Why<br />Morph?</h2>
            </div>
            <div className="why-list">
              {whyItems.map((item) => (
                <div className="why-item" key={item.n} style={{ "--acc": item.acc }}>
                  <span className="why-num">{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services" id="services">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">What We Do</span>
                <ScrollFloat className="section-title" style={{ marginTop: 16 }}>Services We Offer</ScrollFloat>
              </div>
              <p className="section-sub reveal">Six disciplines under one roof, built to move together on a single brief.</p>
            </div>

            <div className="feature-list" id="svcRail">
              {services.map((s) => (
                <article className="feature-item svc-card" key={s.n} style={{ "--acc": s.acc }}>
                  <span className="feature-num">{s.n}</span>
                  <div className="feature-thumb"><img src={`${IMG}/${s.img}`} alt="" /></div>
                  <div className="feature-body"><h3>{s.title}</h3><p>{s.desc}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OUR PROCESS */}
        <section className="process">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">How We Work</span>
                <ScrollFloat className="section-title" style={{ marginTop: 16 }}>Our Process</ScrollFloat>
              </div>
              <p className="section-sub reveal">A clear four-step path from first brief to launch — no wasted motion.</p>
            </div>

            <div className="feature-list">
              {processSteps.map((s) => (
                <div className="feature-item no-thumb" key={s.n} style={{ "--acc": s.acc }}>
                  <span className="feature-num">{s.n}</span>
                  <div className="feature-body"><h3>{s.title}</h3><p>{s.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section className="work" id="work">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow on-dark">Selected Work</span>
                <ScrollFloat className="section-title" style={{ marginTop: 16 }}>24 experiences, one studio.</ScrollFloat>
              </div>
              <p className="section-sub reveal">From airport terminals to brand experience centres — filter by the kind of work.</p>
            </div>

            <div className="filters" id="filters">
              {filters.map(([f, label], i) => (
                <button className={`filter-btn${i === 0 ? " active" : ""}`} data-f={f} key={f}>{label}</button>
              ))}
            </div>

            <div className="work-showcase">
              <div className="work-list" id="workGrid">
                {works.map((w, i) => (
                  <button
                    type="button"
                    className={`work-row${i === 0 ? " active" : ""}`}
                    data-cat={w.cat}
                    data-idx={i}
                    key={`${w.img}-${w.name}`}
                  >
                    <span className="wr-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className="wr-name">{w.name}</span>
                    <span className="wr-tag">{w.tag}</span>
                    <span className="wr-loc">{w.loc}</span>
                    <svg className="wr-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
                  </button>
                ))}
              </div>
              <div className="work-preview">
                <div className="work-preview-frame">
                  {works.map((w, i) => (
                    <img
                      key={`${w.img}-${w.name}`}
                      className={`wp-img${i === 0 ? " active" : ""}`}
                      data-idx={i}
                      src={`${IMG}/${w.img}`}
                      alt={w.name}
                      loading="lazy"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INFINITE MENU (WebGL sphere) */}
        <section className="webgl-section im-section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow">Explore</span>
                <ScrollFloat className="section-title" style={{ marginTop: 16 }}>Spin through the work.</ScrollFloat>
              </div>
              <p className="section-sub reveal">Drag the sphere — every facet is a real Morph experience. Grab, fling, release.</p>
            </div>
          </div>
          <div className="im-stage">
            <InfiniteMenu items={menuItems} />
          </div>
        </section>

        {/* FOOTPRINT */}
        <section className="footprint">
          <div className="wrap">
            <div className="fp-stat"><div className="fp-num" data-count="24">0</div><div className="fp-label">Experiences delivered</div></div>
            <div className="fp-stat"><div className="fp-num" data-count="6">0</div><div className="fp-label">Service pillars</div></div>
            <div className="fp-stat" style={{ flex: "2 1 320px" }}>
              <div style={{ marginBottom: 10, color: "var(--white)", fontFamily: "var(--mono)", fontSize: 11, textTransform: "uppercase", letterSpacing: ".08em" }}>Where we&apos;ve worked</div>
              <div className="fp-cities">Bengaluru · Delhi · Hyderabad · California · Dubai · Abu Dhabi · UAE · Barcelona (MWC)</div>
            </div>
          </div>
        </section>

        {/* CLIENTS */}
        <section className="clients">
          <div className="wrap">
            <div className="section-head" style={{ marginBottom: 34 }}>
              <div><ScrollFloat className="section-title" style={{ marginTop: 16 }}>Our Clients</ScrollFloat></div>
            </div>
          </div>
          <div className="clients-fade">
            <LogoRow className="logo-row fwd" ids={Array.from({ length: 25 }, (_, i) => i + 1)} />
            <LogoRow className="logo-row rev" ids={Array.from({ length: 25 }, (_, i) => i + 26)} />
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <div className="wrap">
            <ScrollFloat className="cta-title" style={{ marginTop: 22, marginBottom: 30 }}>Drop a line if you want to collab.</ScrollFloat>
            <p className="cta-sub">One studio, six disciplines, worldwide delivery. Tell us what needs to move.</p>
            <div className="cta-actions">
              <a href="https://www.getmorph.com/contact.html" className="btn">Get in touch
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
              </a>
              <a href="tel:+917568756800" className="btn btn-outline">+91 7568 7568 00</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo">
                <span className="dot" />
                <span className="logo-img">
                  {["M","O","R","P","H"].map((l) => (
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
                <a href="#services">Services</a>
                <a href="#work">Work</a>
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

      <div className="lightbox" id="lightbox">
        <button className="lightbox-close" id="lightboxClose" aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg></button>
        <video id="lightboxVideo" controls playsInline><source src="https://www.getmorph.com/images/illuminum/Morph_film%20Showreel__.mp4" type="video/mp4" /></video>
      </div>
    </>
  );
}

function LogoRow({ className, ids }) {
  const set = ids.map((n) => (
    <img src={`${IMG}/c${n}.png`} alt="Client logo" loading="lazy" key={n} />
  ));
  return <div className={className}>{set}{set}</div>;
}

function Sparkle() {
  return (
    <span className="ms-star">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
      </svg>
    </span>
  );
}

function BrandLabel({ name, className }) {
  const parts = name.split(" ");
  if (parts.length === 1) return <span className={className}>{name}</span>;
  return (
    <span className={className}>
      {parts.map((part, i) => (
        <span key={i} className="ms-part">{part}</span>
      ))}
    </span>
  );
}

const MorphStrip = forwardRef(function MorphStrip(_, ref) {
  const render = (key) =>
    clientBrands.map((name, i) => (
      <span key={`${key}-${i}`} style={{ display: "inline-flex", alignItems: "center", gap: 24 }}>
        <BrandLabel name={name} className={i % 3 === 2 ? "ms-pill" : "ms-word"} />
        <Sparkle />
      </span>
    ));
  return (
    <section ref={ref} className="morph-strip" aria-labelledby="ms-heading">
      <div className="ms-head movement-head">
        <div className="movement-line">
          <span id="ms-heading">OUR CLIENTS</span>
        </div>
        <div className="movement-line dim">PARTNERS WORLDWIDE</div>
      </div>
      <div className="ms-marquee">
        <div className="ms-track">{render("a")}{render("b")}</div>
      </div>
    </section>
  );
});
