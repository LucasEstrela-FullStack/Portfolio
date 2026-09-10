"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function Entrance({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={false}
      animate={{ y: reduceMotion ? 0 : [12, 0] }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
