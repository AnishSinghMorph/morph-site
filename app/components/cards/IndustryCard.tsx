import EntityCard from "./EntityCard";
import type { UseCaseSummary } from "@/lib/types";

export default function IndustryCard({ item }: { item: UseCaseSummary }) {
  return <EntityCard {...item} hrefBase="/use-cases" />;
}
