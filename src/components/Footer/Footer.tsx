"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";
import { footerLinks } from "@/data/footer";
import { ASSETS } from "@/lib/constants";
import { useLanguage } from "@/context/LanguageContext";
import { useShopConfig } from "@/context/ShopConfigContext";
import { fadeUp, fadeLeft, fadeRight, viewportOnce } from "@/lib/motion";

/**
 * Footer – brand, tagline, newsletter, link columns, address, social icons.
 * Brand name, tagline and contact details come from the shop config
 * (managed in the admin panel); template strings are only the fallback.
 */
export function Footer() {
  const { t } = useLanguage();
  const config = useShopConfig();
  const brandName = config?.shop.name ?? t("navbar.brand");
  const tagline = config?.shop.branding.tagline
    ? String(config.shop.branding.tagline)
    : t("footer.tagline");
  const contactEmail = config?.shop.contact.email ?? "hello@coffeecafe.com";
  const contactPhone = config?.shop.contact.phone ?? "+49 123 456 789";
  const contactAddress = config?.shop.contact.address ?? t("footer.address");
  const socialLinks = [
    { href: "#", icon: <FaInstagram />, label: "Instagram" },
    { href: "#", icon: <FaFacebook />, label: "Facebook" },
    { href: "#", icon: <FaLinkedin />, label: "LinkedIn" },
    {
      href: "https://www.youtube.com/@arnobcorleone8570",
      icon: <FaYoutube />,
      label: "YouTube",
    },
  ];

  return (
    <footer
      className="relative text-cream overflow-hidden"
      style={{
        backgroundImage: `url(${ASSETS.footerBg})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/90 to-espresso/75" />

      <div className="relative z-10">
        {/* ── Newsletter strip ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="border-b border-cream/10"
        >
          <div className="container py-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-serif font-bold text-cream mb-1">
                  {t("footer.newsletter.title")}
                </h3>
                <p className="text-cream/60 font-sans text-sm">
                  {t("footer.newsletter.desc")}
                </p>
              </div>
              <div className="flex gap-0 w-full sm:w-auto">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder={t("footer.newsletter.placeholder")}
                  className="flex-1 sm:w-64 px-5 py-3 rounded-l-full bg-cream/10 border border-cream/20
                    text-cream placeholder:text-cream/40 text-sm font-sans
                    focus:outline-none focus:border-latte/50 focus:bg-cream/15
                    transition-all duration-200"
                />
                <motion.button
                  id="newsletter-submit-btn"
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-6 py-3 rounded-r-full bg-gradient-to-r from-caramel to-latte
                    text-cream font-semibold text-sm whitespace-nowrap
                    hover:shadow-caramel transition-all duration-300"
                >
                  {t("footer.newsletter.btn")}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Main footer grid ── */}
        <div className="container py-16">
          <div className="grid md:grid-cols-4 grid-cols-2 gap-10">

            {/* Brand column */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="col-span-2 md:col-span-1"
            >
              <Link href="/" className="font-serif font-bold text-2xl tracking-wide text-cream block mb-4">
                {brandName}
              </Link>
              <p className="text-cream/60 font-sans text-sm leading-relaxed mb-6">
                {tagline}
              </p>
              {/* Social icons */}
              <div className="flex items-center gap-3">
                {socialLinks.map(({ href, icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    target={href !== "#" ? "_blank" : undefined}
                    rel={href !== "#" ? "noreferrer" : undefined}
                    whileHover={{ scale: 1.2, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-9 h-9 rounded-full flex items-center justify-center
                      bg-cream/10 border border-cream/20 text-cream/70
                      hover:bg-caramel hover:border-caramel hover:text-cream
                      transition-all duration-200 text-sm"
                  >
                    {icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Important links */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <h4 className="font-serif font-bold text-cream text-lg mb-5">{t("footer.importantLinks")}</h4>
              <ul className="space-y-3">
                {footerLinks.map((item, index) => (
                  <li key={`important-${index}`}>
                    <Link
                      href={item.link}
                      className="hover-underline text-cream/60 hover:text-latte
                        font-sans text-sm transition-colors duration-200"
                    >
                      {t(`footer.links.${item.title.toLowerCase()}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Quick links */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <h4 className="font-serif font-bold text-cream text-lg mb-5">{t("footer.quickLinks")}</h4>
              <ul className="space-y-3">
                {footerLinks.map((item, index) => (
                  <li key={`quick-${index}`}>
                    <Link
                      href={item.link}
                      className="hover-underline text-cream/60 hover:text-latte
                        font-sans text-sm transition-colors duration-200"
                    >
                      {t(`footer.links.${item.title.toLowerCase()}`)}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <h4 className="font-serif font-bold text-cream text-lg mb-5">{t("footer.contactUs")}</h4>
              <div className="space-y-3 font-sans text-sm">
                <p className="flex items-center gap-2.5 text-cream/60">
                  <FaEnvelope className="text-latte/70 shrink-0" aria-hidden />
                  <a href={`mailto:${contactEmail}`} className="hover:text-latte transition-colors">
                    {contactEmail}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 text-cream/60">
                  <FaPhone className="text-latte/70 shrink-0" aria-hidden />
                  <a
                    href={`tel:${contactPhone.replace(/[^+0-9]/g, "")}`}
                    className="hover:text-latte transition-colors"
                  >
                    {contactPhone}
                  </a>
                </p>
                <p className="flex items-start gap-2.5 text-cream/60">
                  <FaLocationDot className="text-latte/70 shrink-0 mt-1" aria-hidden />
                  {contactAddress}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="border-t border-cream/10"
        >
          <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-cream/40 font-sans text-xs">
              © {new Date().getFullYear()} {brandName}. {t("footer.rights")}
            </p>
            <p className="text-cream/40 font-sans text-xs">
              {t("footer.crafted")}
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
