"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Reveal({
  children,
  interactive = false,
}: {
  children: ReactNode;
  interactive?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={false}
      whileInView={
        reduceMotion ? undefined : { y: [18, 0], opacity: [0.65, 1] }
      }
      viewport={{ once: true, amount: 0.15 }}
      whileHover={interactive && !reduceMotion ? { y: -4 } : undefined}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
