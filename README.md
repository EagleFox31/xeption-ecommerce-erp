<!-- appfactory:hero:start -->
<div align="center">

# XEPTION Network

### The storefront is only half the operation.

**Cameroon-focused e-commerce storefront wired to inventory, orders, local payments and the staff tools that actually run the shop.**

[![Stage: production](https://img.shields.io/badge/Stage-production-0969da)](#scope-and-limits)
[![Runtime: React + Supabase](https://img.shields.io/badge/Runtime-React%20%2B%20Supabase-263238)](#architecture)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald)](LICENSE)

[**Overview**](#product-orientation) · [**Architecture**](#architecture) · [**Capabilities**](#main-capabilities) · [**Limits**](#scope-and-limits)

</div>

---
<!-- appfactory:hero:end -->

> **Showcase snapshot.** A full, runnable copy of a production e-commerce + ERP + creator-studio
> platform, published as a public code sample. Infrastructure identifiers (Supabase URL and keys,
> internal hosts) are replaced by placeholders — see [`.env.example`](.env.example). No secrets, no
> real customer data.

## Product orientation

A customer browses the catalogue and places an order through the public storefront, while authorized
staff manage stock, fulfillment, payments and the after-sales process through separate operational
roles. One application, four jobs — storefront, staff ERP, creator Studio and the Smart Troc
(trade-in) flow — on a single source of truth.

<p align="center">
  <a href="https://www.xeptionetwork.shop/"><strong>Open the live storefront →</strong></a>
</p>

<p align="center">
  <a href="https://www.xeptionetwork.shop/">
    <img src="docs/readme/xeption-home.jpg" alt="XEPTION storefront homepage" width="960" />
  </a>
</p>

## Product views

| Smart Troc | Shop catalogue |
| --- | --- |
| ![XEPTION Smart Troc](docs/readme/xeption-troc-zone.jpg) | ![XEPTION shop catalogue](docs/readme/xeption-shop.jpg) |

| Order tracking | Product detail |
| --- | --- |
| ![XEPTION order tracking](docs/readme/xeption-tracking.jpg) | ![XEPTION product detail](docs/readme/xeption-product.jpg) |

## Main capabilities

- **E-commerce storefront** — product catalogue, product pages, search and filters, order tracking, WhatsApp contact funnel
- **Inventory & operations** — product, category, brand and stock management from the staff ERP
- **Smart Troc** — guided device trade-in: evaluation, credit/cash offer, dated voucher redeemable in store on the same record
- **Local payments** — Orange Money and MTN Mobile Money flows, with CamPay integration where required
- **After-sales service** — repair and SAV ticket workflows
- **Point of sale** — operational support for in-store sales
- **Creator Studio** — catalogue import and enrichment reserved for content creators, separate from the ERP
- **Administration** — staff access, orders, products, promotions and operational dashboards
- **SEO / discoverability** — sitemap generation, static prerendering and `llms.txt`

## Architecture

```text
React 18 · TypeScript · Vite          Supabase
React Router · Tailwind         ⇄      PostgreSQL (RLS + SECURITY DEFINER RPC)
Storefront · ERP · Studio · Troc       Auth
                    ↕
        Edge Functions (Deno) — service_role, off the browser
        payments · trade-in · catalogue/AI · staff notifications
```

The browser talks to Supabase only with the publishable key, under row-level security. Everything
sensitive — payments, AI calls, writes to internal tables — goes through a Deno Edge Function on the
`service_role` side, never from the front end. Project scripts handle database migrations, catalogue
ingestion, prerendering and deployment.

**Source evidence:** [Storefront](./App.tsx) · [Operational pages](./pages/) · [Database migrations](supabase/migrations/)

### Engineering decisions

- **Security lives in the database, not the UI.** Each `SECURITY DEFINER` RPC revokes `PUBLIC`/`anon`
  first, then grants explicitly; inventory scripts (`npm run db:inventory`) flag any RPC or table left
  too open. A hidden route protects nothing — Postgres is the gate.
- **Watertight execution boundary.** The Vite front end and the Deno Edge Functions share no imports;
  logic needed on both sides exists as two files (`utils/imei.ts` vs `supabase/functions/_shared/imei.ts`),
  because mixing runtimes fails at runtime, not at compile time.
- **Introspect the real database before a migration.** The schema has history — hand-made objects,
  baselined migrations. Migrations are read-first, idempotent (`IF [NOT] EXISTS`), additive by default,
  and checksum-tracked; a frozen migration is fixed by a new one, never rewritten.
- **Business logic stays out of components.** Trade-in pricing, display names, voucher validity are
  pure functions in `utils/`, tested without React or a database; time is injected (`now = new Date()`)
  to test date boundaries without a real clock.

## Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router
- **Backend / data:** Supabase, PostgreSQL (RLS), Edge Functions (Deno)
- **Payments:** CamPay, Orange Money, MTN Mobile Money
- **Testing:** Vitest, Testing Library, Playwright
- **SEO / rendering:** static prerendering, sitemap generation, `llms.txt`
- **Utilities:** ExcelJS, QR codes, PDF generation

```
~102 000 lines TypeScript   177 SQL migrations   27 Edge Functions (Deno)
      25 pages              169 components        90 pure utils
      21 services           34 hooks             85 test files
```

## Development

### Requirements

- Node.js 18+
- npm
- a Supabase project for database-backed features (or placeholders for a plain build)

### Setup

```bash
git clone https://github.com/EagleFox31/xeption-ecommerce-erp.git
cd xeption-ecommerce-erp
npm install
cp .env.example .env      # set VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
npm run dev               # http://localhost:4173
```

### Useful commands

```bash
npm run dev               # local development
npm run build             # production build (front only)
npm run build:full        # full build + sitemap + prerendering (needs headless Chromium)
npm test                  # unit + component tests (Vitest)
npm run test:integration  # integration tests
npm run test:coverage     # coverage report
npm run db:status         # migration status
npm run db:verify         # database migration checks
npm run db:inventory      # real schema inventory + RLS/grant audit
```

## Scope and limits

**Production application**, not a reusable retail template. Payment integrations are not proof of live
merchant balances or revenue. Customer records, credentials and production configuration never belong
in this public snapshot — they stay behind Supabase policies and trusted backend functions.

## License

[MIT](LICENSE) — code published for demonstration and reuse. Third-party libraries and services remain
subject to their own licenses and terms.

---

<sub>Showcase snapshot, not synchronized with the private repository. Secrets (`.env`) and
infrastructure identifiers are excluded from version control and replaced by placeholders.</sub>
