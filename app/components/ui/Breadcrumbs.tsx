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
