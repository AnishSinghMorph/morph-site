import EntityCard from "./EntityCard";
import type { ServiceSummary } from "@/lib/types";

export default function ServiceCard({ item }: { item: ServiceSummary }) {
  return <EntityCard {...item} hrefBase="/services" />;
}
