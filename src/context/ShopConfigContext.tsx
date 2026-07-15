"use client";

/**
 * Makes the server-fetched shop config available to client components
 * (Navbar brand, Footer contact info, feature-gated buttons). The config is
 * fetched once per request in the root layout — client components never
 * call the backend themselves.
 */
import { createContext, useContext } from "react";
import type { ShopConfig } from "@/types/api";

const ShopConfigContext = createContext<ShopConfig | null>(null);

export function ShopConfigProvider({
  config,
  children,
}: {
  config: ShopConfig | null;
  children: React.ReactNode;
}) {
  return (
    <ShopConfigContext.Provider value={config}>
      {children}
    </ShopConfigContext.Provider>
  );
}

/** Returns null when the backend is unreachable or the shop isn't wired up. */
export function useShopConfig(): ShopConfig | null {
  return useContext(ShopConfigContext);
}
