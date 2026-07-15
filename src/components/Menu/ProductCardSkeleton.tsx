/**
 * ProductCardSkeleton – loading placeholder matching ProductCard's layout
 * (image area with circular photo, title, two description lines, CTA).
 * Rendered by the /menu route's loading state.
 */
export function ProductCardSkeleton() {
  return (
    <div className="card-organic overflow-hidden" aria-hidden>
      {/* Image area */}
      <div
        className="relative h-[180px] flex items-center justify-center
          bg-gradient-to-b from-parchment to-cream dark:from-espresso dark:to-espresso-dark
          rounded-t-2xl"
      >
        <div className="skeleton w-36 h-36 rounded-full" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-3">
        <div className="skeleton h-6 w-2/3 rounded-lg" />
        <div className="skeleton h-4 w-full rounded-md" />
        <div className="skeleton h-4 w-4/5 rounded-md" />
        <div className="skeleton h-10 w-full rounded-xl !mt-5" />
      </div>
    </div>
  );
}
