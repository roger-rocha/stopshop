"use client";

import type { Variants, Transition } from "motion/react";
import * as m from "motion/react-m";
import { MotionProvider } from "./MotionProvider";
import { staggerContainer, fadeUp, easeOut } from "@/lib/animations";
import type { ReactNode } from "react";

interface StaggerChildrenProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  once?: boolean;
  amount?: number;
}

export function StaggerChildren({
  children,
  variants = staggerContainer,
  className,
  once = true,
  amount = 0.2,
}: StaggerChildrenProps) {
  return (
    <MotionProvider>
      <m.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
        variants={variants}
        className={className}
      >
        {children}
      </m.div>
    </MotionProvider>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  variants?: Variants;
  transition?: Transition;
  className?: string;
}

export function StaggerItem({
  children,
  variants = fadeUp,
  transition = easeOut,
  className,
}: StaggerItemProps) {
  return (
    <m.div variants={variants} transition={transition} className={className}>
      {children}
    </m.div>
  );
}
