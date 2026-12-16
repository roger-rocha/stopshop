import type { Segment, Store } from "@/db/schema";
import { isWebUrl, type SeoDefaults, type SeoSettings } from "./seo";
import { storeImageAlt } from "./store-images";
import { normalizeStoreSearch as normalize } from "./store-search";
import { storeBelongsToSegment } from "./store-segments";
import { instagramLink, phoneE164, storePath } from "./utils";
import type { ContactSettings } from "./validators";

const META_DESCRIPTION_LENGTH = 160;

function excerpt(text: string, limit: number) {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : undefined).replace(/[\s.,;:!?–-]+$/, "")}…`;
}

type StoreSeoFields = Pick<Store, "name" | "description" | "location" | "photo" | "storefront" | "photos">;

/** SEO gerado a partir do cadastro; cada campo pode ser personalizado em /admin/seo. */
export function storeSeoDefaults(store: StoreSeoFields): SeoDefaults {
  const name = store.name.trim();
  const lead = `${name} no Stop Shop, em Brusque (SC).`;
  const about = store.description.replace(/\s+/g, " ").trim()
    || `${store.location.trim()}. Veja contatos, localização e como chegar.`;
  // A fachada representa melhor a loja num link compartilhado do que o logo, que é cortado nas laterais.
  const image = store.storefront || store.photos[0] || store.photo || undefined;
  return {
    title: `${name} em Brusque, SC`,
    description: `${lead} ${excerpt(about, META_DESCRIPTION_LENGTH - lead.length - 1)}`,
    image,
    imageAlt: image && storeImageAlt(store, image),
  };
}

/** Local da loja, com o piso só quando o texto da localização ainda não o menciona. */
export function storeLocationLabel(store: Pick<Store, "location" | "floor">) {
  const location = store.location.trim();
  const floor = store.floor.trim();
  const floorName = normalize(floor).replace(/^piso /, "");
  return !floor || normalize(location).includes(floorName) ? location : `${location} · ${floor}`;
}

/** Segmentos em que a loja aparece, com o principal em primeiro. */
export function storeSegments<T extends Pick<Segment, "slug" | "name">>(
  store: Pick<Store, "segment" | "categories">,
  segments: T[],
) {
  return segments
    .filter((segment) => storeBelongsToSegment(store, segment))
    .sort((a, b) => Number(b.slug === store.segment) - Number(a.slug === store.segment));
}

/**
 * Próximas lojas do mesmo segmento, em ordem circular, para distribuir os
 * links entre as lojas em vez de repetir as primeiras da lista alfabética.
 */
export function relatedStores<T extends Pick<Store, "id" | "segment" | "categories">>(
  store: T,
  segment: Pick<Segment, "slug" | "name">,
  stores: T[],
  limit = 3,
) {
  const peers = stores.filter((item) => storeBelongsToSegment(item, segment));
  const index = peers.findIndex((item) => item.id === store.id);
  return [...peers.slice(index + 1), ...peers.slice(0, index)].slice(0, limit);
}

/** Tipo do schema.org por segmento. Segmentos novos caem em LocalBusiness, sempre válido. */
const SEGMENT_TYPES: Record<string, string> = {
  "moda-feminina": "ClothingStore",
  "moda-masculina": "ClothingStore",
  "moda-infantil": "ClothingStore",
  "moda-praia": "ClothingStore",
  "moda-fitness": "ClothingStore",
  jeans: "ClothingStore",
  calcados: "ShoeStore",
  acessorios: "Store",
  joalheria: "JewelryStore",
  esportes: "SportingGoodsStore",
  "cama-mesa-banho": "HomeGoodsStore",
  alimentacao: "FoodEstablishment",
  "beleza-e-bem-estar": "HealthAndBeautyBusiness",
  "salao-de-beleza-barbearia": "BeautySalon",
  farmacia: "Pharmacy",
  laboratorio: "MedicalBusiness",
  otica: "Optician",
  lazer: "EntertainmentBusiness",
};

/** Tipos genéricos refinados pelo nome e pelas categorias da loja. */
const TYPE_REFINEMENTS: Record<string, [RegExp, string][]> = {
  LocalBusiness: [
    [/\bfarmacia\b/, "Pharmacy"],
    [/\bodontolog/, "Dentist"],
    [/\blaboratorio/, "MedicalBusiness"],
    [/\bacademia\b/, "ExerciseGym"],
    [/\bbarbearia\b/, "HairSalon"],
    [/\botica\b/, "Optician"],
  ],
  FoodEstablishment: [
    [/\brestaurante\b/, "Restaurant"],
    [/\b(cafe|cafeteria)\b/, "CafeOrCoffeeShop"],
  ],
  BeautySalon: [[/\bbarbearia\b/, "HairSalon"]],
};

export function storeSchemaType(store: Pick<Store, "name" | "segment" | "categories">) {
  const base = SEGMENT_TYPES[store.segment] ?? "LocalBusiness";
  const text = normalize([store.name, ...store.categories].join(" "));
  return TYPE_REFINEMENTS[base]?.find(([pattern]) => pattern.test(text))?.[1] ?? base;
}

interface StoreStructuredDataInput {
  store: Store;
  segment?: Pick<Segment, "name" | "slug">;
  contact: ContactSettings;
  seo: SeoSettings;
}

/**
 * Estabelecimento + trilha de navegação. O horário do shopping fica de fora de
 * propósito: academia, clínicas e restaurantes podem ter horário próprio.
 */
export function storeStructuredData({ store, segment, contact, seo }: StoreStructuredDataInput) {
  const absolute = (path: string) => new URL(path, seo.siteUrl).href;
  const url = absolute(storePath(store.slug));
  const name = store.name.trim();
  // Imagens antigas podem ter URL inválida, o que não deve derrubar a página.
  const isImage = (image: string | null): image is string => Boolean(image && isWebUrl(image, true));
  const images = [store.storefront, ...store.photos, store.photo].filter(isImage);
  const telephone = phoneE164(store.phone || store.whatsapp);
  const instagram = instagramLink(store.instagram);
  const address = {
    "@type": "PostalAddress",
    addressLocality: contact.city,
    addressRegion: contact.state,
    postalCode: contact.zip,
    addressCountry: "BR",
  };
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Lojas", path: "/lojas" },
    ...(segment ? [{ name: segment.name, path: `/segmentos/${segment.slug}` }] : []),
    { name, path: storePath(store.slug) },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": storeSchemaType(store),
        "@id": `${url}#loja`,
        name,
        url,
        ...(store.description.trim() && { description: store.description.trim() }),
        ...(images.length > 0 && { image: [...new Set(images)].map(absolute) }),
        ...(isImage(store.photo) && { logo: absolute(store.photo) }),
        ...(telephone && { telephone }),
        ...(instagram && { sameAs: [instagram] }),
        address: { ...address, streetAddress: `${contact.addressLine1}, ${storeLocationLabel(store)}` },
        containedInPlace: {
          "@type": "ShoppingCenter",
          name: seo.siteName,
          url: absolute("/"),
          address: { ...address, streetAddress: contact.addressLine1 },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: absolute(item.path),
        })),
      },
    ],
  };
}
