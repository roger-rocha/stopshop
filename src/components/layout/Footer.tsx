import Link from "next/link";
import Image from "next/image";
import type { ComponentType } from "react";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Clock } from "lucide-react";
import { AnimateOnScroll } from "@/components/motion/AnimateOnScroll";
import { TikTokIcon } from "@/components/ui/TikTokIcon";
import { formatPhone } from "@/lib/utils";
import {
  siteInstitutionalLinks,
  siteNavCta,
  siteNavigation,
  siteSocialLinks,
  storeOpeningHours,
} from "@/lib/site";
import type { ContactSettings } from "@/lib/validators";

interface FooterProps {
  contact: ContactSettings;
  segments: { name: string; slug: string }[];
}

// "Links rápidos" espelha o menu do topo, sem a Home, e termina no mesmo CTA.
const quickLinks = [
  ...siteNavigation.filter((link) => link.href !== "/"),
  siteNavCta,
];

const socialIcons: Record<string, ComponentType<{ className?: string }>> = {
  Instagram,
  Facebook,
  YouTube: Youtube,
  TikTok: TikTokIcon,
};

export function Footer({ contact, segments }: FooterProps) {
  return (
    <AnimateOnScroll>
      <footer className="border-t border-border-default bg-[linear-gradient(180deg,_var(--color-surface-elevated)_0%,_#ffffff_100%)] text-text-primary">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block" aria-label="Stop Shop">
                <Image
                  src="/logos/logo-new.png"
                  alt="Stop Shop — Ninho da Moda"
                  width={131}
                  height={150}
                  className="h-14 w-auto"
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
                Mais de 160 marcas de moda em um só lugar. Moda e variedade para suas compras em Brusque, SC.
              </p>
              <div className="mt-4 flex gap-3">
                {siteSocialLinks.map((social) => {
                  const Icon = socialIcons[social.label];
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-border-default bg-white text-text-secondary transition-colors hover:bg-surface-muted hover:text-text-primary"
                      aria-label={social.label}
                    >
                      {Icon ? <Icon className="h-5 w-5" /> : social.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display text-lg font-bold">Links Rápidos</h3>
              <ul className="mt-4 space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-brand-coral"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Institucional */}
            <div>
              <h3 className="font-display text-lg font-bold">Institucional</h3>
              <ul className="mt-4 space-y-3">
                {siteInstitutionalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-brand-coral"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contato + horários */}
            <div>
              <h3 className="font-display text-lg font-bold">Contato</h3>
              <ul className="mt-4 space-y-3">
                {contact.phone && (
                  <li>
                    <a
                      href={`tel:${contact.phone}`}
                      className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-brand-coral"
                    >
                      <Phone className="h-4 w-4" />
                      {formatPhone(contact.phone)}
                    </a>
                  </li>
                )}
                {contact.email && (
                  <li>
                    <a
                      href={`mailto:${contact.email}`}
                      className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-brand-coral"
                    >
                      <Mail className="h-4 w-4" />
                      {contact.email}
                    </a>
                  </li>
                )}
                <li className="flex items-start gap-2 text-sm text-text-secondary">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    {contact.addressLine1}
                    <br />
                    {contact.city}, {contact.state} — {contact.zip}
                  </span>
                </li>
              </ul>

              <h3 className="mt-8 font-display text-lg font-bold">
                Horários de Funcionamento
              </h3>
              <div className="mt-4 flex items-start gap-2 text-sm text-text-secondary">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  <span className="block font-medium text-text-primary">
                    {storeOpeningHours.title}
                  </span>
                  {storeOpeningHours.weekdays}
                  <br />
                  {storeOpeningHours.sunday}
                </span>
              </div>
            </div>
          </div>

          {segments.length > 0 && (
            <nav aria-labelledby="footer-segments-title" className="mt-12 border-t border-border-default pt-8">
              <h3 id="footer-segments-title" className="font-display text-lg font-bold">Segmentos</h3>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
                {segments.map((segment) => (
                  <li key={segment.slug}>
                    <Link
                      href={`/segmentos/${segment.slug}`}
                      className="text-sm text-text-secondary transition-colors hover:text-brand-coral"
                    >
                      {segment.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="mt-12 flex flex-col items-center gap-3 border-t border-border-default pt-8 text-center text-sm text-text-muted sm:flex-row sm:justify-between sm:text-left">
            <span>© {new Date().getFullYear()} Stop Shop — Brusque, Santa Catarina</span>
            <Link
              href="/denuncia"
              className="font-medium text-text-secondary transition-colors hover:text-brand-coral"
            >
              Portal de Denúncia
            </Link>
          </div>
        </div>
      </footer>
    </AnimateOnScroll>
  );
}
