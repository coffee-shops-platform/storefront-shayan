# coffee-shops — multi-tenant storefront

Customer-facing Next.js website for the coffee shop SaaS platform. **One
codebase, one deployment per shop** (for now): every deployment sets only the
tenant identity in env vars (`SHOP_ID`, `API_SECRET_KEY`) and pulls branding,
theme, catalog and feature flags from the shared backend at runtime.

See `../ARCHITECTURE.md` (workspace root) for the full architecture document.

## Rules that keep this future-proof

1. **Env vars answer only "which shop am I?"** Branding/theme/features come
   from `GET /storefront/config` — this is what later lets all shops share a
   single deployment resolved by domain.
2. **The browser never calls the backend.** All reads happen in Server
   Components; cart/checkout mutations go through Route Handlers under
   `src/app/api/*` that proxy to the backend with the server-held API key.
3. **Subscription degradation is data, not errors.** When
   `features.ordering` is false, hide Add-to-Cart/Checkout and show the
   friendly notice from the config — the site itself always stays up.

## Setup

```bash
cp .env.example .env.local   # fill in SHOP_ID + API_SECRET_KEY from onboarding
npm install
npm run dev                  # http://localhost:3000
```

## Project structure

- `src/app` — app entry, layout and pages
- `src/components` — page sections (hero, services, testimonials, footer, …)
- `src/data` — static content (being replaced by API-driven config in Phase 2)
- `public` — static assets

## Deployment (per shop)

Create a new Vercel project from this repo, set the env vars for that shop,
and attach the shop's domain. The onboarding response from
`POST /api/v1/platform/shops` contains the API key (shown once).
