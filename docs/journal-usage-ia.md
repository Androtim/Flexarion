# Journal d'Usage de l'IA — Studio Flexarion

> **Conformité Règle Spéciale (Brief §6) :**  
> Ce document est un **journal factuel** recensant les outils, modèles, prompts clés et apports/corrections humaines tout au long du projet.  
> ⚠️ **Rappel impératif :** La *synthèse réflexive finale (1 à 2 pages)* à rendre pour le TD4 doit être **intégralement rédigée à la main par les étudiants sans aucune IA générative**.

---

## 1. Tableau de Suivi Chronologique

| Date | Phase / Tâche | Modèle / Outil IA utilisé | Prompt / Intention résumée | Vérification & Apport humain (Esprit critique) |
| :--- | :--- | :--- | :--- | :--- |
| 2026-11-16 | Analyse du brief & stratégie multi-modèles | **Gemini 4 Hydrogen** (Antigravity) + Recherche Web | Analyser les 3 CM, le brief étudiant et la discussion technique (Nuxt vs statique, domaine neuf vs sous-domaine). | Décision humaine de refuser l'achat d'un nom de domaine neuf (pénalité d'indexation §3.2) et choix d'Astro SSG plutôt qu'une SPA pure. |
| 2026-11-16 | Choix du concept de jeu & anti-collision SEO | **Gemini 4 Hydrogen** + Vérification SERP | Générer 3 propositions de jeux SF hors exemple du prof et vérifier l'absence de titres concurrents sur Steam/itch.io. | Sélection du concept **VERIDIA 2140** (Solarpunk méditerranéen à Aix-en-Provence) pour maximiser l'originalité E-E-A-T et l'ancrage local. |
| 2026-11-16 | Gouvernance Git & CI SEO automatisée | **Gemini 4 Hydrogen** | Mettre en place un repo pro (`main`/`develop`/PRs, Conventional Commits, Issues, script `audit-seo.mjs` en CI). | Validation du périmètre : exclusion des PDF de cours et captures privées hors du dépôt public. |
| 2026-11-16 | Identité visuelle & Concept Arts | Sous-agent `image-generator` + SVG | Générer 4 visuels Solarpunk sans texte parasite (key art Sainte-Victoire 2140, schéma hydrique isométrique, terrasse studio Aix, avatar Instagram). | Contrôle visuel humain de chaque image (cohérence palette, absence d'artefacts texte, cadrage rond pour l'avatar). |
| 2026-11-16 | Architecture Site Astro, SEO/GEO & Devlogs #1–#2 | **Gemini 4 Hydrogen** | Construire les 5 pages en silo, JSON-LD `Schema.org`, `llms.txt`, `sitemap` et les 2 premiers devlogs techniques. | Relecture et orientation éditoriale par le groupe. |
| 2026-11-16 | Kit Instagram (`@flexarion` & `@flexarion.official`) | **Gemini 4 Hydrogen** | Rédiger les bios (≤150 car.), stratégie anti-cannibalisation et calendrier des premiers posts. | Publication et adaptation humaine des légendes en temps réel. |
| 2026-11-16 | Correctif éthique & transparence académique | **Gemini 4 Hydrogen** (sur alerte critique de l'étudiant) | Supprimer le faux prix/précommande JSON-LD et ajouter un disclaimer académique IUT d'Aix-Marseille explicite sans casser le storytelling. | **Esprit critique humain :** l'étudiant a détecté le risque de tromperie commerciale sur un site public indexé. |
| 2026-11-16 | Refonte éditoriale anti-AI-slop (v1) | **Gemini 4 Hydrogen** + Recherche Web | Identifier les marqueurs visuels typiques des sites générés par IA (dark mode néon, pill badges, cartes identiques) et passer à une charte calcaire. | Vérification visuelle sur navigateur local. |
| 2026-11-16 | Optimisation LCP & RGPD suite à Lighthouse | **Gemini 4 Hydrogen** (d'après audit Lighthouse 13.5 fourni par l'étudiant : LCP 1,6s) | Compression WebP responsive (`sharp` : 1,15 Mo → 61 Ko WebP 640w), `fetchpriority="high"` + preload, polices WOFF2 auto-hébergées (`@fontsource`). | Suppression du CSS bloquant Google Fonts (bonus RGPD) et gain majeur sur le poids de la page d'accueil. |
| 2026-11-16 | Hébergement anticipé, signaux de marque SEO, logo vectoriel | **Claude Opus 5.5** (Claude Code) | Réserver `flexarion.alwaysdata.net` tôt, déployer, renforcer `WebSite`/`Organization`, créer la page Univers et redessiner le logo en SVG. | Choix humain de déployer tôt pour gagner des jours d'indexation. Détection d'une installation npm incomplète et d'erreurs de style sur l'ancien logo IA. |
| 2026-11-16 | Refonte visuelle v2 « carte d'abord » | **Claude Opus 5.5** (Claude Code) + Recherche Web | Constater que le style « warm editorial » (crème + serif + étiquettes monospace) était devenu lui-même un marqueur IA, et refondre autour d'un panorama SVG interactif. | **Esprit critique :** remettre en cause une première refonte IA pour adopter une identité centrée sur le jeu, validée visuellement par le groupe. |
| 2026-11-16 | Prototype jouable « Été 1 » (web) | **Claude Opus 5.5** (Claude Code) | Coder un prototype web de *Veridia 2140* (eau gravitaire, chaleur, mycélium), script d'équilibrage automatique et archive itch.io. | Choix humain de rendre le jeu réellement jouable en 1 clic sur mobile. 4 défauts d'équilibrage corrigés via tests automatisés avant publication. |
| 2026-11-17 | Pivot « les viaducs » (`v0.2`) + Devlog #3 + Mentions légales | **Claude Opus 5.5** (Claude Code) | À partir de l'idée de Vladislav (puzzle de viaducs temps réel en Pays d'Aix, génération procédurale, améliorations, urgences), coder le jeu, archiver *Été 1* et ajouter `/mentions-legales/`. | Choix humains : garder *Été 1* en archive « projet abandonné » ; eau en temps réel ; vérification automatique de 480 cartes par Dijkstra. |
| 2026-11-20 | Mise à jour `v0.3` « Carte du jour » & Devlogs #4–#5 | **Claude Opus 5.5** (Claude Code) | Ajouter une carte quotidienne commune (graine déterministe FNV-1a) et le partage de score pour inciter les joueurs à revenir et partager. | **Esprit critique :** refus du contenu artificiel ; réécriture d'une phrase de devlog générée par l'IA qui inventait de faux retours joueurs. |
| 2026-11-21 | Mode saison (`v0.4`), Devlog #6, intégration Game Jolt | **Claude Opus 5.5** (Claude Code) | Concevoir un mode où le réseau persiste d'un jour à l'autre (idée du groupe), ajouter Game Jolt au `sameAs` et mettre à jour `llms.txt`. | Équilibrage ajusté après playtests humains. **Garde-fou éthique :** rejet de toute idée visant à nuire aux concurrents (contraire aux règles du concours). |
| 2026-11-23 | Retrait des promesses de vote sur *Veridia 2140* | **Claude Opus 5.5** (Claude Code) | Aligner le site sur la décision humaine d'abandonner le rythme de vidéos tous les 2 jours sur *Veridia 2140* (section « Vos idées dans le jeu » sans calendrier promis). | Décision éditoriale humaine : ne jamais laisser sur le site une promesse non tenue. |
| 2026-11-24 | Équipe réelle, `og:site_name`, dossier presse & Wikipédia | **Antigravity (Gemini 4 Neon)** | Remplacer les placeholders d'équipe par les 3 membres réels, aligner `og:site_name` sur `Flexarion` (Google affichait « Alwaysdata »), mettre à jour `/contact/` et préparer un brouillon Wikicode. | Décision humaine de mettre en attente Indeed (annonce instable) et de vérifier la recevabilité Wikipédia (finalement bloqué côté compte, non forcé). |
| 2026-11-24 | Lancement du 2e jeu **REWIRE** + pipeline vidéo Reels | **Antigravity (Gemini 4 Neon)** + **ElevenLabs** (voix off) | Créer `/jeux/rewire/`, Devlog #7, assets vectoriels et script `build-rewire-reel.mjs` générant des Reels 9:16 depuis un JSON déclaratif. | Stratégie humaine : relancer l'engagement TikTok/Instagram avec un format court de vote communautaire (Option A stockage gravitaire vs Option B volants d'inertie). |
| 2026-11-27 | Prototype jouable **REWIRE** (`v0.1` → `v0.2` → `v0.3`) | **Antigravity (Gemini 4 Neon)** | Coder `/jouer/rewire/`, puis suite aux playtests humains (« trop facile, fini en 1 min »), refondre en jeu incrémental + carte évolutive `7×7 → 23×23` avec goulots de câbles et surchauffe dynamo. | **Apport humain décisif :** les playtests du groupe ont identifié le manque de défi et guidé les deux refontes successives (`v0.2` et `v0.3`). |
| 2026-11-30 | **REWIRE `v0.4`** (Volants d'inertie), Devlog #8 & Reel Ép. 2 | **Antigravity (Gemini 4 Neon)** + **ElevenLabs** | Intégrer le gagnant du Vote Épisode 1 (Volants d'inertie), ouvrir le Vote Épisode 2 en triple choix A/B/C et générer les Reels Ép. 2. | Choix humain de passer à un vote A/B/C (moins de friction pour commenter qu'une question ouverte) et publication manuelle du Reel sur les réseaux. |
| 2026-12-01 | SEO longue traîne (5 mots-clés), Devlog #9 & kit itch REWIRE | **Antigravity (Gemini 4 Neon)** | Optimiser chaque page sur une combinaison des 5 mots-clés (*environnement, indé, Aix-en-Provence, futuriste, écologie*) sans casser le classement sur `flexarion`, publier le Devlog #9 pilier et packager `rewire-web-v0.4.zip`. | Décision humaine de ne pas solliciter les enseignants pour des backlinks artificiels. Vérification `audit:seo` (0 erreur, 0 avertissement). |
| 2026-12-01 | Wikipédia/Fandom & kit Google Business Profile | **Antigravity (Gemini 4 Neon)** | Régénérer l'article Wikipédia après altération par un autre groupe, proposer l'alternative Fandom suite au blocage « projet fictif » sur Wikipédia, et préparer la fiche Google Business Profile (ouverture 5 décembre, Aix-en-Provence). | **Esprit critique & conformité :** prise en compte des règles d'admissibilité Wikipédia et d'alerte sur la vérification Google Business Profile avant toute soumission. |
| 2026-12-01 | Alignement H1/chapôs & SEO du dépôt GitHub (`PR #82–#83`) | **Antigravity (Gemini 4 Neon)** | Suite aux recherches SERP manuelles de l'étudiant sur les combinaisons des 5 mots-clés, renforcer les `<h1>`, chapôs d'ouverture, `README.md`, description et topics GitHub, puis déployer + ping IndexNow. | **Contrôle terrain humain :** l'étudiant a testé les requêtes longue traîne sur Google, constaté l'absence du site malgré le quota Search Console atteint, et priorisé les signaux on-page + GitHub. |
| 2026-12-01 | Correctif contraste boutons, liens YouTube & responsive CSS (`PR #84–#89`) | **Antigravity (Gemini 4 Neon)** | Corriger un bug de spécificité CSS (`.block-dusk a` masquant le texte des boutons `.btn-sun`), convertir les mentions YouTube en vrais liens externes crawlables (`YouTubeLite`, devlogs, `/jouer/rewire/`), et renforcer le responsive mobile/tablette (dont mise à l'échelle du canvas REWIRE + recalibrage des clics). | **QA visuelle et SEO humaine :** l'étudiant a repéré visuellement les boutons illisibles (invisibles pour `audit:seo`), exigé de vrais liens externes YouTube et demandé une passe responsive complète sur tous les supports. |
| 2026-12-01 | Alignement final des livrables TD4 | **Antigravity (Gemini 4 Neon)** | Mettre à jour `plan-communication.md`, compléter ce journal factuel et structurer le support de soutenance orale à partir des données réelles Search Console. | **Respect strict de la règle §6 :** la synthèse réflexive finale (1–2 pages) est laissée 100 % à la rédaction humaine sans aucune IA. |

---

## 2. Observations Factuelles & Critiques relevées en cours de route *(aide-mémoire brut — NE PAS copier-coller tel quel dans la synthèse)*

- **Limites observées sur l'IA :**
  - Tendance initiale des LLM à proposer des thèmes SF génériques (dystopies spatiales) et du marketing creux si le brief humain ne contraint pas l'ancrage local et technique.
  - Risque éthique/factuel : l'IA avait généré un faux prix / `PreOrder` JSON-LD (corrigé le 16/11) et inventé des retours joueurs dans un devlog (corrigé le 20/11).
  - Paradoxe esthétique : même en demandant « anti-AI-slop », la v1 (crème + serif + étiquettes monospace) reproduisait un autre cliché IA, nécessitant une v2 pensée autour du jeu.
  - Équilibrage de jeu limité sans humain : *REWIRE v0.1* passait les tests automatisés mais se finissait en 1 minute en spammant — seuls les playtests humains ont permis d'arriver à une vraie courbe de difficulté (`v0.3`/`v0.4`).
  - Angles morts des audits automatisés : un conflit de spécificité CSS (`.block-dusk a` écrivant en jaune sur un bouton jaune `.btn-sun`) et des détails responsive mobile passaient tous les tests CI/SEO (`0 erreur`) mais ont été détectés par l'inspection visuelle humaine le 01/12.
  - Limites hors-site : publication sociale, modération, gestion de compte Wikipédia et recherche de signaux externes ne se délèguent pas à une IA.
- **Gains réels constatés :**
  - Industrialisation SEO/technique : script `audit-seo.mjs` en CI, Schema.org, WebP responsifs, `llms.txt` et vérification automatisée de centaines de cartes procédurales (`game:check`).
  - Vitesse d'itération : capacité à livrer 2 vrais jeux jouables, 9 devlogs et un pipeline vidéo 9:16 en deux semaines, en parallèle des autres cours.

---

## 3. Données Réelles Mesurées (Google Search Console — 16/11 au 01/12/2026)

- **Mise en ligne :** 16 novembre 2026 (`https://flexarion.alwaysdata.net`)
- **Évolution cumulée sur la requête `flexarion` :**
  - `20/11` : 6 clics · 67 impressions · 5 pages visibles
  - `24/11` : 11 clics · 130 impressions · 9 pages visibles
  - `27/11` : 18 clics · 203 impressions · 11 pages visibles
  - `30/11` : 24 clics · 249 impressions · 11 pages visibles
  - `01/12` : **25 clics · 266 impressions · CTR 9,4 % · 15 pages visibles**
- **Évolution de la position quotidienne :** creux autour de 17–24 lors de l'arrivée des autres groupes (19–22/11), puis remontée stable en **1re page Google entre les positions 8,3 et 9,5** (26–29/11).
- **Pages les plus visibles :** `/` (16 clics, 237 imp.), `/studio/` (7 clics, 149 imp.), `/contact/` (5 clics, 80 imp.), `/devlogs/`, `/jouer/`, `/jeux/veridia-2140/`.

---

## 4. Notes Personnelles du Groupe *(à remplir à la main pour préparer la synthèse réflexive sans IA)*

- *Ressenti personnel sur les différences entre Gemini 4, Claude Opus 5.5 et ElevenLabs :* `[À compléter à la main par le groupe]`
- *Ce que vous retenez concrètement pour vos futurs projets pro/IUT :* `[À compléter à la main par le groupe]`
