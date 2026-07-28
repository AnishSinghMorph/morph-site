import { IMG } from "@/lib/site-data";
import type { Service, ServiceSummary } from "@/lib/types";

// Canonical slug order for the hub grid / Home featured grid. Every slug
// here must appear either in `services` (full deep content, status "live")
// or in `comingSoonStubs` (card-only fields, status "coming-soon") — never
// both, so there's exactly one place that owns each service's card data.
const SERVICE_ORDER = [
  "media-creatives",
  "software-applications",
  "films-content-creation",
  "engagement-experiences",
  "technovation-centres",
  "film-digitization-restoration",
] as const;

const comingSoonStubs: ServiceSummary[] = [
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

function toSummary(service: Service): ServiceSummary {
  const { slug, title, tagline, heroImage, accent, summary, status } = service;
  return { slug, title, tagline, heroImage, accent, summary, status };
}

// Derived, not hand-duplicated: a slug's card data always comes from its
// full `Service` entry when one exists (so `status: "live"` can never
// point at a missing detail page, and hero image/summary/etc. can never
// drift between the card and the detail page), falling back to the
// coming-soon stub otherwise.
export const serviceSummaries: ServiceSummary[] = SERVICE_ORDER.map((slug) => {
  const full = services.find((s) => s.slug === slug);
  if (full) return toSummary(full);
  const stub = comingSoonStubs.find((s) => s.slug === slug);
  if (!stub) throw new Error(`No card data for service slug "${slug}"`);
  return stub;
});
