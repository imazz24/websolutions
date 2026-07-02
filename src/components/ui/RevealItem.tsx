"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp } from "@/lib/motion";

/**
 * A single staggered child. Place inside <RevealGroup> — it inherits the
 * parent's show/hidden orchestration and animates with `fadeUp` by default.
 */
export function RevealItem({
  children,
  className,
  variants = fadeUp,
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
}) {
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}
