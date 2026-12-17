import CarCard from "@/components/CarCard";
import { Armored, Band, Faq, PageHero } from "@/components/Blocks";
import { FLEET } from "@/lib/site";
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/blindaje", t("nav.armored"), t("ar.lead"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <PageHero img="hero" eyebrow={t("nav.armored")} title={t("ar.title")} lead={t("ar.lead")} />
      <Armored lang={lang} href={`/${lang}/contacto/?armored=1`} label={t("ar.cta")} />
      <section>
        <div className="wrap">
          <p className="eyebrow">{t("nav.fleet")}</p>
          <h2>{t("fl.arm")}</h2>
          <div className="grid">{FLEET.filter(c => c.arm).map(c => <CarCard key={c.id} car={c} lang={lang} />)}</div>
        </div>
      </section>
      <Faq lang={lang} />
      <Band lang={lang} />
    </>
  );
}
