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
