# Architecture — Xeption

Document de référence sur la structure technique du projet. Il complète le [README](../README.md).

## 1. Vue d'ensemble

Application mono-dépôt à trois surfaces utilisateur servies par une même base React, et un backend Supabase mutualisé.

```
Navigateur (SPA React 18 + React Router)
│
├─ Boutique publique   /              catalogue, fiches produit, recherche
├─ ERP staff           /admin         commandes, caisse, paiements, notifications
├─ Studio créateur     /studio        import & enrichissement catalogue
└─ Smart Troc          /troc          évaluation reprise, bons d'achat
                       │
                       │  @supabase/supabase-js — clé publishable, RLS appliquée
                       ▼
            Supabase (Postgres + Auth + Edge Functions Deno)
```

## 2. Frontière front / back

| Côté | Exécution | Secrets | Exemple |
|------|-----------|---------|---------|
| Front (navigateur) | Vite / React | **Clé publishable uniquement** | `utils/imei.ts` |
| Edge Functions | Deno (Supabase) | `service_role`, clés IA/paiement | `supabase/functions/_shared/imei.ts` |

Règle stricte : **aucun import depuis `utils/` dans `supabase/functions/`** et inversement. La logique partagée est dupliquée volontairement en deux helpers (un pour chaque runtime) pour garder les frontières étanches et éviter qu'une clé serveur ne parte dans le bundle navigateur.

## 3. Direction des dépendances (front)

```
utils → services → hooks → composants → pages
```

Flux unidirectionnel, pas de dépendance circulaire. Une circularité est traitée comme une mauvaise frontière de responsabilité : on extrait le code partagé dans un module neutre.

- `utils/` — logique métier pure, testable, sans effet de bord (pricing troc, affichage produit, validation IMEI…).
- `services/` — accès aux données et intégrations (client Supabase, paiements).
- `hooks/` — état et effets réutilisables.
- `components/` / `pages/` — présentation.

## 4. Base de données

- **Migrations versionnées** dans `supabase/migrations/` (177 fichiers), appliquées via un runner maison qui tient un suivi par checksum (`schema_migrations`).
- **RLS systématique** sur les tables exposées ; les tables internes ne sont accessibles qu'au `service_role` (via Edge Functions).
- **RPC `SECURITY DEFINER`** : chaque fonction révoque les droits implicites (`REVOKE ALL … FROM PUBLIC, anon`) puis accorde explicitement le minimum nécessaire.
- **Garde-fous outillés** : `npm run db:inventory` compare la base réelle aux migrations et signale toute RPC/table laissée trop ouverte ; `npm run db:introspect` inspecte le schéma réel avant toute nouvelle migration.

## 5. Edge Functions (sélection)

| Domaine | Fonctions |
|---------|-----------|
| Paiements | `create-payment`, `create-order-payment`, `payment-webhook`, `get-payment-status` |
| Smart Troc | `evaluate-device`, `save-trade-in`, `troc-voucher-lookup`, `upsert-troc-intake` |
| Catalogue & IA | `product-catalog`, `ai-product-details`, `ai-chat`, `check-imei` |
| Certificats | `generate-certificate`, `generate-imei-certificate` |
| Notifications staff | `notify-staff`, `notify-staff-action`, `telegram-bot-entry`, `whatsapp-cash-webhook` |
| Veille prix | `market-price-intel`, `snapshot-market-prices`, `get-market-trend` |

## 6. Tests

- **Vitest** : logique métier en environnement Node, composants React (`.test.tsx`) en jsdom (voir `vitest.config.ts`).
- **Scénarios BDD** : fichiers `tests/features/*.feature.test.ts` décrivant les parcours en Given/When/Then.
- Les dépendances temporelles sont injectées pour tester les frontières de dates sans horloge réelle.

## 7. SEO & performance

- Prérendu statique des routes de contenu (pipeline `build:full`).
- Sitemap généré au build, `llms.txt` émis par un plugin Vite.
- Site final servi en statique par un Worker Cloudflare.
