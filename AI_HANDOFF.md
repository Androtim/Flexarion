# Journal de Passation Inter-Agents (`AI_HANDOFF.md`)

Ce fichier est la **mémoire technique et stratégique partagée** du dépôt `Androtim/Flexarion`.  
Chaque agent IA intervenant sur ce projet (depuis n'importe quel PC ou outil) doit :
1. **Lire ce fichier en entier** au début de sa session.
2. **Ajouter une nouvelle entrée tout en haut de la section « Historique des interventions IA »** (ordre chronologique inversé : la plus récente en premier) avant de pousser sa branche ou PR.

---

## État Actuel du Projet (Instantané à la dernière mise à jour)

- **Version courante sur `main` & `develop` :** `v1.2.0` + documentation de passation multi-agents.
- **Avancement du cours :** CM1 effectué ; 0 TD effectué. **Site en ligne depuis le 2026-11-16 sur https://flexarion.alwaysdata.net** (déploiement anticipé validé par l'utilisateur).
- **Ce qui est déjà prêt et validé :**
  - Gouvernance Git pro (`main`, `develop`, PRs, Milestones M1–M4, Conventional Commits, GitHub Actions CI `.github/workflows/ci-seo.yml`).
  - Plan de communication complet (`docs/plan-communication.md`) et charte éditoriale (`docs/brand-guidelines.md`).
  - Site Astro `6.4.8` en architecture en silo (`/`, `/studio/`, `/jeux/veridia-2140/`, `/devlogs/`, `/contact/`) avec 2 devlogs, `JSON-LD` (`Organization`, `VideoGame`, `BlogPosting`, `FAQPage`, `BreadcrumbList`), `sitemap-index.xml`, `robots.txt` et `llms.txt` (GEO).
  - Direction artistique éditoriale provençale « anti-AI-slop » (papier calcaire `#F5F0E6`, `Fraunces` + `DM Sans` + `IBM Plex Mono` auto-hébergés en WOFF2, zéro requête Google Fonts).
  - Images optimisées en WebP responsifs (`640w`/`1280w` + JPEG fallback) avec `<link rel="preload">` + `fetchpriority="high"`.
  - Script `scripts/audit-seo.mjs` passant avec `0 erreur, 0 avertissement` sur les 7 pages générées.
  - Kit de lancement Instagram prêt dans `social/instagram/` (`@flexarion` principal + `@flexarion_official` redirection).
- **Ce qu'il reste à faire / Backlog actif :**
  1. **Issue `#5` (OPEN) :** Configurer et lancer les 2 comptes Instagram (`@flexarion` & `@flexarion_official`) au moment du TD1/TD2 avec les assets de `social/instagram/assets/`, puis ouvrir 1–2 relais indexables (YouTube, itch.io, LinkedIn/X).
  2. **Personnalisation humaine & équipe :** Compléter les vrais prénoms/pseudos et rôles des membres du groupe dans `src/pages/studio.astro` et `docs/plan-communication.md` (actuellement seuls `Timothée B. (Androtim)` et des emplacements `Membre 2/3/4` figurent).
  3. **Polissage éditorial français (tâche idéale pour Claude Opus 5.5) :** Relire les pages et les 2 devlogs pour y ajouter des anecdotes concrètes du groupe, affiner le style humain, et éventuellement préparer le Devlog #3 ou enrichir la partie gameplay/lore de *Veridia 2140*.
  4. **Au lancement officiel (CM2) :** Définir l'URL finale (`SITE_URL` dans `astro.config.mjs` et `public/robots.txt`), déployer sur l'hébergement retenu (Alwaysdata ou GitHub Pages), soumettre `sitemap-index.xml` dans Google Search Console, puis vérifier Lighthouse en conditions réelles.
  5. **En fin de module (TD4) :** Préparer les slides de soutenance (10–12 min) et **rédiger 100 % à la main sans IA** la synthèse réflexive finale (1–2 pages).

---

## Modèle d'Entrée Obligatoire (À copier en haut de l'historique ci-dessous)

```markdown
### [AAAA-MM-JJ HH:MM] · <Nom du Modèle / Outil> (ex: Claude Opus 5.5 via Claude Code)
- **Branche / Issue / PR :** `feat/...` · Issue `#...` · PR `#...`
- **Objectif de la session :** ...
- **Ce qui a été fait (fichiers modifiés/créés) :**
  - `chemin/du/fichier` : description concise du changement
- **Pourquoi ces choix (décisions, alternatives écartées) :**
  - ...
- **Vérifications exécutées :**
  - `npm run build` : ...
  - `npm run audit:seo` : ...
  - Autre test (navigateur, Lighthouse, CI) : ...
- **À faire / Attention pour le prochain agent :**
  - ...
```

---

## Historique des Interventions IA

### [2026-12-01 14:26] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/wikipedia-entity-signal`
- **Objectif de la session :** Citer l'article Wikipédia `https://fr.wikipedia.org/wiki/Flexarion` (publié et vérifié HTTP 200) sur le site et dans les signaux d'entité (`Organization.sameAs`, `llms.txt`) pour renforcer le SEO / Knowledge Graph.
- **Ce qui a été fait :**
  - `src/data/site.ts` : ajout de `STUDIO.wikipedia` et intégration en tête de `Organization.sameAs`.
  - `src/layouts/BaseLayout.astro`, `src/pages/studio.astro`, `src/pages/contact.astro`, `public/llms.txt` : ajout du lien vers l'article Wikipédia dans le pied de page, la page Studio, Contact/Presse et `llms.txt`.
- **Vérifications exécutées :** `npm run build`, `npm run audit:seo`, déploiement `rsync` Alwaysdata, `npm run indexnow`.

### [2026-12-01 14:12] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/seo-longtail-and-rewire-itch`
- **Objectif de la session :** Finaliser tous les livrables documentaires et de soutenance TD4 autorisés à l'IA (en laissant la synthèse réflexive 100 % humaine) à partir des données réelles Search Console du 01/12.
- **Ce qui a été fait :**
  - `docs/plan-communication.md` : mis à jour intégralement (vrais noms/rôles de l'équipe, *Veridia 2140* v0.4 + *REWIRE* v0.4 gratuits navigateur, 9 devlogs, architecture silo actuelle, résultats Search Console au 01/12, stratégie SMO/CM multi-plateformes).
  - `docs/journal-usage-ia.md` : complété avec toutes les entrées factuelles du 23/11 au 01/12 + données chiffrées réelles Search Console (25 clics, 266 impressions, CTR 9,4 %, pos. 8,3–9,5).
  - `docs/soutenance-td4.html` + `docs/soutenance-td4-script.md` : support de présentation orale autonome (10 slides aux couleurs du studio, navigation clavier, export PDF, courbe SVG Search Console) + conducteur minuté (11 min 30) réparti entre Timothée, Vladislav et Leny.
- **Vérifications exécutées :** `npm run game:check`, `npm run build`, `npm run audit:seo`, `npm run rewire:itch:build`.
- **À faire par l'utilisateur :** commiter/merger/déployer (`rsync` Alwaysdata), demander l'indexation des nouvelles URLs dans Search Console, uploader `rewire-web-v0.4.zip` sur itch.io (optionnel), rédiger à la main sans IA la synthèse réflexive (1–2 pages) et répéter la soutenance.

### [2026-12-01 13:50] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/seo-longtail-and-rewire-itch`
- **Objectif de la session :** Optimiser tout le silo SEO pour les 5 mots-clés cibles du cours (*environnement, indé, Aix-en-Provence, futuriste, écologie* et leurs combinaisons longue traîne) tout en protégeant la position 8–9 sur « flexarion », publier le **Devlog #9** pilier, corriger le titre du Devlog #8, et préparer le **kit + zip jouable REWIRE v0.4** pour itch.io / Game Jolt.
- **Décisions utilisateur :** pas de sollicitation des professeurs pour des backlinks ; Reel Ép. 2 déjà posté ; Wikipédia bloqué côté compte de l'ami (à diagnostiquer).
- **Ce qui a été fait :**
  - Silo SEO longue traîne (`src/data/site.ts`, `index.astro`, `studio.astro`, `jeux/veridia-2140.astro`, `jeux/rewire.astro`, `jouer.astro`, `jouer/rewire.astro`, `devlogs/index.astro`) : 1 page = 1 combinaison longue traîne, `keywords` dans `VideoGame`, `knowsAbout` enrichi dans `Organization`.
  - `src/content/devlogs/rewire-v0-4-volants-inertie-carte-evolutive.md` : titre raccourci à 64 car. (0 avertissement SEO).
  - `src/content/devlogs/jeux-independants-ecologie-environnement-futuriste-aix.md` (Devlog #9) : article pilier reliant les 5 mots-clés et les 2 jeux gratuits.
  - `src/pages/jouer/rewire-embed.astro`, `astro.config.mjs`, `scripts/build-rewire-itch.mjs`, `package.json`, `social/itch/rewire-README.md` : archive standalone `social/itch/rewire-web-v0.4.zip` + kit itch.io/Game Jolt.
- **Vérifications exécutées :** `npm run game:check`, `npm run build`, `npm run audit:seo` (0 erreur, 0 avertissement), `npm run rewire:itch:build`.

### [2026-11-30 09:20] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/rewire-v04-flywheels-and-ep2`
- **Objectif de la session :** Intégrer officiellement le gagnant du Vote Épisode 1 (**Option B : Volants d'inertie**) dans **REWIRE v0.4**, publier le **Devlog #8**, ouvrir le **Vote Épisode 2 en triple choix (A / B / C)** (plus facile à commenter que les propositions ouvertes) et générer les Reels Épisode 2 avec voix off ElevenLabs synchronisée.
- **Ce qui a été fait :**
  - `src/rewire/` (`content.ts`, `sim.ts`, `render.ts`, `main.ts`) + `src/components/RewireApp.astro` : passage en `v0.4`, **Volants d'inertie** actifs par défaut avec rotor animé sur Canvas 2D.
  - `src/pages/jeux/rewire.astro` + `src/pages/jouer/rewire.astro` + `src/content/devlogs/rewire-v0-4-volants-inertie-carte-evolutive.md` (Devlog #8) : résultat du vote Ép. 1 + ouverture du Vote Ép. 2 (**A : Lignes souterraines**, **B : Géothermie 24h/24**, **C : Orages magnétiques**).
  - `scripts/build-rewire-reel.mjs` + `social/rewire/episodes.json` : ajout de la scène `vote_abc` et rendu des Reels Ép. 2 (`rewire-ep02-volants-vote-abc-9x16.mp4` et `-youtube.mp4`) avec voix off ElevenLabs.
- **Vérifications exécutées :** `npm run game:check`, `npm run build` (21 pages), `npm run audit:seo` (0 erreur, 0 avertissement).

### [2026-11-27 09:36] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/rewire-v03-expanding-world`
- **Objectif de la session :** Refonte totale de **REWIRE en v0.3** : monde persistant qui **s'agrandit au fil de la progression (`7×7 → 11×11 → 15×15 → 19×19 → 23×23`)** et vraie difficulté stratégique (impossible à terminer en 1 min).
- **Ce qui a été fait :**
  - `src/rewire/content.ts` + `src/rewire/level.ts` : génération d'un monde brutaliste complet `23×23` découpé en 5 zones concentriques (`ZONES`), avec un 2e quartier non relié dès la Zone 1 et de nouvelles centrales/quartiers révélés à chaque extension.
  - `src/rewire/sim.ts` : calcul réel du flux MW par case de câble (`cableFlow` / `cableCap`, goulot à 18 MW qui sature et perd l'excédent), smog autour des centrales actives (`−40 %` solaire), dynamo manuelle avec jauge de surchauffe anti-spam, entretien des bâtiments, revenus uniquement sur l'électricité livrée, bouton d'extension débloqué après nettoyage + renaturation `≥ 75 %` + coût (`220 / 700 / 2 000 / 5 500 cr.`).
  - `src/rewire/render.ts` + `src/rewire/main.ts` + `src/components/RewireApp.astro` : caméra qui dézoome dynamiquement à chaque extension avec 1 case de brouillard autour laissant deviner la prochaine zone, goulots rouges, halo de smog, barre de chauffe dynamo et bouton d'extension de carte.
  - `scripts/rewire-check.ts` : vérifie 40 mondes `23×23`, la surchauffe dynamo, le blackout si inactif en Zone 1 et l'extension Zone 1 → Zone 2.
- **Vérifications exécutées :** `npm run game:check`, `npm run build` (20 pages), `npm run audit:seo` (0 erreur, 0 avertissement).

### [2026-11-27 09:25] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/rewire-playable-prototype` + `feat/rewire-v02-incremental-grid`
- **Objectif de la session :** Créer le prototype jouable de **REWIRE** sur `/jouer/rewire/`, puis suite au playtest utilisateur (« trop facile, fini en 1 min en spammant ») le refondre en **v0.2 : jeu incrémental (Cookie Clicker) × optimisation de réseau électrique**.
- **Ce qui a été fait :**
  - `src/rewire/` (`content.ts`, `level.ts`, `sim.ts`, `render.ts`, `main.ts`) + `src/components/RewireApp.astro` + `src/pages/jouer/rewire.astro` :
    - Bouton actif **⚡ Générer du courant** (crédits + MWh instantanés, améliorable).
    - **Coûts exponentiels** sur chaque bâtiment (empêche le spam) + reconversion des centrales brutalistes en jalons coûteux (`85 / 178 / 375 cr.`) + taxe carbone sur les centrales actives.
    - **Optimisation spatiale & surcharges** : bonus `+50 %` sur dalles solaires / couloirs de vent, `+20 %` solaire près stockage, **turbulence `-25 %`** si deux éoliennes se touchent, nouvel outil **Poste HT** (`+25 %` sources voisines + soulage les surcharges de câbles), câbles en surcharge rouges.
    - **Tech Tree à 6 améliorations incrémentales** (Alternateur manuel, Cellules pérovskites, Pales aérodynamiques, Câbles supraconducteurs, Smart Grid, Bio-mousse) + **événements réseau** (Mistral, nuages, pic de chaleur) + **progression multi-secteurs avec prestige (`+25 %`/secteur)**.
    - Modificateurs du **Vote Épisode 1** (Option A tours gravitaires / Option B volants d'inertie) testables en direct.
  - `scripts/rewire-check.ts` ajouté à `npm run game:check` : teste 90 cartes multi-secteurs, clicker, coûts croissants, tech tree, blackout et victoire 100 % verte.
- **Vérifications exécutées :** `npm run game:check`, `npm run build` (20 pages), `npm run audit:seo` (0 erreur, 0 avertissement).
- **À faire ensuite :** soumettre `/jouer/rewire/` dans Search Console ; intégrer le top commentaire gagnant de la communauté en v0.3.

### [2026-11-24 15:45] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/rewire-launch-and-reels`
- **Objectif de la session :** Lancer officiellement le deuxième jeu de Flexarion (**REWIRE**, 100 % électricité verte, brutalisme → renaturation, cartes procédurales, co-construit en Reels) sur le site et mettre en place un workflow vidéo réutilisable pour les épisodes de votes communautaires.
- **Ce qui a été fait :**
  - `scripts/build-rewire-assets.mjs` + `public/images/rewire-hero.{jpg,webp,-640.webp}` : illustration vectorielle brutaliste → réseau électrique vert.
  - `src/pages/jeux/rewire.astro` : nouvelle page `/jeux/rewire/` (schéma `VideoGame`, 3 piliers avec schémas SVG dessinés en code, encart Vote Épisode 1 Option A stockage gravitaire vs Option B volants d'inertie, FAQ).
  - `src/content/devlogs/annonce-rewire-electricite-verte.md` : Devlog #7 annonçant *REWIRE* après l'aboutissement de *Veridia 2140* v0.4.
  - `src/data/site.ts`, `src/layouts/BaseLayout.astro`, `src/pages/index.astro`, `public/llms.txt`, `social/wikipedia/article-flexarion.wikitext` : intégration de *REWIRE* dans la navigation, l'accueil, le pied de page, `llms.txt` et l'article Wikipédia.
  - Workflow vidéo Reels (`scripts/build-rewire-reel.mjs`, `social/rewire/episodes.json`, `social/rewire/README.md`, scripts npm `rewire:assets` et `rewire:reel`, `.gitignore`) : génère les Reels 9:16 depuis un JSON déclaratif, avec support voix off normalisée `-14 LUFS`, format TikTok/Instagram/VLC (`1088×1920` Main `bt709`) et `--youtube` (`1080×1920`).
- **Vérifications exécutées :** `npm run build` (19 pages), `npm run audit:seo` (0 erreur, 0 avertissement), aperçus et rendu MP4 de l'épisode 1 (`rewire-ep01-pilote-stockage-9x16.mp4`).
- **À faire ensuite :** publier le Reel #1, récupérer le vote gagnant, ajouter l'épisode 2 dans `social/rewire/episodes.json` (et démarrer le prototype jouable `/jouer/rewire/` quand l'équipe le souhaite).

### [2026-11-24 15:10] · Antigravity (Gemini 4 Neon)
- **Branche :** `feat/team-and-site-name`
- **Objectif de la session :** Rédiger l'article Wikipédia complet (Wikicode MediaWiki) pour Flexarion et *Veridia 2140*, mettre à jour l'équipe réelle et les rôles sur le site, aligner le signal de nom de site (`og:site_name`) pour Google, actualiser le dossier de presse de `/contact/` et analyser l'export Search Console du 24/11.
- **Ce qui a été fait :**
  - `social/wikipedia/article-flexarion.wikitext` (nouveau) : article Wikipédia complet (Infobox Société, résumé introductif, Historique, *Veridia 2140*, tableau des versions 0.1→0.4, aspects techniques, références `{{Lien web}}`, portails et catégories).
  - `src/pages/studio.astro` : remplacé les emplacements « Présentation à venir » par les 3 membres réels et leurs rôles (**Timothée Béghin (Androtim)** — Gestion des comptes et développement ; **Vladislav Dumont** — Conception de jeux ; **Leny Rossines** — Promotion du studio) dans une grille 3 colonnes (`.cards`).
  - `src/layouts/BaseLayout.astro` : aligné `og:site_name` sur `STUDIO.name` (`Flexarion`) pour correspondre à `WebSite.name` et `application-name` (signal Google Site Names).
  - `src/pages/contact.astro` : mis à jour l'encart Dossier de presse (qui mentionnait encore l'ancien concept city-builder payant sur PC) pour décrire le jeu réel gratuit dans le navigateur.
- **Pourquoi ces choix :**
  - Google affichait « Alwaysdata » comme nom de site sur la SERP (comportement fréquent sur sous-domaine hébergeur, aggravé par `og:site_name` différent de `WebSite.name` et un cache de `/` datant du 16/11).
  - Le lien Indeed est mis en attente (l'annonce a peut-être été supprimée par Indeed).
- **Vérifications exécutées :** `npm run build && npm run audit:seo` (0 erreur, 0 avertissement).
- **À faire ensuite :** si l'utilisateur retrouve un lien Indeed stable, ajouter un bloc « Travailler avec nous » ; demander une nouvelle indexation de `/` dans Search Console pour rafraîchir le cache du 16/11.

### [2026-11-23 14:40] · Claude Opus 5.5 via Claude Code
- **Branche :** `content/idees-sans-vote`.
- **Décision de l'utilisateur :** abandon des vidéos de vote (défi « La ville des joueurs » tous les deux jours), pas de Reddit, pas de version anglaise.
- **Fait :** le site ne promet plus de vote : section « Vos idées dans le jeu » sur `/jouer/` (commentaires itch.io, Game Jolt, TikTok, Instagram, sans calendrier), FAQ de `/jouer/` et `/jeux/veridia-2140/`, texte de fin de partie, lien « Proposer une idée » vers la page itch. Note de mise à jour en tête du devlog #4. `DEFI_ENTRIES` reste affiché (idées ajoutées) ; `DEFI_VOTE` n'est plus utilisé. Brouillon itch `02-defi…` supprimé, zip v0.4 reconstruit.
- **Pourquoi :** ne pas laisser sur le site une promesse qui ne sera pas tenue.
- **À faire ensuite :** si un commentaire propose une bonne idée, l'ajouter (entrée `DEFI_ENTRIES`, version +0.1, devlog).

### [2026-11-21 19:30] · Claude Opus 5.5 via Claude Code
- **Branche :** `feat/mode-saison`.
- **Fait :** jeu v0.4, **mode saison** (inspiré du genre « réseau qui grandit », sans reprendre de jeu existant). `generateSeason` (`src/viaducs/level.ts`) génère une carte 16×11 et 12 quartiers ; l'ordre de `greedyNetwork` (nouveaux champs `order`/`steps`) fixe l'ordre d'apparition, et chaque préfixe doit tenir dans les tuyaux de base (12 + 3/jour, `SEASON` dans `content.ts`). Les quartiers futurs sont au sol `site` (chantier, dessiné en pointillés). `newSeason`, `chooseWeekly`, `pipeBudget` dans `sim.ts` : réseau et eau conservés au jour suivant, jauge de soif (0-100) à la place de la confiance, amélioration offerte tous les 7 jours. Interface : bouton « Mode saison » (accueil + panneau), jauge « Soif », bloc « Choix de la semaine », record de saison séparé (`veridia-2140-saison-record`), `?demo=N&mode=saison`. Tests dans `scripts/viaducs-check.ts` (440 journées de saison jouables, bot 6-9 jours). Devlog #6, FAQ et nouveautés de `/jouer/`. **Correctif** `scripts/build-itch.mjs` : le script intégré était inséré avec `String.replace` sur une chaîne, qui interprète `$&`/`$'` ; le nouveau code minifié en contenait, le jeu ne démarrait plus dans le zip. Remplacement par fonction.
- **Pourquoi :** demande de l'utilisateur (mode « type Mini Metro » où la stratégie du joueur se garde) ; contenu réel et régulier pour Google.
- **À faire ensuite :** l'utilisateur publie le zip v0.4 et les posts (`social/itch/devlogs/05-mode-saison-v0-4.md`, section 5 de `social/gamejolt/README.md`) ; vidéo de vote ; défi.

### [2026-11-21 10:30] · Claude Opus 5.5 via Claude Code
- **Branche :** `feat/gamejolt-links`.
- **Fait :** page Game Jolt publiée par l'utilisateur (https://gamejolt.com/games/veridia/1120816) : ajoutée à `STUDIO.gamejolt`, au `sameAs` de l'organisation, au pied de page, à `/contact/` et à `llms.txt`. `llms.txt` décrivait encore l'ancien concept (city-builder payant) : remplacé par le jeu réel (puzzle gratuit dans le navigateur).
- **Pourquoi :** relier les profils de la marque pour Google ; une IA qui lit `llms.txt` ne doit pas décrire un jeu qui n'existe pas.
- **À faire ensuite :** mode saison (v0.4) ; vidéo de vote (audio de l'utilisateur) ; posts Reddit selon `social/reddit/README.md`.

### [2026-11-20 11:00] · Claude Opus 5.5 via Claude Code
- **Branche :** `feat/carte-du-jour` (+ `content/referencement-kit` le 19/11).
- **Fait :** jeu v0.3 : « carte du jour » (graine = hachage FNV-1a de la date, `dailySeed` dans `src/viaducs/sim.ts`, record du jour en `localStorage` `veridia-2140-carte-du-jour`), bouton « Partager mon score » (Web Share API, sinon presse-papiers), test de déterminisme dans `scripts/viaducs-check.ts`. Devlog #5, encart « Nouveautés » et FAQ sur `/jouer/`, `softwareVersion`/`dateModified` dans le schéma. Le 19/11 : devlog #4 et kit de référencement (`social/itch/devlogs/`, `social/gamejolt/`, `social/liens-et-descriptions.md`).
- **Pourquoi :** montrer à Google un site actif avec du contenu réel, et donner aux joueurs une raison de revenir et de partager le lien.
- **À faire ensuite :** remplacer le zip itch.io, publier `social/itch/devlogs/04-carte-du-jour-v0-3.md` ; vidéo de vote (audio de l'utilisateur) ; mode saison.

### [2026-11-17 16:40] · Claude Opus 5.5 via Claude Code
- **Branche / PR :** `feat/defi-vote` (#38), `content/game-page-viaducs` (#40), `feat/mentions-legales` (#42), releases #39, #41, #43.
- **Fait :**
  - `DEFI_VOTE` dans `src/data/defi.ts` : lien de la vidéo de vote en cours, utilisé par l'encart de `/jouer/` et les liens « Proposer une idée » du jeu.
  - La fiche `/jeux/veridia-2140/` et la section « Comment on joue » de l'accueil décrivent le vrai jeu (captures `public/images/jeu-*`) ; H1 de l'accueil : « Flexarion fait des jeux où chaque goutte d'eau compte. »
  - Page `/mentions-legales/` (LCEN + RGPD), liens dans le pied de page, note sous les vidéos YouTube.
- **À faire ensuite :** publier la première vidéo de vote puis renseigner `DEFI_VOTE` ; mode « saison » (réseau du joueur conservé d'un jour à l'autre, nouvelle carte qui grandit) prévu pour le 18-19/11, à valider : un second mode sur `/jouer/` ou une page à part.

### [2026-11-17 16:10] · Claude Opus 5.5 via Claude Code
- **Branche / Issue / PR :** `feat/viaducs-game`
- **Objectif de la session :** remplacer le jeu de `/jouer/` par le concept proposé par un ami du groupe (puzzle de viaducs en temps réel), en gardant l'ancien prototype comme « projet abandonné ».
- **Ce qui a été fait (fichiers modifiés/créés) :**
  - `src/viaducs/` (nouveau) : `content.ts` (réglages, améliorations, noms d'Aix, `GAME_VERSION = "0.2"` : c'est ici qu'entrent désormais les ajouts du défi), `level.ts` (génération procédurale + vérification par réseau glouton/Dijkstra), `sim.ts` (front d'eau, arbre d'écoulement, partage à parts égales plafonné à 7 m³/s par tuyau, urgences, bilan, boutique), `render.ts` (Canvas 2D), `main.ts` (saisie glisser/retirer, boucle temps réel, sauvegarde `veridia-2140-viaducs`), `demo.ts` (joueur automatique, mode `?demo=N`).
  - `src/components/ViaducsApp.astro` : HUD, carte, panneaux intro/bilan+boutique/fin, légende, journal.
  - `src/pages/jouer.astro` et `src/pages/jouer/embed.astro` : nouveau jeu, textes, schéma `VideoGame`, FAQ.
  - `src/pages/jouer/ete-2140.astro` (nouveau) : archive jouable de l'Été 1, bandeau « Projet abandonné » et raisons.
  - `src/content/devlogs/pivot-viaducs-generation-procedurale.md` + `public/images/devlog-viaducs*` : devlog #3.
  - `scripts/viaducs-check.ts` + `npm run game:check` qui lance les deux contrôles.
- **Pourquoi ces choix :** garder le titre Veridia 2140 et l'URL `/jouer/` (déjà indexée, vidéos et itch pointent dessus) ; l'Été 1 reste en ligne pour l'histoire du projet. Partage de l'eau par remplissage par niveaux + capacité des tuyaux : la distribution se complique toute seule quand les quartiers se multiplient.
- **À faire ensuite :** `npm run itch:build` puis remplacer le zip sur itch.io ; tester sur téléphone ; ajuster `TUNING`/`UPGRADES` selon les retours ; le défi « La ville des joueurs » s'applique au nouveau jeu (`src/viaducs/content.ts`).

### [2026-11-17 13:15] · Claude Opus 5.5 via Claude Code (refonte visuelle du jeu)
- **Branche :** `feat/game-visual-overhaul`
- **Objectif :** le prototype était jugé « AI slop » par l'équipe. Refonte guidée par le skill `frontend-design` (et la lecture des règles du skill tiers « taste », **non installé** car il ajoute des hooks qui exécutent du code).
- **Direction :** la carte devient un **relevé topographique** du Pays d'Aix (relief ombré calculé, courbes de niveau tous les 20 m, cotes tous les 100 m, affleurements calcaires, garrigue et cyprès). L'eau ne s'allume que dans les tronçons qui descendent : la règle du jeu se lit sur la carte.
- **Fichiers :** `src/game/render.ts` (réécrit, terrain mis en cache par taille de case), `src/game/main.ts` (dates réelles du 21 juin au 19 septembre, consigne en contexte avec repère pulsant sur le réservoir, animation de pose), `src/components/GameApp.astro` (panneau = légende de la carte avec symboles identiques à la carte, bandeau date/air/réservoir/vanne/crédits).
- **Vérifications :** build, audit SEO, `game:check` (5/5), captures desktop/mobile/vue chaleur.
- **Attention :** ne pas remplacer en masse « espace + : » dans le code TypeScript (ça touche les ternaires) ; les espaces insécables françaises vont uniquement dans les chaînes affichées.

---

### [2026-11-16 18:10] · Claude Opus 5.5 via Claude Code (prototype jouable)
- **Branche / Issue / PR :** `feat/game-prototype`
- **Objectif :** Créer un premier prototype jouable de *Veridia 2140* (prérequis du défi « La ville des joueurs » : tous les 2 jours, le commentaire le plus aimé entre dans le jeu).
- **Choix :** jeu **web** (TypeScript + canvas, sans moteur) plutôt qu'un exécutable : jouable en un clic sur mobile (public TikTok), mises à jour instantanées pour le défi, contenu sur le site (SEO) et page itch.io jouable.
- **Ce qui a été fait :**
  - `src/game/` : `map.ts` (carte 18×12 déterministe, relief), `sim.ts` (eau gravitaire répartie selon les besoins en aval, vanne, évaporation, chaleur, mycélium connexe éveillé par l'eau, santé des quartiers), `content.ts` (bâtiments et réglages, **c'est ici qu'entrent les ajouts du défi**), `render.ts` (canvas, vues Carte/Relief/Chaleur), `main.ts` (UI, souris + tactile, sauvegarde `localStorage`), `demo.ts` (joueur automatique).
  - `src/components/GameApp.astro` (UI partagée), `src/pages/jouer.astro` (page indexée + règles du défi), `src/pages/jouer/embed.astro` (version itch.io, `noindex`, hors sitemap).
  - `src/data/defi.ts` : liste des ajouts du défi (vide pour l'instant).
  - `scripts/game-check.ts` (`npm run game:check`, ajouté à la CI) : atteignabilité des 5 quartiers, défaite sans construction, victoire d'une stratégie raisonnable.
  - `scripts/build-itch.mjs` (`npm run itch:build`) : archive `social/itch/veridia-2140-web-v<version>.zip` (version lue dans `src/viaducs/content.ts`, aussi dans `VERSION.txt` et le titre), script du jeu intégré à la page pour fonctionner aussi en local (file://).
  - Mode démo pour captures/vidéos : `/jouer/?demo=45` (et `&vue=heat` ou `&vue=relief`).
- **Équilibrage vérifié :** sans rien faire, partie perdue au jour 49 ; stratégie simple : 5/5 quartiers, avec des quartiers à ~50 % pendant la canicule.
- **Vérifications :** build (11 pages), audit SEO 0 erreur, `game:check` OK, test d'interaction réel via Chrome DevTools (clics, eau, sauvegarde, vitesse) sur le site et sur l'archive itch.io servie en sous-dossier.
- **Attention :** `pkill -f "astro preview"` tue aussi le shell qui contient ce texte : utiliser `pkill -f "astro previe[w]"` dans une commande séparée.
- **Pour ajouter une idée du défi :** modifier `src/game/content.ts` (et `sim.ts`/`render.ts` si nouvelle mécanique), incrémenter `GAME_VERSION`, ajouter l'entrée dans `src/data/defi.ts`, puis `npm run game:check && npm run build && npm run audit:seo && npm run itch:build`, déployer et ré-uploader le zip sur itch.io.

---

### [2026-11-16 16:40] · Claude Opus 5.5 via Claude Code (refonte v2)
- **Branche / Issue / PR :** `design/map-first-revamp` (basée sur `feat/seo-brand-signals-and-lore`, PR #23)
- **Objectif de la session :** Refondre tout le site pour qu'il ne ressemble plus à un site généré par IA (demande de l'utilisateur).
- **Constat de départ :** recherche web (Capital & Compute, 21st.dev, etc.) : la v1 « papier calcaire + serif + étiquettes monospace + filets + `→` » correspond au style « warm editorial », désormais identifié comme un marqueur de site généré par IA.
- **Ce qui a été fait :**
  - `src/components/Panorama.astro` : **panorama SVG interactif** de Veridia (Sainte-Victoire, planète à anneau, dômes, aqueduc avec eau animée, restanques, bassin du Réaltor) avec 4 districts cliquables ; défilement horizontal sur mobile.
  - `src/components/MechanicDiagram.astro` : 3 schémas dessinés (eau gravitaire, mycélium, course du soleil sur un dôme).
  - `src/styles/global.css` : réécriture complète (palette tirée des illustrations, Bricolage Grotesque + DM Sans, coins arrondis variés, boutons pleins, plus de sur-titres/filets/flèches, `prefers-reduced-motion`).
  - Toutes les pages réécrites (accueil, studio, jeu, univers, devlogs, article, contact, 404) avec des textes plus concrets ; en-tête/pied de page refaits (crête de la Sainte-Victoire en pied de page).
  - Logo, image Open Graph et avatar Instagram regénérés en Bricolage Grotesque sur fond crépuscule (`npm run brand:build`) ; Fraunces désinstallée.
  - Pseudo Instagram secondaire corrigé : `@flexarion.official`.
  - `CLAUDE.md`, `AGENTS.md`, `docs/brand-guidelines.md` : nouvelle direction artistique documentée.
- **Vérifications :** `npm run build` (9 pages), `npm run audit:seo` (0 erreur, 0 avertissement), captures headless 1280 px et 390 px de chaque gabarit.
- **À faire / Attention :**
  - Déployer après validation visuelle de l'utilisateur (`rsync`, voir l'entrée précédente). Ne jamais supprimer `public/google5a4bf04ecd7e8477.html` (vérification Search Console).
  - Ajouter les URL YouTube/Instagram dans `STUDIO` (`sameAs`) dès que l'utilisateur les donne.
  - Vidéos YouTube/Reels générées en code : à lancer (première vidéo test « les aqueducs »).
  - Équipe : remplacer « Présentation à venir » dans `src/pages/studio.astro` quand le groupe est constitué.

---

### [2026-11-16 16:10] · Claude Opus 5.5 via Claude Code
- **Branche / Issue / PR :** `feat/seo-brand-signals-and-lore` (depuis `develop`)
- **Objectif de la session :** Mettre le site en ligne au plus tôt sur alwaysdata, maximiser le classement sur la requête « Flexarion » et remplacer le logo généré par IA par une identité vectorielle cohérente.
- **Ce qui a été fait (fichiers modifiés/créés) :**
  - **Déploiement :** le site est **en ligne sur https://flexarion.alwaysdata.net** (feu vert explicite de l'utilisateur pour déployer avant le CM2). Déploiement par `rsync` SSH (clé `~/.ssh/alwaysdata_flexarion`, compte `flexarion`, dossier `~/www/`) : `rsync -az --delete -e "ssh -i ~/.ssh/alwaysdata_flexarion" dist/ flexarion@ssh-flexarion.alwaysdata.net:www/`.
  - `public/.htaccess` : redirection HTTP→HTTPS (301), `ErrorDocument 404`, cache long sur `_astro/`, compression.
  - `src/data/site.ts` : `Organization` enrichie (`@id`, `legalName`, `alternateName`, logo PNG, `foundingLocation`, `knowsAbout`) + nouveau `buildWebSiteSchema` (nom de site « Flexarion » dans Google). Lien « Univers » ajouté à la navigation.
  - `src/layouts/BaseLayout.astro` : `WebSite` JSON-LD sur l'accueil, favicons PNG + `apple-touch-icon` + `site.webmanifest`, `og:image:width/height/alt`, prop `noindex`, image de partage par défaut `og-flexarion.jpg`, correction du lien de navigation actif (correspondance la plus longue).
  - `src/pages/jeux/veridia-2140/univers.astro` : **nouvelle page** (chronologie 2038–2140, 4 districts, 3 factions, lexique, FAQ).
  - `src/pages/404.astro` : page 404 `noindex`. `scripts/audit-seo.mjs` : pas d'exigence de canonical sur les pages `noindex`.
  - Titres/H1 : « Flexarion » en tête du `<title>` et du `<h1>` de l'accueil, du studio et des devlogs.
  - `scripts/build-brand-assets.mjs` (`npm run brand:build`) : génère logo, favicon, icônes, image Open Graph et avatar Instagram en **SVG vectoriel**, texte converti en tracés depuis Fraunces + IBM Plex Mono. Emblème : Sainte-Victoire, planète à anneau (SF), arches de l'aqueduc de Roquefavour, palette de la charte.
- **Pourquoi ces choix :**
  - `flexarion.fr` et `flexarion-studio.github.io` sont déjà occupés par d'autres groupes : le sous-domaine `flexarion.alwaysdata.net` (mot-clé exact) a été réservé immédiatement.
  - L'ancien logo/avatar (néon, dégradés) contredisait la charte calcaire ; un logo vectoriel reste net à toute taille et Google exige un logo raster pour `Organization.logo`.
  - Devlog #3 volontairement **non publié** maintenant : le garder pour le TD3 donne un signal de fraîcheur et respecte le calendrier du brief.
- **Vérifications exécutées :**
  - `npm run build` : 9 pages. `npm run audit:seo` : 0 erreur, 0 avertissement.
  - Captures Chrome headless 1280 px et 390 px (accueil, Univers) ; vérification en ligne : 200 sur toutes les pages, 404 réel, HTTP→HTTPS en 301.
  - ⚠️ `npm install` sur réseau lent avait laissé `@fontsource-variable/*` incomplets (Fraunces/DM Sans absents du build) : réinstallés. En cas de doute, vérifier `ls dist/_astro | grep fraunces`.
- **À faire / Attention pour le prochain agent :**
  - L'utilisateur doit ajouter le site dans **Google Search Console** et **Bing Webmaster Tools** (vérification par fichier HTML ou balise méta), soumettre `sitemap-index.xml` et demander l'indexation de chaque URL.
  - Créer les profils externes (Instagram avec le nouvel avatar, itch.io, YouTube…) et renseigner leurs URL dans `STUDIO` (`sameAs`) de `src/data/site.ts`.
  - Équipe : composition du groupe pas encore fixée (6 amis à répartir), ne pas inventer de noms.

---

### [2026-11-16 15:16] · Gemini 4 Hydrogen (Antigravity)
- **Branche / Issue / PR :** `docs/ai-handoff-and-agent-instructions` -> `develop` -> `main` · Issue `#19`
- **Objectif de la session :** Mettre en place une documentation de passation standardisée pour permettre à Claude (sur un autre PC) et à tout autre agent IA de reprendre le projet sans perte de contexte.
- **Ce qui a été fait :**
  - `AGENTS.md` : règles du concours, architecture en silo, charte anti-AI-slop, workflow Git/CI et protocole de mise à jour de `AI_HANDOFF.md`.
  - `CLAUDE.md` : point d'entrée natif pour Claude Code renvoyant vers `AGENTS.md` et `AI_HANDOFF.md` avec les garde-fous critiques.
  - `AI_HANDOFF.md` : création de ce journal de bord inter-agents avec instantané `v1.2.0` et historique complet des sessions précédentes.
  - `README.md` & `.github/PULL_REQUEST_TEMPLATE.md` : intégration des références vers `AGENTS.md`, `CLAUDE.md` et `AI_HANDOFF.md`.
- **Pourquoi ces choix :**
  - Séparer `docs/journal-usage-ia.md` (livrable scolaire synthétique noté sur les 9 pts de barème) de `AI_HANDOFF.md` (journal technique opérationnel destiné aux agents IA d'un PC à l'autre) évite de noyer les consignes de reprise dans un tableau académique.
  - Placer `AGENTS.md`, `CLAUDE.md` et `AI_HANDOFF.md` à la racine du repo garantit leur détection automatique par Claude Code et les autres IDE agentiques.
- **Vérifications exécutées :**
  - `npm.cmd run build && npm.cmd run audit:seo` et CI GitHub Actions après push.
- **À faire / Attention pour le prochain agent :**
  - Si tu es sur Windows avec une stratégie d'exécution PowerShell restrictive, utilise `npm.cmd` et `npx.cmd` à la place de `npm` / `npx`.
  - Vérifie l'Issue `#5` (Instagram) et n'active aucun déploiement public avant le feu vert CM2 de l'utilisateur.

---

### [2026-11-16 03:05] · Gemini 4 Hydrogen (Antigravity) — `v1.2.0`
- **Branche / Issue / PR :** `perf/lcp-webp-selfhosted-fonts` -> `develop` (`PR #17`) -> `main` (`PR #18`) · Issue `#16` (`CLOSED`)
- **Objectif de la session :** Corriger le LCP à `1.6 s` (score `0.75`) relevé lors d'un premier test Lighthouse `13.5.0` sur `http://localhost:4321/`.
- **Ce qui a été fait :**
  - `scripts/optimize-images.mjs` : compression `mozjpeg` des JPG (`veridia-hero.jpg` : `1123.6 KB -> 226.8 KB` ; `devlog-hydrology.jpg` : `1045.7 KB -> 203.7 KB`) et génération de WebP `1280w` (`~223 KB` / `~206 KB`) et `640w` (`61.0 KB` / `62.6 KB`).
  - `src/components/ResponsivePicture.astro` : composant partagé `<picture>` servant les sources WebP responsives avec `fetchpriority="high"` et `decoding="sync"` pour les images critiques.
  - `src/layouts/BaseLayout.astro`, `src/styles/global.css`, `astro.config.mjs`, `package.json` : remplacement de Google Fonts par les polices locales WOFF2 (`@fontsource-variable/fraunces`, `@fontsource-variable/dm-sans`, `@fontsource/ibm-plex-mono` latin), `inlineStylesheets: "always"`, et `<link rel="preload" as="image">` sur le hero.
  - Mise à jour de `src/pages/index.astro`, `studio.astro`, `jeux/veridia-2140.astro`, `devlogs/index.astro`, `devlogs/[id].astro` et `docs/journal-usage-ia.md`.
- **Pourquoi ces choix :**
  - Auto-héberger les WOFF2 élimine la feuille CSS externe bloquante de Google Fonts tout en renforçant la conformité **RGPD** (argument direct pour l'oral TD4).
  - Conserver les `.jpg` compressés en fallback garantit la compatibilité OpenGraph / Twitter Cards / Kit Presse.
- **Vérifications exécutées :**
  - `npm.cmd run build` (`7 page(s) built in 1.86s`) & `npm.cmd run audit:seo` (`0 erreur, 0 avertissement`).
  - Contrôle navigateur sur `astro preview` (`http://127.0.0.1:4321/`) : chargement effectif des 5 WOFF2 locaux, 0 requête Google Fonts, images servies en `.webp`, 0 erreur console/réseau.
  - CI GitHub Actions (`43789977971` sur `main`) : `success` en `11s`.

---

### [2026-11-16 02:49] · Gemini 4 Hydrogen (Antigravity) — `v1.1.0`
- **Branche / Issue / PR :** `design/editorial-anti-slop-overhaul` -> `develop` (`PR #14`) -> `main` (`PR #15`) · Issue `#13` (`CLOSED`)
- **Objectif de la session :** Éliminer tous les marqueurs visuels « fait par IA » (*AI slop web design*) et corriger l'esthétique vers un rendu éditorial naturel et distinctif.
- **Ce qui a été fait :**
  - `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/components/FaqSection.astro`, `public/images/flexarion-logo.svg`, toutes les pages `src/pages/**/*.astro`, `src/content/devlogs/*.md`, `docs/brand-guidelines.md`.
  - Remplacement du thème sombre à halos néons par une monographie éditoriale provençale (`#F5F0E6` calcaire, `#121917` encre, `#155E44` pin, `#A95A22` terre cuite).
  - Suppression des rangées de 3 cartes arrondies identiques et des *pill badges* au profit d'index archivistiques numérotés (`01`, `02`, `03`) à filets de `1px`, planches encadrées et lettrines sur les devlogs.
  - Suppression des tirets cadratins excessifs (`—`).
  - Correction d'un débordement horizontal mobile (`390px`) sur `<pre>` dans `.prose` via `min-width: 0` Flexbox et `max-width: 100%; overflow-x: auto`.
- **Pourquoi ces choix :**
  - Se démarquer radicalement des 20+ autres sites étudiants qui utiliseront des templates sombres Tailwind/IA génériques, tout en collant au thème Solarpunk méditerranéen d'Aix-en-Provence.
- **Vérifications exécutées :**
  - `npm.cmd run build` & `npm.cmd run audit:seo` (`0 erreur, 0 avertissement`).
  - Inspection navigateur desktop `1280x800` + revalidation mobile `390x844` sur `/devlogs/simulation-flux-hydriques-graphes/` (`body` `375px`, `<pre>` `335px`, zéro scroll horizontal).
  - CI GitHub Actions (`43788455533` sur `main`) : `success`.

---

### [2026-11-16 02:34] · Gemini 4 Hydrogen (Antigravity) — `v1.0.1`
- **Branche / Issue / PR :** `fix/academic-transparency-and-honest-claims` -> `develop` (`PR #11`) -> `main` (`PR #12`) · Issue `#10` (`CLOSED`)
- **Objectif de la session :** Répondre à une inquiétude éthique de l'utilisateur en évitant toute allégation commerciale trompeuse sur un futur site public indexé.
- **Ce qui a été fait :**
  - Retrait du faux prix (`19,99 €`), du statut `PreOrder` dans le JSON-LD `VideoGame` (`src/pages/jeux/veridia-2140.astro`) et du faux email `.example` (`src/data/site.ts`, `src/pages/contact.astro`).
  - Ajout de mentions académiques transparentes (concept fictif créé en BUT Informatique à l'IUT d'Aix-Marseille, aucune vente ni précommande ouverte) dans `BaseLayout.astro`, `index.astro`, `studio.astro`, `veridia-2140.astro`, `contact.astro`, `public/llms.txt`, `docs/plan-communication.md` et `social/instagram/README.md`.
  - Reformulation du Devlog #2 (`simulation-flux-hydriques-graphes.md`) en modélisation théorique / architecture cible plutôt qu'un binaire déjà livré.
- **Vérifications exécutées :**
  - `npm.cmd run build` & `npm.cmd run audit:seo` (`0 erreur, 0 avertissement`), CI GitHub Actions `43786997403` (`success`).

---

### [2026-11-16 02:19 – 02:31] · Gemini 4 Hydrogen & `image-generator` (Antigravity) — `v1.0.0`
- **Branches / Issues / PRs :** `main` + `docs/comms-plan-and-ai-log` (`PR #6`) + `design/visual-assets-and-instagram-kit` (`PR #7`) + `feat/astro-site-seo-geo` (`PR #8`) -> `develop` -> `main` (`PR #9`) · Issues `#1`, `#2`, `#3`, `#4` (`CLOSED`), Issue `#5` (`OPEN`)
- **Objectif de la session :** Poser l'ensemble des fondations techniques, stratégiques, visuelles et sociales du concours Flexarion.
- **Ce qui a été fait :**
  - Création du dépôt structuré (`README.md`, `CONTRIBUTING.md`, templates `.github/`, workflow CI `.github/workflows/ci-seo.yml`, script `scripts/audit-seo.mjs` avec correctif regex pour les apostrophes françaises).
  - Rédaction de `docs/plan-communication.md` et démarrage de `docs/journal-usage-ia.md`.
  - Choix du concept de jeu sans collision SEO sur Steam/itch.io : **Veridia 2140** (Solarpunk méditerranéen à Aix-en-Provence).
  - Génération de 4 visuels via `image-generator` (`public/images/veridia-hero.jpg`, `public/images/devlog-hydrology.jpg`, `social/instagram/assets/post-01-studio-aix.jpg`, `social/instagram/assets/flexarion-avatar.jpg`) + logo/favicon SVG (`public/favicon.svg`, `public/images/flexarion-logo.svg`).
  - Développement du site Astro (`src/pages/`, `src/layouts/BaseLayout.astro`, `src/content/devlogs/` avec 2 articles complets, `public/robots.txt`, `public/llms.txt`).
  - Rédaction du kit Instagram clé en main (`social/instagram/README.md`) avec stratégie anti-cannibalisation (`@flexarion` principal, `@flexarion_official` redirection/réservation).
- **Pourquoi ces choix :**
  - Astro choisi pour obtenir du HTML/CSS pré-rendu 100 % lisible par Googlebot sans dépendance VPS tout en restant extensible en SSR/PHP si besoin.
  - Dépôt local placé dans un sous-dossier `Flexarion/` dédié pour éviter d'envoyer les PDF du cours ou les captures d'écran personnelles sur GitHub.
