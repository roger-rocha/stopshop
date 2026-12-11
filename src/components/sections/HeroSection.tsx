import { Fragment } from "react";
import Image from "next/image";
import { CTAButton } from "@/components/ui/CTAButton";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import type { HeroSettings } from "@/lib/validators";

const FALLBACK_IMAGE = "/images/stopshop-hero.png";

interface HeroSectionProps {
  hero: HeroSettings;
}

function renderHighlight(text: string, highlight: string) {
  if (!highlight || !text.includes(highlight)) {
    return text;
  }
  const parts = text.split(highlight);
  return parts.map((part, index) => (
    <Fragment key={index}>
      {part}
      {index < parts.length - 1 && (
        <em className="not-italic text-brand-coral-light">{highlight}</em>
      )}
    </Fragment>
  ));
}

// Preserva as frases do CMS, mas une quebras dentro da mesma frase para
// deixar o navegador equilibrar as linhas conforme a largura disponível.
function renderTitle(title: string, highlight: string) {
  const lines = title.trim().split(/(?<=[.!?])\s*\r?\n/);
  return lines.map((line, index) => (
    <span key={index} className="block text-balance">
      {index > 0 && " "}
      {renderHighlight(line.replace(/\s*\r?\n\s*/g, " "), highlight)}
    </span>
  ));
}

export function HeroSection({ hero }: HeroSectionProps) {
  const slides = hero.slides.length > 0 ? hero.slides : hero.image ? [hero.image] : [];

  return (
    <section className="relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-brand-navy">
      {/*
        Background renderizado no servidor: o primeiro slide aparece já no HTML,
        sem esperar o JavaScript. Os demais slides entram por cima pelo carrossel.
      */}
      <div className="absolute inset-0 -z-10">
        <div className="enter-zoom absolute inset-0">
          <Image
            src={slides[0] ?? FALLBACK_IMAGE}
            alt="Banner do Stop Shop em Brusque"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            // Fica sob três overlays escuros: q60 é visualmente igual e bem mais leve.
            quality={60}
            className="object-cover object-[center_65%]"
          />
        </div>
        {slides.length > 1 && <HeroSlideshow slides={slides} />}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(8,12,40,0.92)] via-[rgba(8,12,40,0.55)] to-[rgba(8,12,40,0.15)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(8,12,40,0.45)] via-transparent to-[rgba(8,12,40,0.75)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,12,40,0.55)_100%)]" />
      </div>

      <div className="relative flex flex-1 items-center px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">
            {hero.eyebrow && (
              <div className="enter-fade-rise flex items-center gap-3">
                <span className="h-px w-10 bg-white/50" aria-hidden="true" />
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-white/75 sm:text-sm">
                  {hero.eyebrow}
                </p>
              </div>
            )}

            {/* O título é o LCP: anima só o deslocamento, nunca a opacidade. */}
            <h1
              className="enter-rise mt-6 font-display text-[clamp(2.25rem,4.6vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white"
            >
              {renderTitle(hero.title, hero.titleHighlight)}
            </h1>

            {hero.ctaLabel && (
              <div className="enter-fade-rise mt-10 [--enter-delay:800ms]">
                <CTAButton
                  href={hero.ctaHref || "/lojas"}
                  size="lg"
                  className="rounded-full"
                >
                  {hero.ctaLabel}
                </CTAButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
