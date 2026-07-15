"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GiCoffeeBeans } from "react-icons/gi";
import { FaMugHot } from "react-icons/fa";
import { IoSnow } from "react-icons/io5";
import { ASSETS } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { fadeLeft, fadeRight, fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

/**
 * Banner – "Premium Blend Coffee" about section.
 * Image slides in from left, text from right on scroll.
 * Feature icons with stagger, Tea Lover sidebar, + Why Choose Us stats.
 */
export function Banner() {
  const { t } = useLanguage();

  const features = [
    {
      key: "premium",
      icon: <GiCoffeeBeans className="text-2xl" />,
      label: t("banner.features.premium.title"),
      desc: t("banner.features.premium.desc"),
      color: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
    },
    {
      key: "hot",
      icon: <FaMugHot className="text-2xl" />,
      label: t("banner.features.hot.title"),
      desc: t("banner.features.hot.desc"),
      color: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
    },
    {
      key: "cold",
      icon: <IoSnow className="text-2xl" />,
      label: t("banner.features.cold.title"),
      desc: t("banner.features.cold.desc"),
      color: "bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-400",
    },
  ];

  const stats = [
    { value: "500+", label: t("banner.stats.cups") },
    { value: "20+", label: t("banner.stats.blends") },
    { value: "10yr", label: t("banner.stats.experience") },
    { value: "4.9", label: t("banner.stats.rating") },
  ];

  return (
    <>
      <span id="about" />
      <section className="section-padding bg-espresso dark:bg-espresso-dark relative overflow-hidden">

        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${ASSETS.bannerBg})`,
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-espresso/70 dark:bg-espresso-dark/80" />

        {/* Decorative orbs */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full
          bg-caramel/10 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full
          bg-sage/10 blur-[60px] pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* ── Left: Image ── */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative flex justify-center"
            >
              {/* Glow ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[300px] h-[300px] rounded-full
                  bg-caramel/20 blur-3xl animate-pulse" />
              </div>
              <Image
                src={ASSETS.bannerImage}
                alt="Premium blend coffee"
                width={450}
                height={450}
                className="relative z-10 w-[260px] sm:w-[360px] lg:w-[420px]
                  drop-shadow-[0_20px_50px_rgba(0,0,0,0.7)] spin"
              />
            </motion.div>

            {/* ── Right: Content ── */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="flex flex-col gap-8"
            >
              {/* Eyebrow */}
              <motion.div variants={fadeRight}>
                <span className="eyebrow-badge">
                  {t("banner.eyebrow")}
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h2
                variants={fadeRight}
                className="text-4xl sm:text-5xl font-serif font-bold text-cream leading-tight"
              >
                {t("banner.heading")}
                <span className="block text-gradient-caramel italic">{t("banner.headingAccent")}</span>
              </motion.h2>

              {/* Description */}
              <motion.p
                variants={fadeRight}
                className="text-cream/70 font-sans text-base leading-relaxed max-w-md"
              >
                {t("banner.description")}
              </motion.p>

              {/* Feature list */}
              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 gap-4"
              >
                {features.map((feat) => (
                  <motion.div
                    key={feat.key}
                    variants={fadeUp}
                    whileHover={{ x: 6, transition: { duration: 0.2 } }}
                    className="flex items-center gap-4 p-4 rounded-2xl
                      bg-cream/5 dark:bg-cream/5 border border-cream/10
                      backdrop-blur-sm hover:border-caramel/30 transition-all duration-300"
                  >
                    <div className={`p-3 rounded-xl ${feat.color}`}>
                      {feat.icon}
                    </div>
                    <div>
                      <div className="text-cream font-serif font-semibold">{feat.label}</div>
                      <div className="text-cream/50 text-sm font-sans">{feat.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Tea Lover sidebar quote */}
              <motion.div
                variants={fadeUp}
                className="border-l-4 border-caramel pl-6"
              >
                <h3 className="text-xl font-serif font-semibold text-latte mb-2">{t("banner.teaLover.title")}</h3>
                <p className="text-cream/60 text-sm font-sans leading-relaxed">
                  {t("banner.teaLover.desc")}
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* ── Stats row ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-20 pt-12
              border-t border-cream/10"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="text-center group"
              >
                <div className="text-4xl font-serif font-black text-gradient-caramel mb-1">
                  {stat.value}
                </div>
                <div className="text-cream/50 text-sm font-sans tracking-wide uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
