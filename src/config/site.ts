export type ProjectTheme = "freduccio" | "sakheli" | "marani";

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  /** Public live URL. Leave empty ("") while pending and the card will display a clean placeholder state. */
  url: string;
  /** Optional local screenshot path under /public (e.g., "/images/freduccio.png"). */
  previewImage: string | null;
  previewTheme: ProjectTheme;
  domainLabel: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
}

export const siteConfig = {
  name: "Roman Rozanov",
  monogram: "RR",
  role: "Independent Web Designer",
  location: "Batumi, Georgia",
  coordinates: "41.6168° N, 41.6367° E",
  availability: "Available for new projects",

  /**
   * Personal photos:
   * Place your image files in /public/images/ and set their paths here
   * (for example: "/images/roman-hero.jpg").
   * Leave as null to show the editorial studio placeholder frame.
   */
  photos: {
    hero: null as string | null,
    about: null as string | null,
  },

  hero: {
    headlinePrefix: "I build websites that make businesses ",
    headlineEmphasis: "look better.",
    supportingText:
      "Independent web designer based in Batumi, Georgia. I create modern websites for restaurants, cafes, and local businesses.",
    primaryCta: "View my work",
    secondaryCta: "Contact me",
  },

  /**
   * Selected Work:
   * Edit project links and optional screenshot paths here.
   */
  projects: [
    {
      id: "freduccio",
      name: "Freduccio",
      category: "Restaurant website",
      description:
        "A modern website concept for a breakfast cafe in Batumi.",
      url: "https://freeduchio-sooty.vercel.app",
      previewImage: "https://freeduchio-sooty.vercel.app/images/hero.png",
      previewTheme: "freduccio",
      domainLabel: "freeduchio-sooty.vercel.app",
    },
    {
      id: "sakheli",
      name: "SAKHELI",
      category: "Restaurant website",
      description:
        "A contemporary Georgian cuisine restaurant concept in Tbilisi.",
      url: "https://neat-paper-31869216.figma.site",
      previewImage: "https://neat-paper-31869216.figma.site/images/sakheli/hero.webp",
      previewTheme: "sakheli",
      domainLabel: "neat-paper-31869216.figma.site",
    },
    {
      id: "shervashidze-marani",
      name: "Shervashidze Marani",
      category: "Winery & guest cottages",
      description:
        "A warm, editorial website for a family winery, mountain wines, Georgian supra, and Nalia cottages in Adjara.",
      url: "https://ais-pre-kyfhx2xz7v4qpmg4wvtqid-204445754719.europe-west1.run.app",
      previewImage: "https://ais-pre-kyfhx2xz7v4qpmg4wvtqid-204445754719.europe-west1.run.app/src/assets/images/hero_keda_vineyard_1796304142563.jpg",
      previewTheme: "marani",
      domainLabel: "ais-pre-kyfhx2xz7v4qpmg4wvtqid-204445754719.europe-west1.run.app",
    },
  ] satisfies ProjectItem[],

  about: {
    text: "I'm Roman, an independent web designer based in Batumi. I help restaurants, cafes, and local businesses build a stronger online presence through thoughtful, modern websites.",
  },

  services: [
    {
      number: "01",
      title: "Restaurant & Cafe Websites",
      summary:
        "Atmosphere-driven sites with clear menus, location details, and effortless mobile browsing.",
    },
    {
      number: "02",
      title: "Landing Pages",
      summary:
        "Focused, fast-loading pages designed to present your offer clearly and turn visitors into guests or clients.",
    },
    {
      number: "03",
      title: "Website Redesign",
      summary:
        "Modernizing outdated layouts into crisp, trustworthy digital experiences built for today's screens.",
    },
  ] satisfies ServiceItem[],

  contact: {
    headline: "Have a project in mind?",
    supportingText: "Let's build something great for your business.",
    telegram: {
      label: "Message on Telegram",
      handle: "@arpheum",
      url: "https://t.me/arpheum",
    },
    /**
     * Additional channels can be configured below if needed in the future.
     * Currently set to Telegram only per preference.
     */
  },
} as const;
