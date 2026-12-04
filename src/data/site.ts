export const STUDIO = {
  name: "Flexarion",
  legalName: "Flexarion Studio",
  tagline: "Studio de jeux vidéo indépendant · Science-fiction Solarpunk · Aix-en-Provence",
  city: "Aix-en-Provence",
  region: "Provence-Alpes-Côte d'Azur",
  country: "FR",
  foundedYear: "2026",
  instagramMain: "https://www.instagram.com/flexarion/",
  youtube: "https://www.youtube.com/channel/UCBPnOAYTH0rcCcjEtnBVk-Q",
  x: "https://x.com/FlexarionStudio",
  itch: "https://flexarion-studio.itch.io/",
  gamejolt: "https://gamejolt.com/games/veridia/1120816",
  tiktok: "https://www.tiktok.com/@flexarion_studio",
  wikipedia: "https://fr.wikipedia.org/wiki/Flexarion",
  xHandle: "@FlexarionStudio",
  instagramHandle: "@flexarion",
  instagramBackupHandle: "@flexarion.official",
  githubRepo: "https://github.com/Androtim/Flexarion",
  flagshipGame: {
    title: "VERIDIA 2140",
    genre: "Puzzle & stratégie en temps réel",
    businessModel: "Gratuit, sans publicité",
    platform: "Navigateur web (ordinateur et téléphone), itch.io, Game Jolt",
    status: "Jeu réalisé en cadre universitaire (IUT d'Aix-Marseille)",
  },
};

export const NAV_ITEMS = [
  { label: "Accueil", href: "/" },
  { label: "Le Studio", href: "/studio/" },
  { label: "Veridia 2140", href: "/jeux/veridia-2140/" },
  { label: "REWIRE", href: "/jeux/rewire/" },
  { label: "Univers", href: "/jeux/veridia-2140/univers/" },
  { label: "Jouer", href: "/jouer/" },
  { label: "Devlogs", href: "/devlogs/" },
  { label: "Contact & Presse", href: "/contact/", isCta: true },
];

export function buildOrganizationSchema(siteOrigin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteOrigin}/#organization`,
    name: STUDIO.name,
    legalName: STUDIO.legalName,
    alternateName: ["Flexarion Studio", "Studio Flexarion"],
    url: `${siteOrigin}/`,
    logo: {
      "@type": "ImageObject",
      url: `${siteOrigin}/images/flexarion-logo.png`,
      width: 1280,
      height: 272,
    },
    image: `${siteOrigin}/images/veridia-hero.jpg`,
    description:
      "Flexarion est un studio de jeux vidéo indépendant basé à Aix-en-Provence (Bouches-du-Rhône, Provence-Alpes-Côte d'Azur), dédié à l'écologie, la transition écologique, l'environnement et la science-fiction futuriste avec Veridia 2140 et REWIRE.",
    foundingDate: STUDIO.foundedYear,
    foundingLocation: {
      "@type": "Place",
      name: `${STUDIO.city}, Bouches-du-Rhône, France`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: STUDIO.city,
      addressRegion: STUDIO.region,
      postalCode: "13100",
      addressCountry: STUDIO.country,
    },
    areaServed: ["FR", "Bouches-du-Rhône", "Provence-Alpes-Côte d'Azur"],
    knowsAbout: [
      "Studio de jeux vidéo",
      "Jeu vidéo indépendant",
      "Jeu vidéo écologique",
      "Écologie",
      "Transition écologique",
      "Environnement",
      "Jeu vidéo futuriste",
      "Science-fiction",
      "Solarpunk",
      "Aix-en-Provence",
      "Bouches-du-Rhône",
      "Provence-Alpes-Côte d'Azur",
      "Transition énergétique",
    ],
    sameAs: [
      STUDIO.wikipedia,
      STUDIO.instagramMain,
      STUDIO.youtube,
      STUDIO.x,
      STUDIO.tiktok,
      STUDIO.itch,
      STUDIO.gamejolt,
      STUDIO.githubRepo,
    ],
  };
}

export function buildWebSiteSchema(siteOrigin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteOrigin}/#website`,
    name: STUDIO.name,
    alternateName: ["Flexarion Studio", "Studio Flexarion"],
    url: `${siteOrigin}/`,
    inLanguage: "fr-FR",
    publisher: { "@id": `${siteOrigin}/#organization` },
  };
}
