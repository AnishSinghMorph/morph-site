import { IMG } from "@/lib/site-data";
import type { UseCase, UseCaseSummary } from "@/lib/types";

// Canonical slug order for the hub grid / Home nav. Every industry now has a
// full entry — the summary is always derived from it, never hand-duplicated.
const USE_CASE_ORDER = [
  "technology-enterprise",
  "pharma-healthcare",
  "aviation-travel",
  "fmcg-retail",
  "finance-insurance",
  "government-public-infra",
] as const;

export const useCases: UseCase[] = [
  {
    slug: "technology-enterprise",
    title: "Technology & Enterprise",
    tagline: "Innovation centres and brand experiences for the world's technology leaders.",
    heroImage: `${IMG}/cw5.png`,
    accent: "#2f6fed",
    summary: "Innovation centres and brand experiences for the world's technology leaders.",
    status: "live",
    challenges: [
      {
        heading: "Enterprise tech brands need to make abstract ideas tangible.",
        body: "Cloud, AI and 5G are hard to explain in a boardroom — enterprise clients need physical spaces that make their technology story real for visitors and clients.",
        image: `${IMG}/cw5.png`,
      },
      {
        heading: "Global brands need the same experience to work everywhere.",
        body: "A single brand experience centre concept often has to travel — from a Silicon Valley campus to a European trade show floor — without losing consistency.",
        image: `${IMG}/cw18.png`,
      },
    ],
    howMorphHelps: [
      { title: "Concept-to-Commissioning Delivery", body: "One studio designs, builds and installs the centre, so the story stays consistent from concept to opening day." },
      { title: "Built for Global Rollout", body: "The same brand experience is engineered to travel across campuses, trade shows and international markets." },
      { title: "Multi-Discipline Integration", body: "Media, software and physical build come together under a single brief." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Concept" },
      { label: "Design & Build" },
      { label: "Installation" },
      { label: "Live & Supported" },
    ],
    successMetrics: [
      { value: "24+", label: "Experiences delivered" },
      { value: "6", label: "Service pillars" },
      { value: "8+", label: "Cities worldwide" },
    ],
    caseStudyWorkSlug: "cw5",
    faqs: [
      { q: "Have you delivered enterprise experience centres internationally?", a: "Yes — including Wipro's Silicon Valley Innovation Centre and their 5G showcase at Mobile World Congress in Barcelona." },
      { q: "Can the same concept be redeployed across multiple offices or events?", a: "Yes — enterprise brand experiences are engineered to be redeployed consistently across campuses and trade shows." },
      { q: "Do you work directly with enterprise IT/facilities teams?", a: "Yes — Technology & Enterprise projects typically involve close coordination with facilities, IT and brand teams on the client side." },
    ],
  },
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
  {
    slug: "aviation-travel",
    title: "Aviation & Travel",
    tagline: "Guest experiences and terminal engagement for airlines and airports.",
    heroImage: `${IMG}/cw17.png`,
    accent: "#FF8800",
    summary: "Guest experiences and terminal engagement for airlines and airports.",
    status: "live",
    challenges: [
      {
        heading: "Airports and airlines compete on experience, not just routes.",
        body: "With travel largely commoditized, the terminal experience and in-flight brand moments are one of the few places a carrier or airport can stand out.",
        image: `${IMG}/cw8.png`,
      },
      {
        heading: "High-traffic environments leave no room for downtime.",
        body: "Terminal installations run continuously in front of huge daily footfall — there's no quiet period to fix something that breaks.",
        image: `${IMG}/cw17.png`,
      },
    ],
    howMorphHelps: [
      { title: "Built for Continuous Public Use", body: "Installations are engineered and tested for the always-on demands of a live terminal environment." },
      { title: "Brand Moments at Scale", body: "From guest videos to terminal engagement, content built to reach high daily footfall." },
      { title: "Dynamic, Not Static", body: "Interactive and dynamic formats designed to hold attention in a high-traffic space." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Concept" },
      { label: "Build & Test" },
      { label: "Terminal Install" },
      { label: "Live & Supported" },
    ],
    successMetrics: [
      { value: "24+", label: "Experiences delivered" },
      { value: "6", label: "Service pillars" },
      { value: "8+", label: "Cities worldwide" },
    ],
    caseStudyWorkSlug: "cw8",
    faqs: [
      { q: "Have you delivered work for airlines as well as airports?", a: "Yes — including Etihad's guest content across the UAE alongside airport terminal work in Bengaluru." },
      { q: "How do you handle installation in a live, operational terminal?", a: "Installs are planned around live terminal operations, minimising disruption to passenger flow." },
      { q: "Can content be updated for seasonal campaigns or routes?", a: "Yes — terminal and guest content can be built with easy content refresh in mind." },
    ],
  },
  {
    slug: "fmcg-retail",
    title: "FMCG & Retail",
    tagline: "Interactive activations that turn shoppers and consumers into participants.",
    heroImage: `${IMG}/cw10.png`,
    accent: "#ffb238",
    summary: "Interactive activations that turn shoppers and consumers into participants.",
    status: "live",
    challenges: [
      {
        heading: "Shoppers walk past static displays.",
        body: "In malls and retail environments, a passive display competes with dozens of other things fighting for the same five seconds of attention.",
        image: `${IMG}/cw6.png`,
      },
      {
        heading: "Consumer brands need proof people actually engaged.",
        body: "FMCG activations are judged on participation, not just impressions — the format has to get people to physically do something.",
        image: `${IMG}/cw10.png`,
      },
    ],
    howMorphHelps: [
      { title: "Gamified Engagement", body: "Interactive formats like competitive cycling challenges turn foot traffic into active participation." },
      { title: "Retail-Ready Media", body: "Screen content built for the scale and geometry of malls and retail environments." },
      { title: "Measurable Participation", body: "Activations designed around a clear, countable interaction, not just visibility." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Concept" },
      { label: "Build" },
      { label: "On-Site Activation" },
      { label: "Wrap & Report" },
    ],
    successMetrics: [
      { value: "24+", label: "Experiences delivered" },
      { value: "6", label: "Service pillars" },
      { value: "8+", label: "Cities worldwide" },
    ],
    caseStudyWorkSlug: "cw10",
    faqs: [
      { q: "What kind of consumer brands have you worked with?", a: "FMCG and wellness brands including Herbalife, alongside retail media work for venues like Mall of Asia." },
      { q: "Can activations run across multiple retail locations?", a: "Yes — formats can be built to redeploy across multiple malls or retail sites." },
      { q: "How do you measure engagement at an activation?", a: "Gamified formats are built around a countable interaction, so participation can be tracked and reported." },
    ],
  },
  {
    slug: "finance-insurance",
    title: "Finance & Insurance",
    tagline: "Trust-building brand films and content for financial and insurance clients.",
    heroImage: `${IMG}/cw19.png`,
    accent: "#6bcf63",
    summary: "Trust-building brand films and content for financial and insurance clients.",
    status: "live",
    challenges: [
      {
        heading: "Financial and insurance brands sell trust, not just a product.",
        body: "Content for this industry has to build credibility — customers are making decisions about their money or their protection, not an impulse purchase.",
        image: `${IMG}/cw19.png`,
      },
      {
        heading: "Compliance and creative both have to sign off.",
        body: "Financial services content has to satisfy legal and compliance review without becoming dry or forgettable.",
        image: `${IMG}/content_3.png`,
      },
    ],
    howMorphHelps: [
      { title: "Testimonial-Led Storytelling", body: "Real client and policyholder stories, built to establish credibility over slick production for its own sake." },
      { title: "Compliance-Aware Production", body: "Scripts and visuals structured to move smoothly through legal and compliance review." },
      { title: "Consistent Brand Voice", body: "A steady, trustworthy tone across every piece of content." },
    ],
    workflow: [
      { label: "Brief & Compliance Framework" },
      { label: "Script" },
      { label: "Shoot" },
      { label: "Compliance Review" },
      { label: "Delivery" },
    ],
    successMetrics: [
      { value: "24+", label: "Experiences delivered" },
      { value: "6", label: "Service pillars" },
      { value: "8+", label: "Cities worldwide" },
    ],
    caseStudyWorkSlug: "cw19",
    faqs: [
      { q: "Do you have experience with insurance or financial services clients?", a: "Yes — including testimonial video production for ADNIC in Abu Dhabi." },
      { q: "How do you handle legal and compliance review?", a: "Production timelines are planned around your compliance and legal review cycles from the script stage onward." },
      { q: "Can you produce content in multiple languages/markets?", a: "Yes — get in touch with the languages and markets you need and we'll scope accordingly." },
    ],
  },
  {
    slug: "government-public-infra",
    title: "Government & Public Infrastructure",
    tagline: "Large-scale exhibitions and public-facing experiences for government and infrastructure bodies.",
    heroImage: `${IMG}/cw3.png`,
    accent: "#FF8800",
    summary: "Large-scale exhibitions and public-facing experiences for government and infrastructure bodies.",
    status: "live",
    challenges: [
      {
        heading: "Public and trade exhibitions need to represent an entire country or sector.",
        body: "Government trade pavilions and industry exhibitions carry more weight than a single-brand booth — they represent a whole delegation or industry.",
        image: `${IMG}/cw3.png`,
      },
      {
        heading: "Public infrastructure projects answer to a broader audience.",
        body: "Government and infrastructure work is visible to the public, press and stakeholders at once — there's less room for a rough edge.",
        image: `${IMG}/cw23.png`,
      },
    ],
    howMorphHelps: [
      { title: "Exhibition-Scale Delivery", body: "Space and experience design built for the scale of a national pavilion or industry exhibition." },
      { title: "Multi-Stakeholder Coordination", body: "Experience built to serve delegations, exhibitors and the public at once." },
      { title: "Public-Ready Production Standards", body: "Held to a production standard built for public and press visibility." },
    ],
    workflow: [
      { label: "Brief" },
      { label: "Concept" },
      { label: "Design & Build" },
      { label: "On-Site Delivery" },
      { label: "Wrap & Report" },
    ],
    successMetrics: [
      { value: "24+", label: "Experiences delivered" },
      { value: "6", label: "Service pillars" },
      { value: "8+", label: "Cities worldwide" },
    ],
    caseStudyWorkSlug: "cw3",
    faqs: [
      { q: "Have you delivered work for government trade bodies?", a: "Yes — including a Space & Experiences project for Business Sweden in Delhi." },
      { q: "Do you work on large industry exhibitions as well as government pavilions?", a: "Yes — including exhibition work for Alfanar at Middle East Electricity and Informa at Arab Health, both in Dubai." },
      { q: "Can you deliver across multiple cities or events for the same client?", a: "Yes — delivery has spanned Delhi, Dubai and beyond for repeat engagements." },
    ],
  },
];

function toSummary(useCase: UseCase): UseCaseSummary {
  const { slug, title, tagline, heroImage, accent, summary, status } = useCase;
  return { slug, title, tagline, heroImage, accent, summary, status };
}

export const useCaseSummaries: UseCaseSummary[] = USE_CASE_ORDER.map((slug) => {
  const full = useCases.find((u) => u.slug === slug);
  if (!full) throw new Error(`No card data for use-case slug "${slug}"`);
  return toSummary(full);
});
