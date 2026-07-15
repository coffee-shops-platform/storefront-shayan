import type { ShopConfig, ShopFeatures } from "@/types/api";

/**
 * Server-side feature gate driven by the shop's subscription-derived flags.
 * Renders children only when the feature is enabled; otherwise renders the
 * friendly notice the backend supplied (or nothing when `silent`).
 *
 * The backend enforces the same flags on its API — this component is UX,
 * not security.
 */
export function FeatureGate({
  config,
  feature,
  silent = false,
  children,
}: {
  config: ShopConfig | null;
  feature: keyof ShopFeatures;
  silent?: boolean;
  children: React.ReactNode;
}) {
  if (config?.features[feature]) return <>{children}</>;
  if (silent) return null;

  const notice =
    config?.notices[feature] ?? "This feature is temporarily unavailable.";
  return (
    <div className="rounded-2xl border border-latte/40 bg-parchment dark:bg-espresso px-6 py-5 text-center">
      <p className="text-sm font-medium text-espresso/80 dark:text-cream/80">
        {notice}
      </p>
    </div>
  );
}
