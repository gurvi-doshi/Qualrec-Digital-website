"use client";

import { motion, useReducedMotion } from "framer-motion";

// Decorative brand graphic: a large, cropped ring. Never used as a logo.
export default function Ring({ className = "", float = true }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      animate={float && !reduce ? { y: [0, -14, 0], rotate: [0, 4, 0] } : undefined}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    >
      <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="26" />
    </motion.svg>
  );
}
