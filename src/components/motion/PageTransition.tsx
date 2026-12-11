"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { MotionProvider } from "./MotionProvider";
import type { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <MotionProvider>
      <AnimatePresence mode="wait">
        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className={className}
        >
          {children}
        </m.div>
      </AnimatePresence>
    </MotionProvider>
  );
}
