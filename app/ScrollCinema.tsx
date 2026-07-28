"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const VIDEO_SRC = "/assets/hero-scrub.mp4";

/* fade in a→b, hold b→c, fade out c→d */
function windowFn(p: number, a: number, b: number, c: number, d: number): number {
  if (p <= a || p >= d) return 0;
  if (p < b) return (p - a) / (b - a);
  if (p > c) return (d - p) / (d - c);
  return 1;
}

const PHASES: { a: number; b: number; c: number; d: number }[] = [
  { a: 0.02, b: 0.09, c: 0.2, d: 0.28 },
  { a: 0.3, b: 0.38, c: 0.52, d: 0.6 },
  { a: 0.62, b: 0.7, c: 0.8, d: 0.87 },
  { a: 0.88, b: 0.94, c: 1.01, d: 1.02 },
];

export default function ScrollCinema() {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return; // CSS lays the phases out statically

    const phaseEls = Array.from(root.querySelectorAll<HTMLElement>(".cinema-phase"));
    const cardSets = phaseEls.map((el) => Array.from(el.querySelectorAll<HTMLElement>(".cinema-stagger > *")));
    const barEl = root.querySelector<HTMLElement>(".cinema-bar i");

    let progress: number = 0;
    let duration: number = 0;
    let seeking: boolean = false;
    let raf: number | null = null;

    const onMeta = () => { duration = video.duration || 0; };
    const onSeeked = () => { seeking = false; };
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("seeked", onSeeked);
    if (video.readyState >= 1) duration = video.duration || 0;

    /* Mobile browsers (iOS Safari in particular) won't decode/paint a
       single frame from a <video> that's never actually played — setting
       .currentTime alone on an unplayed element is unreliable there, so
       the scrub-driven hero can render as a blank/black frame on mobile.
       A muted play() immediately followed by pause() "unlocks" the
       element so the currentTime scrubbing below actually paints frames. */
    video.play().then(() => video.pause()).catch(() => {});

    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => { progress = self.progress; },
    });

    const tick = () => {
      /* --- scrub the film --- */
      if (duration > 0) {
        const target = Math.min(duration - 0.05, progress * duration);
        if (!seeking && Math.abs(video.currentTime - target) > 0.02) {
          seeking = true;
          video.currentTime = target;
        }
      }

      /* --- HUD --- */
      if (barEl) barEl.style.transform = `scaleX(${progress})`;

      /* --- glass phases --- */
      phaseEls.forEach((el, i) => {
        const { a, b, c, d } = PHASES[i];
        /* phase 0 is the hero: its own CSS entrance handles the "in", so it
           stays fully visible from progress 0 and only fades on the way out */
        const vis = i === 0
          ? (progress >= d ? 0 : progress <= c ? 1 : (d - progress) / (d - c))
          : windowFn(progress, a, b, c, d);
        const entering = progress < (b + c) / 2;
        el.style.opacity = String(vis);
        el.style.pointerEvents = vis > 0.5 ? "auto" : "none";
        const off = (1 - vis) * 44 * (entering ? 1 : -1);
        el.style.transform = `translate3d(0, ${off}px, 0)`;
        el.style.filter = `blur(${(1 - vis) * 8}px)`;
        cardSets[i].forEach((card, j) => {
          const lag = (1 - vis) * (entering ? 1 : -0.6) * (18 + j * 26);
          card.style.transform = `translate3d(0, ${lag}px, 0)`;
        });
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      st.kill();
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("seeked", onSeeked);
    };
  }, []);

  return (
    <section className="cinema" id="reel" ref={rootRef} aria-label="Morph showreel">
      <div className="cinema-stage">
        <video
          ref={videoRef}
          className="cinema-video"
          src={VIDEO_SRC}
          muted
          autoPlay
          playsInline
          preload="auto"
        />
        <div className="cinema-shade" aria-hidden="true" />

        {/* Phase 1 — the hero: visible the instant the video paints, fades out as scroll begins */}
        <div className="cinema-phase cinema-hero" style={{ opacity: 1 }}>
          <div className="glow cinema-glow" aria-hidden="true" />
          <div className="cinema-hero-top">
            <span className="eyebrow on-dark">Creative Technology Studio</span>
          </div>
          <h1 className="cinema-headline">
            <span className="line"><span>One studio.</span></span>
            <span className="line"><span>Six disciplines.</span></span>
            <span className="line"><span>Infinite experiences.</span></span>
          </h1>
          <div className="cinema-hero-bottom">
            <div className="cinema-scroll-cue">
              <span>Scroll</span><span>to explore</span>
            </div>
            <p className="cinema-hero-caption">The creative technology studio behind Morph Digital Solutions.</p>
            <div className="cinema-hero-ctas">
              <a href="#work" className="pill-btn">Explore Work
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
              </a>
              <Link href="/services" className="pill-btn pill-btn-accent">Our Services
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Phase 2 — glass cards */}
        <div className="cinema-phase">
          <div className="cinema-grid cinema-stagger">
            <article className="glass-card">
              <span className="gc-num">01</span>
              <h3>Experience Centres</h3>
              <p>Innovation and brand experience centres — from Wipro Silicon Valley to Bengaluru — concept through commissioning.</p>
            </article>
            <article className="glass-card">
              <span className="gc-num">02</span>
              <h3>Media &amp; Films</h3>
              <p>Motion graphics for video walls, brand films and product stories — shot, edited and delivered end to end.</p>
            </article>
            <article className="glass-card">
              <span className="gc-num">03</span>
              <h3>Software &amp; Interactive</h3>
              <p>Custom apps, kiosks, VR and engagement installations that get people participating, not just watching.</p>
            </article>
          </div>
        </div>

        {/* Phase 3 — statement */}
        <div className="cinema-phase">
          <div className="cinema-center">
            <h2 className="cinema-statement">
              We build next-gen experiences that <em>captivate today</em> — and define tomorrow.
            </h2>
          </div>
        </div>

        {/* Phase 4 — stats + handoff */}
        <div className="cinema-phase">
          <div className="cinema-center">
            <div className="cinema-stats cinema-stagger">
              <div className="glass-card gc-stat"><span className="gc-big">24+</span><span className="gc-label">Experiences delivered</span></div>
              <div className="glass-card gc-stat"><span className="gc-big">6</span><span className="gc-label">Service pillars</span></div>
              <div className="glass-card gc-stat"><span className="gc-big">8+</span><span className="gc-label">Cities worldwide</span></div>
            </div>
            <p className="cinema-sub" style={{ marginTop: 28 }}>Now — the studio behind it. Keep scrolling.</p>
          </div>
        </div>

        {/* progress */}
        <div className="cinema-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
