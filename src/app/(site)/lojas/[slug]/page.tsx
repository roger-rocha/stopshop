import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cache, type ReactNode } from "react";
import { Clock, Instagram, MapPin, Navigation, Phone, Tag } from "lucide-react";
import { CTAButton } from "@/components/ui/CTAButton";
import { StoreCard } from "@/components/ui/StoreCard";
import { StoreGallery } from "@/components/ui/StoreGallery";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { getAllSegments, getAllStores, getContact } from "@/lib/server/queries";
import { getSeoMetadata, getSeoSettings } from "@/lib/server/seo";
import { isLegacyStoreDestination } from "@/lib/legacy-redirects";
import { serializeJsonLd } from "@/lib/seo";
import { storeImageAlt } from "@/lib/store-images";
import { relatedStores, storeLocationLabel, storeSegments, storeSeoDefaults, storeStructuredData } from "@/lib/store-page";
import { formatPhone, instagramLink, phoneE164, storePath, whatsappLink } from "@/lib/utils";

export const revalidate = 3600;

// Lista vazia de propósito: o build não consulta o Turso, e cada página é
// gerada na primeira visita e fica em cache (ISR).
export function generateStaticParams() {
  return [];
}

interface StorePageProps {
  params: Promise<{ slug: string }>;
}

// Compartilhado entre generateMetadata e a página: uma consulta por renderização.
const getStorePage = cache(async (slug: string) => {
  const [allSegments, stores] = await Promise.all([getAllSegments(), getAllStores()]);
  // Links divulgados podem ser digitados com maiúsculas; o canonical aponta para o slug oficial.
  const store = stores.find((item) => item.slug === slug.toLowerCase());
  if (!store) return null;
  const segments = storeSegments(store, allSegments);
  return { store, segments, related: segments[0] ? relatedStores(store, segments[0], stores) : [] };
});

/** Loja excluída ou com slug novo: se o site antigo ainda redireciona para cá, leva ao guia em vez de um 404. */
function storeNotFound(slug: string): never {
  if (isLegacyStoreDestination(storePath(slug.toLowerCase()))) redirect("/lojas");
  notFound();
}

export async function generateMetadata({ params }: StorePageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getStorePage(slug);
  if (!data) storeNotFound(slug);
  return getSeoMetadata(`store:${data.store.id}`, storePath(data.store.slug), storeSeoDefaults(data.store));
}

export default async function StorePage({ params }: StorePageProps) {
  const { slug } = await params;
  const [data, contact, seo] = await Promise.all([getStorePage(slug), getContact(), getSeoSettings()]);
  if (!data) storeNotFound(slug);
  const { store, segments, related } = data;
  const name = store.name.trim();
  const segment = segments.at(0);
  const instagram = instagramLink(store.instagram);
  const phone = phoneE164(store.phone) ?? store.phone;

  return (
    <>
      {seo.structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(storeStructuredData({ store, segment, contact, seo })) }}
        />
      )}

      <section className="relative overflow-hidden border-b border-border-default bg-[radial-gradient(circle_at_top_left,_var(--color-brand-coral)/0.10,_transparent_35%),var(--gradient-surface-fade)] pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Trilha de navegação">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text-secondary">
              <Crumb href="/">Início</Crumb>
              <Crumb href="/lojas">Lojas</Crumb>
              {segment && <Crumb href={`/segmentos/${segment.slug}`}>{segment.name}</Crumb>}
              <li aria-current="page" className="font-medium text-text-primary">{name}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              {store.photo && store.storefront && (
                <div className="relative mb-6 h-24 w-36 overflow-hidden rounded-2xl border border-border-default bg-white">
                  <Image src={store.photo} alt={storeImageAlt(store, store.photo)} fill sizes="144px" className="object-contain p-3" />
                </div>
              )}
              {segment && (
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-coral">{segment.name}</p>
              )}
              <h1 className="enter-rise mt-3 break-words font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.05] text-text-primary">
                {name}
              </h1>
              {store.description.trim() && (
                <p className="enter-rise mt-5 max-w-2xl whitespace-pre-line text-lg leading-relaxed text-text-secondary [--enter-delay:100ms]">
                  {store.description.trim()}
                </p>
              )}
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                {store.whatsapp && (
                  <CTAButton
                    href={whatsappLink(store.whatsapp, `Olá! Gostaria de saber mais sobre a loja ${name} no Stop Shop.`)}
                    external
                    variant="whatsapp"
                    className="rounded-full"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Falar no WhatsApp
                  </CTAButton>
                )}
                {instagram && (
                  <CTAButton href={instagram} external variant="secondary" className="rounded-full">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                    Instagram
                  </CTAButton>
                )}
                <CTAButton href="/localizacao" variant="secondary" className="rounded-full">
                  <Navigation className="h-5 w-5" aria-hidden="true" />
                  Como chegar
                </CTAButton>
              </div>
            </div>

            <StoreGallery
              store={store}
              eager
              sizes="(min-width: 1280px) 576px, (min-width: 1024px) 45vw, calc(100vw - 40px)"
              className="rounded-[28px] border border-border-default bg-white shadow-card"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="store-info-title" className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <h2 id="store-info-title" className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">
          Informações da loja
        </h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Info icon={<MapPin className="h-5 w-5" />} label="Onde fica">
            <p>{storeLocationLabel(store)}</p>
            <p className="mt-1 text-sm font-normal text-text-secondary">
              Stop Shop, {contact.addressLine1}, {contact.city}/{contact.state}
            </p>
          </Info>
          {phone && (
            <Info icon={<Phone className="h-5 w-5" />} label="Telefone">
              <a href={`tel:${phone}`} className="hover:text-brand-coral">
                {formatPhone(phone.replace(/^\+55/, ""))}
              </a>
            </Info>
          )}
          {contact.hours && (
            <Info icon={<Clock className="h-5 w-5" />} label="Horário do shopping">
              <p>{contact.hours}</p>
              {contact.sundayNote && <p className="mt-1 text-sm font-normal text-text-secondary">{contact.sundayNote}</p>}
            </Info>
          )}
          {segments.length > 0 && (
            <Info icon={<Tag className="h-5 w-5" />} label={segments.length === 1 ? "Segmento" : "Segmentos"}>
              <ul className="space-y-1">
                {segments.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/segmentos/${item.slug}`} className="underline decoration-border-subtle underline-offset-4 hover:text-brand-coral">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </Info>
          )}
        </dl>
      </section>

      {store.photos.length > 0 && (
        <section aria-labelledby="store-photos-title" className="mx-auto max-w-7xl px-5 pb-14 sm:px-8 sm:pb-16">
          <h2 id="store-photos-title" className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">
            Fotos da loja {name}
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {store.photos.map((photo) => (
              <li key={photo} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface-muted">
                <Image src={photo} alt={storeImageAlt(store, photo)} fill sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {segment && related.length > 0 && (
        <section aria-labelledby="related-stores-title" className="border-t border-border-default bg-surface-soft">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-stores-title" className="font-display text-2xl font-bold text-brand-navy sm:text-3xl">
                Mais lojas de {segment.name}
              </h2>
              <Link href={`/segmentos/${segment.slug}`} className="font-medium text-brand-coral hover:text-brand-coral-dark">
                Ver todas de {segment.name} →
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <StoreCard key={item.id} store={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Crumb({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <Link href={href} className="hover:text-brand-coral">{children}</Link>
      <span aria-hidden="true" className="text-text-muted">/</span>
    </li>
  );
}

function Info({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border-default bg-white p-6 shadow-card">
      <dt className="flex items-center gap-2 text-sm text-text-secondary">
        <span aria-hidden="true" className="text-brand-coral">{icon}</span>
        {label}
      </dt>
      <dd className="mt-3 break-words font-medium text-text-primary">{children}</dd>
    </div>
  );
}
