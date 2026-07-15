import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/context/LanguageContext";
import { ShopConfigProvider } from "@/context/ShopConfigContext";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { CartButton } from "@/components/Cart/CartButton";
import { MotionProvider } from "@/components/MotionProvider";
import { getShopConfig } from "@/lib/api";
import "@/app/globals.css";

/*
 * Self-hosted via next/font: no render-blocking Google CSS request, fonts are
 * preloaded with size-adjusted fallbacks (zero layout shift). Playfair is a
 * variable font (one file per style covers wght 400–900); Lato is static so
 * only the weights actually used ship.
 */
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-sans",
  display: "swap",
});

/**
 * Root layout – wraps every page in the app.
 *
 * Multi-tenant: the shop's identity (name, branding, theme) comes from the
 * shared backend via /storefront/config, fetched server-side with ISR.
 * When the backend is unreachable (or env is missing during template
 * preview) everything falls back to the template defaults below.
 */

const FALLBACK_NAME = "Coffee Cafe";
const FALLBACK_DESCRIPTION =
  "Enjoy the best coffee, espresso, americano, and cappuccino. Freshly brewed, cozy ambiance, and premium quality beans.";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getShopConfig();
  const name = config?.shop.name ?? FALLBACK_NAME;
  const tagline = config?.shop.branding.tagline;
  const description = tagline ? String(tagline) : FALLBACK_DESCRIPTION;

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: {
      default: `${name} — Premium Coffee Shop Experience`,
      template: `%s | ${name}`,
    },
    description,
    openGraph: {
      title: `${name} — Premium Coffee Shop Experience`,
      description,
      type: "website",
      siteName: name,
      images: [{ url: "/coffee_logo.png", alt: `${name} logo` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} — Premium Coffee Shop Experience`,
      description,
      images: ["/coffee_logo.png"],
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/favicon.ico",
    },
    robots: { index: true, follow: true },
  };
}

/**
 * Theme tokens from the shop config override the CSS custom properties
 * defined in globals.css — one codebase, per-shop visual identity.
 * e.g. theme.colors = { caramel: "#0055aa" } → `--color-caramel: #0055aa`.
 */
function themeCssVars(colors: Record<string, string> | undefined): string {
  if (!colors) return "";
  const vars = Object.entries(colors)
    .filter(
      ([key, value]) =>
        /^[a-z-]+$/i.test(key) && /^#[0-9a-f]{3,8}$/i.test(value),
    )
    .map(([key, value]) => `--color-${key}: ${value};`)
    .join(" ");
  return vars ? `:root { ${vars} }` : "";
}

/**
 * RootLayout – receives `children` (the page content). Renders <html> and <body>.
 * suppressHydrationWarning on <html> is required by next-themes to avoid hydration errors.
 */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = await getShopConfig();
  const themeCss = themeCssVars(config?.shop.theme.colors);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${lato.variable}`}
    >
      <body suppressHydrationWarning>
        {themeCss ? <style>{themeCss}</style> : null}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LanguageProvider>
            <ShopConfigProvider config={config}>
              <CartProvider>
                {/* Page content: mobile-aware motion config (see MotionProvider) */}
                <MotionProvider>{children}</MotionProvider>
                {/* Cart UI stays outside so its slide-in works on mobile too */}
                <CartDrawer />
                <CartButton />
              </CartProvider>
            </ShopConfigProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
