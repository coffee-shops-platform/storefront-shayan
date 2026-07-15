"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaCoffee, FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import { HiX, HiShoppingBag } from "react-icons/hi";
import { useCart } from "@/context/CartContext";
import { useShopConfig } from "@/context/ShopConfigContext";
import { useLanguage } from "@/context/LanguageContext";
import { formatMoney } from "@/lib/format";

/**
 * CartDrawer – slide-over cart panel in the site theme. Quantities are
 * display/UX only; the backend reprices and re-validates everything at
 * checkout. Rendered globally from the root layout.
 */
export function CartDrawer() {
  const { items, subtotal, isOpen, setQty, removeItem, closeCart } = useCart();
  const config = useShopConfig();
  const { t } = useLanguage();
  const currency = config?.shop.settings.currency ?? "$";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-espresso/40 backdrop-blur-sm"
            onClick={closeCart}
          />

          {/* Panel */}
          <motion.aside
            key="cart-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-md flex-col
              bg-cream dark:bg-espresso-dark shadow-2xl"
            aria-label={t("cart.title")}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-espresso/10 dark:border-cream/10 px-6 py-5">
              <h2 className="font-serif text-xl font-bold text-espresso dark:text-cream">
                {t("cart.title")}
              </h2>
              <button
                type="button"
                aria-label="Close cart"
                onClick={closeCart}
                className="rounded-xl p-2 text-espresso/60 dark:text-cream/60
                  hover:bg-espresso/10 dark:hover:bg-cream/10 transition-colors"
              >
                <HiX className="text-xl" />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="rounded-full bg-caramel/10 dark:bg-latte/10 p-5">
                  <HiShoppingBag className="text-3xl text-caramel dark:text-latte" />
                </div>
                <p className="font-serif text-lg font-bold text-espresso dark:text-cream">
                  {t("cart.empty")}
                </p>
                <p className="text-sm text-espresso/60 dark:text-cream/60">
                  {t("cart.emptyHint")}
                </p>
                <Link
                  href="/menu"
                  onClick={closeCart}
                  className="mt-2 inline-block rounded-full bg-gradient-to-r from-caramel to-latte
                    px-6 py-2.5 text-sm font-semibold text-cream hover:shadow-caramel
                    transition-all duration-300"
                >
                  {t("cart.browseMenu")}
                </Link>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                  {items.map((item) => (
                    <li
                      key={item.productId}
                      className="card-organic flex items-center gap-4 p-3"
                    >
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-caramel/15 dark:bg-latte/10">
                          <FaCoffee className="text-lg text-caramel/70 dark:text-latte/70" />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/menu/${item.slug}`}
                          onClick={closeCart}
                          className="block truncate font-serif font-bold text-espresso dark:text-cream hover:text-caramel dark:hover:text-latte transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm font-semibold text-caramel dark:text-latte">
                          {formatMoney(item.price * item.qty, currency)}
                        </p>

                        {/* Qty stepper */}
                        <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-espresso/15 dark:border-cream/15 px-2 py-1">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() => setQty(item.productId, item.qty - 1)}
                            className="p-1 text-espresso/60 dark:text-cream/60 hover:text-caramel transition-colors"
                          >
                            <FaMinus className="text-[10px]" />
                          </button>
                          <span className="min-w-5 text-center text-sm font-semibold text-espresso dark:text-cream">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => setQty(item.productId, item.qty + 1)}
                            className="p-1 text-espresso/60 dark:text-cream/60 hover:text-caramel transition-colors"
                          >
                            <FaPlus className="text-[10px]" />
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={`${t("cart.remove")} ${item.name}`}
                        onClick={() => removeItem(item.productId)}
                        className="shrink-0 rounded-xl p-2 text-espresso/40 dark:text-cream/40
                          hover:bg-red-500/10 hover:text-red-500 transition-colors"
                      >
                        <FaTrash className="text-sm" />
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Footer */}
                <div className="border-t border-espresso/10 dark:border-cream/10 px-6 py-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-sm font-medium text-espresso/70 dark:text-cream/70">
                      {t("cart.subtotal")}
                    </span>
                    <span className="font-serif text-xl font-bold text-espresso dark:text-cream">
                      {formatMoney(subtotal, currency)}
                    </span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="block w-full rounded-full bg-gradient-to-r from-caramel to-latte
                      py-3.5 text-center font-semibold text-cream
                      hover:shadow-caramel transition-all duration-300"
                  >
                    {t("cart.checkout")}
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
