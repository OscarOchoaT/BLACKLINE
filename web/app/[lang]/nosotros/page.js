import { Band, Coverage, PageHero, Standard } from "@/components/Blocks";
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/nosotros", t("nav.about"), t("ph.about"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <PageHero img="jet" eyebrow={t("nav.about")} title={t("intro.big")} lead={t("ph.about")} />
      <section className="light">
        <div className="wrap duo">
          <article><h3>{t("ab.mission")}</h3><p>{t("ab.mission.t")}</p></article>
          <article><h3>{t("ab.vision")}</h3><p>{t("ab.vision.t")}</p></article>
        </div>
      </section>
      <Coverage lang={lang} />
      <Standard lang={lang} />
      <Band lang={lang} />
    </>
  );
}
