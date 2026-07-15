/** Client-safe price formatting (lib/api.ts is server-only). */
export function formatMoney(price: number, currency: string = "$"): string {
  return `${currency}${price.toFixed(2)}`;
}
