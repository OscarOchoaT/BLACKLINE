
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/creditos", t("ft.credits"), t("cr.note"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <section className="detail">
        <div className="wrap narrow prose">
          <h2>{t("ft.credits")}</h2>
          <p>{t("cr.note")}</p>
          <p>rawpixel, StockSnap: CC0.</p>
        </div>
      </section>
    </>
  );
}
