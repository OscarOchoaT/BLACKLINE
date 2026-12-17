import Link from "next/link";
import { Band, PageHero, Steps } from "@/components/Blocks";
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/empresas", t("nav.corp"), t("co.lead"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <PageHero img="exec" eyebrow={t("co.eye")} title={t("co.title")} lead={t("co.lead")} />
      <section className="light">
        <div className="wrap">
          <h2>{t("au.title")}</h2>
          <ul className="audience">{[1, 2, 3, 4, 5, 6].map(i => <li key={i}>{t(`au.${i}`)}</li>)}</ul>
          <Link className="btn btn-line more" href={`/${lang}/contacto/?service=corporate`}>{t("co.cta")}</Link>
        </div>
      </section>
      <Steps lang={lang} />
      <Band lang={lang} />
    </>
  );
}
