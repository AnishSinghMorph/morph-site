# Services & Use Cases IA Redesign

Status: Approved (pilot pair scope)
Date: 2026-07-28

## Context

The site (`morph-site`, Next.js App Router) is a single-page scroller for **Morph Digital Solutions**, a creative-technology / experiential company. It currently has one `#services` section (not tabs — no tab UI exists anywhere in the code) listing six real disciplines, and no dedicated Use Cases section at all.

An initial redesign brief described an AI-consultancy IA (AI Development, AI Agents, Computer Vision services; Healthcare, Finance, Manufacturing use cases). That does not match this business. Per user decision, this redesign uses **Morph's real services and real client work** instead, applying the brief's *structural* ideas (dedicated pages, no tabs, storytelling sections, bento grids, animated counters, etc.) to actual content.

## Goals

- Replace the single flat `#services` anchor section with a proper information architecture: a Home teaser, a `/services` hub, and dedicated `/services/[slug]` pages.
- Introduce a new `/use-cases` IA (hub + `/use-cases/[slug]` pages) organized by real client industry vertical — this section does not exist today.
- Each page: unique SEO metadata, JSON-LD, breadcrumbs, canonical URL.
- Reuse the existing design system (CSS custom properties, liquid-glass filter, GSAP/ScrollTrigger reveal patterns, the `motion` package, `ScrollFloat`) rather than introducing Tailwind or a duplicate animation library.
- Migrate the codebase to TypeScript (full migration, including existing files) as part of this work.
- Data-driven: adding a new service or use case going forward should mean adding one object to a data file, not touching multiple components.

## Non-goals (this phase)

- Full copy/content for all 6 services and all 6 use cases. Only the pilot pair (Media Creatives / Pharma & Healthcare) is built with complete content in this phase; the remaining 5+5 pages follow in a fast-follow pass once the pattern is validated.
- Changes to Home sections other than `#services` and the new `#use-cases` teaser (Why Morph, Process, Work, InfiniteMenu, Footprint, Clients, CTA are unchanged).
- New illustration/photography assets — reuses the existing hosted library (`https://www.getmorph.com/images/illuminum/content_1..6.png` for services, `cw1..24.png` for client work, already tagged by category in `works`).

## Content model

Services and use cases stay true to the real business:

**Services (6, unchanged from current `services` array in `page.jsx`):** Media Creatives, Software & Applications, Films & Content Creation, Engagement Experiences, Technovation Centres, Film Digitization & Restoration.

**Use Cases (6, new — industry verticals derived from the real client roster, not invented):**
- `technology-enterprise` — Wipro, Infosys BPM, Tata Elxsi
- `pharma-healthcare` — AstraZeneca, Baxter
- `aviation-travel` — Etihad, Bangalore Airport
- `fmcg-retail` — Herbalife, V-Guard, Mall of Asia
- `finance-insurance` — ADNIC
- `government-public-infra` — Business Sweden, Alfanar, Informa

**Pilot pair for this phase:** Media Creatives (service) and Pharma & Healthcare (use case) — chosen for asset richness and a strong named-client flagship story (AstraZeneca VR project).

## Architecture

```
app/
  layout.tsx
  page.tsx                          # Home — Services/Use Cases sections become featured card grids
  globals.css                       # kept, extended incrementally

  components/
    ui/
      SectionHeading.tsx
      HeroSection.tsx
      Breadcrumbs.tsx
      CTASection.tsx
      FAQAccordion.tsx
      AnimatedCounter.tsx
      Timeline.tsx
      BentoGrid.tsx
      TechnologyCloud.tsx
      WorkflowDiagram.tsx
    cards/
      ServiceCard.tsx
      IndustryCard.tsx
      FeatureCard.tsx
      CaseStudyCard.tsx
    motion/
      Reveal.tsx                     # generalizes existing .reveal / revealGroup GSAP pattern
      MagneticButton.tsx             # generalizes existing springHover pattern (motion package)

  services/
    data.ts                          # Service[] — single source of truth
    page.tsx                         # /services hub
    [slug]/page.tsx                  # generateStaticParams + generateMetadata

  use-cases/
    data.ts                          # UseCase[]
    page.tsx                         # /use-cases hub
    [slug]/page.tsx

  lib/
    types.ts                         # Service, UseCase, and nested field types
    seo.ts                           # shared metadata + JSON-LD helpers
```

Existing root-level files (`GlassCursor.jsx`, `InfiniteMenu.jsx`, `ScrollCinema.jsx`, `ScrollFloat.jsx`, `layout.jsx`, `page.jsx`) are converted to `.tsx` with types added; their logic is not otherwise changed by this project.

## Data model (`lib/types.ts`)

```ts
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

export interface BentoItem {
  title: string;
  body: string;
  size: "sm" | "lg" | "wide";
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

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  heroImage: string;
  accent: string;
  summary: string;
  problem: AlternatingBlock[];
  capabilities: Capability[];
  workflow: WorkflowStep[];
  bento: BentoItem[];
  benefits: Stat[];
  process: ProcessStep[];
  technologies: string[];
  caseStudyWorkSlugs: string[];       // references into existing `works` data
  faqs: FaqItem[];
  relatedServiceSlugs: string[];
}

export interface UseCase {
  slug: string;
  title: string;
  tagline: string;
  heroImage: string;
  accent: string;
  summary: string;
  challenges: AlternatingBlock[];
  howMorphHelps: Capability[];
  workflow: WorkflowStep[];
  successMetrics: Stat[];
  caseStudyWorkSlug: string;
  faqs: FaqItem[];
}
```

## Components

| Component | Purpose | Reuses/replaces |
|---|---|---|
| `SectionHeading` | eyebrow + heading + sub | generalizes `.section-head` |
| `HeroSection` | full-width illustration, big type, tagline, CTAs | new |
| `Breadcrumbs` | trail + JSON-LD BreadcrumbList source | new |
| `ServiceCard` / `IndustryCard` | illustration, title, one-liner, hover, Learn More | evolves `.svc-card`/`.feature-item` |
| `FeatureCard` | capability card, scroll-in | new, uses `Reveal` |
| `BentoGrid` | glass-panel bento layout | new glass-card variant of `.liquid-glass` filter |
| `WorkflowDiagram` | animated step chain, connecting lines | new, GSAP-drawn SVG + stagger |
| `Timeline` | vertical process timeline | evolves `.process`/`processSteps` |
| `AnimatedCounter` | count-up stat | generalizes `.fp-num` logic |
| `TechnologyCloud` | logo cloud of real tools (React, Next.js, GSAP, WebGL, etc.) | new |
| `CaseStudyCard` | horizontal-scroll card, pulls from existing `works` by slug | wraps `works` array |
| `FAQAccordion` | single-open accordion | new, `motion` height animation |
| `CTASection` | closing CTA | evolves `.cta` |
| `Reveal` / `MagneticButton` | shared motion primitives | generalizes reveal/springHover logic currently duplicated in `page.jsx` |

## Page structures

**Service page (`/services/[slug]`):** Hero → Problem (alternating image/text) → How Morph Solves It (`FeatureCard` grid) → `WorkflowDiagram` → `BentoGrid` → Benefits (`AnimatedCounter`) → `Timeline` (process) → `TechnologyCloud` → Case Studies (`CaseStudyCard`, horizontal scroll) → `FAQAccordion` → Related Services → `CTASection`.

**Use case page (`/use-cases/[slug]`):** Hero → Industry Challenges → How Morph Helps → Workflow → Success Metrics → Case Study → FAQ → CTA.

**Hub pages (`/services`, `/use-cases`):** Hero → intro paragraph → full responsive card grid (all 6) → CTA.

**Home:** `#services` and new `#use-cases` sections become featured 6-card grids (`ServiceCard`/`IndustryCard`) with a "View All →" link to the hub. All other Home sections unchanged.

## SEO / performance / accessibility

- `generateMetadata` per `[slug]` page: unique title, description, OG, Twitter card.
- `generateStaticParams` for SSG on both `[slug]` routes.
- JSON-LD (`Service` / `BreadcrumbList`) via `lib/seo.ts`.
- Canonical URLs per page.
- Images via `next/image`, lazy-loaded; `WorkflowDiagram`/`BentoGrid` as dynamic imports.
- All new motion respects `prefers-reduced-motion` (extends the existing check already in `page.jsx`).
- Keyboard nav + ARIA on `FAQAccordion` and card grids; strict h1→h2→h3 heading hierarchy per page.

## Phasing

1. TypeScript migration (tsconfig, deps, convert existing `.jsx` → `.tsx`).
2. `lib/types.ts` + `lib/seo.ts`.
3. Component library (`components/ui`, `components/cards`, `components/motion`).
4. Home page update (featured grids).
5. `/services` and `/use-cases` hub pages.
6. Pilot pages: `/services/media-creatives`, `/use-cases/pharma-healthcare`, fully built with real content and animation.
7. Manual verification in dev server: golden path, responsive, reduced-motion, keyboard nav.
8. Fast-follow (separate pass, not this phase): remaining 5 service pages + 5 use-case pages, cloning the validated pattern.
