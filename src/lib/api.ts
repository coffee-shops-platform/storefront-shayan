/**
 * Server-only client for the shared backend's /storefront surface.
 *
 * SECURITY: uses API_SECRET_KEY (no NEXT_PUBLIC_ prefix) — this module must
 * only ever be imported from Server Components and Route Handlers. The
 * browser talks to this Next.js app, never to the backend directly.
 *
 * Resilience: every helper returns null/[] on failure so a backend outage
 * (or missing env during template preview) degrades the site instead of
 * crashing it.
 */
import type { ShopConfig, StoreCategory, StoreProduct } from "@/types/api";

const API_BASE_URL =
  process.env.API_BASE_URL ?? "http://localhost:4000/api/v1";
const API_SECRET_KEY = process.env.API_SECRET_KEY;

/** ISR window for storefront data — menus change rarely. */
export const STOREFRONT_REVALIDATE_SECONDS = 120;

async function apiFetch<T>(path: string): Promise<T | null> {
  if (!API_SECRET_KEY) return null;
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Authorization: `Bearer ${API_SECRET_KEY}` },
      next: { revalidate: STOREFRONT_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { success: boolean; data: T };
    return body.success ? body.data : null;
  } catch {
    return null;
  }
}

export function getShopConfig(): Promise<ShopConfig | null> {
  return apiFetch<ShopConfig>("/storefront/config");
}

export async function getCategories(): Promise<StoreCategory[]> {
  return (await apiFetch<StoreCategory[]>("/storefront/categories")) ?? [];
}

export async function getProducts(categorySlug?: string): Promise<StoreProduct[]> {
  const query = categorySlug
    ? `?category=${encodeURIComponent(categorySlug)}&limit=100`
    : "?limit=100";
  return (await apiFetch<StoreProduct[]>(`/storefront/products${query}`)) ?? [];
}

export function getProduct(slug: string): Promise<StoreProduct | null> {
  return apiFetch<StoreProduct>(
    `/storefront/products/${encodeURIComponent(slug)}`,
  );
}

export function formatPrice(price: number, config: ShopConfig | null): string {
  const currency = config?.shop.settings.currency ?? "$";
  return `${currency}${price.toFixed(2)}`;
}
