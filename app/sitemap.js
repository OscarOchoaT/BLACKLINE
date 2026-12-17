import { FLEET, LANGS, SITE_URL, htmlLang } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  const paths = ["", "/servicios", "/flota", "/blindaje", "/empresas", "/nosotros", "/contacto",
    ...FLEET.map(c => `/flota/${c.slug}`)];
  return paths.flatMap(p => LANGS.map(l => ({
    url: `${SITE_URL}/${l}${p}/`,
    alternates: { languages: Object.fromEntries(LANGS.map(x => [htmlLang(x), `${SITE_URL}/${x}${p}/`])) },
  })));
}
