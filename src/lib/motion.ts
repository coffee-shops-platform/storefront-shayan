/**
 * Shared Framer Motion animation variants.
 * Import these into components for consistent, reusable animations.
 *
 * Timing philosophy (premium ≠ slow):
 * - Reveals run once. Content never re-hides after it has been seen, so a
 *   fast scroll can never land on a blank section.
 * - Desktop gets the full, expressive motion below; on mobile viewports the
 *   MotionProvider (MotionConfig reducedMotion="always") strips all
 *   transform movement so sections just fade in quickly.
 * - Triggers fire as soon as ~10% of the element is visible, with no
 *   negative margin delaying them.
 */
import type { Variants } from "framer-motion";

/** Standard ease — gentle decelerate. */
const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

/* ── Fade & Translate variants ── */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.88, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.34, 1.4, 0.64, 1] },
  },
};

/* ── Container variants for stagger children ── */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

/* ── Hero text reveal — rise + soft focus, the signature entrance ── */
export const heroTextReveal: Variants = {
  hidden: { opacity: 0, y: 44, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: easeOut },
  },
};

/* ── Card hover lift ── */
export const cardHover = {
  rest: { y: 0, boxShadow: "0 4px 24px rgba(44,24,16,0.08)" },
  hover: {
    y: -8,
    boxShadow: "0 20px 60px rgba(44,24,16,0.18)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

/* ── Navbar slide-down ── */
export const navbarVariants: Variants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};

/* ── Common viewport config ──
 * once: true — content stays visible after its first reveal; re-hiding on
 * every pass is what made fast scrolling feel like the page was loading.
 * amount: 0.1 — fires as soon as 10% of the element is visible, no margin
 * delay, so reveals start while the element is still entering.
 */
export const viewportOnce = { once: true, amount: 0.1 } as const;

/** @deprecated Use viewportOnce — repeat reveals made fast scrolling feel broken. */
export const viewportRepeat = viewportOnce;
