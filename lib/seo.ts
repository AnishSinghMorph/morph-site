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
