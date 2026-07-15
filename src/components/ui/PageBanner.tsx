import { ASSETS } from "@/lib/constants";

interface PageBannerProps {
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  /** Slim band without copy — for detail pages that only need navbar contrast. */
  compact?: boolean;
}

/**
 * PageBanner – shared hero band for inner pages (menu, product detail).
 * Reuses the landing footer's coffee photo under an espresso gradient so
 * inner pages carry the same visual identity, and gives the transparent-at-top
 * navbar a dark surface to sit on.
 */
export function PageBanner({ title, subtitle, eyebrow, compact }: PageBannerProps) {
  return (
    <header
      className={`relative overflow-hidden text-center ${
        compact ? "pt-24 pb-10" : "pt-32 pb-14 sm:pt-36 sm:pb-16"
      }`}
    >
      {/* Coffee photo + espresso wash */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${ASSETS.footerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/85 to-espresso/95"
      />
      {/* Soft caramel glow */}
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[280px]
          rounded-full bg-caramel/20 blur-[90px] pointer-events-none"
      />

      {!compact && (
        <div className="container relative z-10 flex flex-col items-center gap-4">
          {eyebrow ? <span className="eyebrow-badge">{eyebrow}</span> : null}
          {title ? (
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-cream">
              {title}
            </h1>
          ) : null}
          {subtitle ? (
            <p className="text-cream/70 font-sans text-base sm:text-lg max-w-md">
              {subtitle}
            </p>
          ) : null}
        </div>
      )}
    </header>
  );
}
