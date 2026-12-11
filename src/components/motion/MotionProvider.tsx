"use client";

import { createContext, useContext, type ReactNode } from "react";
import { LazyMotion } from "motion/react";

// As features de animação são baixadas depois da hidratação, fora do JS crítico.
const loadFeatures = () => import("./features").then((m) => m.default);

const MotionProviderContext = createContext(false);

/**
 * Habilita os componentes `m` (motion enxuto) da árvore abaixo.
 * Pode ser aninhado: se já existir um provider acima, apenas repassa os filhos.
 * Os wrappers genéricos (AnimateOnScroll, StaggerChildren, PageTransition) o
 * usam internamente para continuar funcionando fora do layout do site
 * (ex.: not-found da raiz, admin).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const hasProvider = useContext(MotionProviderContext);

  if (hasProvider) return <>{children}</>;

  return (
    <MotionProviderContext value={true}>
      <LazyMotion features={loadFeatures}>{children}</LazyMotion>
    </MotionProviderContext>
  );
}
