"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaCoffee } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { useShopConfig } from "@/context/ShopConfigContext";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { scaleIn, viewportOnce } from "@/lib/motion";
import type { StoreProduct } from "@/types/api";

interface ProductCardProps {
  product: StoreProduct;
  /** Pre-formatted with the shop's currency on the server. */
  price: string;
  compareAtPrice?: string;
}

/**
 * ProductCard – menu card in the "Signature Drinks" style:
 * scale-in on view, hover lift + glow, floating circular image with
 * rotate-on-hover, price badge and an Order CTA. The whole card links
 * to the product page; when ordering is enabled the CTA intercepts the
 * click and adds the item to the cart instead.
 */
export function ProductCard({ product, price, compareAtPrice }: ProductCardProps) {
  const { t } = useLanguage();
  const { addItem, openCart } = useCart();
  const config = useShopConfig();
  const orderingEnabled = config?.features.ordering ?? false;

  function handleOrderClick(e: React.MouseEvent) {
    if (!orderingEnabled) return; // fall through to the product page link
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product._id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
    openCart();
  }

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      whileHover={{ y: -10, transition: { duration: 0.3, ease: "easeOut" } }}
      className="group relative card-organic overflow-hidden"
    >
      <Link href={`/menu/${product.slug}`} className="block">
        {/* Card glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-b from-caramel/0 to-caramel/0
          group-hover:from-caramel/5 group-hover:to-caramel/10
          transition-all duration-500 rounded-2xl pointer-events-none z-0" />

        {/* Price badge */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          {compareAtPrice ? (
            <span className="text-xs text-espresso/40 dark:text-cream/40 line-through">
              {compareAtPrice}
            </span>
          ) : null}
          <span className="px-3 py-1 rounded-full text-sm font-bold
            bg-caramel/10 dark:bg-latte/10
            text-caramel dark:text-latte border border-caramel/20 dark:border-latte/20">
            {price}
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
            {product.images[0] ? (
              // Tenant-provided URL; plain img (inside SmoothImage) avoids a
              // per-shop remotePatterns allowlist.
              <SmoothImage
                src={product.images[0]}
                alt={product.name}
                wrapperClassName="w-36 h-36 rounded-full drop-shadow-lg
                  ring-4 ring-white/60 dark:ring-espresso/60"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-36 h-36 rounded-full flex items-center justify-center
                bg-caramel/15 dark:bg-latte/10 drop-shadow-lg">
                <FaCoffee className="text-5xl text-caramel/70 dark:text-latte/70" aria-hidden />
              </div>
            )}
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6 relative z-10">
          <h3 className="text-xl font-serif font-bold text-espresso dark:text-cream mb-2
            group-hover:text-caramel dark:group-hover:text-latte transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-espresso/60 dark:text-cream/60 text-sm font-sans leading-relaxed mb-5 line-clamp-2 min-h-10">
            {product.description || " "}
          </p>
          <span
            role="button"
            tabIndex={0}
            onClick={handleOrderClick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleOrderClick(e as unknown as React.MouseEvent);
            }}
            className="block w-full py-2.5 rounded-xl font-semibold text-sm text-center
              bg-espresso dark:bg-latte text-cream dark:text-espresso
              group-hover:bg-caramel dark:group-hover:bg-caramel group-hover:text-cream
              transition-all duration-300"
          >
            {orderingEnabled ? t("cart.addToCart") : t("services.orderBtn")}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
