import Link from "next/link";
import { StoreGallery } from "./StoreGallery";
import { ArrowRight, Phone, Instagram } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { cn, instagramLink, phoneE164, storePath, whatsappLink } from "@/lib/utils";
import type { Store } from "@/db/schema";

interface StoreCardProps {
  store: Store;
  className?: string;
}

export function StoreCard({ store, className }: StoreCardProps) {
  const segmentLabel = store.categories[0];
  const instagramUrl = instagramLink(store.instagram);

  return (
    <article className={cn("group flex h-full flex-col", className)}>
      {/* Image */}
      <StoreGallery store={store}>
        {segmentLabel && (
          <span className="absolute left-3 top-3 rounded-pill bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-navy shadow-card backdrop-blur-sm">
            {segmentLabel}
          </span>
        )}
      </StoreGallery>

      {/* Info */}
      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="font-display text-base font-bold text-text-primary">
          <Link href={storePath(store.slug)} prefetch={false} className="hover:text-brand-coral">
            {store.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-text-secondary">
          {store.categories.slice(0, 2).join(" · ")}
        </p>
        <p className="mt-0.5 text-sm text-text-muted">{store.location}</p>

        {/* Social buttons */}
        <div className="mt-auto flex items-center gap-2 pt-3">
          {store.phone && (
            <a
              href={`tel:${phoneE164(store.phone) ?? store.phone}`}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-elevated text-text-secondary transition-colors hover:bg-brand-navy hover:text-white"
              aria-label={`Ligar para ${store.name}`}
            >
              <Phone className="h-3.5 w-3.5" />
            </a>
          )}
          {store.whatsapp && (
            <a
              href={whatsappLink(
                store.whatsapp,
                `Olá! Gostaria de saber mais sobre a loja ${store.name} no Stop Shop.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp/10 text-whatsapp transition-colors hover:bg-whatsapp hover:text-white"
              aria-label={`WhatsApp ${store.name}`}
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
            </a>
          )}
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-coral/10 text-brand-coral transition-colors hover:bg-brand-coral hover:text-white"
              aria-label={`Instagram ${store.name}`}
            >
              <Instagram className="h-3.5 w-3.5" />
            </a>
          )}
          <Link
            href={storePath(store.slug)}
            prefetch={false}
            aria-label={`Ver loja ${store.name}`}
            className="ml-auto inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-brand-coral hover:text-brand-coral-dark"
          >
            Ver loja
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
