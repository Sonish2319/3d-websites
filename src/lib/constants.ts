export const BRAND = {
  name: "MUSTANG",
  tagline: "Taste the Himalayas",
  subtitle: "Nepal Himalaya Premium Wine",
  origin: "Mustang, Nepal",
  altitude: "2,800m (9,186 ft)",
  coordinates: "28°47'N 83°44'E",
  description:
    "Grown in the high-altitude rain shadow of the Annapurna and Dhaulagiri massifs. Forged by ferocious Himalayan winds, intense ultraviolet sunlight, and glacial snowmelt.",
  vintage: "2023 Reserve",
  alcohol: "13.5% vol",
  volume: "750 ml",
  legalWarning:
    "Excessive alcohol consumption is harmful to your health. Enjoy in moderation.",
  minLegalAgeDefault: 18,
};

export const NAV_LINKS = [
  { label: "The Wine", href: "/wine" },
  { label: "Origin & Terroir", href: "/story" },
  { label: "Himalayan Craft", href: "/craft" },
  { label: "Cellar Visit", href: "/visit" },
  { label: "Journal", href: "/journal" },
  { label: "Dealers", href: "/dealers" },
];

export const TASTING_NOTES = {
  appearance: "Deep impenetrable ruby with garnet highlights",
  aroma: "Crushed wild Himalayan blackberries, mountain juniper, pine cedar, and hints of dried alpine sage",
  palate: "Velvety structured tannins, wild dark currant, high-altitude acidity, and subtle French oak spice",
  finish: "Persistent slate minerality with an echo of cold mountain stone and lingering wild berries",
  pairing: "Himalayan cured meats, roasted spiced lamb, aged alpine yak cheese, dark cacao truffles",
  elevation: "2,800m above sea level",
  fermentation: "Indigenous cold ferment in temperature-controlled steel",
  maturation: "18 months in medium-toast French oak barriques",
};

export const TERROIR_STATS = [
  { label: "Altitude", value: "2,800m", detail: "Extreme alpine UV and high diurnal shift" },
  { label: "Rain Shadow", value: "< 250mm", detail: "Dry arid basin shielded by Annapurna range" },
  { label: "Soil", value: "Glacial Till", detail: "Limestone, decomposed granite, and ancient river slate" },
  { label: "Water", value: "Snowmelt", detail: "Filtered through Himalayan peaks for centuries" },
];

export const CRAFT_STEPS = [
  {
    step: "01",
    title: "High-Altitude Hand Harvest",
    description: "Terraced mountain vineyards tended by hand on the steep windward slopes of Kagbeni and Marpha.",
    stat: "Manual Selection"
  },
  {
    step: "02",
    title: "Glacial Wash & Gravity Sort",
    description: "Bathed in pristine meltwater originating from the Nilgiri snowfields, preserved by natural alpine chill.",
    stat: "Pure Alpine Purity"
  },
  {
    step: "03",
    title: "Slow Cold Fermentation",
    description: "The thin, cold Himalayan mountain air slows yeast metabolism, locking in exquisite floral terpenes.",
    stat: "28-Day Native Ferment"
  },
  {
    step: "04",
    title: "Himalayan Stone Maturation",
    description: "Barrels rest inside centuries-old mountain stone cellars where stable humidity and mountain silence impart depth.",
    stat: "18 Months French Oak"
  }
];

export const LEGAL_AGES_BY_REGION: Record<string, number> = {
  NP: 18, // Nepal
  US: 21,
  UK: 18,
  IN: 21,
  AU: 18,
  DE: 16,
  FR: 18,
  JP: 20,
};
