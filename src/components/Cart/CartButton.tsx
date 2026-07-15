"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HiShoppingBag } from "react-icons/hi";
import { useCart } from "@/context/CartContext";
import { useShopConfig } from "@/context/ShopConfigContext";

/**
 * CartButton – floating cart trigger (bottom-right) with an item-count
 * badge. Hidden while the cart is empty or when ordering is disabled by
 * the shop's subscription state.
 */
export function CartButton() {
  const { count, openCart, isOpen } = useCart();
  const config = useShopConfig();
  const orderingEnabled = config?.features.ordering ?? false;

  return (
    <AnimatePresence>
      {orderingEnabled && count > 0 && !isOpen && (
        <motion.button
          key="cart-button"
          type="button"
          aria-label={`Open cart (${count} items)`}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          onClick={openCart}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center
            rounded-full bg-gradient-to-r from-caramel to-latte text-cream
            shadow-caramel hover:shadow-lg transition-shadow duration-300"
        >
          <HiShoppingBag className="text-2xl" />
          <span
            className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center
              rounded-full bg-espresso px-1.5 text-xs font-bold text-cream
              ring-2 ring-cream dark:ring-espresso-dark"
          >
            {count}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
