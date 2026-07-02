import type { Variants, Transition } from "framer-motion";

/** Signature easing — a smooth, premium "ease-out-expo"-ish curve. */
export const easeOut: Transition["ease"] = [0.22, 1, 0.36, 1];

/** Fade + rise, used for most scroll reveals. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: easeOut } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeOut },
  },
};

/** Stagger container — children should use `fadeUp` / `fadeIn`. */
export const staggerContainer = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/**
 * Standard viewport config for whileInView. `amount: "some"` triggers as soon
 * as any part of the element enters the viewport — this is critical on mobile,
 * where a tall element may never reach a 25% threshold on a short screen,
 * leaving it stuck hidden. Reveal once so it never re-hides.
 */
export const viewportOnce = { once: true, amount: "some" } as const;
