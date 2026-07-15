import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { PageBanner } from "@/components/ui/PageBanner";
import { ProductCardSkeleton } from "@/components/Menu/ProductCardSkeleton";

/**
 * /menu loading state — real navbar/banner/footer render immediately (they
 * need no data), with a shimmer skeleton where the catalog will appear.
 */
export default function MenuLoading() {
  return (
    <div className="overflow-x-hidden bg-cream dark:bg-espresso-dark transition-colors duration-300">
      <Navbar />

      <PageBanner eyebrow="Freshly Brewed" title="Our Menu" />

      <main className="container py-12 min-h-[40vh]" aria-busy>
        {[0, 1].map((section) => (
          <section key={section} className="mb-14">
            <div className="skeleton h-8 w-48 rounded-lg mb-2" />
            <div className="skeleton h-4 w-72 max-w-full rounded-md mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
              {[0, 1, 2].map((card) => (
                <ProductCardSkeleton key={card} />
              ))}
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
}
