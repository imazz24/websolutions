"use client";

import { motion } from "framer-motion";

/**
 * App Router `template` remounts on every navigation, so this gives us a
 * smooth enter transition on each page change without extra wiring.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
