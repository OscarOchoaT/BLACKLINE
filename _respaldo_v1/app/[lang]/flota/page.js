import FleetGrid from "@/components/FleetGrid";
import { Band, PageHero } from "@/components/Blocks";
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/flota", t("nav.fleet"), t("ph.fleet"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <PageHero img="interior" eyebrow={t("nav.fleet")} title={t("fl.title")} lead={t("ph.fleet")} />
      <section><div className="wrap"><FleetGrid lang={lang} /></div></section>
      <Band lang={lang} />
    </>
  );
}
