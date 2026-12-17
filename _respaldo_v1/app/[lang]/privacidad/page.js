
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/privacidad", t("pv.title"), t("pv.1"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <section className="detail">
        <div className="wrap narrow prose"><h2>{t("pv.title")}</h2><p>{t("pv.1")}</p><p>{t("pv.2")}</p></div>
      </section>
    </>
  );
}
