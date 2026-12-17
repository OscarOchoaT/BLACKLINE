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
  { id: "corolla", slug: "toyota-corolla", img: "fleet-corolla", cat: "sedan", arm: false, pax: 3, bags: 2 },
  { id: "clasec", slug: "mercedes-benz-clase-c", img: "fleet-clasec", cat: "sedan", arm: false, pax: 3, bags: 2 },
  { id: "duster", slug: "renault-duster", img: "fleet-duster", cat: "suv", arm: false, pax: 4, bags: 3 },
  { id: "prado", slug: "toyota-prado-blindada", img: "fleet-prado", cat: "suvArm", arm: true, pax: 4, bags: 3 },
  { id: "lexus", slug: "lexus-gx", img: "fleet-lexus", cat: "suv", arm: false, pax: 4, bags: 3 },
  { id: "tahoe", slug: "chevrolet-tahoe", img: "fleet-tahoe", cat: "suvL", arm: false, pax: 6, bags: 5 },
  { id: "h1", slug: "hyundai-h1", img: "fleet-h1", cat: "van", arm: false, pax: 9, bags: 6 },
  { id: "vclass", slug: "mercedes-benz-clase-v", img: "fleet-vclass", cat: "van", arm: false, pax: 6, bags: 6 },
  { id: "sprinter", slug: "mercedes-benz-sprinter", img: "fleet-sprinter", cat: "vanL", arm: false, pax: 15, bags: 12 },
  { id: "sprinterw", slug: "mercedes-benz-sprinter-blanca", img: "fleet-sprinterw", cat: "vanL", arm: false, pax: 15, bags: 12 },
];

export const SERVICES = [
  ["airport", "s1"], ["hourly", "s2"], ["corporate", "s3"],
  ["events", "s4"], ["artists", "s5"], ["intercity", "s6"],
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
