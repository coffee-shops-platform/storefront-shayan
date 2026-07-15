import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { AddToCart } from "@/components/Cart/AddToCart";
import { PageBanner } from "@/components/ui/PageBanner";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { formatPrice, getProduct, getShopConfig } from "@/lib/api";

// Must be a literal — Next.js segment config is statically analyzed.
export const revalidate = 120;

/**
 * Product detail page (ISR). Ordering controls arrive with the cart in
 * Phase 3 — until then the page shows the subscription-driven ordering
 * notice when business features are disabled.
 */
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = await getShopConfig();

  if (!config?.features.catalog) notFound();

  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <div className="overflow-x-hidden bg-cream dark:bg-espresso-dark transition-colors duration-300">
      <Navbar />

      <PageBanner compact />

      <main className="container py-12 min-h-[50vh]">
        <Link
          href="/menu"
          className="text-sm font-medium text-caramel dark:text-latte hover:underline"
        >
          ← Back to menu
        </Link>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {product.images[0] ? (
            <SmoothImage
              src={product.images[0]}
              alt={product.name}
              loading="eager"
              wrapperClassName="w-full rounded-3xl shadow-card-light"
              className="w-full object-cover max-h-[480px]"
            />
          ) : (
            <div className="w-full h-72 lg:h-96 rounded-3xl bg-caramel-gradient opacity-80" />
          )}

          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-espresso dark:text-cream">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-caramel dark:text-latte">
                {formatPrice(product.price, config)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price ? (
                <span className="text-lg text-espresso/40 dark:text-cream/40 line-through">
                  {formatPrice(product.compareAtPrice, config)}
                </span>
              ) : null}
            </div>

            {product.description ? (
              <p className="mt-6 leading-relaxed text-espresso/70 dark:text-cream/70">
                {product.description}
              </p>
            ) : null}

            {config.features.ordering ? (
              <AddToCart product={product} />
            ) : (
              <div className="mt-8 rounded-2xl border border-latte/40 bg-parchment dark:bg-espresso px-6 py-5">
                <p className="text-sm font-medium text-espresso/80 dark:text-cream/80">
                  {config.notices.ordering ??
                    "Ordering is temporarily unavailable."}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
