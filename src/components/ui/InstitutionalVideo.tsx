"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface InstitutionalVideoProps {
  src: string;
  poster: string;
  label?: string;
  className?: string;
  /** `sizes` do pôster; o padrão cobre o vídeo na largura do container (max-w-7xl). */
  posterSizes?: string;
}

export function InstitutionalVideo({
  src,
  poster,
  label = "Assista ao vídeo institucional",
  className,
  posterSizes = "(min-width: 1280px) 1216px, 100vw",
}: InstitutionalVideoProps) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    setStarted(true);
    videoRef.current?.play();
  };

  return (
    <div
      className={cn(
        "group relative aspect-video w-full overflow-hidden rounded-[28px] border border-border-default bg-brand-navy shadow-card",
        className
      )}
    >
      {/* Pôster otimizado (AVIF/WebP, lazy) no lugar do atributo `poster`, que
          baixava o JPG original. Fica atrás do <video>: sem quadro carregado o
          vídeo é transparente, e o primeiro quadro cobre o pôster ao tocar. */}
      <Image
        src={poster}
        alt=""
        fill
        sizes={posterSizes}
        className="object-cover"
      />

      <video
        ref={videoRef}
        src={src}
        controls={started}
        // O MP4 tem ~54MB: nada é baixado até o visitante dar play.
        preload="none"
        playsInline
        className="relative h-full w-full object-cover"
      />

      {!started && (
        <button
          type="button"
          onClick={play}
          aria-label={label}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-brand-navy/30 transition-colors hover:bg-brand-navy/20"
        >
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-brand-navy shadow-card transition-transform group-hover:scale-105">
            <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
          </span>
          <span className="rounded-pill bg-brand-navy/60 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
            {label}
          </span>
        </button>
      )}
    </div>
  );
}
