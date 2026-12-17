import Link from "next/link";
import { Band } from "@/components/Blocks";
import { FLEET, getT, pageMeta } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => FLEET.map(c => ({ id: c.slug }));

export async function generateMetadata({ params }) {
  const { lang, id } = await params;
  const t = getT(lang), car = FLEET.find(c => c.slug === id);
  return pageMeta(lang, `/flota/${id}`, t(`car.${car.id}`), t(`car.${car.id}.d`));
}

export default async function Vehicle({ params }) {
  const { lang, id } = await params;
  const t = getT(lang), car = FLEET.find(c => c.slug === id);
  return (
    <>
      <section className="detail">
        <div className="wrap split">
          <figure><img src={`/img/${car.img}.webp`} alt={t(`car.${car.id}`)} /><p className="fine">{t("fl.note")}</p></figure>
          <div>
            <Link className="eyebrow" href={`/${lang}/flota/`}>← {t("all.fleet")}</Link>
            <h1>{t(`car.${car.id}`)}</h1>
            <p className="fine">{car.model} {t("similar")} · {t(car.arm ? "tag.arm" : "tag.std")}</p>
            <p>{t(`car.${car.id}.d`)}</p>
            <div className="specs">
              <div><b>{car.pax}</b><span>{t("sp.pax")}</span></div>
              <div><b>{car.bags}</b><span>{t("sp.bags")}</span></div>
            </div>
            <p className="eyebrow">{t("dt.inc")}</p>
            <ul>{[1, 2, 3].map(i => <li key={i}>{t(`dt.${i}`)}</li>)}</ul>
            <Link className="btn btn-solid" href={`/${lang}/contacto/?vehicle=${car.id}`}>{t("dt.quote")}</Link>
          </div>
        </div>
      </section>
      <Band lang={lang} />
    </>
  );
}
