/**
 * Shapes returned by the shared backend's /storefront surface.
 * Keep in sync with backend-api/src/modules/storefront.
 */

export interface ShopFeatures {
  catalog: boolean;
  ordering: boolean;
}

export interface ShopConfig {
  shop: {
    id: string;
    name: string;
    slug: string;
    branding: Record<string, unknown> & {
      logoUrl?: string;
      tagline?: string;
    };
    theme: Record<string, unknown> & {
      /** e.g. { caramel: "#8B4513", cream: "#FDF8F0" } — maps to --color-* vars */
      colors?: Record<string, string>;
    };
    contact: Record<string, unknown> & {
      phone?: string;
      email?: string;
      address?: string;
    };
    settings: Record<string, unknown> & {
      currency?: string;
    };
  };
  features: ShopFeatures;
  notices: Record<string, string>;
}

export interface StoreCategory {
  _id: string;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
}

export interface StoreProduct {
  _id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  price: number;
  compareAtPrice?: number;
  categoryId: string;
  sortOrder: number;
}

// ── Checkout ─────────────────────────────────────────────────────

export interface CheckoutPayload {
  items: Array<{ productId: string; qty: number }>;
  customer: { name: string; phone: string; notes?: string };
  idempotencyKey: string;
}

export interface StoreOrderItem {
  productId: string;
  name: string;
  unitPrice: number;
  qty: number;
  lineTotal: number;
}

/** POST /storefront/orders response — pricing is always server-computed. */
export interface StoreOrder {
  id: string;
  orderNumber: number;
  status: string;
  items: StoreOrderItem[];
  subtotal: number;
  total: number;
  customer: { name: string; phone: string };
  createdAt: string;
}
