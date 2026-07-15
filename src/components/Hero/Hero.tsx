"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ASSETS } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import {
  staggerContainer,
  heroTextReveal,
  scaleIn,
  fadeUp,
  viewportOnce,
} from "@/lib/motion";

/** next/link with Framer Motion props — client-side navigation, no reload. */
const MotionLink = motion.create(Link);

/**
 * Hero – full-screen above-the-fold section.
 *
 * Mobile (< lg):
 *   - Stacks: text first (order-1), small image beneath (order-2)
 *   - Scroll transforms DISABLED — no fading/clipping bug
 *   - No floating badges (they clip on small screens)
 *   - `overflow-x-hidden` only so content isn't clipped vertically
 *
 * Desktop (≥ lg):
 *   - Two-column grid, full layered parallax scroll effects
 *   - Text fades + rises, image drifts slower, badges float at own rate
 */
export function Hero() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  /* Detect desktop after mount (avoids SSR mismatch) */
  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  /*
   * Parallax transforms:
   * On mobile (isDesktop=false) → all outputs are neutral (no movement, no fade).
   * On desktop              → full parallax depth layers.
   */

  // Text column — exits fast on desktop; frozen on mobile
  const textY       = useTransform(scrollYProgress, [0, 1],    isDesktop ? ["0%", "-12%"] : ["0%", "0%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.45], isDesktop ? [1, 0]         : [1, 1]);

  // Image — slow drift on desktop, subtle on mobile
  const imageY      = useTransform(scrollYProgress, [0, 1], isDesktop ? ["0%", "25%"] : ["0%", "6%"]);
  const imageScale  = useTransform(scrollYProgress, [0, 1], isDesktop ? [1, 0.88]     : [1, 0.97]);

  // Dark overlay
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0.3, 0.72]);

  // Badges (desktop only)
  const badge1Y       = useTransform(scrollYProgress, [0, 1],    isDesktop ? ["0px", "-80px"] : ["0px", "0px"]);
  const badge1Opacity = useTransform(scrollYProgress, [0, 0.3],  isDesktop ? [1, 0]           : [1, 1]);
  const badge2Y       = useTransform(scrollYProgress, [0, 1],    isDesktop ? ["0px", "-50px"] : ["0px", "0px"]);
  const badge2Opacity = useTransform(scrollYProgress, [0, 0.35], isDesktop ? [1, 0]           : [1, 1]);

  // Decorative rings
  const ringScale   = useTransform(scrollYProgress, [0, 1],   isDesktop ? [1, 0.75] : [1, 1]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.5], isDesktop ? [1, 0]    : [1, 0.6]);

  // Scroll indicator — fades on first scroll on desktop, slightly later on mobile
  const scrollIndicatorOpacity = useTransform(
    scrollYProgress,
    [0, isDesktop ? 0.08 : 0.15],
    [1, 0]
  );

  // Background orbs
  const orb1Y = useTransform(scrollYProgress, [0, 1], ["0px", "60px"]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ["0px", "-40px"]);

  return (
    <div
      ref={containerRef}
      className={`
        relative bg-espresso dark:bg-espresso-dark
        /* Mobile: auto height so content never clips */
        min-h-screen
        /* Use overflow-x-hidden only — never clip vertical content */
        overflow-x-hidden
        flex flex-col lg:items-center lg:justify-center
      `}
    >
      {/* ── Background gradient orbs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="orb w-[500px] h-[500px] bg-caramel/25 -top-40 -right-40"
          style={{ y: orb1Y }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.35, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="orb w-[350px] h-[350px] bg-sage/20 bottom-20 -left-20"
          style={{ y: orb2Y }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="orb w-[200px] h-[200px] bg-latte/15 top-1/3 left-1/4"
          animate={{ y: [0, -30, 0], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute inset-0 bg-espresso"
          style={{ opacity: overlayOpacity }}
        />
      </div>

      {/* ── Main content wrapper ── */}
      <div className="container relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* ──────────────────────────────────────────────
              Text column
              Mobile:  order-1 (shown first), no scroll transforms
              Desktop: order-1 (left), full parallax transforms
          ────────────────────────────────────────────── */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="order-1 lg:order-1 flex flex-col gap-5 lg:gap-6 text-center lg:text-left"
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-col gap-5 lg:gap-6"
            >
              {/* Eyebrow */}
              <motion.div variants={heroTextReveal}>
                <span className="eyebrow-badge">
                  <span className="w-1.5 h-1.5 rounded-full bg-caramel animate-pulse" />
                  {t("hero.eyebrow")}
                </span>
              </motion.div>

              {/* Heading — tighter on mobile */}
              <motion.h1
                variants={heroTextReveal}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-black text-cream leading-[1.08]"
              >
                {t("hero.heading1")}
                <span className="block text-gradient-caramel italic">{t("hero.headingAccent")}</span>
                {t("hero.heading2")}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={heroTextReveal}
                className="text-cream/70 text-base sm:text-lg leading-relaxed
                  max-w-sm sm:max-w-md mx-auto lg:mx-0 font-sans"
              >
                {t("hero.subtitle")}
              </motion.p>

              {/* CTAs — row on sm+, stacked on xs */}
              <motion.div
                variants={heroTextReveal}
                className="flex flex-col xs:flex-row sm:flex-row gap-3 justify-center lg:justify-start"
              >
                <MotionLink
                  id="hero-order-btn"
                  href="/menu"
                  whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(139,69,19,0.5)" }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-center
                    bg-gradient-to-r from-caramel to-latte text-cream
                    shadow-caramel transition-all duration-300"
                >
                  {t("hero.btnMenu")}
                </MotionLink>
                <MotionLink
                  id="hero-story-btn"
                  href="/#about"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-center
                    border-2 border-cream/30 text-cream
                    hover:border-latte/60 hover:bg-latte/10 transition-all duration-300"
                >
                  {t("hero.btnStory")}
                </MotionLink>
              </motion.div>

              {/* Stats row */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-6 sm:gap-8 justify-center lg:justify-start pt-2"
              >
                {[
                  { value: "500+", label: t("hero.stats.coffees") },
                  { value: "10+",  label: t("hero.stats.years") },
                  { value: "4.9★", label: t("hero.stats.rating") },
                ].map((stat) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-latte">
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-cream/50 font-sans mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* ──────────────────────────────────────────────
              Image column
              Mobile:  order-2 (below text), compact height, no badges
              Desktop: order-2 (right), full parallax, floating badges
          ────────────────────────────────────────────── */}
          <div className="order-2 lg:order-2 relative flex justify-center items-center
            /* Mobile: compact, no min-height forcing overflow */
            py-8 lg:py-0 lg:min-h-[560px]">

            {/* Decorative rings — hidden on mobile to save space */}
            <motion.div
              className="hidden lg:block absolute w-[420px] h-[420px] rounded-full
                border-2 border-caramel/20"
              style={{ scale: ringScale, opacity: ringOpacity }}
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="hidden lg:block absolute w-[380px] h-[380px] rounded-full
                border border-latte/10"
              style={{ scale: ringScale, opacity: ringOpacity }}
              animate={{ rotate: -360 }}
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            />

            {/* Coffee image */}
            <motion.div
              style={{ y: imageY, scale: imageScale }}
              className="relative z-10"
            >
              <motion.div
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="relative"
              >
                <Image
                  src={ASSETS.heroImage}
                  alt="Premium Coffee"
                  width={480}
                  height={480}
                  priority
                  className="
                    /* Mobile: smaller, fits without overflow */
                    w-[200px] sm:w-[280px] lg:w-[420px] xl:w-[480px]
                    mx-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)] spin
                  "
                />
                {/* Glow beneath cup */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2
                  w-32 sm:w-48 h-8 sm:h-12 bg-caramel/40 rounded-full blur-2xl" />
              </motion.div>
            </motion.div>

            {/* Floating badges — desktop only (overflow on mobile) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.5, ease: "backOut" }}
              style={{ y: badge1Y, opacity: badge1Opacity }}
              className="hidden lg:block absolute top-12 left-8
                glass-card px-4 py-3 rounded-2xl border border-white/20 dark:border-cream/10 shadow-glass"
            >
              <div className="text-cream/90 text-xs font-sans font-medium">{t("hero.badge1.tag")}</div>
              <div className="text-latte font-serif font-bold text-base mt-0.5">{t("hero.badge1.title")}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65, duration: 0.5, ease: "backOut" }}
              style={{ y: badge2Y, opacity: badge2Opacity }}
              className="hidden lg:block absolute bottom-12 right-8
                glass-card px-4 py-3 rounded-2xl border border-white/20 dark:border-cream/10 shadow-glass"
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-latte text-xs">★</span>
                ))}
              </div>
              <div className="text-cream/90 font-serif font-bold text-base mt-0.5">{t("hero.badge2")}</div>
            </motion.div>

            {/* Mobile-only: simple compact badge strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="lg:hidden absolute bottom-0 left-1/2 -translate-x-1/2
                flex items-center gap-3 px-4 py-2 rounded-full
                glass-card border border-white/20 dark:border-cream/10 shadow-glass"
            >
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-latte text-xs">★</span>
              ))}
              <span className="text-cream/80 text-xs font-sans">{t("hero.badge2")}</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{ opacity: scrollIndicatorOpacity }}
      >
        <span className="text-cream/40 text-[10px] font-sans tracking-widest uppercase">
          {t("footer.links.home") === "Home" ? "Scroll" : "Scrollen"}
        </span>
        <motion.div
          className="w-0.5 h-6 bg-gradient-to-b from-latte/60 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
