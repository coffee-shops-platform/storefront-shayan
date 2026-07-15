"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { testimonialData } from "@/data/testimonials";
import { useLanguage } from "@/context/LanguageContext";
import { staggerContainer, fadeUp, scaleIn, viewportOnce } from "@/lib/motion";

const AUTOPLAY_MS = 4000;

/**
 * Testimonials – customer review cards in a native CSS scroll-snap carousel
 * (replaces react-slick: no extra dependency, buttery touch scrolling on
 * mobile, one card per view on phones / two on tablets / three on desktop).
 * Autoplays gently; pauses while the visitor hovers or touches it and
 * respects prefers-reduced-motion.
 */
export function Testimonials() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  /** Width of one snap slide, measured live so breakpoints just work. */
  const slideWidth = () => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    return first?.offsetWidth ?? 0;
  };

  const scrollToIndex = useCallback((index: number) => {
    trackRef.current?.scrollTo({
      left: index * slideWidth(),
      behavior: "smooth",
    });
  }, []);

  /* Track the active card for the dots. */
  const handleScroll = () => {
    const track = trackRef.current;
    const width = slideWidth();
    if (!track || width === 0) return;
    setActiveIndex(Math.round(track.scrollLeft / width));
  };

  /* Autoplay — advance one card, wrap at the end. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const track = trackRef.current;
      const width = slideWidth();
      if (!track || width === 0 || pausedRef.current) return;
      const maxLeft = track.scrollWidth - track.clientWidth;
      const atEnd = track.scrollLeft >= maxLeft - 4;
      track.scrollTo({
        left: atEnd ? 0 : track.scrollLeft + width,
        behavior: "smooth",
      });
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, []);

  const pause = () => (pausedRef.current = true);
  const resume = () => (pausedRef.current = false);

  return (
    <section className="section-padding bg-parchment dark:bg-espresso overflow-hidden">
      <div className="container">

        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center mb-14"
        >
          <motion.span
            variants={fadeUp}
            className="eyebrow-badge mb-4"
          >
            {t("testimonials.eyebrow")}
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl font-serif font-bold text-espresso dark:text-cream"
          >
            {t("testimonials.heading")}
          </motion.h2>
        </motion.div>

        {/* Carousel */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div
            ref={trackRef}
            onScroll={handleScroll}
            onPointerEnter={pause}
            onPointerLeave={resume}
            onTouchStart={pause}
            onTouchEnd={resume}
            className="snap-carousel flex overflow-x-auto -mx-3"
            aria-label={t("testimonials.heading")}
          >
            {testimonialData.map((data) => (
              <div
                className="snap-start shrink-0 w-full sm:w-1/2 lg:w-1/3 px-3 pb-8"
                key={data.id}
              >
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="card-organic p-7 relative overflow-hidden h-full flex flex-col gap-5"
                >
                  {/* Decorative large quote mark */}
                  <span
                    className="absolute -top-2 right-5 text-[100px] font-serif leading-none
                      text-caramel/10 dark:text-latte/10 select-none pointer-events-none"
                  >
                    &ldquo;
                  </span>

                  {/* Star rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-latte text-sm">★</span>
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-espresso/75 dark:text-cream/70 text-sm font-sans
                    leading-relaxed relative z-10 flex-1">
                    &ldquo;{t(`testimonials.reviews.${data.name.split(" ")[0].toLowerCase()}`)}&rdquo;
                  </p>

                  {/* Avatar + name */}
                  <div className="flex items-center gap-4 pt-4 border-t border-espresso/10 dark:border-cream/10">
                    <div className="relative flex-shrink-0">
                      <div className="w-12 h-12 rounded-full ring-2 ring-caramel/30 ring-offset-2
                        ring-offset-cream dark:ring-offset-parchment overflow-hidden">
                        <Image
                          src={data.img}
                          alt={data.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-espresso dark:text-cream text-base">
                        {data.name}
                      </h4>
                      <p className="text-xs text-espresso/50 dark:text-cream/50 font-sans">
                        {t("testimonials.customer")}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2">
            {testimonialData.map((data, i) => (
              <button
                key={data.id}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                aria-current={i === activeIndex}
                onClick={() => scrollToIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? "w-6 bg-caramel dark:bg-latte"
                    : "w-2 bg-caramel/30 dark:bg-latte/30 hover:bg-caramel/60"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
