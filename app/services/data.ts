import { IMG } from "@/lib/site-data";
import type { Service, ServiceSummary } from "@/lib/types";

// Canonical slug order for the hub grid / Home nav. Every service now has a
// full entry — the summary is always derived from it, never hand-duplicated.
const SERVICE_ORDER = [
  "media-creatives",
  "software-applications",
  "films-content-creation",
  "engagement-experiences",
  "technovation-centres",
  "film-digitization-restoration",
] as const;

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
  {
    slug: "software-applications",
    title: "Software & Applications",
    tagline: "Custom apps, kiosks, and interactive tools that run the experience day to day.",
    heroImage: `${IMG}/content_2.png`,
    accent: "#2f6fed",
    summary: "Custom apps, kiosks, and interactive tools that run the experience day to day.",
    status: "live",
    problem: [
      {
        heading: "A great space still needs software that works.",
        body: "Kiosks, apps and interactive touchpoints are often bolted on late — built by a different team, on a different timeline, with no shared design language with the space around them.",
        image: `${IMG}/cw14.png`,
      },
      {
        heading: "Content management shouldn't need a developer.",
        body: "Teams running kiosks and interactive walls need to update content themselves — swapping images, copy or promotions without waiting on an engineering queue.",
        image: `${IMG}/cw13.png`,
      },
    ],
    capabilities: [
      { title: "Kiosk & Touch Interfaces", body: "Interactive kiosks and touch walls built for public spaces — durable, intuitive, and on-brand." },
      { title: "Custom Web & Mobile Apps", body: "From onboarding tools to e-commerce, apps built around how the space is actually used." },
      { title: "Content Management Built In", body: "Non-technical teams can update copy, images and promotions without a developer." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Wireframe" },
      { label: "Build" },
      { label: "QA & Integration" },
      { label: "Live Deployment" },
    ],
    bento: [
      { title: "Kiosk Software", body: "Touch-first interfaces built for durability and daily public use.", size: "lg" },
      { title: "Mobile & Web Apps", body: "Onboarding tools, e-commerce and companion apps.", size: "sm" },
      { title: "CMS Layer", body: "Update content without touching code.", size: "sm" },
      { title: "Hardware Integration", body: "Works with the screens, sensors and mirrors already on site.", size: "wide" },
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
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "Figma", "AWS"],
    caseStudyWorkSlugs: ["cw12", "cw16"],
    faqs: [
      { q: "Can you build the CMS to match our existing brand system?", a: "Yes — content tools are built around your existing brand guidelines, not a generic template." },
      { q: "Do you support hardware like smart mirrors or sensors?", a: "Yes — Software & Applications integrates with the hardware already in a space, including kiosks, smart mirrors and interactive sensors." },
      { q: "Who maintains the software after launch?", a: "We hand over a CMS your team can run day to day, with an optional support retainer for ongoing updates." },
    ],
    relatedServiceSlugs: ["media-creatives", "engagement-experiences", "technovation-centres"],
  },
  {
    slug: "films-content-creation",
    title: "Films & Content Creation",
    tagline: "Brand films, product videos, and testimonials — shot, edited, delivered end to end.",
    heroImage: `${IMG}/content_3.png`,
    accent: "#22d3b0",
    summary: "Brand films, product videos, and testimonials — shot, edited, delivered end to end.",
    status: "live",
    problem: [
      {
        heading: "Brand films that look expensive don't have to be complicated.",
        body: "Product videos and testimonials need a crew that understands both the creative brief and the practical realities of shooting on location.",
        image: `${IMG}/cw19.png`,
      },
      {
        heading: "One video rarely does the whole job.",
        body: "A launch usually needs a hero film, cutdowns for social, and a testimonial reel — each with a different length, pace and platform.",
        image: `${IMG}/cw17.png`,
      },
    ],
    capabilities: [
      { title: "Brand & Product Films", body: "Hero films built around a single clear story, shot and edited to broadcast standard." },
      { title: "Testimonial & Case Study Video", body: "Real client voices captured on location, edited for credibility over polish." },
      { title: "Multi-Format Delivery", body: "One shoot, cut down into the hero film, social edits and platform-specific versions." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Script & Storyboard" },
      { label: "Shoot" },
      { label: "Edit & Grade" },
      { label: "Delivery" },
    ],
    bento: [
      { title: "Product & Brand Films", body: "Hero films built to broadcast standard.", size: "lg" },
      { title: "Testimonials", body: "Real client voices, shot on location.", size: "sm" },
      { title: "Social Cutdowns", body: "Every film delivered in platform-ready lengths.", size: "sm" },
      { title: "Colour & Sound Finishing", body: "Full grade and mix before delivery.", size: "wide" },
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
    technologies: ["Premiere Pro", "DaVinci Resolve", "Cinema Cameras", "Pro Tools"],
    caseStudyWorkSlugs: ["cw20", "cw17"],
    faqs: [
      { q: "Do you handle scripting too, or just production?", a: "Both — Films & Content Creation covers scripting, shooting and edit, so the story stays consistent end to end." },
      { q: "Can you deliver cutdowns for specific platforms?", a: "Yes — every shoot is planned to deliver a hero film plus platform-specific cutdowns for social and paid media." },
      { q: "Do you shoot internationally?", a: "Yes — recent work has been delivered in the UAE and across India." },
    ],
    relatedServiceSlugs: ["media-creatives", "film-digitization-restoration", "engagement-experiences"],
  },
  {
    slug: "engagement-experiences",
    title: "Engagement Experiences",
    tagline: "Interactive installations built to get people participating, not just watching.",
    heroImage: `${IMG}/content_4.png`,
    accent: "#FF8800",
    summary: "Interactive installations built to get people participating, not just watching.",
    status: "live",
    problem: [
      {
        heading: "Watching isn't the same as participating.",
        body: "Static displays get walked past. Getting real attention at an event or activation means giving people something to actually do.",
        image: `${IMG}/cw10.png`,
      },
      {
        heading: "Engagement only works if it's easy to join.",
        body: "Interactive installations fail when the interaction itself is the barrier — confusing controls or a queue kill participation fast.",
        image: `${IMG}/cw11.png`,
      },
    ],
    capabilities: [
      { title: "Interactive Installations", body: "Motion, touch and sensor-driven installations built for walk-up participation, no instructions needed." },
      { title: "Gamified Activations", body: "Competitions and challenges — like interactive cycling or reactive games — that turn foot traffic into participation." },
      { title: "Immersive & VR Experiences", body: "VR and mixed-reality formats for stories that are hard to tell any other way." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Concept" },
      { label: "Prototype" },
      { label: "Build & Test" },
      { label: "Live at Event" },
    ],
    bento: [
      { title: "Interactive Installations", body: "Motion and touch-driven experiences built for walk-up use.", size: "lg" },
      { title: "Gamified Challenges", body: "Competitions that turn foot traffic into participation.", size: "sm" },
      { title: "VR & Immersive", body: "Mixed-reality formats for complex stories.", size: "sm" },
      { title: "Event-Ready Builds", body: "Engineered to survive a full day of public use.", size: "wide" },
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
    technologies: ["Unity", "Unreal Engine", "Arduino", "TouchDesigner", "VR Headsets"],
    caseStudyWorkSlugs: ["cw10", "cw11"],
    faqs: [
      { q: "How durable are these installations for a multi-day event?", a: "Builds are engineered and stress-tested for continuous public use across the full run of an event." },
      { q: "Can you build something that doesn't need a staff member to operate it?", a: "Yes — most installations are designed for unassisted walk-up use." },
      { q: "Do you build for both VR and simpler touch/motion formats?", a: "Yes — the format is chosen based on the story and the audience, from simple motion triggers to full VR." },
    ],
    relatedServiceSlugs: ["technovation-centres", "media-creatives", "software-applications"],
  },
  {
    slug: "technovation-centres",
    title: "Technovation Centres",
    tagline: "Full innovation and experience centers, from first concept through commissioning.",
    heroImage: `${IMG}/content_5.png`,
    accent: "#ffb238",
    summary: "Full innovation and experience centers, from first concept through commissioning.",
    status: "live",
    problem: [
      {
        heading: "An innovation centre is only as good as its weakest handoff.",
        body: "Concept, build and installation are often split across separate vendors — and the story gets diluted every time it changes hands.",
        image: `${IMG}/cw5.png`,
      },
      {
        heading: "A centre has to work the day after opening, not just on launch day.",
        body: "Real technovation centres run for years — the systems inside need to be maintained, updated and supported long after the ribbon-cutting.",
        image: `${IMG}/cw9.png`,
      },
    ],
    capabilities: [
      { title: "Concept Through Commissioning", body: "One team carries the brief from first concept to a fully commissioned, live centre." },
      { title: "Multi-Discipline Integration", body: "Media, software and physical build come from the same studio, so nothing gets lost in translation." },
      { title: "Long-Term Support", body: "Centres are supported after launch, not handed off and forgotten." },
    ],
    workflow: [
      { label: "Discovery" },
      { label: "Concept" },
      { label: "Design & Build" },
      { label: "Installation" },
      { label: "Commissioning & Support" },
    ],
    bento: [
      { title: "Innovation Centres", body: "Full concept-to-commissioning delivery for brand innovation spaces.", size: "lg" },
      { title: "Experience Centres", body: "Multi-zone spaces combining media, software and physical build.", size: "sm" },
      { title: "Ongoing Support", body: "Maintained and updated long after opening day.", size: "sm" },
      { title: "Global Delivery", body: "Delivered from Bengaluru to California.", size: "wide" },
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
    technologies: ["WebGL", "TouchDesigner", "Unreal Engine", "AV Systems", "Show Control"],
    caseStudyWorkSlugs: ["cw5", "cw9"],
    faqs: [
      { q: "Do you handle the physical build, or just the digital layer?", a: "Both — Technovation Centres covers physical build alongside media and software, under one team." },
      { q: "How long does a full centre typically take?", a: "Timelines vary by scale, but the process runs Discovery through Commissioning & Support as one continuous engagement, not separate contracts." },
      { q: "What happens after the centre opens?", a: "We stay on for ongoing support and updates — a technovation centre is a live system, not a one-time install." },
    ],
    relatedServiceSlugs: ["media-creatives", "engagement-experiences", "software-applications"],
  },
  {
    slug: "film-digitization-restoration",
    title: "Film Digitization & Restoration",
    tagline: "Archival footage cleaned up, restored, and made ready for a new life on screen.",
    heroImage: `${IMG}/content_6.png`,
    accent: "#6bcf63",
    summary: "Archival footage cleaned up, restored, and made ready for a new life on screen.",
    status: "live",
    problem: [
      {
        heading: "Archival footage degrades — and most of it was never meant to last this long.",
        body: "Old film and tape formats decay physically, and the equipment needed to even play them back is disappearing.",
        image: `${IMG}/content_6.png`,
      },
      {
        heading: "Restored footage still needs a modern format to be useful.",
        body: "Cleaning up old footage is only half the job — it also needs to be delivered in formats that work for today's screens and platforms.",
        image: `${IMG}/content_3.png`,
      },
    ],
    capabilities: [
      { title: "Film & Tape Digitization", body: "Archival film and tape formats transferred and preserved before further degradation." },
      { title: "Frame-by-Frame Restoration", body: "Damage, flicker and colour loss cleaned up frame by frame." },
      { title: "Modern Delivery Formats", body: "Restored footage delivered ready for today's screens, archives and platforms." },
    ],
    workflow: [
      { label: "Assessment" },
      { label: "Digitization" },
      { label: "Restoration" },
      { label: "Colour & Grade" },
      { label: "Archival Delivery" },
    ],
    bento: [
      { title: "Film Digitization", body: "Legacy film and tape formats transferred before further decay.", size: "lg" },
      { title: "Restoration", body: "Frame-by-frame clean-up of damage and colour loss.", size: "sm" },
      { title: "Archival Standards", body: "Preserved to formats built to last.", size: "sm" },
      { title: "Modern Re-release", body: "Delivered ready for today's screens and platforms.", size: "wide" },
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
    technologies: ["DaVinci Resolve", "Film Scanners", "Adobe After Effects", "Digital Archive Systems"],
    caseStudyWorkSlugs: [],
    faqs: [
      { q: "What film and tape formats can you work with?", a: "We work with a range of legacy film and tape formats — get in touch with what you have and we'll advise on the right process." },
      { q: "Will restoration change the original look of the footage?", a: "Restoration cleans up damage and decay while staying true to the original — it's not a stylistic reinterpretation unless you want one." },
      { q: "Can you deliver both a preserved archival master and a re-release version?", a: "Yes — we typically deliver an archival master alongside a modern format cut for re-release." },
    ],
    relatedServiceSlugs: ["films-content-creation", "media-creatives"],
  },
];

function toSummary(service: Service): ServiceSummary {
  const { slug, title, tagline, heroImage, accent, summary, status } = service;
  return { slug, title, tagline, heroImage, accent, summary, status };
}

export const serviceSummaries: ServiceSummary[] = SERVICE_ORDER.map((slug) => {
  const full = services.find((s) => s.slug === slug);
  if (!full) throw new Error(`No card data for service slug "${slug}"`);
  return toSummary(full);
});
