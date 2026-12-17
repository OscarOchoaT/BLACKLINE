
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
          <p>Mercedes-Maybach S 680: <a href="https://commons.wikimedia.org/wiki/File:Mercedes-Maybach_Z223_S_680_Obsidian_Black_(16).jpg">Damian B Oh, Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> (editada / edited).</p>
          <p>rawpixel, StockSnap: CC0.</p>
        </div>
      </section>
    </>
  );
}
