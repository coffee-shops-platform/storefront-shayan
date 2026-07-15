import { Navbar } from "@/components/Navbar/Navbar";
import { Footer } from "@/components/Footer/Footer";
import { PageBanner } from "@/components/ui/PageBanner";

/** Product detail loading state — mirrors the page's two-column layout. */
export default function ProductLoading() {
  return (
    <div className="overflow-x-hidden bg-cream dark:bg-espresso-dark transition-colors duration-300">
      <Navbar />

      <PageBanner compact />

      <main className="container py-12 min-h-[50vh]" aria-busy>
        <div className="skeleton h-4 w-28 rounded-md" />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="skeleton w-full h-72 lg:h-96 rounded-3xl" />

          <div className="space-y-4">
            <div className="skeleton h-9 w-3/4 rounded-lg" />
            <div className="skeleton h-7 w-28 rounded-md" />
            <div className="space-y-2 pt-4">
              <div className="skeleton h-4 w-full rounded-md" />
              <div className="skeleton h-4 w-11/12 rounded-md" />
              <div className="skeleton h-4 w-2/3 rounded-md" />
            </div>
            <div className="skeleton h-12 w-44 rounded-xl !mt-8" />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
