import I18N from "./i18n.json";

/* Edite aquí el número, la flota y los servicios. */
export const WHATSAPP = "573117021576";
export const PHONE = "+57 311 702 1576";
export const INSTAGRAM = "blacklinecol";

export const LANGS = ["es", "en", "pt", "fr", "zh"];
export const LANG_LABEL = { es: "ES", en: "EN", pt: "PT", fr: "FR", zh: "中文" };
export const htmlLang = l => (l === "zh" ? "zh-CN" : l);
export const getT = lang => key => I18N[key]?.[LANGS.indexOf(lang)] ?? key;

// arm: true = blindado. Capacidades orientativas: confirmar con el cliente.
export const FLEET = [
  { id: "sedan", slug: "sedan-ejecutivo", img: "fleet-sedan", arm: false, pax: 3, bags: 2, model: "Mercedes-Benz, BMW, Audi" },
  { id: "suv", slug: "suv-premium", img: "fleet-suv", arm: false, pax: 4, bags: 3, model: "Range Rover, Toyota Land Cruiser" },
  { id: "suburb", slug: "suv-gran-formato", img: "fleet-suburban", arm: false, pax: 6, bags: 5, model: "Chevrolet Suburban" },
  { id: "suvarm", slug: "suv-blindada", img: "fleet-suvside", arm: true, pax: 4, bags: 3, model: "Toyota Land Cruiser, Prado" },
  { id: "subarm", slug: "suv-blindada-representacion", img: "hero", arm: true, pax: 5, bags: 4, model: "SUV premium" },
  { id: "van", slug: "van-ejecutiva", img: "fleet-van", arm: false, pax: 15, bags: 12, model: "Mercedes-Benz Sprinter" },
];

export const SERVICES = [
  ["airport", "s1"], ["hourly", "s2"], ["corporate", "s3"],
  ["events", "s4"], ["artists", "s5"], ["intercity", "s6"],
];

export function pageMeta(lang, path, title, description) {
  const full = title ? `${title} | Black Line Group` : getT(lang)("meta.title");
  return {
    title: full,
    description,
    alternates: {
      canonical: `/${lang}${path}/`, languages: Object.fromEntries(LANGS.map(l => [htmlLang(l), `/${l}${path}/`])) },
    openGraph: { title: full, description, images: ["/img/hero.webp"] },
  };
}

export const SITE_URL = "https://blacklinegrp.com";
