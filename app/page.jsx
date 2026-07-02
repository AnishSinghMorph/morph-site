"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { animate } from "motion";
import ScrollFloat from "./ScrollFloat";
import GlassCursor from "./GlassCursor";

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
  { n: "01 / 06", img: "content_1.png", title: "Media Creatives", desc: "Motion graphics and screen content designed for large-format displays and video walls.", acc: "#e0803a" },
  { n: "02 / 06", img: "content_2.png", title: "Software & Applications", desc: "Custom apps, kiosks, and interactive tools that run the experience day to day.", acc: "#7c5cff" },
  { n: "03 / 06", img: "content_3.png", title: "Films & Content Creation", desc: "Brand films, product videos, and testimonials — shot, edited, delivered end to end.", acc: "#2f9e8f" },
  { n: "04 / 06", img: "content_4.png", title: "Engagement Experiences", desc: "Interactive installations built to get people participating, not just watching.", acc: "#d15b4a" },
  { n: "05 / 06", img: "content_5.png", title: "Technovation Centres", desc: "Full innovation and experience centers, from first concept through commissioning.", acc: "#3f7fd1" },
  { n: "06 / 06", img: "content_6.png", title: "Film Digitization & Restoration", desc: "Archival footage cleaned up, restored, and made ready for a new life on screen.", acc: "#c9a227" },
];

const processSteps = [
  { n: "01", title: "Define", desc: "We dig deep to understand your brief, audience and the landscape you're moving into.", acc: "#e0803a" },
  { n: "02", title: "Design", desc: "We craft strategy and concepts that shape the whole experience end to end.", acc: "#7c5cff" },
  { n: "03", title: "Build", desc: "We bring ideas to life with pixel-perfect design and clean, robust production.", acc: "#2f9e8f" },
  { n: "04", title: "Launch", desc: "We launch, optimise and support you every step of the way after go-live.", acc: "#d15b4a" },
];

const filters = [
  ["all", "All"], ["experience", "Experience Centers"], ["media", "Media Creatives"],
  ["engagement", "Engagement"], ["software", "Software & Apps"], ["films", "Films"], ["events", "Events"],
];

export default function Page() {
  const heroRef = useRef(null);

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
      { el: heroRef.current, key: "top" },
      { el: document.getElementById("services"), key: "services" },
      { el: document.getElementById("work"), key: "work" },
    ].forEach(({ el, key }) => {
      if (!el) return;
      ScrollTrigger.create({
        trigger: el, start: "top 45%", end: "bottom 45%",
        onEnter: () => setActiveNav(key), onEnterBack: () => setActiveNav(key),
      });
    });

    /* ---- mobile drawer ---- */
    const menuToggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("drawer");
    const toggleDrawer = () => drawer.classList.toggle("open");
    menuToggle.addEventListener("click", toggleDrawer);
    const drawerLinks = [];
    drawer.querySelectorAll("a").forEach((a) => {
      const h = () => drawer.classList.remove("open");
      a.addEventListener("click", h);
      drawerLinks.push([a, h]);
    });

    /* ===== HERO scroll parallax (entrance is pure CSS so it paints instantly,
       independent of hydration / heavy JS setup — no load lag) ===== */
    if (!reduced) {
      gsap.to(".hero-photo img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
    }

    /* ---- generic reveal ---- */
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 88%" } });
    });

    /* ---- stagger cards ---- */
    gsap.utils.toArray(".stagger-card").forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: i * 0.1, scrollTrigger: { trigger: el, start: "top 92%" } });
    });

    /* ---- services rail ---- */
    gsap.utils.toArray(".svc-card").forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: (i % 6) * 0.08, scrollTrigger: { trigger: el, start: "top 90%" } });
    });
    const rail = document.getElementById("svcRail");
    const railNext = document.getElementById("railNext");
    const railPrev = document.getElementById("railPrev");
    const nextH = () => rail.scrollBy({ left: 320, behavior: "smooth" });
    const prevH = () => rail.scrollBy({ left: -320, behavior: "smooth" });
    railNext.addEventListener("click", nextH);
    railPrev.addEventListener("click", prevH);

    /* ---- work cards reveal ---- */
    gsap.utils.toArray(".work-card").forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: (i % 8) * 0.06, scrollTrigger: { trigger: el, start: "top 92%" } });
    });

    /* ---- filters ---- */
    const filtersEl = document.getElementById("filters");
    const filterHandler = (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.f;
      document.querySelectorAll(".work-card").forEach((card) => {
        const show = f === "all" || card.dataset.cat === f;
        gsap.to(card, {
          opacity: show ? 1 : 0, scale: show ? 1 : 0.92, duration: 0.35, ease: "power2.out",
          onStart() { if (show) card.style.display = "block"; },
          onComplete() { if (!show) card.style.display = "none"; },
        });
      });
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
    gsap.to("#footerLetters img", { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: "#footerLetters", start: "top 92%" } });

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
      springHover(".explore-btn", { scale: 1.04, y: -3 });
      springHover(".rail-btn, .footer-social a, .hero-social a", { scale: 1.14, y: 0 });
      springHover(".hero-arrow", { scale: 1.14, y: 0 });
      springHover(".svc-card", { scale: 1.015, y: -8 });
      springHover(".work-card", { scale: 1.0, y: -6 });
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
      menuToggle.removeEventListener("click", toggleDrawer);
      drawerLinks.forEach(([a, h]) => a.removeEventListener("click", h));
      railNext.removeEventListener("click", nextH);
      railPrev.removeEventListener("click", prevH);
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
            <a href="#top" className="logo"><span className="dot" />Morph</a>
            <div className="nav-pill">
              <a href="#top" className="active" data-section="top">Home</a>
              <a href="#work" data-section="work">Cases</a>
              <a href="#services" data-section="services">Service</a>
              <a href="https://www.getmorph.com/concept.html">About</a>
            </div>
            <div className="nav-cta">
              <a href="https://www.getmorph.com/contact.html" className="btn" style={{ display: "none" }} id="navCtaDesktop">Contact us</a>
              <button className="menu-btn" id="menuToggle" aria-label="Open menu"><span /><span /></button>
            </div>
          </div>
        </div>
      </header>

      <div className="drawer" id="drawer">
        <a href="#top">Home</a>
        <a href="#work">Cases</a>
        <a href="#services">Service</a>
        <a href="https://www.getmorph.com/concept.html">About</a>
        <a href="https://www.getmorph.com/contact.html">Contact</a>
      </div>

      <main id="top">
        {/* HERO */}
        <section className="hero" ref={heroRef}>
          <div className="wrap">
            <div className="hero-frame">
              <div className="hero-photo">
                <img id="heroPortrait" src="https://cdn.openart.ai/openart-ai/production/2026-07/create-image/xkyxTAjPyJcYBCxpxMmB/gpt-image-2-1_1782908736226_097843b2.png" alt="Morph — creative technology" />
              </div>

              <div className="hero-eyebrow-row">
                <span className="eyebrow on-dark">Creative Technology Agency</span>
              </div>

              <div className="hero-content">
                <div className="hero-row-top">
                  <div />
                  <div className="hero-caps">
                    MEDIA<br />SOFTWARE<br />EXPERIENCES
                    <span className="cap-note">Producing next-gen experiences for brands and enterprises around the world.</span>
                  </div>
                </div>

                <div className="hero-row-bottom">
                  <div className="hero-headline-wrap">
                    <h1 className="hero-headline" id="heroHead">
                      <span className="word" style={{ "--wd": "0s" }}><span>EXPERIENCES</span></span> <span className="word" style={{ "--wd": ".05s" }}><span>THAT</span></span> <span className="word" style={{ "--wd": ".1s" }}><span>MOVE</span></span><br />
                      <span className="word" style={{ "--wd": ".16s" }}><span>TODAY</span></span> <span className="word" style={{ "--wd": ".21s" }}><span>&amp;</span></span> <span className="word" style={{ "--wd": ".26s" }}><span>INSPIRE</span></span> <span className="word" style={{ "--wd": ".31s" }}><span>TOMORROW.</span></span>
                    </h1>
                    <a href="#work" className="hero-arrow" aria-label="See our work">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
                    </a>
                  </div>

                  <div className="hero-chips">
                    <div className="chip liquid-glass">
                      <span className="ic spin"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg></span>
                      <span className="chip-text"><b>NXT+</b><span>Creating what&apos;s next</span></span>
                    </div>
                    <div className="chip liquid-glass">
                      <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg></span>
                      <span className="chip-text"><b>24+</b><span>Experiences delivered</span></span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-social">
                <a href="https://www.instagram.com/morph.digital.solutions/" target="_blank" rel="noopener" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /></svg>
                </a>
                <a href="https://www.linkedin.com/company/getmorph/" target="_blank" rel="noopener" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v1.5A6 6 0 0 1 16 8z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* MORPH MARQUEE STRIP */}
        <MorphStrip />

        {/* MOVEMENT / 3-GRID */}
        <section className="movement">
          <div className="wrap">
            <div className="movement-head">
              <div className="movement-line">
                <span>LET&apos;S MOVE</span>
                <span className="badge-box"><span className="dot" />MORPH</span>
              </div>
              <div className="movement-line dim">BUILT FOR THE NEXT ERA</div>
            </div>

            <div className="grid3">
              <div className="g3-card reveal">
                <img src={`${IMG}/cw5.png`} alt="Wipro Silicon Valley Innovation Centre" />
              </div>
              <div className="g3-card g3-mid reveal">
                <div className="g3-mid-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" /></svg></div>
                <div>
                  <h3>Bring Your Ideas to Life with Morph</h3>
                  <p>We turn briefs into next-gen experiences that connect brands with audiences everywhere.</p>
                  <a href="https://www.getmorph.com/contact.html">Work with Morph
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                </div>
              </div>
              <div className="g3-card reveal">
                <img src={`${IMG}/cw15.png`} alt="AstraZeneca virtual reality experience" />
              </div>
            </div>

            <div className="movement-foot">
              <p className="reveal"><span style={{ color: "var(--gold)" }}>+</span> We build next-gen experiences that captivate today and define tomorrow.</p>
              <a href="#work" className="explore-btn reveal">EXPLORE NOW
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
              </a>
            </div>
          </div>
        </section>

        {/* STRATEGY / CREAM */}
        <section className="strategy">
          <div className="wrap">
            <div className="strategy-top">
              <div>
                <ScrollFloat className="strategy-title">Creative Technology & Experience Design.</ScrollFloat>
                <a href="#work" className="strategy-cta reveal">View Case Studies
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
              <div className="strategy-copy reveal">
                <p>Case studies — showing how we build next-gen experiences that harness the power of technology with cutting-edge strategy.</p>
                <small>We design clear digital systems and bold experiences for ambitious brands everywhere.</small>
              </div>
            </div>

            <div className="stat-bar reveal">
              <div className="stat-item"><span className="stat-num">24+</span><span className="stat-label">Experiences delivered</span></div>
              <div className="stat-div" />
              <div className="avatars">
                {["content_1.png", "content_2.png", "content_3.png", "content_4.png", "content_5.png"].map((a) => (
                  <img src={`${IMG}/${a}`} alt="" key={a} />
                ))}
              </div>
              <div className="stat-div" />
              <div className="stat-item"><span className="stat-num">6</span><span className="stat-label">Service pillars</span></div>
              <div className="stat-div" />
              <div className="stat-item"><span className="stat-num">8+</span><span className="stat-label">Cities worldwide</span></div>
            </div>

            <div className="stagger-row">
              <div className="stagger-card dark reveal">
                <span className="stagger-tag">Strategy</span>
                <div className="stagger-plus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg></div>
                <h3>Strategies that define the next standard.</h3>
              </div>
              <div className="stagger-card photo reveal">
                <img src={`${IMG}/cw12.png`} alt="BLR Pulse app promotion" />
                <span className="stagger-tag">Growth</span>
                <div className="stagger-plus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg></div>
                <h3>High-velocity rollouts, backed by data.</h3>
              </div>
              <div className="stagger-card photo reveal">
                <img src={`${IMG}/cw6.png`} alt="Mall of Asia abstract media" />
                <span className="stagger-tag">Creative</span>
                <div className="stagger-plus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg></div>
                <h3>Radical creativity at the speed of light.</h3>
              </div>
              <div className="stagger-card dark reveal">
                <span className="stagger-tag">Powerful</span>
                <div className="stagger-plus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg></div>
                <h3>Unstoppable talent, unified vision.</h3>
              </div>
            </div>
          </div>
        </section>

        {/* OUR PROCESS */}
        <section className="process">
          <div className="wrap">
            <div className="process-head">
              <div>
                <span className="eyebrow">Our Process</span>
                <ScrollFloat className="process-title">Simple. Focused. Effective.</ScrollFloat>
              </div>
              <p className="process-sub reveal">A clear four-step path from first brief to launch — no wasted motion.</p>
            </div>

            <div className="process-notes">
              <div className="p-ready">
                Ready to launch
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </div>
              {processSteps.map((s) => (
                <div className="p-note reveal" key={s.n} style={{ "--acc": s.acc }}>
                  <span className="p-pin" />
                  <div className="p-num">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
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

            <div className="svc-rail" id="svcRail">
              {services.map((s) => (
                <article className="svc-card reveal" key={s.n} style={{ "--acc": s.acc }}>
                  <div className="svc-num">{s.n}</div>
                  <div className="svc-thumb"><img src={`${IMG}/${s.img}`} alt="" /></div>
                  <div><h3 className="svc-title">{s.title}</h3><p className="svc-desc">{s.desc}</p></div>
                </article>
              ))}
            </div>
            <div className="rail-ctrls">
              <button className="rail-btn" id="railPrev" aria-label="Scroll left"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg></button>
              <button className="rail-btn" id="railNext" aria-label="Scroll right"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg></button>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section className="work" id="work">
          <div className="wrap">
            <div className="section-head">
              <div>
                <span className="eyebrow" style={{ color: "#8a7a2c" }}>Selected Work</span>
                <ScrollFloat className="section-title" style={{ marginTop: 16 }}>24 experiences, one studio.</ScrollFloat>
              </div>
              <p className="section-sub reveal">From airport terminals to brand experience centres — filter by the kind of work.</p>
            </div>

            <div className="filters" id="filters">
              {filters.map(([f, label], i) => (
                <button className={`filter-btn${i === 0 ? " active" : ""}`} data-f={f} key={f}>{label}</button>
              ))}
            </div>

            <div className="work-grid" id="workGrid">
              {works.map((w) => (
                <div className="work-card reveal" data-cat={w.cat} key={`${w.img}-${w.name}`}>
                  <img src={`${IMG}/${w.img}`} alt={w.name} loading="lazy" />
                  <div className="work-card-info">
                    <span className="wc-tag">{w.tag}</span>
                    <div className="wc-name">{w.name}</div>
                    <div className="wc-loc">{w.loc}</div>
                  </div>
                </div>
              ))}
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
              <div><span className="eyebrow">Trusted By</span><ScrollFloat className="section-title" style={{ marginTop: 16 }}>Our Clients</ScrollFloat></div>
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
            <span className="eyebrow" style={{ justifyContent: "center" }}>Let&apos;s Talk</span>
            <h2 className="cta-title reveal">Drop a line if<br />you want to collab.</h2>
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
              <div className="logo"><span className="dot" />Morph</div>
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

function MorphStrip() {
  const seq = ["SHAPE", "SHIFT", "MORPH", "SHAPE", "SHIFT", "MORPH", "SHAPE", "SHIFT", "MORPH"];
  const render = (key) =>
    seq.map((w, i) => (
      <span key={`${key}-${i}`} style={{ display: "inline-flex", alignItems: "center", gap: 24 }}>
        {w === "MORPH" ? <span className="ms-pill">MORPH</span> : <span className="ms-word">{w}</span>}
        <Sparkle />
      </span>
    ));
  return (
    <section className="morph-strip" aria-hidden="true">
      <div className="ms-track">{render("a")}{render("b")}</div>
    </section>
  );
}
