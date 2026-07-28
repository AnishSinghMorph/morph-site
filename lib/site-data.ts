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
