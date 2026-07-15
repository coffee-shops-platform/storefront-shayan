"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ASSETS } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { staggerContainer, fadeUp, fadeLeft, fadeRight, viewportOnce } from "@/lib/motion";

/**
 * AppStore – "Download the App" section with premium gradient background.
 * Framer Motion staggered fade-up animations.
 */
export function AppStore() {
  const { t } = useLanguage();

  return (
    <section
      className="relative overflow-hidden py-24"
      style={{
        backgroundImage: `url(${ASSETS.appStoreBg})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      {/* Dark overlay + gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-caramel/50" />
      {/* Decorative orb */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full
        bg-latte/10 blur-[100px] pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid sm:grid-cols-2 grid-cols-1 items-center gap-12">

          {/* Left: Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-8"
          >
            <motion.div variants={fadeLeft}>
              <span className="eyebrow-badge mb-4">
                {t("appStore.eyebrow")}
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-cream leading-tight">
                {t("appStore.heading")}
                <span className="block text-gradient-caramel italic">{t("appStore.headingAccent")}</span>
              </h2>
            </motion.div>

            <motion.p
              variants={fadeLeft}
              className="text-cream/70 font-sans text-lg leading-relaxed max-w-md"
            >
              {t("appStore.description")}
            </motion.p>

            {/* Store badges */}
            <motion.div
              variants={staggerContainer}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                id="play-store-link"
                href="#"
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="block"
              >
                <Image
                  src={ASSETS.playStoreImg}
                  alt="Get it on Google Play"
                  width={180}
                  height={60}
                  className="h-14 w-auto"
                />
              </motion.a>
              <motion.a
                id="app-store-link"
                href="#"
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="block"
              >
                <Image
                  src={ASSETS.appStoreImg}
                  alt="Download on the App Store"
                  width={180}
                  height={60}
                  className="h-14 w-auto"
                />
              </motion.a>
            </motion.div>

            {/* App stats */}
            <motion.div
              variants={fadeUp}
              className="flex gap-8"
            >
              {[
                { value: "50K+", label: t("appStore.stats.downloads") },
                { value: "4.8★", label: t("appStore.stats.rating") },
                { value: "Free", label: t("appStore.stats.free") },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-serif font-bold text-latte">{s.value}</div>
                  <div className="text-xs text-cream/50 font-sans mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Decorative visual */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="hidden sm:flex justify-center"
          >
            <div className="relative w-48 h-48">
              {/* QR code placeholder */}
              <div className="w-full h-full rounded-3xl bg-cream/10 border border-cream/20
                backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-6">
                <div className="text-5xl">📱</div>
                <span className="text-cream/70 text-sm font-sans text-center">
                  {t("appStore.scanToDownload")}
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
