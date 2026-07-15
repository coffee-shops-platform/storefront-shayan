import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { FeatureGate } from "@/components/FeatureGate/FeatureGate";
import { ProductCard } from "@/components/Menu/ProductCard";
import { PageBanner } from "@/components/ui/PageBanner";
import {
  formatPrice,
  getCategories,
  getProducts,
  getShopConfig,
} from "@/lib/api";
import type { StoreCategory, StoreProduct } from "@/types/api";

// Must be a literal — Next.js segment config is statically analyzed.
export const revalidate = 120;

export const metadata: Metadata = { title: "Menu" };

/**
 * Menu page — fully API-driven (ISR). Groups available products under their
 * categories. When the shop's subscription has lapsed, the FeatureGate
 * renders the backend's friendly notice instead of the catalog: the site
 * stays up, business features degrade gracefully.
 */
export default async function MenuPage() {
  const config = await getShopConfig();
  const catalogEnabled = config?.features.catalog ?? false;

  const [categories, products] = catalogEnabled
    ? await Promise.all([getCategories(), getProducts()])
    : [[] as StoreCategory[], [] as StoreProduct[]];

  const byCategory = new Map<string, StoreProduct[]>();
  for (const product of products) {
    const list = byCategory.get(product.categoryId) ?? [];
    list.push(product);
    byCategory.set(product.categoryId, list);
  }
  const sections = categories.filter((c) => byCategory.has(c._id));

  return (
    <div className="overflow-x-hidden bg-cream dark:bg-espresso-dark transition-colors duration-300">
      <Navbar />

      {/* Shared inner-page banner — same coffee-photo identity as the landing page */}
      <PageBanner
        eyebrow="Freshly Brewed"
        title="Our Menu"
        subtitle={
          config?.shop.branding.tagline
            ? String(config.shop.branding.tagline)
            : undefined
        }
      />

      <main className="container py-12 min-h-[40vh]">
        <FeatureGate config={config} feature="catalog">
          {sections.length === 0 ? (
            <p className="text-center text-espresso/70 dark:text-cream/70">
              Our menu is being prepared — check back soon.
            </p>
          ) : (
            sections.map((category) => (
              <section key={category._id} className="mb-14">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-espresso dark:text-cream mb-2">
                  {category.name}
                </h2>
                {category.description ? (
                  <p className="text-sm text-espresso/60 dark:text-cream/60 mb-6">
                    {category.description}
                  </p>
                ) : (
                  <div className="mb-6" />
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
                  {(byCategory.get(category._id) ?? []).map((product) => (
                    <ProductCard
                      key={product._id}
                      product={product}
                      price={formatPrice(product.price, config)}
                      compareAtPrice={
                        product.compareAtPrice !== undefined
                          ? formatPrice(product.compareAtPrice, config)
                          : undefined
                      }
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </FeatureGate>
      </main>

      <Footer />
    </div>
  );
}
