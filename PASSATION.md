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
