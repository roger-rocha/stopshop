"use client";

import { useEffect, useRef, useState } from "react";

interface CounterAnimationProps {
  target: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

// Sem motion: aparece no hero de /abra-uma-loja e não deve puxar a engine de
// animação para o JavaScript inicial da página.
const easeOut = (t: number) => 1 - (1 - t) ** 3;

export function CounterAnimation({
  target,
  duration = 2,
  suffix = "",
  prefix = "",
  className,
}: CounterAnimationProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Com movimento reduzido o número aparece direto no valor final.
    const totalMs = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration * 1000;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = totalMs === 0 ? 1 : Math.min((now - start) / totalMs, 1);
          setValue(Math.round(easeOut(progress) * target));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${target}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  );
}
