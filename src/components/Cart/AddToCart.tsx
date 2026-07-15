"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaCoffee, FaMinus, FaPlus } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { StoreProduct } from "@/types/api";

/**
 * AddToCart – quantity stepper + CTA for the product detail page.
 * Rendered only when the shop's ordering feature is enabled (server-gated).
 */
export function AddToCart({ product }: { product: StoreProduct }) {
  const { addItem, openCart } = useCart();
  const { t } = useLanguage();
  const [qty, setQty] = useState(1);

  function handleAdd() {
    addItem(
      {
        productId: product._id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0],
      },
      qty,
    );
    setQty(1);
    openCart();
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      {/* Qty stepper */}
      <div className="inline-flex items-center gap-3 rounded-full border border-espresso/15 dark:border-cream/15 px-3 py-2">
        <button
          type="button"
          aria-label={`${t("cart.quantity")} -`}
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="p-1.5 text-espresso/60 dark:text-cream/60 hover:text-caramel transition-colors"
        >
          <FaMinus className="text-xs" />
        </button>
        <span
          aria-live="polite"
          className="min-w-6 text-center font-semibold text-espresso dark:text-cream"
        >
          {qty}
        </span>
        <button
          type="button"
          aria-label={`${t("cart.quantity")} +`}
          onClick={() => setQty((q) => Math.min(99, q + 1))}
          className="p-1.5 text-espresso/60 dark:text-cream/60 hover:text-caramel transition-colors"
        >
          <FaPlus className="text-xs" />
        </button>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleAdd}
        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-caramel to-latte
          px-8 py-3 font-semibold text-cream shadow-caramel hover:shadow-lg
          transition-all duration-300"
      >
        <FaCoffee />
        {t("cart.addToCart")}
      </motion.button>
    </div>
  );
}
