import I18N from "./i18n.json";

/* Edite aquí el número, la flota y los servicios. */
export const WHATSAPP = "573117021576";
export const PHONE = "+57 311 702 1576";
export const INSTAGRAM = "blacklinecol";

export const LANGS = ["es", "en", "pt", "fr", "zh"];
export const LANG_LABEL = { es: "ES", en: "EN", pt: "PT", fr: "FR", zh: "中文" };
export const htmlLang = l => (l === "zh" ? "zh-CN" : l);
export const getT = lang => key => I18N[key]?.[LANGS.indexOf(lang)] ?? key;

// Capacidades según el Portafolio de Servicios. pax: null / bags: false = sin dato ("Por definir").
// arm: true = blindado (el portafolio no lo indica: confirmar con el cliente).
export const FLEET = [
  { id: "corolla", slug: "toyota-corolla", img: "fleet-corolla", cat: "sedan", arm: false, pax: "3", bags: true },
  { id: "tahoe", slug: "chevrolet-tahoe", img: "fleet-tahoe", cat: "suvExec", arm: false, pax: "4", bags: true },
  { id: "suburban", slug: "chevrolet-suburban", img: "fleet-suburban", cat: "suvL", arm: false, pax: "4", bags: true },
  { id: "vito", slug: "mercedes-benz-vito", img: "fleet-vito", cat: "van", arm: false, pax: "7", bags: true },
  { id: "h1", slug: "hyundai-h1", img: "fleet-h1", cat: "vanT", arm: false, pax: "7–9", bags: false },
  { id: "sprinter", slug: "mercedes-benz-sprinter", img: "fleet-sprinter", cat: "vanL", arm: false, pax: "15", bags: false },
  { id: "clasec", slug: "mercedes-benz-clase-c", img: "fleet-clasec", cat: "sedan", arm: false, pax: null, bags: false },
  { id: "duster", slug: "renault-duster", img: "fleet-duster", cat: "suv", arm: false, pax: null, bags: false },
  { id: "prado", slug: "toyota-prado-blindada", img: "fleet-prado", cat: "suvArm", arm: true, pax: null, bags: false },
  { id: "lexus", slug: "lexus-gx", img: "fleet-lexus", cat: "suv", arm: false, pax: null, bags: false },
  { id: "sprinterw", slug: "mercedes-benz-sprinter-blanca", img: "fleet-sprinterw", cat: "vanL", arm: false, pax: "15", bags: false },
];

export const SERVICES = [
  ["executive", "s1"], ["airport", "s2"], ["corporate", "s3"], ["events", "s4"],
  ["groups", "s5"], ["hourly", "s6"], ["bilingual", "s7"], ["itineraries", "s8"],
];

export function pageMeta(lang, path, title, description) {
  const full = title ? `${title} | BLACKLINE Group` : getT(lang)("meta.title");
  return {
    title: full,
    description,
    alternates: {
      canonical: `/${lang}${path}/`, languages: Object.fromEntries(LANGS.map(l => [htmlLang(l), `/${l}${path}/`])) },
    openGraph: { title: full, description, images: ["/img/hero.webp"] },
  };
}

export const SITE_URL = "https://blacklinegrp.com";
