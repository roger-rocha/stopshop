import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { StoreCard } from "@/components/ui/StoreCard";
import { getAllSegments, getAllStores } from "@/lib/server/queries";
import { getSeoMetadata } from "@/lib/server/seo";
import { segmentSummary, storeBelongsToSegment } from "@/lib/store-segments";

// Rendered on demand and cached (ISR) — avoids build-time queries to the
// remote Turso DB, which can hang the build when the DB is slow to respond.
export const revalidate = 3600;

interface SegmentPageProps {
  params: Promise<{ slug: string }>;
}

// Shared by generateMetadata and the page, so one render queries the DB once.
const getSegmentPage = cache(async (slug: string) => {
  const [segments, stores] = await Promise.all([getAllSegments(), getAllStores()]);
  const segment = segments.find((item) => item.slug === slug);
  if (!segment) return null;
  const segmentStores = stores.filter((store) => storeBelongsToSegment(store, segment));
  return {
    segment,
    stores: segmentStores,
    summary: segmentSummary(segment.name, segmentStores.map((store) => store.name)),
    otherSegments: segments.filter((item) => item.id !== segment.id && item.storeCount > 0),
  };
});

export async function generateMetadata({
  params,
}: SegmentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getSegmentPage(slug);
  if (!data) notFound();

  const metadata = await getSeoMetadata(
    `segment:${data.segment.id}`,
    `/segmentos/${data.segment.slug}`,
    {
      title: data.segment.name,
      description: data.summary,
      image: data.segment.image || undefined,
    },
  );
  // A segment without stores reads as a soft 404 to Google; keep it out of
  // search until it has stores (the sitemap skips it too).
  return data.stores.length > 0 ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function SegmentPage({ params }: SegmentPageProps) {
  const { slug } = await params;
  const data = await getSegmentPage(slug);
  if (!data) notFound();
  const { segment, stores: segmentStores, summary, otherSegments } = data;

  return (
    <>
      <PageHero
        eyebrow="Segmento"
        title={segment.name}
        description={summary}
        actions={[
          { label: "Ver todas as lojas", href: "/lojas" },
          { label: "Como chegar", href: "/localizacao", variant: "secondary" },
        ]}
        stats={[
          { label: "Lojas listadas", value: String(segmentStores.length) },
          { label: "Localização", value: "Brusque, SC" },
          { label: "Atendimento", value: "Seg - Sáb" },
        ]}
      />

      <section
        aria-labelledby="segment-stores-title"
        className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16"
      >
        <h2 id="segment-stores-title" className="mb-8 font-display text-2xl font-bold text-brand-navy sm:text-3xl">
          Lojas do segmento {segment.name}
        </h2>
        {segmentStores.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {segmentStores.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        ) : (
          <div className="rounded-[28px] border border-dashed border-border-subtle bg-surface-soft px-6 py-12 text-center">
            <p className="font-medium text-text-primary">
              Estamos atualizando a vitrine deste segmento.
            </p>
            <p className="mt-2 text-sm text-text-secondary">
              Enquanto isso, confira todas as lojas disponíveis no guia completo.
            </p>
          </div>
        )}
      </section>

      {otherSegments.length > 0 && (
        <nav
          aria-labelledby="other-segments-title"
          className="mx-auto max-w-7xl border-t border-border-default px-5 py-12 sm:px-8 sm:py-14"
        >
          <h2 id="other-segments-title" className="font-display text-xl font-bold text-brand-navy sm:text-2xl">
            Outros segmentos
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {otherSegments.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/segmentos/${item.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-border-default bg-white px-4 text-sm font-medium text-text-primary transition-colors hover:border-brand-coral hover:text-brand-coral"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
