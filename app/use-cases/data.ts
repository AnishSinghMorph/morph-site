import { IMG } from "@/lib/site-data";
import type { UseCase, UseCaseSummary } from "@/lib/types";

// Canonical slug order for the hub grid / Home featured grid. Every slug
// here must appear either in `useCases` (full deep content, status "live")
// or in `comingSoonStubs` (card-only fields, status "coming-soon") — never
// both, so there's exactly one place that owns each industry's card data.
const USE_CASE_ORDER = [
  "technology-enterprise",
  "pharma-healthcare",
  "aviation-travel",
  "fmcg-retail",
  "finance-insurance",
  "government-public-infra",
] as const;

const comingSoonStubs: UseCaseSummary[] = [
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

function toSummary(useCase: UseCase): UseCaseSummary {
  const { slug, title, tagline, heroImage, accent, summary, status } = useCase;
  return { slug, title, tagline, heroImage, accent, summary, status };
}

// Derived, not hand-duplicated — see the equivalent comment in
// app/services/data.ts for why.
export const useCaseSummaries: UseCaseSummary[] = USE_CASE_ORDER.map((slug) => {
  const full = useCases.find((u) => u.slug === slug);
  if (full) return toSummary(full);
  const stub = comingSoonStubs.find((u) => u.slug === slug);
  if (!stub) throw new Error(`No card data for use-case slug "${slug}"`);
  return stub;
});
