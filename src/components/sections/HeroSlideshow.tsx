"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const SLIDE_INTERVAL = 6000;
// Só começa a baixar o próximo slide depois que a página carregou, para não
// disputar banda com a imagem principal (LCP).
const PREFETCH_DELAY = 2500;

/**
 * Camadas do carrossel por cima do primeiro slide, que vem pronto do servidor.
 * Mantém montados só o slide anterior (embaixo), o atual (fazendo fade) e o
 * próximo (invisível, já carregando), para a troca nunca mostrar uma imagem vazia.
 */
export function HeroSlideshow({ slides }: { slides: string[] }) {
  const [tick, setTick] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prefetch = setTimeout(() => setReady(true), PREFETCH_DELAY);
    const id = setInterval(() => setTick((t) => t + 1), SLIDE_INTERVAL);
    return () => {
      clearTimeout(prefetch);
      clearInterval(id);
    };
  }, []);

  const layers: { key: number; active: boolean }[] = [];
  for (let k = Math.max(1, tick - 1); k <= tick; k++) {
    layers.push({ key: k, active: true });
  }
  if (ready || tick > 0) {
    layers.push({ key: tick + 1, active: false });
  }

  return layers.map(({ key, active }) => (
    <div
      key={key}
      aria-hidden="true"
      className={active ? "enter-crossfade absolute inset-0" : "absolute inset-0 opacity-0"}
    >
      <Image
        src={slides[key % slides.length]}
        alt=""
        fill
        sizes="100vw"
        quality={60}
        className="object-cover object-[center_65%]"
      />
    </div>
  ));
}
