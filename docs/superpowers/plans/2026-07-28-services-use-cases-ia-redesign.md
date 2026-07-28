# Services & Use Cases IA Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the single flat `#services` anchor section with a real information architecture — dedicated `/services` and `/use-cases` hub + `[slug]` pages, built on Morph's real six disciplines and real client verticals — while migrating the codebase to TypeScript and extracting shared site chrome (Header/Footer/smooth-scroll) so every new page gets consistent navigation.

**Architecture:** Next.js App Router, full TypeScript migration (existing `.jsx` files converted to `.tsx`, no behavior change during conversion). Data-driven `Service`/`UseCase` objects in `app/services/data.ts` / `app/use-cases/data.ts` feed a reusable component library (`app/components/ui`, `app/components/cards`, `app/components/motion`) and dynamic `[slug]` routes. Only one service (`media-creatives`) and one use case (`pharma-healthcare`) get full deep content in this phase — the "pilot pair" — everything else appears as a styled, non-clickable "coming soon" card until a fast-follow phase adds their data.

**Tech Stack:** Next.js 15 (App Router), React 19, TypeScript (new to this repo), GSAP + ScrollTrigger, `motion` package (the renamed/current Framer Motion — used via its imperative `animate()` API, matching existing code), Lenis, plain global CSS (`app/globals.css`, CSS custom properties) — no Tailwind, no CSS Modules, no `framer-motion` package (avoids duplicating `motion`).

## Global Constraints

- No test framework exists in this repo (`package.json` has no jest/vitest/playwright) and adding one is out of scope for this plan — "tests" for each task means: `npx tsc --noEmit` passes, and (for rendering tasks) a manual check in `npm run dev`. This is a deliberate deviation from the standard TDD step shape in the writing-plans skill, necessary because the project has zero test infrastructure and adding one is not part of the approved spec.
- No new npm dependencies beyond TypeScript type packages (`typescript`, `@types/react`, `@types/react-dom`, `@types/node`). Do not add `framer-motion`, Tailwind, or a CSS-in-JS library.
- All new CSS is appended to the existing single `app/globals.css` file, using the repo's existing naming convention (kebab-case classes, `--acc` custom-property-per-item pattern, `var(--ink)`/`var(--accent)`/etc. tokens) — do not introduce CSS Modules or a second stylesheet.
- All new interactive components are Client Components (`"use client"`) only when they need hooks/DOM/refs; pages themselves stay Server Components where possible for SSG/SEO.
- All new scroll/hover motion must check `window.matchMedia("(prefers-reduced-motion: reduce)")` and skip animation when true, matching the existing pattern already used in `ScrollFloat.jsx`, `GlassCursor.jsx`, and `page.jsx`.
- Real content only — no Lorem ipsum, no fabricated statistics. Reuse the three sitewide-verified stats (`24+` experiences delivered, `6` service pillars, `8+` cities worldwide) for all "Benefits"/"Success Metrics" sections in this phase, since no other verified numbers exist.
- Reuse the existing hosted image library exclusively: `https://www.getmorph.com/images/illuminum/content_1..6.png` (services) and `.../cw1..24.png` (client work, already whitelisted in `next.config.mjs` `remotePatterns`). Do not reference or invent new image URLs.
- Next.js 15 dynamic route pages receive `params` as a `Promise` — every `[slug]/page.tsx` must `await params`.

---

## Task 1: TypeScript tooling setup

**Files:**
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Delete: `jsconfig.json`
- Modify: `package.json` (add devDependencies)

**Interfaces:**
- Produces: a working `tsc --noEmit` command every later task uses as its test step.

- [ ] **Step 1: Install TypeScript tooling**

```bash
npm install -D typescript @types/react @types/react-dom @types/node
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "baseUrl": ".",
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next-env.d.ts`**

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

- [ ] **Step 4: Delete `jsconfig.json`**

Its only setting (`@/*` path alias) is now in `tsconfig.json`.

```bash
rm jsconfig.json
```

- [ ] **Step 5: Verify the toolchain**

Run: `npx tsc --noEmit`
Expected: exits 0 with no output (no `.ts`/`.tsx` files exist yet, so there's nothing to check — this just proves the config itself is valid).

- [ ] **Step 6: Commit**

```bash
git add tsconfig.json next-env.d.ts package.json package-lock.json
git rm jsconfig.json
git commit -m "chore: add TypeScript tooling"
```

---

## Task 2: Migrate `ScrollFloat.jsx` to TypeScript

**Files:**
- Create: `app/ScrollFloat.tsx`
- Delete: `app/ScrollFloat.jsx`

**Interfaces:**
- Produces: `ScrollFloat` React component, props `{ children: string; as?: "h1" | "h2" | "h3"; className?: string; style?: CSSProperties; animationDuration?: number; ease?: string; scrollStart?: string; scrollEnd?: string; stagger?: number }`. Restricting `as` to heading tags (the only values ever passed in this codebase) avoids the generic-`ElementType`-plus-`ref` typing problem while preserving all current call sites.

- [ ] **Step 1: Write `app/ScrollFloat.tsx`**

```tsx
"use client";

import { useEffect, useMemo, useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollFloatProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  style?: CSSProperties;
  animationDuration?: number;
  ease?: string;
  scrollStart?: string;
  scrollEnd?: string;
  stagger?: number;
}

export default function ScrollFloat({
  children,
  as: Tag = "h2",
  className = "",
  style,
  animationDuration = 1,
  ease = "back.inOut(2)",
  scrollStart = "top 88%",
  scrollEnd = "top 40%",
  stagger = 0.03,
}: ScrollFloatProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  const tokens = useMemo(() => {
    const text = typeof children === "string" ? children : "";
    return text.split(/(\s+)/).map((tok, ti) => {
      if (/^\s+$/.test(tok)) return <span key={`s${ti}`}> </span>;
      return (
        <span className="word" key={`w${ti}`}>
          {tok.split("").map((c, ci) => (
            <span className="char" key={ci}>
              {c}
            </span>
          ))}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = containerRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const charEls = el.querySelectorAll(".char");

    if (reduced) {
      gsap.set(charEls, { opacity: 1, xPercent: 0, scaleY: 1, scaleX: 1 });
      return;
    }

    const tween = gsap.fromTo(
      charEls,
      { opacity: 0, xPercent: -80, scaleX: 1.8, scaleY: 0.7, transformOrigin: "0% 50%" },
      {
        opacity: 1,
        xPercent: 0,
        scaleY: 1,
        scaleX: 1,
        duration: animationDuration,
        ease,
        stagger,
        scrollTrigger: { trigger: el, start: scrollStart, end: scrollEnd, scrub: true },
      }
    );

    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [animationDuration, ease, scrollStart, scrollEnd, stagger]);

  return (
    <Tag ref={containerRef} className={`scroll-float ${className}`} style={style}>
      <span className="scroll-float-inner">{tokens}</span>
    </Tag>
  );
}
```

- [ ] **Step 2: Delete the old file**

```bash
rm app/ScrollFloat.jsx
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/ScrollFloat.tsx
git rm app/ScrollFloat.jsx
git commit -m "chore: migrate ScrollFloat to TypeScript"
```

---

## Task 3: Migrate `GlassCursor.jsx` to TypeScript

**Files:**
- Create: `app/GlassCursor.tsx`
- Delete: `app/GlassCursor.jsx`

**Interfaces:**
- Produces: `GlassCursor` component, no props.

- [ ] **Step 1: Write `app/GlassCursor.tsx`**

```tsx
"use client";

import { useEffect, useRef } from "react";

export default function GlassCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;
    let shown = false;
    const SIZE = 68;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        el.style.opacity = "1";
      }
    };
    const onDown = () => el.classList.add("is-down");
    const onUp = () => el.classList.remove("is-down");
    const onLeave = () => { el.style.opacity = "0"; shown = false; };
    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest?.("a, button, .work-card, .svc-card, .entity-card, .chip, input, textarea, [role='button']");
      el.classList.toggle("is-hot", !!interactive);
    };

    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x - SIZE / 2}px, ${y - SIZE / 2}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div ref={ref} className="glass-cursor" aria-hidden="true" />;
}
```

Note: `.entity-card` was added to the interactive-hover selector list in `onOver` pre-emptively — it's the class the new `ServiceCard`/`IndustryCard` components will use (Task 19), so the cursor already recognizes them as hot targets once those land.

- [ ] **Step 2: Delete the old file**

```bash
rm app/GlassCursor.jsx
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/GlassCursor.tsx
git rm app/GlassCursor.jsx
git commit -m "chore: migrate GlassCursor to TypeScript"
```

---

## Task 4: Migrate `ScrollCinema.jsx` to TypeScript

**Files:**
- Create: `app/ScrollCinema.tsx`
- Delete: `app/ScrollCinema.jsx`

**Interfaces:**
- Produces: `ScrollCinema` component, no props. Internal `windowFn(p, a, b, c, d): number` and `PHASES: { a: number; b: number; c: number; d: number }[]`.

- [ ] **Step 1: Write `app/ScrollCinema.tsx`**

Take the current `app/ScrollCinema.jsx` content verbatim (191 lines — the hero video-scrub component with 4 glass phases) and apply exactly these type additions, changing nothing else:

- Add `type` to the `import` of `ReactNode` if needed — not needed here (no children prop).
- `function windowFn(p, a, b, c, d)` → `function windowFn(p: number, a: number, b: number, c: number, d: number): number`
- `const PHASES = [...]` → add `const PHASES: { a: number; b: number; c: number; d: number }[] = [...]`
- `const rootRef = useRef(null);` → `const rootRef = useRef<HTMLElement>(null);`
- `const videoRef = useRef(null);` → `const videoRef = useRef<HTMLVideoElement>(null);`
- `const cardSets = phaseEls.map((el) => Array.from(el.querySelectorAll(".cinema-stagger > *")));` — `phaseEls` comes from `Array.from(root.querySelectorAll(".cinema-phase"))`, both already correctly inferred as `Element[]` by `querySelectorAll` — no annotation needed, but cast card/phase style writes: since `el.style` requires `HTMLElement`, change `Array.from(root.querySelectorAll(".cinema-phase"))` to `Array.from(root.querySelectorAll<HTMLElement>(".cinema-phase"))` and `el.querySelectorAll(".cinema-stagger > *")` to `el.querySelectorAll<HTMLElement>(".cinema-stagger > *")`.
- `const barEl = root.querySelector(".cinema-bar i");` → `const barEl = root.querySelector<HTMLElement>(".cinema-bar i");`
- `const onMeta = () => { duration = video.duration || 0; };` and `onSeeked` — no signature change needed, but declare `let duration = 0;`, `let seeking = false;`, `let raf: number | null = null;`, `let progress = 0;` explicitly at the top (they're already assigned number/boolean literals so TS infers correctly — only `raf` needs `number | null` since it starts unset conceptually before the first `requestAnimationFrame` call, though the existing code already initializes `let raf = null;` then reassigns — change that line to `let raf: number | null = null;`).
- The JSX return block is unchanged.

- [ ] **Step 2: Delete the old file**

```bash
rm app/ScrollCinema.jsx
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors. If TS complains about `el.style` on a `querySelectorAll` result not narrowed to `HTMLElement`, confirm the `<HTMLElement>` generic was added to every `querySelectorAll` call in the file per Step 1.

- [ ] **Step 4: Commit**

```bash
git add app/ScrollCinema.tsx
git rm app/ScrollCinema.jsx
git commit -m "chore: migrate ScrollCinema to TypeScript"
```

---

## Task 5: Migrate `InfiniteMenu.jsx` to TypeScript

**Files:**
- Create: `app/InfiniteMenu.tsx`
- Delete: `app/InfiniteMenu.jsx`

**Interfaces:**
- Consumes: `MenuItem` type from `@/lib/types` (Task 8) — if Task 8 hasn't landed yet when this task runs, define `interface MenuItem { image: string; link: string; title: string; description: string }` locally in this file instead and let Task 8 supersede it later with an import; either order works since this task doesn't strictly depend on Task 8.
- Produces: `InfiniteMenu` component, default export, props `{ items?: MenuItem[]; scale?: number }`.

This file (1045 lines) is a self-contained WebGL engine (`gl-matrix`-based icosahedron grid menu) with internal classes `Face`, `Vertex`, `Geometry`, `IcosahedronGeometry`, `DiscGeometry`, `ArcballControl`, `InfiniteGridMenu`, plus free functions `createShader`, `createProgram`, `makeVertexArray`, `resizeCanvasToDisplaySize`, `makeBuffer`, `createAndSetupTexture`. `gl-matrix` ships its own TypeScript types, so `mat4`/`quat`/`vec2`/`vec3` operations type-check without extra work.

Apply this typing scope — **strict on the React-facing surface, pragmatic on the internal WebGL engine**:

- [ ] **Step 1: Type the exported component surface strictly**

```tsx
export default function InfiniteMenu({ items = [], scale = 1.0 }: { items?: MenuItem[]; scale?: number }) {
```

Type the `useState`/`useRef` calls in the component body (e.g. `useState<number | null>(null)` for the active-item index, `useRef<HTMLCanvasElement>(null)` for the canvas ref, `useRef<InfiniteGridMenu | null>(null)` for the engine instance ref — match whatever the existing hooks actually hold by reading the current `.jsx` source around lines 967-1045).

- [ ] **Step 2: Type the internal WebGL engine pragmatically**

For `class Face`, `class Vertex`, `class Geometry`, `class IcosahedronGeometry`, `class DiscGeometry`, `class ArcballControl`, `class InfiniteGridMenu`, and the free functions (`createShader`, `createProgram`, etc.): add parameter and return types where the type is obvious and cheap (`gl: WebGLRenderingContext | WebGL2RenderingContext`, `canvas: HTMLCanvasElement`, `source: string`, numeric fields on `Vertex`/`Face`), and use `any` for values that would otherwise require modeling the full WebGL/gl-matrix generic surface in detail (e.g. buffer descriptor objects, transform-feedback varyings arrays). This is a one-time pragmatic scope boundary for this task — the goal is `tsc --noEmit` passing with a working build, not eliminating every `any` in a self-contained rendering engine that isn't touched by the rest of this project.

- [ ] **Step 3: Delete the old file**

```bash
rm app/InfiniteMenu.jsx
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

Run: `npm run dev`, visit `http://localhost:3000`, scroll to the "Spin through the work" section, confirm the WebGL sphere still renders and drag/fling interaction still works.

- [ ] **Step 5: Commit**

```bash
git add app/InfiniteMenu.tsx
git rm app/InfiniteMenu.jsx
git commit -m "chore: migrate InfiniteMenu to TypeScript"
```

---

## Task 6: Extract sitewide chrome (Header, Footer, SmoothScroll) and migrate `layout.jsx`

**Why this task exists:** `app/layout.jsx` currently only wraps `{children}` in `<html>`/`<body>` — the entire `<header>`, `<footer>`, the liquid-glass SVG filter defs, `<GlassCursor />`, and the Lenis smooth-scroll setup all live inline inside `app/page.jsx`'s single return statement and its one giant `useEffect`. If that doesn't change, every new route this plan adds (`/services`, `/services/[slug]`, `/use-cases`, `/use-cases/[slug]`) would render with **no navigation and no footer at all**. This extraction is required infrastructure for the approved IA to function, not incidental cleanup.

**Files:**
- Create: `app/components/layout/Header.tsx`
- Create: `app/components/layout/Footer.tsx`
- Create: `app/components/layout/SmoothScroll.tsx`
- Modify: `app/layout.jsx` → `app/layout.tsx`
- Modify: `app/globals.css` (append `.section-cta-row`, used later by Task 26, is NOT needed here — no CSS changes in this task; existing nav/footer classes are reused as-is)

**Interfaces:**
- Produces: `<Header />`, `<Footer />`, `<SmoothScroll />` — all zero-prop components rendered once in the root layout.
- Consumes (Footer only): `IMG` from `@/lib/site-data` — **not available until Task 7**. Since Task 6 runs before Task 7 in this plan's order, inline the constant locally in this task: `const IMG = "https://www.getmorph.com/images/illuminum";` at the top of `Footer.tsx`. Task 7's steps include updating this one line to import `IMG` from `@/lib/site-data` instead, once that module exists.

- [ ] **Step 1: Write `app/components/layout/SmoothScroll.tsx`**

Lenis initialization, the GSAP ticker sync, and the "make `<a href="#...">` scroll through Lenis" handler — moved out of `page.jsx`'s effect so every page gets smooth scroll, not just Home.

```tsx
"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: Lenis | null = null;
    let tickerRaf: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on("scroll", ScrollTrigger.update);
      tickerRaf = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tickerRaf);
      gsap.ticker.lagSmoothing(0);
      window.__lenis = lenis;
    }

    const anchorHandlers: [Element, EventListener][] = [];
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      const handler = (e: Event) => {
        const id = a.getAttribute("href");
        if (!id || id.length <= 1) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target as HTMLElement, { offset: -90, duration: 1.3 });
        else target.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      a.addEventListener("click", handler);
      anchorHandlers.push([a, handler]);
    });

    ScrollTrigger.refresh();

    return () => {
      anchorHandlers.forEach(([a, h]) => a.removeEventListener("click", h));
      if (tickerRaf) gsap.ticker.remove(tickerRaf);
      if (lenis) {
        lenis.destroy();
        window.__lenis = null;
      }
    };
  }, []);

  return null;
}
```

- [ ] **Step 2: Write `app/components/layout/Header.tsx`**

Ports the nav-shell markup, menu toggle, header-scrolled-on-scroll effect, and nav-pill sliding indicator from `page.jsx`. **Behavior change from the current site (intentional, required by the new multi-page IA):** the old scrollspy highlighted nav based on which section was scrolled into view *within the single Home page*. Now that Services/Use Cases are real routes, the pill's active state is based on the current pathname (via `usePathname()`) instead — "Services" is highlighted on `/services` and on every `/services/[slug]` page, not just when a `#services` anchor is in the Home viewport.

```tsx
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
            {NAV_LINKS.map((link) => (
              <a href={link.href} data-key={link.key} key={link.key}>{link.label}</a>
            ))}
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
                {NAV_LINKS.map((link) => (
                  <a href={link.href} onClick={closeMenu} key={link.key}>{link.label}</a>
                ))}
                <a href="https://www.getmorph.com/contact.html" onClick={closeMenu}>Contact</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Write `app/components/layout/Footer.tsx`**

Also ports the `#footerLetters` GSAP reveal (previously in `page.jsx`'s effect) into its own local effect, since Footer now renders on every page.

```tsx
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
```

- [ ] **Step 4: Migrate `app/layout.jsx` → `app/layout.tsx`**

```tsx
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import SmoothScroll from "./components/layout/SmoothScroll";
import GlassCursor from "./GlassCursor";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.getmorph.com"),
  title: "Morph — Creating What's NXT+",
  description:
    "A Creative Technology Company producing next-gen experiences for brands and enterprises worldwide.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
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
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Delete the old layout file**

```bash
rm app/layout.jsx
```

- [ ] **Step 6: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0. (`page.jsx` still exists and is untouched/unconverted until Task 7 — it will now render duplicate header/footer markup since it still has its own inline copies; that duplication is expected and temporary, resolved in Task 7. `allowJs: true` in `tsconfig.json` means `page.jsx` doesn't block the TS check.)

- [ ] **Step 7: Commit**

```bash
git add app/layout.tsx app/components/layout/Header.tsx app/components/layout/Footer.tsx app/components/layout/SmoothScroll.tsx
git rm app/layout.jsx
git commit -m "feat: extract Header/Footer/SmoothScroll into shared layout, migrate layout to TypeScript"
```

---

## Task 7: Extract `lib/site-data.ts` and migrate `page.jsx` → `page.tsx`

**Files:**
- Create: `lib/site-data.ts`
- Modify: `app/page.jsx` → `app/page.tsx`
- Modify: `app/components/layout/Footer.tsx` (swap the locally-inlined `IMG` constant for the shared one)

**Interfaces:**
- Consumes: `WorkItem`, `MenuItem` types — not yet created (Task 8 comes after this task). Define both locally at the top of `lib/site-data.ts` in this task; Task 8 will move them into `lib/types.ts` and this file will import them instead (Task 8's steps cover updating this import).
- Produces: `IMG: string`, `works: WorkItem[]`, `whyItems`, `processSteps`, `clientBrands: string[]`, `filters: [string, string][]`, `menuItems: MenuItem[]` — all consumed by `page.tsx` now, and by `CaseStudyCard`/service and use-case data files/pages later (Tasks 21-25).

This task does **not** change page behavior — it's a pure extraction + mechanical TS conversion. The `#services` section keeps its current numbered-rail markup unchanged; Task 26 is where that section actually gets redesigned.

- [ ] **Step 1: Write `lib/site-data.ts`**

Add a stable `slug` to each `works` entry (the existing image filename stem, e.g. `"cw1"`, `"cw15"` — already unique per item) so later tasks (`CaseStudyCard`, service/use-case data files) can reference specific case studies by slug instead of by array position.

```ts
export interface WorkItem {
  slug: string;
  img: string;
  tag: string;
  name: string;
  loc: string;
  cat: "experience" | "media" | "engagement" | "software" | "films" | "events";
}

export interface MenuItem {
  image: string;
  link: string;
  title: string;
  description: string;
}

export const IMG = "https://www.getmorph.com/images/illuminum";

export const menuItems: MenuItem[] = [
  { image: "/assets/work/cw5.png", link: "#work", title: "Wipro", description: "Silicon Valley Innovation Centre" },
  { image: "/assets/work/cw15.png", link: "#work", title: "AstraZeneca", description: "Virtual Reality — Dubai" },
  { image: "/assets/work/cw6.png", link: "#work", title: "Mall of Asia", description: "Abstract Media" },
  { image: "/assets/work/cw12.png", link: "#work", title: "BLR Pulse", description: "App Promotion" },
  { image: "/assets/work/cw9.png", link: "#work", title: "Wipro", description: "Brand Experience Centre" },
  { image: "/assets/work/cw18.png", link: "#work", title: "Wipro · MWC", description: "5G Connectivity — Barcelona" },
  { image: "/assets/work/cw21.png", link: "#work", title: "GITEX", description: "Multiple Brands — Dubai" },
  { image: "/assets/work/cw22.png", link: "#work", title: "SGP", description: "CES Las Vegas" },
];

export const works: WorkItem[] = [
  { slug: "cw1", img: "cw1.png", tag: "Experiences", name: "Baxter", loc: "Bengaluru", cat: "experience" },
  { slug: "cw2", img: "cw2.png", tag: "Experiences", name: "RMZ Ecoworld 30", loc: "Bengaluru", cat: "experience" },
  { slug: "cw3", img: "cw3.png", tag: "Space & Experiences", name: "Business Sweden", loc: "Delhi", cat: "experience" },
  { slug: "cw4", img: "cw4.png", tag: "Experiences", name: "Tata Elxsi", loc: "Bengaluru", cat: "experience" },
  { slug: "cw5", img: "cw5.png", tag: "Silicon Valley Innovation Centre", name: "Wipro", loc: "California", cat: "experience" },
  { slug: "cw9", img: "cw9.png", tag: "Brand Experience Centre", name: "Wipro", loc: "Bengaluru", cat: "experience" },
  { slug: "cw8", img: "cw8.png", tag: "Dynamic", name: "Bangalore Airport", loc: "Bengaluru", cat: "experience" },
  { slug: "cw6", img: "cw6.png", tag: "Abstract", name: "Mall of Asia", loc: "Bengaluru", cat: "media" },
  { slug: "cw7", img: "cw7.png", tag: "Nature", name: "Mall of Asia", loc: "Bengaluru", cat: "media" },
  { slug: "cw10", img: "cw10.png", tag: "Interactive Cycling", name: "Herbalife", loc: "Bengaluru", cat: "engagement" },
  { slug: "cw11", img: "cw11.png", tag: "IPL Cricket Mania", name: "International Airport", loc: "Bengaluru", cat: "engagement" },
  { slug: "cw15", img: "cw15.png", tag: "Virtual Reality", name: "AstraZeneca", loc: "Dubai", cat: "engagement" },
  { slug: "cw12", img: "cw12.png", tag: "App Promotion", name: "BLR Pulse", loc: "Bengaluru", cat: "software" },
  { slug: "cw13", img: "cw13.png", tag: "Website", name: "Glance", loc: "Bengaluru", cat: "software" },
  { slug: "cw14", img: "cw14.png", tag: "Smart Mirror & Ecommerce", name: "Liphue", loc: "Hyderabad", cat: "software" },
  { slug: "cw16", img: "cw16.png", tag: "Virtual Onboarding", name: "Infosys BPM", loc: "Bengaluru", cat: "software" },
  { slug: "cw20", img: "cw20.png", tag: "Product Video", name: "V-Guard", loc: "India", cat: "films" },
  { slug: "cw19", img: "cw19.png", tag: "Testimonial Video", name: "ADNIC", loc: "Abu Dhabi", cat: "films" },
  { slug: "cw17", img: "cw17.png", tag: "Etihad Guest", name: "Etihad", loc: "UAE", cat: "films" },
  { slug: "cw18", img: "cw18.png", tag: "5G Connectivity", name: "Wipro · MWC", loc: "Barcelona", cat: "events" },
  { slug: "cw21", img: "cw21.png", tag: "GITEX", name: "Multiple Brands", loc: "Dubai", cat: "events" },
  { slug: "cw22", img: "cw22.png", tag: "CES Las Vegas", name: "SGP", loc: "Hyderabad", cat: "events" },
  { slug: "cw23", img: "cw23.png", tag: "Middle East Electricity", name: "Alfanar", loc: "Dubai", cat: "events" },
  { slug: "cw24", img: "cw24.png", tag: "Arab Health", name: "Informa", loc: "Dubai", cat: "events" },
];

export const whyItems = [
  { n: "01", title: "One studio, six disciplines", desc: "Media, software, films, engagement, technovation centres and restoration — under a single brief, one team, one point of contact.", acc: "#FF8800" },
  { n: "02", title: "24+ experiences shipped", desc: "From Wipro's Silicon Valley innovation centre to airport terminals in Bengaluru — real, delivered work across 8+ cities worldwide.", acc: "#2f6fed" },
  { n: "03", title: "Concept through commissioning", desc: "We don't hand off after the pitch. Every experience centre we design, we also build, install, and support live.", acc: "#22d3b0" },
  { n: "04", title: "Trusted by global brands", desc: "Wipro, AstraZeneca, Etihad, Herbalife and more already run on experiences we built for them.", acc: "#FF8800" },
];

export const processSteps = [
  { n: "01", title: "Define", desc: "We dig deep to understand your brief, audience and the landscape you're moving into.", acc: "#FF8800" },
  { n: "02", title: "Design", desc: "We craft strategy and concepts that shape the whole experience end to end.", acc: "#2f6fed" },
  { n: "03", title: "Build", desc: "We bring ideas to life with pixel-perfect design and clean, robust production.", acc: "#22d3b0" },
  { n: "04", title: "Launch", desc: "We launch, optimise and support you every step of the way after go-live.", acc: "#FF8800" },
];

export const clientBrands: string[] = [
  "Wipro", "AstraZeneca", "Tata Elxsi", "Etihad", "Baxter", "Herbalife",
  "Infosys BPM", "Glance", "Business Sweden", "Bangalore Airport", "V-Guard", "ADNIC", "Informa", "Alfanar",
];

export const filters: [string, string][] = [
  ["all", "All"], ["experience", "Experience Centers"], ["media", "Media Creatives"],
  ["engagement", "Engagement"], ["software", "Software & Apps"], ["films", "Films"], ["events", "Events"],
];
```

Note: the old `services` array (the six-item summary used on Home) is **deliberately not included here** — it moves into `app/services/data.ts` as `serviceSummaries` (Task 22), which becomes its single source of truth. It still exists inline in `page.jsx` for now; this task only removes `works`/`whyItems`/`processSteps`/`clientBrands`/`filters`/`menuItems`/`IMG` from the page file and leaves `services` in place untouched (Task 26 removes it).

- [ ] **Step 2: Migrate `app/page.jsx` → `app/page.tsx`**

Rename the file and apply these changes (logic and JSX otherwise unchanged):

1. Add `"use client";` (already first line — keep it).
2. Replace the inline `works`, `whyItems`, `processSteps`, `clientBrands`, `filters`, `menuItems`, and `const IMG = ...` declarations with:
   ```ts
   import { IMG, works, whyItems, processSteps, clientBrands, filters, menuItems } from "@/lib/site-data";
   ```
   Keep the `services` array declaration in place (untouched, still local to this file for now).
3. **Remove** the entire inline `<svg>` liquid-glass filter block, the `<GlassCursor />` line, and the whole `<header>...</header>` block from the returned JSX — these are now rendered by `app/layout.tsx` (Task 6). The page's `<main id="top">` should now be the first element returned.
4. **Remove** the entire `<footer>...</footer>` block at the end of the returned JSX, and the `LogoRow`/`Sparkle`/`BrandLabel`/`MorphStrip` helper functions stay (they're used by sections still on this page), but any helpers used only by the old inline footer/header (there are none — footer used `LogoRow`? No, `LogoRow` is used by `.clients` section, keep it) — concretely: delete only the `<header>` and `<footer>` JSX blocks and the top SVG filter block; keep every helper function.
5. **Remove** these chunks from the big `useEffect` (they moved to `Header`/`Footer`/`SmoothScroll` in Task 6):
   - The Lenis setup block (`if (!reduced) { lenis = new Lenis(...) ... }` and the `tickerRaf`/`window.__lenis` lines) and its corresponding cleanup (`if (tickerRaf) ...`, `if (lenis) { lenis.destroy(); ... }`).
   - The anchor-links-through-Lenis block (`document.querySelectorAll('a[href^="#"]')...`) and its cleanup.
   - The `/* ---- header on scroll ---- */` `ScrollTrigger.create` block.
   - The `/* ---- footer letters ---- */` `gsap.to("#footerLetters img", ...)` line.
   - The nav-pill-indicator block inside the "Motion (Framer)" section (`const pill = document.querySelector(".nav-pill"); ...` through its cleanup), since `Header.tsx` now owns this.
   - Keep everything else: scrollspy remains **only** for `#reel`/`#work` (drop the `#services` entry from that array, since `Header.tsx` no longer reads `data-section`/nav-pill classes for scroll position — actually simplest: delete the entire scrollspy block too, since `Header.tsx`'s nav no longer has any scroll-position-driven state; it's purely route-driven now). Delete the `setActiveNav` function and its `ScrollTrigger.create` loop entirely.
   - Remove `springHover(".nav-social a, .nav-social a", ...)`-style selectors that targeted removed header/footer elements if any remain (check: `springHover(".footer-social a, .nav-social a", ...)` — since `.nav-social`/`.footer-social` no longer exist on this page, either delete this specific `springHover` call from `page.tsx` or leave it (it's a harmless no-op querySelectorAll returning nothing). Delete it for cleanliness.
6. Add types: `const morphStripRef = useRef<HTMLElement>(null);`, `const [menuOpen, setMenuOpen] = useState(false);` — wait, `menuOpen`/`closeMenu` also moved to `Header.tsx`; remove the `menuOpen` state and the `closeMenu`/menu-related `useEffect` (keydown/click-outside) from `page.tsx` entirely, since the menu button lived in the now-removed header.
7. Type remaining refs/handlers: `morphStripRef: useRef<HTMLElement>(null)`, event handler parameters (`(e: MouseEvent) => ...`, `(self: ScrollTrigger) => ...` where GSAP's own types apply automatically since `gsap` ships types).
8. `function LogoRow({ className, ids }: { className: string; ids: number[] })`, `function BrandLabel({ name, className }: { name: string; className: string })`, `const MorphStrip = forwardRef<HTMLElement, {}>(function MorphStrip(_, ref) { ... })`.

- [ ] **Step 3: Update `Footer.tsx` to import the shared `IMG` constant**

In `app/components/layout/Footer.tsx`, replace:

```ts
const IMG = "https://www.getmorph.com/images/illuminum";
```

with:

```ts
import { IMG } from "@/lib/site-data";
```

- [ ] **Step 4: Delete the old page file**

```bash
rm app/page.jsx
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

Run: `npm run dev`, visit `http://localhost:3000`. Confirm: header renders (from layout) with working menu toggle and nav-pill hover indicator, hero video scrubs on scroll, Why Morph spotlight works, Services rail (unchanged, still the old numbered list) renders, Process renders, Work filters + hover-preview work, InfiniteMenu sphere renders, Footprint counters count up once, Clients marquee scrolls, CTA renders, footer renders (from layout) with the letter reveal animation, lightbox opens/closes. No console errors.

- [ ] **Step 6: Commit**

```bash
git add lib/site-data.ts app/page.tsx app/components/layout/Footer.tsx
git rm app/page.jsx
git commit -m "chore: extract site data, migrate Home page to TypeScript"
```

---

## Task 8: `lib/types.ts`

**Files:**
- Create: `lib/types.ts`
- Modify: `lib/site-data.ts` (replace local `WorkItem`/`MenuItem` interfaces with imports from this file)

**Interfaces:**
- Produces every shared type used from here through the rest of the plan: `WorkItem`, `MenuItem`, `WorkCategory`, `AlternatingBlock`, `Capability`, `WorkflowStep`, `BentoItem`, `BentoSize`, `Stat`, `ProcessStep`, `FaqItem`, `EntityStatus`, `ServiceSummary`, `Service`, `UseCaseSummary`, `UseCase`.

- [ ] **Step 1: Write `lib/types.ts`**

```ts
export type WorkCategory = "experience" | "media" | "engagement" | "software" | "films" | "events";

export interface WorkItem {
  slug: string;
  img: string;
  tag: string;
  name: string;
  loc: string;
  cat: WorkCategory;
}

export interface MenuItem {
  image: string;
  link: string;
  title: string;
  description: string;
}

export interface AlternatingBlock {
  heading: string;
  body: string;
  image: string;
}

export interface Capability {
  title: string;
  body: string;
}

export interface WorkflowStep {
  label: string;
}

export type BentoSize = "sm" | "lg" | "wide";

export interface BentoItem {
  title: string;
  body: string;
  size: BentoSize;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProcessStep {
  title: string;
  body: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export type EntityStatus = "live" | "coming-soon";

export interface ServiceSummary {
  slug: string;
  title: string;
  tagline: string;
  heroImage: string;
  accent: string;
  summary: string;
  status: EntityStatus;
}

export interface Service extends ServiceSummary {
  problem: AlternatingBlock[];
  capabilities: Capability[];
  workflow: WorkflowStep[];
  bento: BentoItem[];
  benefits: Stat[];
  process: ProcessStep[];
  technologies: string[];
  caseStudyWorkSlugs: string[];
  faqs: FaqItem[];
  relatedServiceSlugs: string[];
}

export interface UseCaseSummary {
  slug: string;
  title: string;
  tagline: string;
  heroImage: string;
  accent: string;
  summary: string;
  status: EntityStatus;
}

export interface UseCase extends UseCaseSummary {
  challenges: AlternatingBlock[];
  howMorphHelps: Capability[];
  workflow: WorkflowStep[];
  successMetrics: Stat[];
  caseStudyWorkSlug: string;
  faqs: FaqItem[];
}
```

- [ ] **Step 2: Update `lib/site-data.ts` to import shared types**

Replace the local `export interface WorkItem { ... }` and `export interface MenuItem { ... }` declarations at the top of `lib/site-data.ts` with:

```ts
import type { WorkItem, MenuItem } from "./types";
```

(Keep `export const works: WorkItem[] = ...` etc. unchanged — only the type declarations move.)

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add lib/types.ts lib/site-data.ts
git commit -m "feat: add shared Service/UseCase data model types"
```

---

## Task 9: `lib/seo.ts`

**Files:**
- Create: `lib/seo.ts`

**Interfaces:**
- Produces: `buildMetadata(input: SeoInput): Metadata`, `buildBreadcrumbJsonLd(items: BreadcrumbEntry[]): object`, `buildServiceJsonLd(service: { title: string; summary: string; slug: string }): object`, and the `BreadcrumbEntry` type (also re-exported for `Breadcrumbs.tsx` in Task 11 to consume).

- [ ] **Step 1: Write `lib/seo.ts`**

```ts
import type { Metadata } from "next";

const SITE_URL = "https://www.getmorph.com";
const SITE_NAME = "Morph Digital Solutions";

export interface SeoInput {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function buildMetadata({ title, description, path, image }: SeoInput): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: `${title} — Morph`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — Morph`,
      description,
      url,
      siteName: SITE_NAME,
      images: image ? [{ url: image }] : undefined,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — Morph`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export interface BreadcrumbEntry {
  label: string;
  href?: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: item.href ? `${SITE_URL}${item.href}` : undefined,
    })),
  };
}

export function buildServiceJsonLd(service: { title: string; summary: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    url: `${SITE_URL}/services/${service.slug}`,
  };
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 3: Commit**

```bash
git add lib/seo.ts
git commit -m "feat: add SEO metadata and JSON-LD helpers"
```

---

## Task 10: Motion primitives — `Reveal` and `MagneticButton`

**Files:**
- Create: `app/components/motion/Reveal.tsx`
- Create: `app/components/motion/MagneticButton.tsx`

**Interfaces:**
- Produces: `Reveal` — props `{ children: ReactNode; as?: "div" | "span" | "article" | "li"; className?: string; style?: CSSProperties; delay?: number; y?: number }`. Generalizes the `revealFrom`/`revealTo`/`.reveal` GSAP pattern already used in `page.tsx` into a reusable component for the new pages, so it isn't hand-copied into every new component.
- Produces: `MagneticButton` — props `{ href: string; children: ReactNode; className?: string; strength?: number; external?: boolean }`. Generalizes the existing `springHover` pattern in `page.tsx`, adding pointer-relative magnetic offset (not just scale/lift), used for the new pages' primary CTAs.

- [ ] **Step 1: Write `app/components/motion/Reveal.tsx`**

```tsx
"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RevealProps {
  children: ReactNode;
  as?: "div" | "span" | "article" | "li";
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
}

export default function Reveal({ children, as = "div", className = "", style, delay = 0, y = 40 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(el, { opacity: 1, y: 0, filter: "blur(0px)" });
      return;
    }
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y, filter: "blur(10px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
    return () => {
      if (tween.scrollTrigger) tween.scrollTrigger.kill();
      tween.kill();
    };
  }, [delay, y]);

  const Tag = as as ElementType;
  return (
    <Tag ref={ref} className={className} style={style}>
      {children}
    </Tag>
  );
}
```

- [ ] **Step 2: Write `app/components/motion/MagneticButton.tsx`**

```tsx
"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { animate } from "motion";

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
  external?: boolean;
}

export default function MagneticButton({
  href,
  children,
  className = "",
  strength = 0.35,
  external = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    animate(el, { x, y }, { type: "spring", stiffness: 300, damping: 20 });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    animate(el, { x: 0, y: 0 }, { type: "spring", stiffness: 300, damping: 20 });
  };

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener" : undefined}
    >
      {children}
    </a>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/motion/Reveal.tsx app/components/motion/MagneticButton.tsx
git commit -m "feat: add Reveal and MagneticButton motion primitives"
```

---

## Task 11: `SectionHeading`, `Breadcrumbs`, `CTASection`

**Files:**
- Create: `app/components/ui/SectionHeading.tsx`
- Create: `app/components/ui/Breadcrumbs.tsx`
- Create: `app/components/ui/CTASection.tsx`
- Modify: `app/globals.css` (append `.breadcrumbs` styles)

**Interfaces:**
- Consumes: `ScrollFloat` (Task 2), `MagneticButton` (Task 10), `BreadcrumbEntry` type (Task 9, `lib/seo.ts`).
- Produces: `SectionHeading` — props `{ eyebrow: string; title: string; sub?: string; onDark?: boolean }`. `Breadcrumbs` — props `{ items: BreadcrumbEntry[] }`. `CTASection` — props `{ title: string; sub: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }`.

- [ ] **Step 1: Write `app/components/ui/SectionHeading.tsx`**

Generalizes the `.section-head` markup pattern already repeated for every section in `page.tsx`.

```tsx
import ScrollFloat from "@/app/ScrollFloat";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  sub?: string;
  onDark?: boolean;
}

export default function SectionHeading({ eyebrow, title, sub, onDark = false }: SectionHeadingProps) {
  return (
    <div className="section-head">
      <div>
        <span className={`eyebrow${onDark ? " on-dark" : ""}`}>{eyebrow}</span>
        <ScrollFloat className="section-title" style={{ marginTop: 16 }}>
          {title}
        </ScrollFloat>
      </div>
      {sub && <p className="section-sub reveal">{sub}</p>}
    </div>
  );
}
```

- [ ] **Step 2: Write `app/components/ui/Breadcrumbs.tsx`**

```tsx
import Link from "next/link";
import type { BreadcrumbEntry } from "@/lib/seo";

export default function Breadcrumbs({ items }: { items: BreadcrumbEntry[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.label} className="breadcrumb-entry">
          {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
          {i < items.length - 1 && <span className="breadcrumb-sep">/</span>}
        </span>
      ))}
    </nav>
  );
}
```

- [ ] **Step 3: Write `app/components/ui/CTASection.tsx`**

Reuses the existing `.cta`/`.cta-title`/`.cta-sub`/`.cta-actions`/`.btn` classes as-is — no new CSS.

```tsx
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
```

- [ ] **Step 4: Append breadcrumb CSS to `app/globals.css`**

```css
/* ===== BREADCRUMBS ===== */
.breadcrumbs{display:flex;flex-wrap:wrap;gap:6px;font-family:var(--mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--stone);margin-bottom:8px;}
.breadcrumbs a{color:var(--cream2);transition:color .3s;}
.breadcrumbs a:hover{color:var(--accent);}
.breadcrumb-sep{margin:0 8px;color:var(--stone);}
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 6: Commit**

```bash
git add app/components/ui/SectionHeading.tsx app/components/ui/Breadcrumbs.tsx app/components/ui/CTASection.tsx app/globals.css
git commit -m "feat: add SectionHeading, Breadcrumbs, CTASection components"
```

---

## Task 12: `HeroSection`

**Files:**
- Create: `app/components/ui/HeroSection.tsx`
- Modify: `app/globals.css` (append `.page-hero` styles)

**Interfaces:**
- Consumes: `Breadcrumbs` (Task 11), `MagneticButton` (Task 10), `BreadcrumbEntry` (Task 9).
- Produces: `HeroSection` — props `{ eyebrow: string; title: string; tagline: string; image: string; imageAlt: string; breadcrumbs: BreadcrumbEntry[]; primary: { label: string; href: string }; secondary?: { label: string; href: string } }`. This is the full-width illustration hero used at the top of every hub and `[slug]` page — distinct from the existing `ScrollCinema` hero (which is Home-only and video-scrubbed).

- [ ] **Step 1: Write `app/components/ui/HeroSection.tsx`**

```tsx
import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";
import MagneticButton from "@/app/components/motion/MagneticButton";
import type { BreadcrumbEntry } from "@/lib/seo";

interface HeroAction {
  label: string;
  href: string;
}

interface HeroSectionProps {
  eyebrow: string;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbEntry[];
  primary: HeroAction;
  secondary?: HeroAction;
}

export default function HeroSection({
  eyebrow,
  title,
  tagline,
  image,
  imageAlt,
  breadcrumbs,
  primary,
  secondary,
}: HeroSectionProps) {
  return (
    <section className="page-hero">
      <div className="page-hero-media">
        <Image src={image} alt={imageAlt} fill sizes="100vw" priority style={{ objectFit: "cover" }} />
        <div className="page-hero-shade" aria-hidden="true" />
      </div>
      <div className="wrap page-hero-content">
        <Breadcrumbs items={breadcrumbs} />
        <span className="eyebrow on-dark">{eyebrow}</span>
        <h1 className="page-hero-title">{title}</h1>
        <p className="page-hero-tagline">{tagline}</p>
        <div className="page-hero-ctas">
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
```

- [ ] **Step 2: Append hero CSS to `app/globals.css`**

Reuses the existing `heroRise`/`heroFade` keyframes already defined globally — no new keyframes needed.

```css
/* ===== PAGE HERO (Services/Use Cases hub + detail pages) ===== */
.page-hero{position:relative;min-height:78vh;display:flex;align-items:flex-end;overflow:hidden;background:var(--ink);}
.page-hero-media{position:absolute;inset:0;z-index:0;}
.page-hero-shade{position:absolute;inset:0;background:linear-gradient(180deg, rgba(17,18,20,.35) 0%, rgba(17,18,20,.55) 55%, var(--ink) 100%);}
.page-hero-content{position:relative;z-index:1;padding:160px 32px 80px;display:flex;flex-direction:column;gap:16px;max-width:900px;}
.page-hero-title{font-family:var(--display);font-weight:700;text-transform:uppercase;letter-spacing:-.02em;font-size:clamp(38px,7vw,96px);line-height:.98;color:var(--white);animation:heroRise .95s var(--ease) both;}
.page-hero-tagline{font-size:16px;line-height:1.6;color:var(--cream2);max-width:520px;animation:heroFade .8s var(--ease) .2s both;}
.page-hero-ctas{display:flex;gap:14px;flex-wrap:wrap;margin-top:12px;animation:heroFade .8s var(--ease) .35s both;}
@media(prefers-reduced-motion:reduce){.page-hero-title,.page-hero-tagline,.page-hero-ctas{animation:none;}}
@media(max-width:640px){.page-hero-content{padding:140px 20px 56px;}}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/ui/HeroSection.tsx app/globals.css
git commit -m "feat: add HeroSection component"
```

---

## Task 13: `AnimatedCounter`

**Files:**
- Create: `app/components/ui/AnimatedCounter.tsx`
- Modify: `app/globals.css` (append `.benefits-row` styles)

**Interfaces:**
- Produces: `AnimatedCounter` — props `{ value: string; label: string }`. Generalizes the existing `.fp-num` count-up-once pattern (currently hardcoded to the three Home footprint stats) so it can render any `Stat` from a `Service`/`UseCase`'s `benefits`/`successMetrics` array. Reuses `.fp-stat`/`.fp-num`/`.fp-label` CSS classes as-is.

- [ ] **Step 1: Write `app/components/ui/AnimatedCounter.tsx`**

Parses the leading numeric portion of `value` (e.g. `"24+"` → target `24`, suffix `"+"`; `"8+"` → target `8`, suffix `"+"`; `"6"` → target `6`, suffix `""`) and animates it, matching the existing `.fp-num` GSAP tween in `page.tsx` but generalized to any string shape used across this plan's data.

```tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface AnimatedCounterProps {
  value: string;
  label: string;
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const numRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = numRef.current;
    if (!el) return;
    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      el.textContent = value;
      return;
    }
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter() {
        gsap.to(
          { val: 0 },
          {
            val: target,
            duration: 1.4,
            ease: "power2.out",
            onUpdate() {
              el.textContent = Math.round(this.targets()[0].val) + suffix;
            },
          }
        );
      },
    });
    return () => st.kill();
  }, [value]);

  return (
    <div className="fp-stat">
      <div className="fp-num" ref={numRef}>0</div>
      <div className="fp-label">{label}</div>
    </div>
  );
}
```

- [ ] **Step 2: Append benefits-row CSS to `app/globals.css`**

A bordered, rounded variant of the `.footprint .wrap` flex layout, for use mid-page (the sitewide `.footprint` band itself keeps its full-bleed top/bottom border treatment for Home; this variant is for the new pages' "Benefits"/"Success Metrics" sections).

```css
/* ===== BENEFITS ROW (page-level animated counters) ===== */
.benefits-row{display:flex;flex-wrap:wrap;gap:0;border:1px solid var(--line);border-radius:20px;overflow:hidden;margin-top:20px;}
.benefits-row .fp-stat{border-right:1px solid var(--line);}
.benefits-row .fp-stat:last-child{border-right:none;}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/ui/AnimatedCounter.tsx app/globals.css
git commit -m "feat: add AnimatedCounter component"
```

---

## Task 14: `FAQAccordion`

**Files:**
- Create: `app/components/ui/FAQAccordion.tsx`
- Modify: `app/globals.css` (append `.faq-list` styles)

**Interfaces:**
- Consumes: `FaqItem` from `@/lib/types` (Task 8).
- Produces: `FAQAccordion` — props `{ items: FaqItem[] }`. Single-open accordion; uses a CSS `grid-template-rows: 0fr → 1fr` transition for the open/close animation (no JS height measurement needed, no extra dependency).

- [ ] **Step 1: Write `app/components/ui/FAQAccordion.tsx`**

```tsx
"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/types";

export default function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div className={`faq-item${open ? " open" : ""}`} key={item.q}>
            <button
              type="button"
              className="faq-question"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : i)}
            >
              <span>{item.q}</span>
              <span className="faq-icon" aria-hidden="true">{open ? "−" : "+"}</span>
            </button>
            <div className="faq-answer">
              <div className="faq-answer-inner">
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 2: Append FAQ CSS to `app/globals.css`**

```css
/* ===== FAQ ACCORDION ===== */
.faq-list{display:flex;flex-direction:column;}
.faq-item{border-top:1px solid var(--line);}
.faq-list > .faq-item:last-child{border-bottom:1px solid var(--line);}
.faq-question{width:100%;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:26px 4px;text-align:left;font-family:var(--display);font-weight:600;font-size:18px;color:var(--white);}
.faq-icon{font-family:var(--mono);font-size:18px;color:var(--accent);flex-shrink:0;}
.faq-answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s var(--ease);}
.faq-item.open .faq-answer{grid-template-rows:1fr;}
.faq-answer-inner{overflow:hidden;}
.faq-answer-inner p{padding:0 4px 26px;font-size:14px;line-height:1.65;color:var(--stone);max-width:640px;}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/ui/FAQAccordion.tsx app/globals.css
git commit -m "feat: add FAQAccordion component"
```

---

## Task 15: `BentoGrid`

**Files:**
- Create: `app/components/ui/BentoGrid.tsx`
- Modify: `app/globals.css` (append `.bento-grid` styles)

**Interfaces:**
- Consumes: `BentoItem` from `@/lib/types` (Task 8).
- Produces: `BentoGrid` — props `{ items: BentoItem[] }`. Reuses the existing `.glass-card`/`.gc-num` classes (already styled for `ScrollCinema`'s glass phase cards) as the visual base for each bento tile, adding only grid-placement CSS.

- [ ] **Step 1: Write `app/components/ui/BentoGrid.tsx`**

```tsx
import type { BentoItem } from "@/lib/types";

export default function BentoGrid({ items }: { items: BentoItem[] }) {
  return (
    <div className="bento-grid">
      {items.map((item, i) => (
        <article className="glass-card bento-item" data-size={item.size} key={item.title}>
          <span className="gc-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Append bento grid CSS to `app/globals.css`**

```css
/* ===== BENTO GRID ===== */
.bento-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;}
.bento-item{transition:transform .4s var(--ease);}
.bento-item:hover{transform:translateY(-6px);}
.bento-item[data-size="sm"]{grid-column:span 1;}
.bento-item[data-size="wide"]{grid-column:span 2;}
.bento-item[data-size="lg"]{grid-column:span 2;grid-row:span 2;display:flex;flex-direction:column;justify-content:center;}
@media(max-width:900px){
  .bento-grid{grid-template-columns:repeat(2,1fr);}
  .bento-item[data-size="wide"],.bento-item[data-size="lg"]{grid-column:span 2;grid-row:auto;}
}
@media(max-width:560px){
  .bento-grid{grid-template-columns:1fr;}
  .bento-item[data-size="wide"],.bento-item[data-size="lg"],.bento-item[data-size="sm"]{grid-column:span 1;}
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/ui/BentoGrid.tsx app/globals.css
git commit -m "feat: add BentoGrid component"
```

---

## Task 16: `WorkflowDiagram`

**Files:**
- Create: `app/components/ui/WorkflowDiagram.tsx`
- Modify: `app/globals.css` (append `.workflow-diagram` styles)

**Interfaces:**
- Consumes: `WorkflowStep` from `@/lib/types` (Task 8).
- Produces: `WorkflowDiagram` — props `{ steps: WorkflowStep[] }`. An animated horizontal step chain with a connecting line that fills via scroll-scrub, reusing the same `scaleX` progress-bar technique already used by `ScrollCinema`'s `.cinema-bar i`.

- [ ] **Step 1: Write `app/components/ui/WorkflowDiagram.tsx`**

```tsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { WorkflowStep } from "@/lib/types";

export default function WorkflowDiagram({ steps }: { steps: WorkflowStep[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current;
    const fill = fillRef.current;
    if (!root || !fill) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepEls = root.querySelectorAll<HTMLElement>(".workflow-step");

    if (reduced) {
      gsap.set(stepEls, { opacity: 1, y: 0 });
      gsap.set(fill, { scaleX: 1 });
      return;
    }

    const revealTween = gsap.fromTo(
      stepEls,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 82%", once: true },
      }
    );

    const fillTween = gsap.fromTo(
      fill,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
      }
    );

    return () => {
      if (revealTween.scrollTrigger) revealTween.scrollTrigger.kill();
      revealTween.kill();
      if (fillTween.scrollTrigger) fillTween.scrollTrigger.kill();
      fillTween.kill();
    };
  }, [steps]);

  return (
    <div className="workflow-diagram" ref={rootRef}>
      <div className="workflow-line" aria-hidden="true">
        <span className="workflow-line-fill" ref={fillRef} />
      </div>
      {steps.map((step, i) => (
        <div className="workflow-step" key={step.label}>
          <span className="workflow-step-dot">{String(i + 1).padStart(2, "0")}</span>
          <span className="workflow-step-label">{step.label}</span>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Append workflow diagram CSS to `app/globals.css`**

The animated fill is hidden below 760px (mobile switches to a vertical layout where a horizontal `scaleX` fill would look wrong on a vertical line) — the static base line still shows.

```css
/* ===== WORKFLOW DIAGRAM ===== */
.workflow-diagram{position:relative;display:flex;justify-content:space-between;gap:16px;padding:60px 0 20px;}
.workflow-line{position:absolute;top:80px;left:24px;right:24px;height:2px;background:var(--line);}
.workflow-line-fill{position:absolute;inset:0;background:var(--accent);transform:scaleX(0);transform-origin:left center;}
.workflow-step{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:14px;flex:1;text-align:center;}
.workflow-step-dot{width:56px;height:56px;border-radius:50%;background:var(--ink2);border:1px solid var(--line-strong);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:13px;color:var(--accent);}
.workflow-step-label{font-family:var(--display);font-weight:600;font-size:14px;color:var(--white);max-width:120px;}
@media(max-width:760px){
  .workflow-diagram{flex-direction:column;align-items:flex-start;padding-left:28px;}
  .workflow-line{top:0;bottom:0;left:24px;right:auto;width:2px;height:auto;}
  .workflow-line-fill{display:none;}
  .workflow-step{flex-direction:row;text-align:left;}
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/ui/WorkflowDiagram.tsx app/globals.css
git commit -m "feat: add WorkflowDiagram component"
```

---

## Task 17: `Timeline`

**Files:**
- Create: `app/components/ui/Timeline.tsx`
- Modify: `app/globals.css` (append `.timeline` styles)

**Interfaces:**
- Consumes: `ProcessStep` from `@/lib/types` (Task 8), `Reveal` (Task 10).
- Produces: `Timeline` — props `{ steps: ProcessStep[] }`. Vertical spine-line timeline, each step staggered in via `Reveal`.

- [ ] **Step 1: Write `app/components/ui/Timeline.tsx`**

```tsx
import Reveal from "@/app/components/motion/Reveal";
import type { ProcessStep } from "@/lib/types";

export default function Timeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <div className="timeline">
      {steps.map((step, i) => (
        <Reveal as="div" className="timeline-step" delay={i * 0.08} key={step.title}>
          <span className="timeline-dot">{String(i + 1).padStart(2, "0")}</span>
          <div className="timeline-body">
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Append timeline CSS to `app/globals.css`**

```css
/* ===== TIMELINE ===== */
.timeline{position:relative;display:flex;flex-direction:column;padding-left:32px;}
.timeline::before{content:'';position:absolute;left:9px;top:8px;bottom:8px;width:2px;background:var(--line);}
.timeline-step{position:relative;padding:0 0 48px;}
.timeline-step:last-child{padding-bottom:0;}
.timeline-dot{position:absolute;left:-32px;top:2px;width:20px;height:20px;border-radius:50%;background:var(--ink);border:2px solid var(--accent);display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:9px;color:var(--accent);}
.timeline-body h3{font-family:var(--display);font-weight:600;font-size:20px;color:var(--white);margin-bottom:8px;}
.timeline-body p{font-size:14px;line-height:1.6;color:var(--stone);max-width:520px;}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/ui/Timeline.tsx app/globals.css
git commit -m "feat: add Timeline component"
```

---

## Task 18: `TechnologyCloud`

**Files:**
- Create: `app/components/ui/TechnologyCloud.tsx`
- Modify: `app/globals.css` (append `.tech-cloud` styles)

**Interfaces:**
- Produces: `TechnologyCloud` — props `{ items: string[] }`. Renders each tool name as a text chip, reusing the existing `.chip`/`.chip-text` classes already styled for the hero's tech-badge chips. No logo image assets exist locally for these tools, so this renders text, not logo marks — a deliberate scope trade-off given the asset constraint from the approved design (reuse existing hosted images only).

- [ ] **Step 1: Write `app/components/ui/TechnologyCloud.tsx`**

```tsx
export default function TechnologyCloud({ items }: { items: string[] }) {
  return (
    <div className="tech-cloud">
      {items.map((name) => (
        <span className="chip tech-chip" key={name}>
          <span className="chip-text"><b>{name}</b></span>
        </span>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Append tech cloud CSS to `app/globals.css`**

```css
/* ===== TECHNOLOGY CLOUD ===== */
.tech-cloud{display:flex;flex-wrap:wrap;gap:12px;}
.tech-chip{padding:10px 18px;}
.tech-chip .chip-text{padding-right:0;}
.tech-chip .chip-text b{font-size:13px;}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/ui/TechnologyCloud.tsx app/globals.css
git commit -m "feat: add TechnologyCloud component"
```

---

## Task 19: `ServiceCard`, `IndustryCard` (shared `EntityCard`)

**Files:**
- Create: `app/components/cards/EntityCard.tsx`
- Create: `app/components/cards/ServiceCard.tsx`
- Create: `app/components/cards/IndustryCard.tsx`
- Modify: `app/globals.css` (append `.card-grid`/`.entity-card` styles)

**Interfaces:**
- Consumes: `ServiceSummary`, `UseCaseSummary` from `@/lib/types` (Task 8).
- Produces: `ServiceCard` — props `{ item: ServiceSummary }`. `IndustryCard` — props `{ item: UseCaseSummary }`. Both delegate to `EntityCard` to avoid duplicating markup/CSS. `status: "live"` entries render as a clickable `<Link>` to `${hrefBase}/${slug}`; `status: "coming-soon"` entries render as a non-interactive `<div>` with a "Coming soon" badge instead of a dead link — this is how the plan avoids shipping broken links for the 5 services + 5 use cases that don't have full page content yet (see spec's phasing).

- [ ] **Step 1: Write `app/components/cards/EntityCard.tsx`**

```tsx
import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";

interface EntityCardProps {
  slug: string;
  title: string;
  summary: string;
  heroImage: string;
  accent: string;
  status: "live" | "coming-soon";
  hrefBase: string;
}

export default function EntityCard({ slug, title, summary, heroImage, accent, status, hrefBase }: EntityCardProps) {
  const style = { "--acc": accent } as CSSProperties;

  const content = (
    <>
      <div className="entity-card-media">
        <Image src={heroImage} alt={title} fill sizes="(max-width: 760px) 100vw, 33vw" style={{ objectFit: "cover" }} />
      </div>
      <div className="entity-card-body">
        <h3>{title}</h3>
        <p>{summary}</p>
        {status === "live" ? (
          <span className="entity-card-link">
            Learn More
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
          </span>
        ) : (
          <span className="entity-card-badge">Coming soon</span>
        )}
      </div>
    </>
  );

  if (status === "live") {
    return (
      <Link href={`${hrefBase}/${slug}`} className="entity-card" style={style}>
        {content}
      </Link>
    );
  }

  return (
    <div className="entity-card entity-card-disabled" style={style}>
      {content}
    </div>
  );
}
```

- [ ] **Step 2: Write `app/components/cards/ServiceCard.tsx`**

```tsx
import EntityCard from "./EntityCard";
import type { ServiceSummary } from "@/lib/types";

export default function ServiceCard({ item }: { item: ServiceSummary }) {
  return <EntityCard {...item} hrefBase="/services" />;
}
```

- [ ] **Step 3: Write `app/components/cards/IndustryCard.tsx`**

```tsx
import EntityCard from "./EntityCard";
import type { UseCaseSummary } from "@/lib/types";

export default function IndustryCard({ item }: { item: UseCaseSummary }) {
  return <EntityCard {...item} hrefBase="/use-cases" />;
}
```

- [ ] **Step 4: Append entity card CSS to `app/globals.css`**

Hover glow reuses the `--acc`-driven radial-gradient trick already used by `.feature-item::after`.

```css
/* ===== ENTITY CARDS (Service/Industry) ===== */
.card-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;}
@media(max-width:960px){.card-grid{grid-template-columns:repeat(2,1fr);}}
@media(max-width:640px){.card-grid{grid-template-columns:1fr;}}
.entity-card{position:relative;isolation:isolate;overflow:hidden;display:block;background:var(--ink2);border:1px solid var(--line);border-radius:20px;transition:transform .4s var(--ease),border-color .4s var(--ease);}
.entity-card:hover{transform:translateY(-6px);border-color:var(--line-strong);}
.entity-card::after{content:'';position:absolute;top:-30%;left:-10%;width:60%;height:140%;border-radius:50%;background:radial-gradient(circle, var(--acc,var(--accent)) 0%, transparent 70%);opacity:0;filter:blur(30px);pointer-events:none;transition:opacity .4s var(--ease);z-index:0;}
.entity-card:hover::after{opacity:.18;}
.entity-card-media{position:relative;width:100%;aspect-ratio:4/3;z-index:1;}
.entity-card-body{position:relative;z-index:1;padding:26px 24px 28px;}
.entity-card-body h3{font-family:var(--display);font-weight:600;font-size:21px;letter-spacing:-.01em;color:var(--white);margin-bottom:8px;}
.entity-card-body p{font-size:14px;color:var(--stone);line-height:1.6;margin-bottom:18px;}
.entity-card-link{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--white);}
.entity-card-link svg{width:14px;height:14px;color:var(--accent);}
.entity-card-badge{display:inline-flex;padding:6px 14px;border-radius:100px;border:1px solid var(--line-strong);font-family:var(--mono);font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--stone);}
.entity-card-disabled{cursor:default;}
.entity-card-disabled:hover{transform:none;border-color:var(--line);}
.entity-card-disabled:hover::after{opacity:0;}
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 6: Commit**

```bash
git add app/components/cards/EntityCard.tsx app/components/cards/ServiceCard.tsx app/components/cards/IndustryCard.tsx app/globals.css
git commit -m "feat: add ServiceCard and IndustryCard components"
```

---

## Task 20: `FeatureCard`

**Files:**
- Create: `app/components/cards/FeatureCard.tsx`
- Modify: `app/globals.css` (append `.capability-grid`/`.capability-card` styles)

**Interfaces:**
- Consumes: `Reveal` (Task 10).
- Produces: `FeatureCard` — props `{ index: number; title: string; body: string }`. One "How Morph Solves It" / "How Morph Helps" capability card; pages render a `.capability-grid` wrapper `<div>` around a `.map()` of these (kept as a single-card component rather than baking in a grid wrapper, matching how `ServiceCard`/`IndustryCard` are also used via `.map()` at the page level — consistent composition pattern across the plan).

- [ ] **Step 1: Write `app/components/cards/FeatureCard.tsx`**

```tsx
import Reveal from "@/app/components/motion/Reveal";

interface FeatureCardProps {
  index: number;
  title: string;
  body: string;
}

export default function FeatureCard({ index, title, body }: FeatureCardProps) {
  return (
    <Reveal as="article" className="capability-card" delay={index * 0.06}>
      <span className="capability-num">{String(index + 1).padStart(2, "0")}</span>
      <h3>{title}</h3>
      <p>{body}</p>
    </Reveal>
  );
}
```

- [ ] **Step 2: Append capability card CSS to `app/globals.css`**

```css
/* ===== CAPABILITY CARDS ===== */
.capability-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
@media(max-width:900px){.capability-grid{grid-template-columns:1fr;}}
.capability-card{background:var(--ink2);border:1px solid var(--line);border-radius:18px;padding:32px;transition:transform .4s var(--ease),border-color .4s var(--ease);}
.capability-card:hover{transform:translateY(-6px);border-color:var(--line-strong);}
.capability-num{font-family:var(--mono);font-size:12px;color:var(--accent);}
.capability-card h3{font-family:var(--display);font-weight:600;font-size:19px;color:var(--white);margin:14px 0 10px;}
.capability-card p{font-size:14px;line-height:1.6;color:var(--stone);}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/cards/FeatureCard.tsx app/globals.css
git commit -m "feat: add FeatureCard component"
```

---

## Task 21: `CaseStudyCard`

**Files:**
- Create: `app/components/cards/CaseStudyCard.tsx`
- Modify: `app/globals.css` (append `.case-study-rail`/`.case-study-card` styles)

**Interfaces:**
- Consumes: `WorkItem` from `@/lib/types` (Task 8), `IMG` from `@/lib/site-data` (Task 7).
- Produces: `CaseStudyCard` — props `{ work: WorkItem }`. Renders a single real client-work entry as a card; pages wrap one or more of these in a `.case-study-rail` (horizontal-scroll) container. "Read More" links to `/#work` (the existing Home Work section) rather than a fabricated case-study detail page, since no such page exists in this phase.

- [ ] **Step 1: Write `app/components/cards/CaseStudyCard.tsx`**

```tsx
import Image from "next/image";
import { IMG } from "@/lib/site-data";
import type { WorkItem } from "@/lib/types";

export default function CaseStudyCard({ work }: { work: WorkItem }) {
  return (
    <article className="case-study-card">
      <div className="case-study-media">
        <Image src={`${IMG}/${work.img}`} alt={work.name} fill sizes="320px" style={{ objectFit: "cover" }} />
      </div>
      <div className="case-study-body">
        <h3>{work.name}</h3>
        <p className="case-study-result">{work.tag} — {work.loc}</p>
        <a href="/#work" className="case-study-link">
          Read More
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
        </a>
      </div>
    </article>
  );
}
```

- [ ] **Step 2: Append case study card CSS to `app/globals.css`**

```css
/* ===== CASE STUDY CARDS ===== */
.case-study-rail{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:16px;}
.case-study-card{flex:0 0 320px;scroll-snap-align:start;border-radius:20px;overflow:hidden;background:var(--ink2);border:1px solid var(--line);}
.case-study-media{position:relative;width:100%;aspect-ratio:4/3;}
.case-study-body{padding:22px 22px 26px;}
.case-study-body h3{font-family:var(--display);font-weight:600;font-size:19px;color:var(--white);margin-bottom:6px;}
.case-study-result{font-size:12.5px;color:var(--stone);margin-bottom:14px;}
.case-study-link{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--white);}
.case-study-link svg{width:14px;height:14px;color:var(--accent);}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 4: Commit**

```bash
git add app/components/cards/CaseStudyCard.tsx app/globals.css
git commit -m "feat: add CaseStudyCard component"
```

---

## Task 22: `app/services/data.ts`

**Files:**
- Create: `app/services/data.ts`

**Interfaces:**
- Consumes: `Service`, `ServiceSummary` from `@/lib/types` (Task 8), `IMG` from `@/lib/site-data` (Task 7).
- Produces: `serviceSummaries: ServiceSummary[]` (all 6 services, used by Home's featured grid and the `/services` hub grid), `services: Service[]` (only the `media-creatives` pilot, with full deep content — the array `generateStaticParams` and `/services/[slug]/page.tsx` read from).

- [ ] **Step 1: Write `app/services/data.ts`**

```ts
import { IMG } from "@/lib/site-data";
import type { Service, ServiceSummary } from "@/lib/types";

export const serviceSummaries: ServiceSummary[] = [
  {
    slug: "media-creatives",
    title: "Media Creatives",
    tagline: "Screen content built for scale, not shrunk to fit.",
    heroImage: `${IMG}/content_1.png`,
    accent: "#FF8800",
    summary: "Motion graphics and screen content designed for large-format displays and video walls.",
    status: "live",
  },
  {
    slug: "software-applications",
    title: "Software & Applications",
    tagline: "Custom apps, kiosks, and interactive tools that run the experience day to day.",
    heroImage: `${IMG}/content_2.png`,
    accent: "#2f6fed",
    summary: "Custom apps, kiosks, and interactive tools that run the experience day to day.",
    status: "coming-soon",
  },
  {
    slug: "films-content-creation",
    title: "Films & Content Creation",
    tagline: "Brand films, product videos, and testimonials — shot, edited, delivered end to end.",
    heroImage: `${IMG}/content_3.png`,
    accent: "#22d3b0",
    summary: "Brand films, product videos, and testimonials — shot, edited, delivered end to end.",
    status: "coming-soon",
  },
  {
    slug: "engagement-experiences",
    title: "Engagement Experiences",
    tagline: "Interactive installations built to get people participating, not just watching.",
    heroImage: `${IMG}/content_4.png`,
    accent: "#FF8800",
    summary: "Interactive installations built to get people participating, not just watching.",
    status: "coming-soon",
  },
  {
    slug: "technovation-centres",
    title: "Technovation Centres",
    tagline: "Full innovation and experience centers, from first concept through commissioning.",
    heroImage: `${IMG}/content_5.png`,
    accent: "#ffb238",
    summary: "Full innovation and experience centers, from first concept through commissioning.",
    status: "coming-soon",
  },
  {
    slug: "film-digitization-restoration",
    title: "Film Digitization & Restoration",
    tagline: "Archival footage cleaned up, restored, and made ready for a new life on screen.",
    heroImage: `${IMG}/content_6.png`,
    accent: "#6bcf63",
    summary: "Archival footage cleaned up, restored, and made ready for a new life on screen.",
    status: "coming-soon",
  },
];

export const services: Service[] = [
  {
    slug: "media-creatives",
    title: "Media Creatives",
    tagline: "Screen content built for scale, not shrunk to fit.",
    heroImage: `${IMG}/content_1.png`,
    accent: "#FF8800",
    summary: "Motion graphics and screen content designed for large-format displays and video walls.",
    status: "live",
    problem: [
      {
        heading: "Screens are everywhere. Most content isn't built for them.",
        body: "Video walls, kiosks, and large-format displays demand content engineered for their exact geometry, brightness, and viewing distance — not a shrunk-down web banner.",
        image: `${IMG}/content_2.png`,
      },
      {
        heading: "One-off assets don't scale across a global rollout.",
        body: "A single experience centre or trade-show booth can need dozens of screen formats and playback systems in sync — without a coordinated content pipeline, that becomes unmanageable fast.",
        image: `${IMG}/cw18.png`,
      },
    ],
    capabilities: [
      { title: "Motion Design for Scale", body: "Every video-wall and kiosk asset is built to its exact pixel geometry and playback hardware, not resized after the fact." },
      { title: "Sync Across Screens & Systems", body: "Show control, media servers, and playback are coordinated so dozens of screens play back as one experience." },
      { title: "Brand-True at Any Size", body: "Typography, pacing, and colour are tuned so the same brand story reads on a 40-inch kiosk and a 40-foot video wall." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Concept" },
      { label: "Motion Design" },
      { label: "Playback Integration" },
      { label: "Live on Screen" },
    ],
    bento: [
      { title: "Video Wall Systems", body: "Content engineered for multi-panel video walls with pixel-accurate mapping.", size: "lg" },
      { title: "Kiosk Content", body: "Bite-sized loops built for touch kiosks and standalone displays.", size: "sm" },
      { title: "Show Control Sync", body: "Timed playback across dozens of screens from a single cue.", size: "sm" },
      { title: "Delivered Worldwide", body: "Shipped for experience centres from Bengaluru to Barcelona.", size: "wide" },
    ],
    benefits: [
      { value: "24+", label: "Experiences delivered" },
      { value: "6", label: "Service pillars" },
      { value: "8+", label: "Cities worldwide" },
    ],
    process: [
      { title: "Define", body: "We dig deep to understand your brief, audience and the landscape you're moving into." },
      { title: "Design", body: "We craft strategy and concepts that shape the whole experience end to end." },
      { title: "Build", body: "We bring ideas to life with pixel-perfect design and clean, robust production." },
      { title: "Launch", body: "We launch, optimise and support you every step of the way after go-live." },
    ],
    technologies: ["After Effects", "Cinema 4D", "TouchDesigner", "Notch", "Resolume", "GSAP", "WebGL", "Unreal Engine"],
    caseStudyWorkSlugs: ["cw6", "cw7"],
    faqs: [
      { q: "What screen formats do you design for?", a: "Video walls, LED façades, kiosks, projection mapping, and standard displays — content is built to the exact hardware and geometry of each installation." },
      { q: "Can you work with our existing show-control system?", a: "Yes — we integrate with common media servers and show-control platforms, or recommend one as part of the build." },
      { q: "Do you handle the on-site install too?", a: "Media Creatives pairs with our Technovation Centres discipline for full concept-through-commissioning delivery when a project needs it." },
    ],
    relatedServiceSlugs: ["engagement-experiences", "technovation-centres", "films-content-creation"],
  },
];
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 3: Commit**

```bash
git add app/services/data.ts
git commit -m "feat: add services data (6 summaries, media-creatives pilot content)"
```

---

## Task 23: `app/use-cases/data.ts`

**Files:**
- Create: `app/use-cases/data.ts`

**Interfaces:**
- Consumes: `UseCase`, `UseCaseSummary` from `@/lib/types` (Task 8), `IMG` from `@/lib/site-data` (Task 7).
- Produces: `useCaseSummaries: UseCaseSummary[]` (all 6 verticals), `useCases: UseCase[]` (only the `pharma-healthcare` pilot, full deep content).

- [ ] **Step 1: Write `app/use-cases/data.ts`**

```ts
import { IMG } from "@/lib/site-data";
import type { UseCase, UseCaseSummary } from "@/lib/types";

export const useCaseSummaries: UseCaseSummary[] = [
  {
    slug: "technology-enterprise",
    title: "Technology & Enterprise",
    tagline: "Innovation centres and brand experiences for the world's technology leaders.",
    heroImage: `${IMG}/cw5.png`,
    accent: "#2f6fed",
    summary: "Innovation centres and brand experiences for the world's technology leaders.",
    status: "coming-soon",
  },
  {
    slug: "pharma-healthcare",
    title: "Pharma & Healthcare",
    tagline: "Bringing complex healthcare stories to life.",
    heroImage: `${IMG}/cw15.png`,
    accent: "#22d3b0",
    summary: "Immersive, compliant experiences that bring complex healthcare stories to life.",
    status: "live",
  },
  {
    slug: "aviation-travel",
    title: "Aviation & Travel",
    tagline: "Guest experiences and terminal engagement for airlines and airports.",
    heroImage: `${IMG}/cw17.png`,
    accent: "#FF8800",
    summary: "Guest experiences and terminal engagement for airlines and airports.",
    status: "coming-soon",
  },
  {
    slug: "fmcg-retail",
    title: "FMCG & Retail",
    tagline: "Interactive activations that turn shoppers and consumers into participants.",
    heroImage: `${IMG}/cw10.png`,
    accent: "#ffb238",
    summary: "Interactive activations that turn shoppers and consumers into participants.",
    status: "coming-soon",
  },
  {
    slug: "finance-insurance",
    title: "Finance & Insurance",
    tagline: "Trust-building brand films and content for financial and insurance clients.",
    heroImage: `${IMG}/cw19.png`,
    accent: "#6bcf63",
    summary: "Trust-building brand films and content for financial and insurance clients.",
    status: "coming-soon",
  },
  {
    slug: "government-public-infra",
    title: "Government & Public Infrastructure",
    tagline: "Large-scale exhibitions and public-facing experiences for government and infrastructure bodies.",
    heroImage: `${IMG}/cw3.png`,
    accent: "#FF8800",
    summary: "Large-scale exhibitions and public-facing experiences for government and infrastructure bodies.",
    status: "coming-soon",
  },
];

export const useCases: UseCase[] = [
  {
    slug: "pharma-healthcare",
    title: "Pharma & Healthcare",
    tagline: "Bringing complex healthcare stories to life.",
    heroImage: `${IMG}/cw15.png`,
    accent: "#22d3b0",
    summary: "Immersive, compliant experiences that bring complex healthcare stories to life.",
    status: "live",
    challenges: [
      {
        heading: "Healthcare stories are complex — and the stakes for getting them wrong are high.",
        body: "Pharma and healthcare brands need experiences that explain complicated science accurately, while still landing emotionally with clinicians, patients, or the public.",
        image: `${IMG}/cw15.png`,
      },
      {
        heading: "Regulated environments leave little room for improvisation.",
        body: "Every claim, visual, and interaction has to hold up to medical and brand review — which means the production process has to be as disciplined as the content itself.",
        image: `${IMG}/cw1.png`,
      },
    ],
    howMorphHelps: [
      { title: "Accuracy-First Production", body: "Every script and visual goes through structured review cycles built around medical and regulatory sign-off." },
      { title: "Immersive, Not Just Informational", body: "VR and interactive formats are used to make dense clinical or scientific content genuinely engaging, not just accurate." },
      { title: "Global Delivery Standards", body: "The same production discipline runs whether the install is in Bengaluru or Dubai." },
    ],
    workflow: [
      { label: "Brief & Review Framework" },
      { label: "Concept" },
      { label: "Build & Compliance Review" },
      { label: "On-Site Install" },
      { label: "Live Experience" },
    ],
    successMetrics: [
      { value: "24+", label: "Experiences delivered" },
      { value: "6", label: "Service pillars" },
      { value: "8+", label: "Cities worldwide" },
    ],
    caseStudyWorkSlug: "cw15",
    faqs: [
      { q: "Do you work within pharma marketing/regulatory review processes?", a: "Yes — production timelines are built around your medical, legal, and regulatory review cycles from the start." },
      { q: "Can the experience travel to multiple markets?", a: "Yes — installations like the AstraZeneca VR experience are built to be redeployed across venues and markets." },
      { q: "What formats do you typically use for healthcare audiences?", a: "VR, interactive kiosks, and guided experience-centre formats are common — the format is chosen based on the audience and the complexity of the story." },
    ],
  },
];
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

- [ ] **Step 3: Commit**

```bash
git add app/use-cases/data.ts
git commit -m "feat: add use-cases data (6 summaries, pharma-healthcare pilot content)"
```

---

## Task 24: `/services` hub page and `/services/[slug]` pilot page

**Files:**
- Create: `app/services/page.tsx`
- Create: `app/services/[slug]/page.tsx`
- Modify: `app/globals.css` (append `.alt-block-list` styles)

**Interfaces:**
- Consumes: `HeroSection`, `SectionHeading`, `CTASection`, `AnimatedCounter`, `Timeline`, `TechnologyCloud`, `FAQAccordion`, `BentoGrid`, `WorkflowDiagram` (`app/components/ui`), `FeatureCard`, `CaseStudyCard`, `ServiceCard` (`app/components/cards`), `serviceSummaries`/`services` (Task 22), `works`/`IMG` (Task 7), `buildMetadata`/`buildBreadcrumbJsonLd`/`buildServiceJsonLd` (Task 9).

- [ ] **Step 1: Write `app/services/page.tsx`**

```tsx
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
```

- [ ] **Step 2: Write `app/services/[slug]/page.tsx`**

`BentoGrid` and `WorkflowDiagram` are loaded via `next/dynamic` rather than a static import, per the approved spec's performance section — both are below-the-fold sections, and `WorkflowDiagram` in particular pulls in GSAP ScrollTrigger logic that doesn't need to be in the initial page bundle.

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import SectionHeading from "@/app/components/ui/SectionHeading";
import AnimatedCounter from "@/app/components/ui/AnimatedCounter";
import Timeline from "@/app/components/ui/Timeline";
import TechnologyCloud from "@/app/components/ui/TechnologyCloud";
import FAQAccordion from "@/app/components/ui/FAQAccordion";
import FeatureCard from "@/app/components/cards/FeatureCard";
import CaseStudyCard from "@/app/components/cards/CaseStudyCard";
import ServiceCard from "@/app/components/cards/ServiceCard";
import { services, serviceSummaries } from "../data";
import { works } from "@/lib/site-data";
import { buildMetadata, buildBreadcrumbJsonLd, buildServiceJsonLd } from "@/lib/seo";

const BentoGrid = dynamic(() => import("@/app/components/ui/BentoGrid"));
const WorkflowDiagram = dynamic(() => import("@/app/components/ui/WorkflowDiagram"));

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    image: service.heroImage,
  });
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const caseStudies = works.filter((w) => service.caseStudyWorkSlugs.includes(w.slug));
  const related = serviceSummaries.filter((s) => service.relatedServiceSlugs.includes(s.slug));
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceJsonLd(service)) }}
      />

      <HeroSection
        eyebrow="Service"
        title={service.title}
        tagline={service.tagline}
        image={service.heroImage}
        imageAlt={service.title}
        breadcrumbs={breadcrumbs}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "All Services", href: "/services" }}
      />

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="The Problem" title="What most teams run into" />
          <div className="alt-block-list">
            {service.problem.map((block, i) => (
              <div className={`alt-block${i % 2 === 1 ? " reverse" : ""}`} key={block.heading}>
                <div className="alt-block-media">
                  <Image src={block.image} alt={block.heading} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                </div>
                <div className="alt-block-body">
                  <h3>{block.heading}</h3>
                  <p>{block.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How Morph Solves It" title="Built around your brief" />
          <div className="capability-grid">
            {service.capabilities.map((c, i) => (
              <FeatureCard key={c.title} index={i} title={c.title} body={c.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How It Runs" title="From brief to live experience" />
          <WorkflowDiagram steps={service.workflow} />
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="What's Included" title="Everything under this discipline" />
          <BentoGrid items={service.bento} />
        </div>
      </section>

      <section className="footprint">
        <div className="wrap benefits-row">
          {service.benefits.map((b) => (
            <AnimatedCounter key={b.label} value={b.value} label={b.label} />
          ))}
        </div>
      </section>

      <section className="process">
        <div className="wrap">
          <SectionHeading eyebrow="How We Work" title="Our Process" />
          <Timeline steps={service.process} />
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Tools" title="Technologies we work in" />
          <TechnologyCloud items={service.technologies} />
        </div>
      </section>

      {caseStudies.length > 0 && (
        <section className="work">
          <div className="wrap">
            <SectionHeading eyebrow="Selected Work" title="Case Studies" onDark />
            <div className="case-study-rail">
              {caseStudies.map((w) => (
                <CaseStudyCard work={w} key={w.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Questions" title="FAQ" />
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="services">
          <div className="wrap">
            <SectionHeading eyebrow="Related" title="You might also be interested in" />
            <div className="card-grid">
              {related.map((item) => (
                <ServiceCard item={item} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Let's build your next experience."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "Call us", href: "tel:+917568756800" }}
      />
    </main>
  );
}
```

- [ ] **Step 3: Append alternating-block CSS to `app/globals.css`**

```css
/* ===== ALTERNATING PROBLEM/CHALLENGE BLOCKS ===== */
.alt-block-list{display:flex;flex-direction:column;gap:80px;}
.alt-block{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center;}
.alt-block.reverse{direction:rtl;}
.alt-block.reverse > *{direction:ltr;}
.alt-block-media{position:relative;width:100%;aspect-ratio:4/3;border-radius:20px;overflow:hidden;}
.alt-block-body h3{font-family:var(--display);font-weight:600;font-size:clamp(22px,2.8vw,32px);letter-spacing:-.01em;color:var(--white);margin-bottom:14px;}
.alt-block-body p{font-size:15px;line-height:1.7;color:var(--stone);max-width:440px;}
@media(max-width:900px){.alt-block,.alt-block.reverse{grid-template-columns:1fr;direction:ltr;}}
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

Run: `npm run dev`, visit `/services` — confirm hero, 6-card grid (1 clickable "Media Creatives", 5 "Coming soon"), and CTA render. Click into `/services/media-creatives` — confirm every section renders: hero, alternating problem blocks, capability cards, workflow diagram (line fills on scroll), bento grid, animated counters (count up once on scroll into view), process timeline, tech chips, case study rail (Mall of Asia ×2), FAQ accordion (click to expand/collapse), related services grid, CTA. Visit `/services/does-not-exist` — confirm it 404s.

- [ ] **Step 5: Commit**

```bash
git add app/services/page.tsx "app/services/[slug]/page.tsx" app/globals.css
git commit -m "feat: add /services hub page and media-creatives pilot detail page"
```

---

## Task 25: `/use-cases` hub page and `/use-cases/[slug]` pilot page

**Files:**
- Create: `app/use-cases/page.tsx`
- Create: `app/use-cases/[slug]/page.tsx`

**Interfaces:**
- Consumes: same component set as Task 24, plus `IndustryCard` instead of `ServiceCard`, `useCaseSummaries`/`useCases` (Task 23).

- [ ] **Step 1: Write `app/use-cases/page.tsx`**

```tsx
import type { Metadata } from "next";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import IndustryCard from "@/app/components/cards/IndustryCard";
import { useCaseSummaries } from "./data";
import { IMG } from "@/lib/site-data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Use Cases",
  description: "Real industries, real clients — from pharma VR experiences to airport terminals and global trade exhibitions.",
  path: "/use-cases",
});

export default function UseCasesHubPage() {
  return (
    <main>
      <HeroSection
        eyebrow="Who We Work With"
        title="Use Cases"
        tagline="Real industries, real clients — the experiences we've built span pharma, aviation, retail, finance and public infrastructure."
        image={`${IMG}/cw15.png`}
        imageAlt="Morph client industries"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Use Cases" }]}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
      />
      <section className="services">
        <div className="wrap">
          <div className="card-grid">
            {useCaseSummaries.map((item) => (
              <IndustryCard item={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Let's build for your industry."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "View Services", href: "/services" }}
      />
    </main>
  );
}
```

- [ ] **Step 2: Write `app/use-cases/[slug]/page.tsx`**

Follows the spec's shorter 8-part use-case structure (Hero → Challenges → How Morph Helps → Workflow → Success Metrics → Case Study → FAQ → CTA) — no Bento Grid, Technology Cloud, Process Timeline, or Related grid (those are service-page-only sections per the approved design). `WorkflowDiagram` is loaded via `next/dynamic` for the same below-the-fold/bundle-size reason as the service detail page.

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Image from "next/image";
import HeroSection from "@/app/components/ui/HeroSection";
import CTASection from "@/app/components/ui/CTASection";
import SectionHeading from "@/app/components/ui/SectionHeading";
import AnimatedCounter from "@/app/components/ui/AnimatedCounter";
import FAQAccordion from "@/app/components/ui/FAQAccordion";
import FeatureCard from "@/app/components/cards/FeatureCard";
import CaseStudyCard from "@/app/components/cards/CaseStudyCard";
import { useCases } from "../data";
import { works } from "@/lib/site-data";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";

const WorkflowDiagram = dynamic(() => import("@/app/components/ui/WorkflowDiagram"));

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return useCases.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) return {};
  return buildMetadata({
    title: useCase.title,
    description: useCase.summary,
    path: `/use-cases/${useCase.slug}`,
    image: useCase.heroImage,
  });
}

export default async function UseCaseDetailPage({ params }: Params) {
  const { slug } = await params;
  const useCase = useCases.find((u) => u.slug === slug);
  if (!useCase) notFound();

  const caseStudy = works.find((w) => w.slug === useCase.caseStudyWorkSlug);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Use Cases", href: "/use-cases" },
    { label: useCase.title },
  ];

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(breadcrumbs)) }}
      />

      <HeroSection
        eyebrow="Use Case"
        title={useCase.title}
        tagline={useCase.tagline}
        image={useCase.heroImage}
        imageAlt={useCase.title}
        breadcrumbs={breadcrumbs}
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "All Use Cases", href: "/use-cases" }}
      />

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Industry Challenges" title="What this industry runs into" />
          <div className="alt-block-list">
            {useCase.challenges.map((block, i) => (
              <div className={`alt-block${i % 2 === 1 ? " reverse" : ""}`} key={block.heading}>
                <div className="alt-block-media">
                  <Image src={block.image} alt={block.heading} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                </div>
                <div className="alt-block-body">
                  <h3>{block.heading}</h3>
                  <p>{block.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How Morph Helps" title="Built for this industry" />
          <div className="capability-grid">
            {useCase.howMorphHelps.map((c, i) => (
              <FeatureCard key={c.title} index={i} title={c.title} body={c.body} />
            ))}
          </div>
        </div>
      </section>

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="How It Runs" title="From brief to live experience" />
          <WorkflowDiagram steps={useCase.workflow} />
        </div>
      </section>

      <section className="footprint">
        <div className="wrap benefits-row">
          {useCase.successMetrics.map((b) => (
            <AnimatedCounter key={b.label} value={b.value} label={b.label} />
          ))}
        </div>
      </section>

      {caseStudy && (
        <section className="work">
          <div className="wrap">
            <SectionHeading eyebrow="Proof" title="Case Study" onDark />
            <div className="case-study-rail">
              <CaseStudyCard work={caseStudy} />
            </div>
          </div>
        </section>
      )}

      <section className="services">
        <div className="wrap">
          <SectionHeading eyebrow="Questions" title="FAQ" />
          <FAQAccordion items={useCase.faqs} />
        </div>
      </section>

      <CTASection
        title="Let's build for your industry."
        sub="One studio, six disciplines, worldwide delivery. Tell us what needs to move."
        primary={{ label: "Get in touch", href: "https://www.getmorph.com/contact.html" }}
        secondary={{ label: "Call us", href: "tel:+917568756800" }}
      />
    </main>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

Run: `npm run dev`, visit `/use-cases` — confirm hero, 6-card grid (1 clickable "Pharma & Healthcare", 5 "Coming soon"), CTA. Click into `/use-cases/pharma-healthcare` — confirm hero, challenge blocks, capability cards, workflow diagram, animated success metrics, single case study card (AstraZeneca), FAQ accordion, CTA all render. Visit `/use-cases/does-not-exist` — confirm 404.

- [ ] **Step 4: Commit**

```bash
git add app/use-cases/page.tsx "app/use-cases/[slug]/page.tsx"
git commit -m "feat: add /use-cases hub page and pharma-healthcare pilot detail page"
```

---

## Task 26: Home page update — featured Services and Use Cases grids

**Files:**
- Modify: `app/page.tsx`
- Modify: `lib/site-data.ts` (remove the now-redundant local `services` array — wait, that array actually still lives in `page.tsx`, not `site-data.ts`; see Step 1)
- Modify: `app/globals.css` (append `.section-cta-row` styles)

**Interfaces:**
- Consumes: `SectionHeading` (Task 11), `ServiceCard`/`IndustryCard` (Task 19), `serviceSummaries` (Task 22), `useCaseSummaries` (Task 23).

- [ ] **Step 1: Remove the local `services` array from `app/page.tsx`**

Delete the `const services = [ ... ]` array declaration (the six `{ n, img, title, desc, acc }` objects) that has lived in `page.tsx` since Task 7. It's now fully superseded by `app/services/data.ts`'s `serviceSummaries` — this was the last remaining duplicate data source, and removing it is what makes "adding a new service means adding one data object" actually true.

- [ ] **Step 2: Replace the `#services` section markup**

Find the current section:

```tsx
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
```

Replace it with:

```tsx
<section className="services" id="services">
  <div className="wrap">
    <SectionHeading
      eyebrow="What We Do"
      title="Services We Offer"
      sub="Six disciplines under one roof, built to move together on a single brief."
    />
    <div className="card-grid">
      {serviceSummaries.map((item) => (
        <ServiceCard item={item} key={item.slug} />
      ))}
    </div>
    <div className="section-cta-row">
      <Link href="/services" className="explore-btn">
        View All Services
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
      </Link>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Add a new `#use-cases` section immediately after it**

```tsx
<section className="services" id="use-cases">
  <div className="wrap">
    <SectionHeading
      eyebrow="Who We Work With"
      title="Use Cases"
      sub="Real industries, real clients — from pharma VR to airport terminals."
    />
    <div className="card-grid">
      {useCaseSummaries.map((item) => (
        <IndustryCard item={item} key={item.slug} />
      ))}
    </div>
    <div className="section-cta-row">
      <Link href="/use-cases" className="explore-btn">
        View All Industries
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10" /></svg>
      </Link>
    </div>
  </div>
</section>
```

- [ ] **Step 4: Update imports at the top of `app/page.tsx`**

Add:

```ts
import Link from "next/link";
import SectionHeading from "@/app/components/ui/SectionHeading";
import ServiceCard from "@/app/components/cards/ServiceCard";
import IndustryCard from "@/app/components/cards/IndustryCard";
import { serviceSummaries } from "@/app/services/data";
import { useCaseSummaries } from "@/app/use-cases/data";
```

- [ ] **Step 5: Remove the now-unused `springHover(".svc-card", ...)` call**

In the "Motion (Framer)" section of the remaining `useEffect`, delete the line `springHover(".svc-card", { scale: 1.015, y: -8 });` — no element on this page carries the `.svc-card` class anymore (the new `ServiceCard`/`IndustryCard` use `.entity-card`, styled with plain CSS `:hover`, not `springHover`).

- [ ] **Step 6: Append section-CTA-row CSS to `app/globals.css`**

Reuses the existing `.explore-btn` class as-is.

```css
/* ===== SECTION CTA ROW (View All links under featured grids) ===== */
.section-cta-row{display:flex;justify-content:center;margin-top:48px;}
```

- [ ] **Step 7: Verify**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

Run: `npm run dev`, visit `/`. Confirm: the old numbered services rail is gone, replaced by a 6-card grid where only "Media Creatives" is clickable (goes to `/services/media-creatives`) and the other 5 show "Coming soon". Confirm a new "Use Cases" section appears right after it with the same pattern (only "Pharma & Healthcare" clickable). Confirm "View All Services" goes to `/services` and "View All Industries" goes to `/use-cases`. Confirm the rest of Home (Why Morph, Process, Work, InfiniteMenu, Footprint, Clients, CTA) is unaffected. Confirm the header nav pill now shows "Services"/"Use Cases" as real links and highlights "Home" as active while on `/`.

- [ ] **Step 8: Commit**

```bash
git add app/page.tsx app/globals.css
git commit -m "feat: replace Home services section with featured grid, add Use Cases teaser"
```

---

## Task 27: Manual verification pass

**Files:** none (verification only).

- [ ] **Step 1: Full type check and production build**

Run: `npx tsc --noEmit`
Expected: exits 0, no errors.

Run: `npm run build`
Expected: build succeeds, all 6 routes listed in the output (`/`, `/services`, `/services/media-creatives`, `/use-cases`, `/use-cases/pharma-healthcare`, plus the 404 page) — confirm the two `[slug]` routes show as SSG (`●` or `○` static, not `λ` dynamic) since `generateStaticParams` is wired up.

- [ ] **Step 2: Golden-path click-through**

Run: `npm run dev`. Starting from `/`, click through: Home → "View All Services" → `/services` → "Media Creatives" card → `/services/media-creatives` → scroll through every section → "Related" service card (if not self-referential) or browser back → `/services` → header nav "Use Cases" → `/use-cases` → "Pharma & Healthcare" card → `/use-cases/pharma-healthcare` → scroll through every section → CTA "Get in touch" (opens `https://www.getmorph.com/contact.html`).

- [ ] **Step 3: Responsive check**

In the browser dev tools, check `/services/media-creatives` and `/use-cases/pharma-healthcare` at 375px (mobile), 768px (tablet), 1440px (desktop) widths. Confirm: card grids reflow to 1/2/3 columns correctly, the alternating problem/challenge blocks stack vertically on mobile, the bento grid collapses to 2 then 1 column, the workflow diagram switches from horizontal to vertical below 760px, no horizontal scrollbars appear anywhere except the intentional `.case-study-rail`.

- [ ] **Step 4: Reduced-motion check**

In the browser dev tools, enable "Emulate CSS prefers-reduced-motion: reduce" (Rendering tab). Reload `/services/media-creatives`. Confirm: all content is immediately visible with no animation delay (no blurred/hidden text waiting on scroll), the workflow diagram's connecting line is instantly at full width, animated counters show their final numbers without counting up. Confirm no console errors.

- [ ] **Step 5: Keyboard navigation check**

On `/services/media-creatives`, tab through the page using only the keyboard. Confirm: header nav links, the FAQ accordion buttons (space/enter toggles them, `aria-expanded` updates), and all card links/CTA buttons receive a visible focus ring (the existing sitewide `a:focus-visible,button:focus-visible{outline:2px solid var(--accent);...}` rule) and are reachable in a sensible order.

- [ ] **Step 6: Heading hierarchy check**

On `/services/media-creatives`, confirm there is exactly one `<h1>` (the hero title) and every section heading below it is an `<h2>` (via `SectionHeading`'s `ScrollFloat as="h2"` default) or `<h3>` (card/block titles) — no skipped levels.

This task has no commit — it's a verification checkpoint. If any check fails, fix the issue in the relevant earlier task's files and re-run the specific failing check; do not bundle unrelated fixes into this task.

---

## Fast-follow (separate plan, not part of this one)

Once the pilot pair is reviewed and approved, extending to the remaining 5 services and 5 use cases is purely a data-entry exercise against the now-proven template: add a full `Service`/`UseCase` object to `app/services/data.ts` / `app/use-cases/data.ts` (flip its summary's `status` to `"live"`), and `generateStaticParams` + the hub grid pick it up automatically — no component or page-template changes needed. That work should be scoped as its own plan once real content (problem statements, capability copy, workflow steps, bento items, technologies, FAQs) is ready for each remaining entry.
