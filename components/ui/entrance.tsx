"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Entrance({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={false}
      animate={
        reduceMotion ? { y: 0, opacity: 1 } : { y: [16, 0], opacity: [0.6, 1] }
      }
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
