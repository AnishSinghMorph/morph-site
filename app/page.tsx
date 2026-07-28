"use client";

import { useEffect, useRef, forwardRef, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { animate } from "motion";
import ScrollFloat from "./ScrollFloat";
import ScrollCinema from "./ScrollCinema";
import { IMG, works, whyItems, processSteps, clientBrands, filters, menuItems } from "@/lib/site-data";
import SectionHeading from "@/app/components/ui/SectionHeading";
import FAQAccordion from "@/app/components/ui/FAQAccordion";

const InfiniteMenu = dynamic(() => import("./InfiniteMenu"), { ssr: false });

const generalFaqs = [
  { q: "What does Morph actually do?", a: "We're a creative technology studio — media, software, films, engagement experiences, technovation centres and film restoration, all under one roof." },
  { q: "Where is Morph based, and where do you deliver?", a: "We're based in Bengaluru, with delivered work across 8+ cities worldwide, from California to Dubai." },
  { q: "Do you work directly with our team, or through an agency?", a: "Both — we work directly with brand and marketing teams, and alongside agencies as the production and technology partner." },
  { q: "How long does a typical project take?", a: "It depends on scope — a single film can take weeks, a full technovation centre can take months. We scope timelines during the Define stage of every project." },
  { q: "Can you handle a project end to end, or just one part of it?", a: "Either — some clients bring us in for one discipline, others use us concept through commissioning across the whole build." },
  { q: "How do we start a project with Morph?", a: "Get in touch through the contact page or give us a call — we'll set up a first conversation to understand your brief." },
];

export default function Page() {
  const morphStripRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* All GSAP tween / ScrollTrigger creation for this page is scoped to this
       context so cleanup can revert only what THIS component created, instead
       of nuking every ScrollTrigger/tween in the app (which would kill the
       header-scroll and footer-letter animations owned by the persistent
       root layout). */
    const ctx = gsap.context(() => {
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

      gsap.utils.toArray<Element>(".reveal").forEach((el) => {
        gsap.fromTo(el, revealFrom, {
          ...revealTo,
          duration: 1.1,
          scrollTrigger: { trigger: el, start: "top 92%", end: "top 62%", scrub: 0.6 },
        });
      });

      /* one ScrollTrigger per group + GSAP stagger, instead of one per card */
      const revealGroup = (containerSelector: string, itemSelector: string, stagger = 0.08) => {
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
      gsap.utils.toArray<HTMLElement>(".why-item").forEach((el) => {
        ScrollTrigger.create({
          trigger: el, start: "top 60%", end: "bottom 60%",
          onEnter: () => el.classList.add("active"),
          onEnterBack: () => el.classList.add("active"),
          onLeave: () => el.classList.remove("active"),
          onLeaveBack: () => el.classList.remove("active"),
        });
      });

      /* ---- footprint counters ---- */
      document.querySelectorAll<HTMLElement>(".fp-num").forEach((el) => {
        const t = parseInt(el.dataset.count ?? "0", 10);
        ScrollTrigger.create({
          trigger: el, start: "top 90%", once: true,
          onEnter() {
            gsap.to({ val: 0 }, { val: t, duration: 1.4, ease: "power2.out", onUpdate() { el.textContent = Math.round(this.targets()[0].val) + "+"; } });
          },
        });
      });
    });

    /* ---- work: hover-to-preview showcase ---- */
    const workRows = Array.from(document.querySelectorAll<HTMLElement>(".work-row"));
    const workImgs = Array.from(document.querySelectorAll<HTMLElement>(".wp-img"));
    const setActivePreview = (idx: string | number | null | undefined) => {
      workRows.forEach((r) => r.classList.toggle("active", r.dataset.idx === String(idx)));
      workImgs.forEach((img) => img.classList.toggle("active", img.dataset.idx === String(idx)));
    };
    const rowEnterHandlers = workRows.map((row) => {
      const handler = () => setActivePreview(row.dataset.idx);
      // mouseenter/focus cover desktop hover; click covers mobile tap,
      // which never fires mouseenter, so the preview image otherwise
      // never updates on touch devices.
      row.addEventListener("mouseenter", handler);
      row.addEventListener("focus", handler);
      row.addEventListener("click", handler);
      return [row, handler] as [HTMLElement, () => void];
    });

    /* ---- filters ---- */
    const filtersEl = document.getElementById("filters")!;
    const filterHandler = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".filter-btn");
      if (!btn) return;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const f = btn.dataset.f;
      let firstVisibleIdx: string | null = null;
      workRows.forEach((row) => {
        const show = f === "all" || row.dataset.cat === f;
        if (show && firstVisibleIdx === null) firstVisibleIdx = row.dataset.idx ?? null;
        gsap.to(row, {
          opacity: show ? 1 : 0, scale: show ? 1 : 0.92,
          // .work-row starts blurred/offset by default (the shared .reveal
          // base state) and only clears via the scroll-scrubbed reveal
          // animation — if a row hadn't finished that scrub yet, filtering
          // it into view left it still visibly blurred. Force the fully-
          // revealed end state here so a shown row is always crisp,
          // independent of scroll position.
          x: show ? 0 : undefined,
          filter: show ? "blur(0px)" : undefined,
          duration: 0.35, ease: "power2.out",
          onStart() { if (show) row.style.display = "flex"; },
          onComplete() { if (!show) row.style.display = "none"; },
        });
      });
      if (firstVisibleIdx !== null) setActivePreview(firstVisibleIdx);
    };
    filtersEl.addEventListener("click", filterHandler);

    /* ---- lightbox ---- */
    const lightbox = document.getElementById("lightbox")!;
    const lightboxVideo = document.getElementById("lightboxVideo") as HTMLVideoElement;
    const openHandler = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("#showreelBtn")) { lightbox.classList.add("open"); lightboxVideo.play().catch(() => {}); }
    };
    document.addEventListener("click", openHandler);
    const closeBtn = document.getElementById("lightboxClose")!;
    const closeHandler = () => { lightbox.classList.remove("open"); lightboxVideo.pause(); };
    closeBtn.addEventListener("click", closeHandler);
    const bgHandler = (e: MouseEvent) => { if (e.target === lightbox) { lightbox.classList.remove("open"); lightboxVideo.pause(); } };
    lightbox.addEventListener("click", bgHandler);

    /* ===== Motion (Framer) — spring hover for interactive elements ===== */
    let cleanupMotion = () => {};
    if (!reduced) {
      const spring = { type: "spring", stiffness: 340, damping: 24 } as const;
      const hoverCleanups: (() => void)[] = [];
      const springHover = (selector: string, { scale = 1.03, y = -3 }: { scale?: number; y?: number } = {}) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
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
      springHover(".work-row", { scale: 1.0, y: 0 });
      springHover(".chip", { scale: 1.03, y: -2 });
      springHover(".filter-btn", { scale: 1.05, y: 0 });

      cleanupMotion = () => {
        hoverCleanups.forEach((fn) => fn());
      };
    }

    ScrollTrigger.refresh();

    /* ================= cleanup ================= */
    return () => {
      rowEnterHandlers.forEach(([row, h]) => { row.removeEventListener("mouseenter", h); row.removeEventListener("focus", h); row.removeEventListener("click", h); });
      filtersEl.removeEventListener("click", filterHandler);
      document.removeEventListener("click", openHandler);
      closeBtn.removeEventListener("click", closeHandler);
      lightbox.removeEventListener("click", bgHandler);
      cleanupMotion();
      ctx.revert();
    };
  }, []);

  return (
    <>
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
                <div className="why-item" key={item.n} style={{ "--acc": item.acc } as CSSProperties}>
                  <span className="why-num">{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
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
                <div className="feature-item no-thumb" key={s.n} style={{ "--acc": s.acc } as CSSProperties}>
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
                  <div className="work-row-wrap" key={`${w.img}-${w.name}`}>
                    <button
                      type="button"
                      className={`work-row${i === 0 ? " active" : ""}`}
                      data-cat={w.cat}
                      data-idx={i}
                    >
                      <span className="wr-index">{String(i + 1).padStart(2, "0")}</span>
                      <span className="wr-name">{w.name}</span>
                      <span className="wr-tag">{w.tag}</span>
                      <span className="wr-loc">{w.loc}</span>
                      <svg className="wr-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
                    </button>
                    {/* mobile-only: each row expands inline to show its own
                        image on tap, instead of relying on the shared side
                        preview panel (which stays desktop-only) */}
                    <div className="work-row-expand">
                      <div className="work-row-expand-inner">
                        <img src={`${IMG}/${w.img}`} alt={w.name} loading="lazy" />
                      </div>
                    </div>
                  </div>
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

        {/* FAQ */}
        <section className="home-faq">
          <div className="home-faq-watermark" aria-hidden="true">
            {["M", "O", "R", "P", "H"].map((l) => (
              <img src={`/assets/logo/${l}.png`} alt="" key={l} />
            ))}
          </div>
          <div className="wrap home-faq-wrap">
            <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" onDark />
            <FAQAccordion items={generalFaqs} />
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <div className="wrap">
            <ScrollFloat className="cta-title" style={{ marginTop: 22, marginBottom: 30 }}>Drop a line if you want to collab.</ScrollFloat>
            <p className="cta-sub">One studio, six disciplines, worldwide delivery. Tell us what needs to move.</p>
            <div className="cta-actions">
              <Link href="/contact" className="btn">Get in touch
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
              </Link>
              <a href="tel:+917568756800" className="btn btn-outline">+91 7568 7568 00</a>
            </div>
          </div>
        </section>
      </main>

      <div className="lightbox" id="lightbox">
        <button className="lightbox-close" id="lightboxClose" aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" /></svg></button>
        <video id="lightboxVideo" controls playsInline><source src="https://www.getmorph.com/images/illuminum/Morph_film%20Showreel__.mp4" type="video/mp4" /></video>
      </div>
    </>
  );
}

function LogoRow({ className, ids }: { className: string; ids: number[] }) {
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

function BrandLabel({ name, className }: { name: string; className: string }) {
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

const MorphStrip = forwardRef<HTMLElement, {}>(function MorphStrip(_, ref) {
  const render = (key: string) =>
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
