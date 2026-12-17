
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
          <p>Chevrolet Suburban: <a href="https://commons.wikimedia.org/wiki/File:Chevrolet_Suburban_(GMT931)_IMG_4843.jpg">Alexander-93, Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p>
          <p>Mercedes-Benz Sprinter: <a href="https://commons.wikimedia.org/wiki/File:Mercedes_Sprinter_4x4_(52118947964).jpg">crash71100</a>, CC0.</p>
          <p>rawpixel, StockSnap: CC0.</p>
        </div>
      </section>
    </>
  );
}
