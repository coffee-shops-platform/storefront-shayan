"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCoffee } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { navMenuItems } from "@/data/menu";
import { ASSETS } from "@/lib/constants";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle/LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { useShopConfig } from "@/context/ShopConfigContext";

/** next/link with Framer Motion props — client-side navigation, no reload. */
const MotionLink = motion.create(Link);

/**
 * Navbar – fixed top bar.
 *
 * Background logic:
 *   Mobile (< lg): always shows glass — prevents invisible-text bug where
 *     `bg-transparent` over the cream body shows cream text on cream bg.
 *   Desktop (≥ lg): transparent at top, glass on scroll.
 *
 * Mobile menu: slides down from the navbar with AnimatePresence.
 *   - Top position always matches actual navbar height (h-16 / sm:h-20).
 *   - Backdrop overlay closes menu on outside tap.
 */
export function Navbar() {
  const { t } = useLanguage();
  const shopConfig = useShopConfig();
  // Tenant branding wins; the template brand is only a preview fallback.
  const brandName = shopConfig?.shop.name ?? undefined;
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDesktop, setIsDesktop]   = useState(false);

  useEffect(() => {
    const handleScroll  = () => setScrolled(window.scrollY > 20);
    const handleResize  = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      // Close the mobile menu when the viewport becomes desktop-sized.
      if (desktop) setMobileOpen(false);
    };

    handleScroll();
    handleResize();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  /*
   * Show the glass background when:
   *   - Scrolled past 20px (any screen), OR
   *   - On mobile (not desktop) — always opaque so text is visible over cream body bg
   */
  const showGlass = scrolled || !isDesktop;

  /* Logo / icon text color — always readable regardless of bg */
  const textClass = showGlass
    ? "text-espresso dark:text-cream"
    : "text-cream";

  const iconClass = showGlass
    ? "text-espresso dark:text-cream"
    : "text-cream";

  return (
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showGlass ? "glass shadow-glass" : "bg-transparent"
        }`}
      >
        <div className="container">
          <div className="flex justify-between items-center h-16 lg:h-20">

            {/* ── Logo — back to the landing page ── */}
            <MotionLink
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 group flex-shrink-0"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12">
                <Image
                  src={ASSETS.logo}
                  alt="Coffee Cafe logo"
                  fill
                  className="object-contain"
                />
              </div>
              <span className={`font-serif font-bold text-lg sm:text-xl lg:text-2xl tracking-wide transition-colors duration-300 ${textClass}`}>
                {brandName ?? t("navbar.brand")}
              </span>
            </MotionLink>

            {/* ── Desktop nav links ── */}
            <div className="hidden lg:flex items-center gap-2">
              <ul className="flex items-center gap-1">
                {navMenuItems.map((menu, i) => (
                  <motion.li
                    key={menu.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                  >
                    <Link
                      href={menu.link}
                      className={`
                        hover-underline inline-block px-4 py-2 text-sm font-medium
                        rounded-lg transition-colors duration-200
                        ${scrolled
                          ? "text-espresso/80 dark:text-cream/80 hover:text-caramel dark:hover:text-latte hover:bg-caramel/10"
                          : "text-cream/90 hover:text-cream hover:bg-white/10"
                        }
                      `}
                    >
                      {t(`navbar.menu.${menu.name.toLowerCase()}`)}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="flex items-center gap-3 ml-4"
              >
                <ThemeToggle />
                <LanguageToggle />
                <MotionLink
                  id="order-btn-desktop"
                  href="/menu"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm
                    bg-gradient-to-r from-caramel to-latte text-cream
                    shadow-caramel hover:shadow-lg transition-all duration-300"
                >
                  <FaCoffee className="text-base" />
                  {t("navbar.orderNow")}
                </MotionLink>
              </motion.div>
            </div>

            {/* ── Mobile controls ── */}
            <div className="flex lg:hidden items-center gap-2">
              <ThemeToggle />
              <LanguageToggle />

              {/* Pill-style Order button — compact, visible on mobile */}
              <MotionLink
                id="order-btn-mobile-pill"
                href="/menu"
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full font-semibold text-xs
                  bg-gradient-to-r from-caramel to-latte text-cream shadow-sm"
              >
                <FaCoffee className="text-xs" />
                {t("navbar.order")}
              </MotionLink>

              {/* Hamburger */}
              <motion.button
                id="mobile-menu-toggle"
                type="button"
                aria-label="Toggle mobile menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((o) => !o)}
                whileTap={{ scale: 0.9 }}
                className={`p-2.5 rounded-xl transition-colors duration-200 ${iconClass}
                  hover:bg-espresso/10 dark:hover:bg-cream/10`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="block"
                    >
                      <HiX className="text-xl" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="open"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="block"
                    >
                      <HiMenu className="text-xl" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile menu panel ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop — tap to close */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-30 bg-espresso/30 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Menu panel — sits right below the navbar (h-16) */}
            <motion.div
              key="mobile-menu"
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed top-16 left-4 right-4 z-40 rounded-2xl overflow-hidden
                glass shadow-glass border border-espresso/10 dark:border-cream/10"
            >
              <div className="p-4">
                {/* Nav links */}
                <ul className="space-y-1 mb-4">
                  {navMenuItems.map((menu, i) => (
                    <motion.li
                      key={menu.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06, duration: 0.25 }}
                    >
                      <Link
                        href={menu.link}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl
                          text-espresso dark:text-cream font-medium text-base
                          hover:bg-caramel/10 dark:hover:bg-latte/10
                          hover:text-caramel dark:hover:text-latte
                          transition-all duration-200 active:scale-[0.98]"
                      >
                        {t(`navbar.menu.${menu.name.toLowerCase()}`)}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                {/* Divider */}
                <div className="h-px bg-espresso/10 dark:bg-cream/10 mb-4" />

                {/* Order CTA */}
                <MotionLink
                  id="order-btn-mobile"
                  href="/menu"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navMenuItems.length * 0.06 + 0.05, duration: 0.25 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl
                    bg-gradient-to-r from-caramel to-latte text-cream font-semibold text-sm
                    hover:shadow-caramel transition-all duration-300"
                  onClick={() => setMobileOpen(false)}
                >
                  <FaCoffee className="text-sm" />
                  {t("navbar.orderNow")}
                </MotionLink>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
