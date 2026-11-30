# Xeption — E-commerce + ERP + Studio créateur

> Plateforme web complète pour une boutique tech au Cameroun : boutique grand public, ERP interne pour le staff, Studio pour les créateurs de contenu, et un module de reprise d'appareils (« troc »). React 18 + TypeScript côté front, Supabase (Postgres, Auth, Edge Functions) côté back.

**Site en production :** https://www.xeptionetwork.shop

🇫🇷 Version française ci-dessous · 🇬🇧 [English version](#-english)

---

## 🇫🇷 Présentation

Xeption est une application e-commerce **mono-dépôt** qui couvre toute la chaîne de valeur d'une boutique moderne, du catalogue public jusqu'aux opérations internes :

- **Boutique publique** — catalogue, fiches produit, recherche/filtres, SEO soigné (prérendu statique), tunnel de contact WhatsApp.
- **ERP staff** (`/admin`) — gestion des commandes, du catalogue, de la caisse, des paiements et des notifications internes (Telegram / WhatsApp).
- **Studio créateur** (`/studio`) — outils d'import et d'enrichissement de catalogue réservés aux créateurs de contenu.
- **Smart Troc** (`/troc`) — évaluation d'un appareil repris, offre de reprise (crédit/cash), génération de bon d'achat et parcours de rachat en boutique.

Le dépôt met l'accent sur une **architecture propre** (séparation des responsabilités, logique métier testable et isolée de l'UI), une **sécurité base de données stricte** (RLS Postgres, RPC à privilèges explicites) et une **vraie couverture de tests**.

> Ce dépôt est un **instantané vitrine** figé du produit, destiné à présenter l'architecture et le savoir-faire. Les identifiants d'infrastructure (URL de projet, clés, hôtes) ont été remplacés par des espaces réservés : voir [`.env.example`](.env.example).

### Chiffres clés

| | |
|---|---|
| Lignes de TypeScript / TSX | ~102 000 |
| Edge Functions Supabase (Deno) | 28 |
| Migrations SQL versionnées | 177 |
| Fichiers de tests (Vitest) | 85 |
| Domaines fonctionnels | Boutique · ERP · Studio · Troc |

## Stack technique

- **Front** : React 18, TypeScript, Vite, React Router, Tailwind CSS
- **Back** : Supabase — Postgres (RLS + RPC `SECURITY DEFINER`), Auth, Edge Functions (Deno/TypeScript)
- **Tests** : Vitest (unitaires + composants React via Testing Library) ; scénarios BDD `*.feature.test.ts`
- **SEO / perf** : prérendu statique des routes de contenu, sitemap généré, `llms.txt`
- **Hébergement** : site statique servi par un Worker Cloudflare (voir [`wrangler.jsonc`](wrangler.jsonc))

## Architecture

```
┌──────────────────────────── Navigateur ────────────────────────────┐
│  Boutique (/)      ERP staff (/admin)    Studio (/studio)   Troc     │
│  React 18 + TypeScript + React Router + Tailwind                     │
└──────────────┬──────────────────────────────────────────────────────┘
               │  @supabase/supabase-js (clé publishable, RLS appliquée)
               ▼
┌──────────────────────────── Supabase ───────────────────────────────┐
│  Auth            Postgres (RLS + RPC SECURITY DEFINER)               │
│                                                                      │
│  Edge Functions (Deno) — service_role, hors navigateur :            │
│   · paiements (create-payment, payment-webhook, get-payment-status) │
│   · troc (evaluate-device, save-trade-in, troc-voucher-lookup)      │
│   · catalogue & IA (product-catalog, ai-product-details, check-imei)│
│   · notifications staff (notify-staff, telegram-bot-entry, …)       │
└──────────────────────────────────────────────────────────────────────┘
```

**Principes appliqués :**
- Logique réutilisable dans `utils/` et `services/`, jamais inline dans une page.
- Imports unidirectionnels : `utils → services → hooks → composants → pages` (pas de dépendance circulaire).
- **Frontière d'exécution étanche** entre le front Vite (`utils/imei.ts`) et les Edge Functions Deno (`supabase/functions/_shared/imei.ts`) — aucun import croisé.
- **Clés serveur jamais exposées** : tout appel IA/paiement sensible passe par une Edge Function ; le navigateur ne reçoit que la clé publishable Supabase.

## Démarrage

```bash
# 1. Dépendances
npm install

# 2. Variables d'environnement
cp .env.example .env     # puis renseigner VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY

# 3. Développement
npm run dev              # http://localhost:4173

# 4. Build de production (front)
npm run build

# 5. Tests
npm test
```

> `npm run build:full` ajoute le pipeline SEO complet (sitemap + prérendu + IndexNow) ; il nécessite un Chromium headless et un accès réseau, inutile pour un simple build local.

## Structure du dépôt

| Dossier | Rôle |
|---|---|
| `components/` | Composants React (boutique, `admin/`, `studio/`, `troc/`, `mobile/`) |
| `pages/` | Pages routées (boutique, ERP, Studio, pages légales, SAV…) |
| `services/` | Clients et accès aux données (Supabase, paiements…) |
| `utils/` | Logique métier pure et testable (pricing troc, affichage produit, IMEI…) |
| `hooks/` | Hooks React (état et effets réutilisables) |
| `supabase/functions/` | Edge Functions Deno (serverless, `service_role`) |
| `supabase/migrations/` | Schéma SQL versionné (RLS, RPC, triggers, cron) |
| `tests/` | Tests Vitest (unitaires, composants, scénarios `*.feature.test.ts`) |
| `scripts/` | Outillage Node (migrations, introspection DB, enrichissement catalogue) |
| `content/` | Contenu SEO (routes, `llms.txt`) |

## Points saillants d'ingénierie

- **Sécurité DB first** — chaque RPC `SECURITY DEFINER` révoque `PUBLIC`/`anon` puis accorde explicitement les droits ; tables internes réservées au `service_role`. Des scripts d'inventaire (`npm run db:inventory`) détectent toute RPC ou table laissée trop ouverte.
- **Migrations disciplinées** — introspection de la base réelle avant écriture, migrations idempotentes (`IF [NOT] EXISTS`), additives par défaut, suivi par checksum.
- **Testabilité** — dépendances injectées (ex. `now = new Date()` en paramètre) pour tester les frontières de dates/semaines sans horloge réelle.
- **Robustesse UX** — `ErrorBoundary` autour du contenu, notifications utilisateur centralisées (`utils/notify.ts`), normalisation des données catalogue (orthographe Samsung, noms d'affichage, descriptions faibles).

## Licence

[MIT](LICENSE) — code publié à des fins de démonstration et de réutilisation.

---

## 🇬🇧 English

Xeption is a **single-repository** e-commerce application covering the full value chain of a modern tech shop in Cameroon, from the public catalogue to internal operations:

- **Public storefront** — catalogue, product pages, search/filters, careful SEO (static prerendering), WhatsApp contact funnel.
- **Staff ERP** (`/admin`) — orders, catalogue, cash register, payments and internal notifications (Telegram / WhatsApp).
- **Creator Studio** (`/studio`) — catalogue import and enrichment tools for content creators.
- **Smart Troc** (`/troc`) — trade-in device valuation, buy-back offer (credit/cash), voucher generation and in-store upgrade flow.

The repository emphasises **clean architecture** (separation of concerns, business logic testable and isolated from the UI), **strict database security** (Postgres RLS, RPCs with explicit privileges) and **real test coverage**.

> This repository is a frozen **showcase snapshot** meant to present the architecture and craft. Infrastructure identifiers (project URL, keys, hosts) have been replaced with placeholders — see [`.env.example`](.env.example).

### Key figures

| | |
|---|---|
| Lines of TypeScript / TSX | ~102,000 |
| Supabase Edge Functions (Deno) | 28 |
| Versioned SQL migrations | 177 |
| Test files (Vitest) | 85 |
| Functional domains | Storefront · ERP · Studio · Trade-in |

### Tech stack

- **Frontend**: React 18, TypeScript, Vite, React Router, Tailwind CSS
- **Backend**: Supabase — Postgres (RLS + `SECURITY DEFINER` RPCs), Auth, Edge Functions (Deno/TypeScript)
- **Testing**: Vitest (unit + React component tests via Testing Library); BDD-style `*.feature.test.ts`
- **SEO / perf**: static prerendering of content routes, generated sitemap, `llms.txt`
- **Hosting**: static site served by a Cloudflare Worker

### Getting started

```bash
npm install
cp .env.example .env     # fill in VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY
npm run dev              # http://localhost:4173
npm run build            # production build (frontend)
npm test                 # run the test suite
```

### Engineering highlights

- **Database-first security** — every `SECURITY DEFINER` RPC revokes `PUBLIC`/`anon` then grants privileges explicitly; internal tables are `service_role`-only. Inventory scripts (`npm run db:inventory`) flag any RPC or table left too open.
- **Disciplined migrations** — introspect the real database before writing, idempotent (`IF [NOT] EXISTS`), additive by default, checksum-tracked.
- **Testability** — injected dependencies (e.g. `now = new Date()` as a parameter) to test date/week boundaries without a real clock.
- **Watertight execution boundaries** — no cross-imports between the Vite frontend and the Deno Edge Functions; server keys never reach the browser.

### License

[MIT](LICENSE) — published for demonstration and reuse.
