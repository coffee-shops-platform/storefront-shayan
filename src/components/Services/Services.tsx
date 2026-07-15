"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { servicesData } from "@/data/services";
import { useLanguage } from "@/context/LanguageContext";
import { staggerContainer, fadeUp, scaleIn, viewportOnce } from "@/lib/motion";

/** next/link with Framer Motion props — client-side navigation, no reload. */
const MotionLink = motion.create(Link);

/**
 * Services – "Our Signature Drinks" section with premium animated cards.
 * Each card: whileInView stagger fade-up, whileHover lift + image rotate.
 * Price overlay + Order CTA per card.
 */
export function Services() {
  const { t } = useLanguage();
  const prices: Record<string, string> = {
    Espresso: "$4.50",
    Americano: "$5.00",
    Cappuccino: "$5.50",
  };

  return (
    <>
      <span id="services" />
      <section className="section-padding bg-cream dark:bg-espresso-dark">
        <div className="container">

          {/* Section header */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center mb-16"
          >
            <motion.span
              variants={fadeUp}
              className="eyebrow-badge mb-4"
            >
              {t("services.eyebrow")}
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-serif font-bold text-espresso dark:text-cream mb-4"
            >
              {t("services.heading")}
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-espresso/60 dark:text-cream/60 max-w-md mx-auto font-sans text-lg"
            >
              {t("services.subtitle")}
            </motion.p>
          </motion.div>

          {/* Cards grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10"
          >
            {servicesData.map((service) => (
              <motion.div
                key={service.id}
                variants={scaleIn}
                whileHover={{ y: -10, transition: { duration: 0.3, ease: "easeOut" } }}
                className="group relative card-organic overflow-hidden cursor-pointer"
              >
                {/* Card glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-caramel/0 to-caramel/0
                  group-hover:from-caramel/5 group-hover:to-caramel/10
                  transition-all duration-500 rounded-2xl pointer-events-none z-0" />

                {/* Price badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-3 py-1 rounded-full text-sm font-bold
                    bg-caramel/10 dark:bg-latte/10
                    text-caramel dark:text-latte border border-caramel/20 dark:border-latte/20">
                    {prices[service.name] ?? "$5.00"}
                  </span>
                </div>

                {/* Image area */}
                <div className="relative h-[180px] flex items-center justify-center
                  bg-gradient-to-b from-parchment to-cream dark:from-espresso dark:to-espresso-dark
                  rounded-t-2xl overflow-hidden">
                  {/* Decorative circle behind image */}
                  <div className="absolute w-32 h-32 rounded-full bg-caramel/10
                    dark:bg-caramel/20 blur-xl group-hover:scale-150 transition-transform duration-700" />
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="relative z-10"
                  >
                    <Image
                      src={service.img}
                      alt={service.name}
                      width={160}
                      height={160}
                      className="w-36 h-36 object-contain drop-shadow-lg"
                    />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6 relative z-10">
                  <h3 className="text-xl font-serif font-bold text-espresso dark:text-cream mb-2">
                    {service.name}
                  </h3>
                  <p className="text-espresso/60 dark:text-cream/60 text-sm font-sans leading-relaxed mb-5 line-clamp-2">
                    {t(`services.${service.name.toLowerCase()}Desc`)}
                  </p>
                  <MotionLink
                    id={`order-${service.name.toLowerCase()}-btn`}
                    href="/menu"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="block w-full py-2.5 rounded-xl font-semibold text-sm text-center
                      bg-espresso dark:bg-latte text-cream dark:text-espresso
                      group-hover:bg-caramel dark:group-hover:bg-caramel group-hover:text-cream
                      transition-all duration-300"
                  >
                    {t("services.orderBtn")}
                  </MotionLink>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-center mt-12"
          >
            <MotionLink
              id="view-full-menu-btn"
              href="/menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
                border-2 border-caramel/40 dark:border-latte/30
                text-caramel dark:text-latte font-semibold text-sm
                hover:bg-caramel hover:text-cream dark:hover:bg-latte dark:hover:text-espresso
                hover:border-transparent transition-all duration-300"
            >
              {t("services.viewFullMenu")}
            </MotionLink>
          </motion.div>
        </div>
      </section>
    </>
  );
}
