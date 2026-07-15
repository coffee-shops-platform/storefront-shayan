"use client";

import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const handleToggle = () => {
    setLanguage(language === "en" ? "de" : "en");
  };

  return (
    <motion.button
      id="language-toggle"
      type="button"
      aria-label={`Switch language to ${language === "en" ? "German" : "English"}`}
      onClick={handleToggle}
      className="relative w-10 h-10 rounded-full flex items-center justify-center
        bg-caramel/10 dark:bg-latte/10 border border-caramel/20 dark:border-latte/20
        hover:bg-caramel/20 dark:hover:bg-latte/20 transition-colors duration-200"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={language}
          initial={{ y: -8, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 8, opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="text-espresso dark:text-cream text-xs font-bold tracking-wider"
        >
          {language.toUpperCase()}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
