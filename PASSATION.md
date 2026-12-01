# PASSATION — Repo vitrine `xeption-ecommerce-erp`

> Ajout seulement. Ne jamais écraser ni réordonner : chaque session ajoute une entrée en fin de fichier.

## 2026-11-30 — Préparation de l'instantané vitrine (prêt à publier)

### Statut : ⏳ push en attente — compte GitHub `EagleFox31` suspendu

Dossier **prêt à publier**, **non poussé**, **repo distant non créé** (volontaire : compte suspendu).
Emplacement : `C:\Users\lawry\Documents\Projets\xeption-showcase` (hors du repo privé).

### Ce qui est fait

- **Snapshot figé** de l'app Xeption 237 (boutique + ERP + Studio + Smart Troc), historique git **neuf** (7 commits thématiques décrivant l'architecture, **pas** l'historique privé réel).
- **Scrub complet** : URL/clé Supabase prod → placeholders (`VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`, voir `.env.example`). Tous les hôtes internes (worker staging, R2, VPS) remplacés par des placeholders `*.example.workers.dev` / `*.example.test`. **Zéro secret**, **zéro vraie donnée client** (vérifié).
- **Infra interne retirée** : docs infra (OVH/SSH), `.github` (CI appfactory), `.cursor`/`.appfactory`, `AGENTS.md`/`GEMINI.md`, `PASSATION-*` privés, catalogue/logs ops.
- **README recruteur bilingue** (FR + EN) : pitch, lien prod, chiffres clés, stack, schéma d'archi, démarrage, structure, points d'ingénierie. + `docs/ARCHITECTURE.md`. + `LICENSE` (MIT).
- **Preuves locales vertes** :
  - `npm run build` → OK (Vite, built in ~17s). `build` = `vite build` seul ; pipeline SEO complet préservé sous `build:full`.
  - `npm test` → **974/974 tests, 86/86 fichiers** (config `vitest.config.ts` ajoutée : Vitest 4 a retiré `environmentMatchGlobs`, donc jsdom global + `tests/setup.ts` pour jest-dom). Plus propre que la source réelle (15 fichiers n'y collectent pas).
- **Qualité** : `.gitignore` complet (node_modules, dist, .env, garde `.env.example`), UTF-8 propre (aucun `Ã`/`â€` en texte), commits sans aucune référence IA, auteur `EagleFox31 <EagleFox31@users.noreply.github.com>` (gmail privé non exposé).

### Plan de publication (quand le compte GitHub est rétabli)

Depuis `C:\Users\lawry\Documents\Projets\xeption-showcase` :

```powershell
# 1. Créer le repo PUBLIC et pousser (gh CLI, une fois reconnecté au compte EagleFox31)
gh repo create EagleFox31/xeption-ecommerce-erp --public --source . --remote origin --description "E-commerce + ERP + Studio créateur — React 18 / TypeScript / Supabase" --push

# 2. (Alternative sans gh) créer le repo vide sur github.com puis :
#    git remote add origin https://github.com/EagleFox31/xeption-ecommerce-erp.git
#    git push -u origin main

# 3. Vérifs post-publication
#    - About : site https://www.xeptionetwork.shop + topics (react, typescript, supabase, ecommerce, erp)
#    - Confirmer que la CI n'est PAS attendue (repo vitrine, pas de workflows)
```

### Reste à faire / vigilance

- **Avant de pousser** : refaire une passe `git log -p | Select-String 'eyJ|service_role|workers.dev/[a-z]'` au cas où, et re-vérifier qu'aucun `.env` réel n'a glissé.
- Le repo **n'a aucun workflow GitHub Actions** (volontaire) : pas de CI à surveiller, pas de facturation.
- Ne **pas** synchroniser avec le repo privé : c'est un instantané, pas un miroir. Une mise à jour = refaire un scrub + nouveau snapshot.

## 2026-12-01 — Publié

Compte GitHub rétabli. Repo **public** créé et poussé : https://github.com/EagleFox31/xeption-ecommerce-erp
- 8 commits, branche `main`, 921 fichiers. About : site https://www.xeptionetwork.shop ; topics : react, typescript, supabase, ecommerce, erp, vite.
- Re-scan secrets sur tout l'historique avant push : rien (zéro JWT/service_role/host interne, aucun `.env` traqué).
- Aucun workflow CI (volontaire). Verrou levé : plus rien en attente.

## 2026-12-01 16:01 — Polissage métadonnées + README (post-publication)

Repo déjà public et poussé (voir entrée précédente). Retouches de finition :

- **About GitHub** (appliqué en ligne via `gh repo edit`, pas de commit) :
  - description réécrite : « Plateforme web pour une boutique tech au Cameroun : boutique e-commerce, ERP staff et Studio créateur réunis dans une même app — reprise d'appareils (Smart Troc), gestion catalogue et back-office. React 18, TypeScript, Supabase (Postgres/RLS, Edge Functions). » (accent « créateur » rétabli + vrai pitch) ;
  - topics portés à 14 : ecommerce, erp, react, typescript, vite, supabase, postgresql, edge-functions, row-level-security, deno, tailwindcss, react-router, single-page-app, cameroon.
- **README** : chiffres clés vérifiés contre le repo réel (git ls-files + wc). Tout exact SAUF le nombre d'Edge Functions → corrigé **28 → 27** (FR + EN). Comptages réels : ~102 080 lignes TS/TSX, 27 fonctions déployables (hors `_shared`), 177 migrations, 85 fichiers de test.

### Verrou / à faire
- La correction README (28→27) est **en local, non commitée, non poussée** → le repo public affiche encore « 28 » tant que `git commit` + `git push origin main` ne sont pas faits (en attente du feu vert user).
- Côté **portfolio** (`jlawrynn-portfolio`, repo séparé, branche `chore/cloudflare-hosting`) : section « Featured open-source project » ajoutée au README avec lien vers xeption-ecommerce-erp — **non commitée** elle aussi. README portfolio jugé « patchwork » (statut/sécurité en double, 2 tons, email perso en clair) : réécriture au standard Xeption proposée mais pas faite.

## 2026-12-01 16:13 — README refondu façon xeption237 (hero + captures)

Découverte : il existe un **2e repo public** du même projet, `EagleFox31/xeption237`
(https://github.com/EagleFox31/xeption237), avec un README « XEPTION Network » soigné (hero centré,
badges, **vraies captures** `docs/readme/*.jpg`, anglais). Le user veut que la **vitrine**
(`xeption-ecommerce-erp`) adopte **la même présentation**.

Fait dans `xeption-showcase` (non commité) :
- **5 captures** récupérées depuis xeption237 (`raw.githubusercontent.com/.../docs/readme/*.jpg`) →
  copiées dans `docs/readme/` de la vitrine (home, product, shop, tracking, troc-zone ; JPEG ~1355×931).
- **README.md entièrement réécrit** façon xeption237 : hero `XEPTION Network` + 3 badges (dont License MIT),
  nav, bannière home cliquable (lien prod), tableau « Product views » (4 captures), « Main capabilities »,
  « Architecture » (ASCII + 4 décisions structurantes), « Stack », bloc stats ASCII, « Development »
  (clone `xeption-ecommerce-erp`, commandes **réelles** de la vitrine : build/build:full, test,
  test:integration, test:coverage, db:status/verify/inventory), « Scope and limits », « License MIT ».
  Remplace l'ancien README FR bilingue. **Anglais mono**.
- Divergences volontaires vs xeption237 (vitrine ≠ prod) : licence **MIT** (pas « proprietary/AgenStudio »),
  disclaimer **snapshot vitrine** + placeholders `.env.example`, URL de clone = `xeption-ecommerce-erp`,
  pas de section « Repository origin » (Gemini template) — faux pour l'historique git neuf de la vitrine.
- Vérifs : `grep -nE 'Ã|â€|Â'` → **0** (UTF-8 propre). Scripts annoncés tous présents dans `package.json`
  (Playwright, ExcelJS, qrcode confirmés en deps).

### Verrou / à faire (cumulé)
- **Tout est en local, non commité, non poussé** : `README.md`, `PASSATION.md`, `docs/readme/*.jpg`
  (5 nouveaux fichiers). Le repo public affiche encore l'ancien README bilingue + « 28 ». Commit+push
  en attente du feu vert user.
- Portfolio : section « Featured » toujours non commitée (voir entrée précédente).
