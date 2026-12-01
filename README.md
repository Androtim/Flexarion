# Flexarion — Studio de jeux vidéo indépendants écologiques et futuristes (Aix-en-Provence)

[![SEO & Build CI](https://github.com/Androtim/Flexarion/actions/workflows/ci-seo.yml/badge.svg)](https://github.com/Androtim/Flexarion/actions/workflows/ci-seo.yml)

> **Studio de jeux vidéo indé · Écologie, Environnement & Science-Fiction futuriste · Aix-en-Provence**  
> Projet réalisé par **Timothée Béghin, Vladislav Dumont et Leny Rossines** (BUT Informatique — IUT d'Aix-Marseille).

**Site officiel : [flexarion.alwaysdata.net](https://flexarion.alwaysdata.net)** · [Jouer à Veridia 2140](https://flexarion.alwaysdata.net/jouer/) · [Jouer à REWIRE](https://flexarion.alwaysdata.net/jouer/rewire/) · [Instagram](https://www.instagram.com/flexarion/) · [TikTok](https://www.tiktok.com/@flexarion_studio) · [YouTube](https://www.youtube.com/channel/UCBPnOAYTH0rcCcjEtnBVk-Q) · [X](https://x.com/FlexarionStudio) · [itch.io](https://flexarion-studio.itch.io/) · [Game Jolt](https://gamejolt.com/games/veridia/1120816)

---

## Le Studio & Nos Deux Jeux Indépendants Écologiques

- **Studio :** **Flexarion** (Aix-en-Provence, France) — jeux vidéo indépendants futuristes centrés sur **l'écologie** et **l'environnement**.
- **Jeu #1 — [Veridia 2140](https://flexarion.alwaysdata.net/jeux/veridia-2140/) (v0.4) :** jeu futuriste gratuit situé à **Aix-en-Provence** en 2140 (viaducs, partage de l'eau, carte du jour et mode saison).
- **Jeu #2 — [REWIRE](https://flexarion.alwaysdata.net/jeux/rewire/) (v0.4) :** jeu indépendant écologique et futuriste 100 % centré sur **l'électricité verte** (carte évolutive 7×7 → 23×23, goulots de câbles, volants d'inertie élus par la communauté et renaturation du béton brutaliste).
- **Équipe :** Timothée Béghin (gestion des comptes & développement), Vladislav Dumont (conception de jeux), Leny Rossines (promotion du studio).

---

## Architecture Technique & SEO/GEO

Le site est conçu avec **Astro** en architecture modulaire prête pour la production :
- **Performance maximale (Core Web Vitals)** : génération de HTML/CSS pur sans JavaScript bloquant inutile, compatible tout hébergement (**GitHub Pages**, **Alwaysdata**, **Hostinger**, serveur Apache/Nginx ou PHP).
- **Architecture en silo stricte** :
  - `/` — Accueil & positionnement global **Flexarion**
  - `/studio/` — Silo Studio (histoire, équipe d'Aix-en-Provence, manifeste Solarpunk, transparence IA)
  - `/jeux/veridia-2140/` — Silo Jeu Phare (univers, mécaniques hydriques/mycéliennes, modèle économique, galerie, FAQ)
  - `/devlogs/` — Silo Journal de développement (`#1 Genèse Solarpunk` & `#2 Simulation de flux par graphes`)
  - `/contact/` — Page Contact, Dossier Presse & réseaux officiels
- **GEO (Generative Engine Optimization)** : données structurées **JSON-LD Schema.org** (`Organization`, `VideoGame`, `BlogPosting`, `FAQPage`, `BreadcrumbList`), sections Q/R claires et fichier `/llms.txt`.

---

## Structure du Dépôt

```text
Flexarion/
├── AGENTS.md                 # Règles projet & protocole obligatoire pour agents IA
├── CLAUDE.md                 # Point d'entrée natif pour Claude / Claude Code
├── AI_HANDOFF.md             # Journal de passation inter-agents (quoi, pourquoi, suite)
├── .github/                  # Templates d'Issues/PR & workflow CI SEO automatisé
├── docs/
│   ├── plan-communication.md # SWOT, Personas, SMART, Positionnement, Silo, SMO
│   └── journal-usage-ia.md   # Journal factuel des outils & prompts IA utilisés
├── public/
│   ├── images/               # Logo SVG, Key Art Veridia 2140, concepts Devlogs
│   ├── llms.txt              # Index structuré pour moteurs IA (GEO)
│   └── robots.txt            # Directives d'indexation moteurs de recherche
├── scripts/
│   └── audit-seo.mjs         # Audit SEO technique post-build automatisé
├── social/
│   └── instagram/            # Kit complet prêt à poster (bios, calendrier, assets)
└── src/
    ├── content/devlogs/      # Articles de devlog en Markdown typé
    ├── layouts/              # Layout SEO centralisé (Meta, OpenGraph, JSON-LD)
    ├── components/           # Composants UI réutilisables (Header, Footer, FAQ)
    └── pages/                # Pages du site organisées en silos
```

---

## Démarrage Local

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement local
npm run dev

# 3. Compiler le site de production et lancer l'audit SEO automatisé
npm run build
npm run audit:seo
```

---

## Règle de Publication du Concours

Conformément au règlement du concours SEO inter-groupes (CM2), **le dépôt sert d'environnement de collaboration technique**, tandis que la **mise en ligne publique sur l'hébergement final et la soumission Google Search Console** sont déclenchées à la date officielle définie en CM2 afin de respecter l'équité entre groupes.
