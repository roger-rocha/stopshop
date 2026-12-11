"use client";

import type { Variants, Transition } from "motion/react";
import * as m from "motion/react-m";
import { MotionProvider } from "./MotionProvider";
import { easeOut, fadeUp } from "@/lib/animations";
import type { ReactNode } from "react";

interface AnimateOnScrollProps {
  children: ReactNode;
  variants?: Variants;
  transition?: Transition;
  className?: string;
  once?: boolean;
  amount?: number;
}

export function AnimateOnScroll({
  children,
  variants = fadeUp,
  transition = easeOut,
  className,
  once = true,
  amount = 0.3,
}: AnimateOnScrollProps) {
  return (
    <MotionProvider>
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
        variants={variants}
        transition={transition}
        className={className}
      >
        {children}
      </m.div>
    </MotionProvider>
  );
}
