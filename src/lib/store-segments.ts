import type { Segment, Store } from "@/db/schema";

const normalize = (value: string) => value.normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

const aliases: Record<string, string[]> = {
  acessorios: ["Acessórios", "Acessórios e Bolsas"],
  alimentacao: ["Alimentação"],
  "moda-fitness": ["Fitness"],
};

export function storeBelongsToSegment(
  store: Pick<Store, "segment" | "categories">,
  segment: Pick<Segment, "slug" | "name">,
) {
  if (store.segment === segment.slug) return true;
  const names = [segment.name, ...(aliases[segment.slug] ?? [])].map(normalize);
  return store.categories.some((category) => names.includes(normalize(category)));
}

/**
 * Segment summary built from its real stores, used as the hero text and the
 * default meta description, so each segment page has its own copy instead of
 * one shared template sentence.
 */
const summaryCollator = new Intl.Collator("pt-BR", { sensitivity: "base" });

export function segmentSummary(segmentName: string, storeNames: string[]) {
  if (storeNames.length === 0) return `Explore as lojas do segmento ${segmentName} no Stop Shop.`;
  // Sorted here so every caller (page, admin SEO preview) names the same stores.
  const sorted = storeNames.map((name) => name.trim()).sort(summaryCollator.compare);
  const shown = sorted.slice(0, 4);
  const list = sorted.length > shown.length
    ? `${shown.join(", ")}, entre outras`
    : shown.length > 1 ? `${shown.slice(0, -1).join(", ")} e ${shown.at(-1)}` : shown[0];
  const count = sorted.length > 1 ? ` São ${sorted.length} lojas do segmento em um só lugar.` : "";
  return `${segmentName} no Stop Shop, em Brusque (SC): ${list}.${count}`;
}
