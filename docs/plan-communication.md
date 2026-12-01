# Plan de Communication Digitale — Studio Flexarion

> **Module :** Plan de communication & webmarketing à l'ère de l'IA (BUT Informatique 2e année — IUT d'Aix-Marseille)  
> **Concept imposé :** Studio **Flexarion** · Jeu vidéo indépendant · Science-fiction · Aix-en-Provence  
> **Site officiel :** [https://flexarion.alwaysdata.net](https://flexarion.alwaysdata.net) *(en ligne depuis le 16/11/2026)*  
> **Jeux jouables :** **VERIDIA 2140** *(v0.4)* & **REWIRE** *(v0.4)* — gratuits dans le navigateur, itch.io et Game Jolt

---

## 1. Identité de Marque & Positionnement

### 1.1 Le Studio : Flexarion (Aix-en-Provence)
- **Localisation :** Aix-en-Provence (IUT d'Aix-Marseille, Département Informatique).
- **Histoire :** Collectif créé en 2026 par trois étudiants en BUT Informatique passionnés par la simulation systémique, l'écologie méditerranéenne et la science-fiction optimiste (*Solarpunk*).
- **Équipe (3 pôles complémentaires) :**
  - **Timothée Béghin (`Androtim`)** — *Gestion des comptes et développement* : développement du site Astro et des moteurs de jeu (Canvas 2D / TypeScript), déploiement Alwaysdata, référencement technique (SEO/GEO) et gestion des comptes.
  - **Vladislav Dumont** — *Conception de jeux* : game design de *Veridia 2140*, concept des viaducs, génération procédurale, progression par journées et équilibrage des urgences et de *REWIRE*.
  - **Leny Rossines** — *Promotion du studio* : communication, stratégie réseaux sociaux (SMO), montage/diffusion des Reels et animation de la communauté.
- **Ton de communication :** *Solarpunk lucide, concret et chaleureux* — rigoureux sur l'ingénierie et les systèmes jouables (crédibilité BUT Info), ancré dans le paysage provençal (Sainte-Victoire, calcaire, restanques, canaux, mistral) à contre-courant des dystopies SF sombres génériques.
- **Direction artistique v2 (« carte d'abord ») :** palette tirée des illustrations du Pays d'Aix (crépuscule `#13262E`, calcaire `#EFE6D2`, craie `#FBF7EE`, eau `#1FB5A8`, soleil `#F0A43A`, tuile `#C4532F`), typographies `Bricolage Grotesque` + `DM Sans` auto-hébergées en WOFF2, panorama SVG interactif et schémas dessinés en code.

### 1.2 Catalogue des Jeux Jouables
Contrairement à un site vitrine purement conceptuel, Flexarion propose **deux jeux vidéo réellement jouables en un clic** sur ordinateur et mobile :

1. **VERIDIA 2140 (`v0.4`) — Jeu phare :**
   - **Genre :** Puzzle & stratégie en temps réel (gestion de réseau hydrique en Pays d'Aix).
   - **Concept :** Construire des viaducs et répartir l'eau en temps réel entre des quartiers de plus en plus nombreux sous la chaleur provençale. Comprend une **génération procédurale vérifiée par algorithme** (Dijkstra), une **Carte du jour** partagée (graine déterministe FNV-1a + bouton de partage de score) et un **Mode Saison** persistant.
   - **Archive transparente :** le tout premier prototype (*Été 1*) reste jouable sur `/jouer/ete-2140/` comme archive de l'évolution du studio.
2. **REWIRE (`v0.4`) — Deuxième jeu co-construit en Reels :**
   - **Genre :** Jeu incrémental & optimisation de réseau électrique 100 % vert (transition du brutalisme vers la renaturation).
   - **Concept :** Monde qui s'agrandit progressivement (`7×7` → `23×23`), goulots d'étranglement sur les câbles, smog, dynamo manuelle, arbre technologique et mécaniques votées par la communauté (ex. **Volants d'inertie**, gagnant du Vote Épisode 1).

- **Modèle économique & transparence académique :** **100 % gratuit, sans publicité, sans microtransaction**, jouable directement dans le navigateur (site officiel, itch.io, Game Jolt). Mention explicite du cadre universitaire (IUT d'Aix-Marseille) sur les pages clés et dans `/mentions-legales/` (conformité LCEN/RGPD, zéro faux prix ni précommande).

### 1.3 Énoncé de Positionnement (Formule CM1)
> **Pour** les joueurs amateurs de stratégie, de gestion et de science-fiction écologique, **Flexarion** est le studio indépendant d'Aix-en-Provence qui conçoit des jeux de simulation systémique futuristes, lumineux et immédiatement jouables dans le navigateur (*Veridia 2140*, *REWIRE*), **contrairement aux** productions SF post-apocalyptiques sombres ou aux vitrines sans prototype jouable.

---

## 2. Diagnostic Stratégique (SWOT)

| Forces (Interne) | Faiblesses (Interne) |
| :--- | :--- |
| - **2 vrais jeux jouables** en ligne (fort temps passé sur le site + partageable sur mobile/itch.io/Game Jolt)<br>- Stack Astro SSG ultra-rapide, polices WOFF2 locales, WebP responsifs, 0 erreur sur l'audit SEO automatisé<br>- **9 devlogs** techniques et narratifs publiés (signal fort de fraîcheur et d'E-E-A-T)<br>- Concept Solarpunk ancré à Aix-en-Provence + identité visuelle vectorielle sur-mesure | - Studio fictif né pendant le concours (notoriété initiale nulle)<br>- Budget publicitaire nul (zéro Paid Media)<br>- Hébergement sur sous-domaine mutualisé (`flexarion.alwaysdata.net`) nécessitant un renforcement fort des signaux de marque (`WebSite`, `og:site_name`)<br>- Équipe réduite (3 étudiants) sur un calendrier serré |
| **Opportunités (Externe)** | **Menaces (Externe)** |
| - Mot-clé *Flexarion* vierge avant le concours + longue traîne écologique/futuriste ouverte<br>- Format court vertical (Reels / TikTok / Shorts) idéal pour co-construire *REWIRE* par votes communautaires<br>- Plateformes indé à forte autorité (itch.io, Game Jolt, YouTube, GitHub) générant des backlinks légitimes<br>- Moteurs IA (GEO) valorisant `llms.txt`, FAQ structurées et Schema.org | - Forte concurrence directe des autres groupes de la promotion sur la requête exacte *« Flexarion »*<br>- Volatilité d'indexation Google sur un site récent (effet « sandbox » / concurrence simultanée)<br>- Risque de contenu générique si l'IA est utilisée sans relecture et décisions humaines |

---

## 3. Cibles & Personas

### Persona 1 — Lucas, 22 ans (« Le Stratège Systémique »)
- **Profil :** Étudiant en informatique / ingénierie en région PACA ou en France, joue à *Mini Metro*, *Timberborn*, *Factorio*, *Terra Nil*.
- **Attentes :** Tester un gameplay réel en 1 clic, comprendre les algorithmes derrière la simulation (Dijkstra, flux électriques, génération procédurale) via des **devlogs honnêtes**.
- **Canaux :** Site officiel (`/jouer/`, `/devlogs/`), itch.io, Game Jolt, YouTube, GitHub.

### Persona 2 — Clara, 27 ans (« L'Exploratrice Solarpunk »)
- **Profil :** Sensible aux récits écologiques positifs, au design méditerranéen et aux jeux indépendants accessibles.
- **Attentes :** Univers visuel reconnaissable, formats courts participatifs où elle peut voter pour la suite du jeu (*REWIRE*).
- **Canaux :** **Instagram (`@flexarion`)**, **TikTok (`@flexarion_studio`)**, YouTube Shorts.

### Persona 3 — Romain, 31 ans (« Le Curateur / Presse Indé »)
- **Profil :** Rédacteur ou créateur spécialisé jeux indépendants francophones.
- **Attentes :** Pitch clair, liens jouables immédiats, page Contact / Dossier de presse prête à l'emploi.
- **Canaux :** Site officiel (`/contact/`), X (`@FlexarionStudio`), Google Search.

---

## 4. Objectifs SMART & Résultats Constatés au 01/12/2026

| Axe | Objectif SMART | Résultat constaté (au 01/12/2026) |
| :--- | :--- | :--- |
| **SEO (Mot-clé principal)** | Atteindre la **1re page Google** (viser le Top 5 / Top 3) sur `« Flexarion »` au TD4 | **Position 8,3 à 9,5** sur les derniers jours (26–29/11), **25 clics**, **266 impressions**, **CTR 9,4 %**, **15 pages** visibles dans Search Console |
| **Technique & Qualité** | **0 erreur / 0 avertissement** sur l'audit SEO automatisé + Core Web Vitals optimisés (WebP, WOFF2 local) | **Validé** (`npm run audit:seo` : 0 erreur, 0 avertissement sur les 21+ pages générées ; tests automatiques des 2 jeux via `npm run game:check`) |
| **Contenu & E-E-A-T** | Publier les 5 pages structurelles + **≥ 2 devlogs** avant le TD3 | **Largement dépassé** : 9 devlogs complets + page Univers + 2 pages jouables + archive *Été 1* + mentions légales |
| **SMO & Netlinking** | Ouvrir ≥ 1 réseau social actif + profils relais à forte autorité pointant vers le site | **Validé** : Instagram (`@flexarion` + `@flexarion.official`), TikTok, YouTube, X, itch.io, Game Jolt et GitHub reliés en `sameAs` |

---

## 5. Stratégie SEO, Architecture en Silo & GEO

### 5.1 Architecture en Silo (Conforme CM2)
Chaque page cible une intention précise et les 5 mots-clés secondaires du cours (*environnement, indé, Aix-en-Provence, futuriste, écologie*) sans cannibaliser la requête principale **Flexarion** :

```text
Accueil (/) — Positionnement global « Flexarion » (studio jeu indé futuriste & écologie, Aix)
│
├── Silo 1 : Le Studio (/studio/)
│   └── Équipe réelle (3 étudiants IUT), ancrage Aix-en-Provence, manifeste, transparence IA
│
├── Silo 2 : Les Jeux
│   ├── Veridia 2140 (/jeux/veridia-2140/) + Univers (/jeux/veridia-2140/univers/)
│   ├── REWIRE (/jeux/rewire/)
│   └── Espace Jouer (/jouer/, /jouer/rewire/, archive /jouer/ete-2140/)
│
├── Silo 3 : Devlogs (/devlogs/) — 9 articles publiés du 16/11 au 01/12
│   ├── #1 Genèse Veridia 2140 · #2 Flux hydriques · #3 Pivot viaducs
│   ├── #4 Défi joueurs · #5 Carte du jour v0.3 · #6 Mode saison v0.4
│   └── #7 Annonce REWIRE · #8 Volants d'inertie v0.4 · #9 Article pilier écologie/futuriste/Aix
│
└── Utilitaires : Contact & Kit Presse (/contact/) · Mentions légales (/mentions-legales/)
```

### 5.2 SEO Technique, E-E-A-T & GEO
- **Technique :** site statique Astro (`sitemap-index.xml`, `robots.txt`, URLs canoniques, redirection 301 HTTP→HTTPS, compression `.htaccess`, WebP `640w`/`1280w`, `fetchpriority="high"`, polices locales RGPD, script `audit-seo.mjs` en CI GitHub Actions).
- **GEO (Generative Engine Optimization) :** fichier [`/llms.txt`](https://flexarion.alwaysdata.net/llms.txt) à la racine, balisage JSON-LD `Schema.org` (`Organization`, `WebSite`, `VideoGame`, `BlogPosting`, `FAQPage`, `BreadcrumbList`) et sections FAQ en langage naturel.
- **Netlinking 100 % White Hat :** Google Search Console + IndexNow, profils officiels cohérents (`sameAs`) sur itch.io, Game Jolt, YouTube, Instagram, TikTok, X et GitHub. Zéro échange de liens entre groupes, zéro pratique Black Hat.

---

## 6. Mix Média, SMO & Community Management (CM3)

| Catégorie | Canaux utilisés | Rôle dans l'écosystème |
| :--- | :--- | :--- |
| **Owned Media** | Site Astro (`flexarion.alwaysdata.net`), 2 jeux jouables, 9 devlogs, dépôt GitHub public | Socle SEO/GEO, démonstration concrète du savoir-faire, rétention (Carte du jour) |
| **Earned Media** | Commentaires/votes sur Reels & TikTok (*REWIRE* Ép. 1 & 2), partages de scores, pages itch.io & Game Jolt | Engagement communautaire réel, preuves sociales et backlinks naturels |
| **Paid Media** | *Non activé (budget = 0 €)* | Stratégie 100 % organique |

### Adaptation par plateforme (règle CM3 : ne pas dupliquer bêtement)
- **Instagram (`@flexarion`) + bouclier (`@flexarion.official`) :** identité visuelle, artworks, Reels courts sur l'évolution des jeux. Le compte `@flexarion.official` reste figé en redirection vers `@flexarion` pour protéger la marque sans cannibaliser l'audience.
- **TikTok (`@flexarion_studio`) & YouTube Shorts :** format vertical 9:16 rythmé avec voix off (ex. série *REWIRE* : Épisode 1 *Stockage gravitaire vs Volants d'inertie* → Épisode 2 *Intégration des volants + Vote A/B/C*).
- **YouTube :** vidéos 16:9 / Shorts structurés et indexables sur la requête *Flexarion*.
- **X (`@FlexarionStudio`) :** annonces courtes de versions, devlogs et relais presse indé.
- **itch.io (`flexarion-studio.itch.io`) & Game Jolt :** hébergement des builds web jouables + devlogs croisés pointant vers le site officiel.

### Principes de Community Management
- **Animation :** boucle courte « vidéo → vote en commentaire → intégration réelle dans le jeu → devlog & nouvelle vidéo » (prouvé avec le passage de *REWIRE* en `v0.4`).
- **Modération & voix de marque :** toute réponse publique ou gestion de situation sensible reste **100 % humaine** (l'IA aide à préparer les scripts vidéo ou les assets, jamais à répondre automatiquement à la communauté).
