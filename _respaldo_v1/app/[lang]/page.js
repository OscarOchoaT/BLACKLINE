import Link from "next/link";
import CarCard from "@/components/CarCard";
import { Armored, Band, Coverage, ServiceList } from "@/components/Blocks";
import { FLEET, SERVICES, getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return pageMeta(lang, "", "", getT(lang)("hero.lead"));
}

export default async function Home({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <section className="hero">
        <div className="hero-img" />
        <div className="hero-copy wrap">
          <p className="eyebrow">{t("hero.eyebrow")}</p>
          <h1>{t("hero.title").split("<br>").map(line => <span key={line} style={{ display: "block" }}>{line}</span>)}</h1>
          <p className="lead">{t("hero.lead")}</p>
          <div className="actions">
            <Link className="btn btn-solid" href={`/${lang}/contacto/`}>{t("cta.request")}</Link>
            <Link className="btn btn-line" href={`/${lang}/flota/`}>{t("cta.fleet")}</Link>
          </div>
        </div>
        {/* GET nativo: la página de contacto lee estos valores de la URL */}
        <form className="quickbar wrap" action={`/${lang}/contacto/`}>
          <label><span>{t("f.service")}</span>
            <select name="service">{SERVICES.map(([id, k]) => <option key={id} value={id}>{t(`${k}.t`)}</option>)}</select></label>
          <label><span>{t("f.date")}</span><input type="date" name="date" /></label>
          <label><span>{t("f.pickup")}</span><input name="pickup" placeholder={t("f.pickup.ph")} /></label>
          <button className="btn btn-solid" type="submit">{t("cta.continue")}</button>
        </form>
      </section>

      <section className="statement light">
        <div className="wrap">
          <span className="rule" aria-hidden="true" />
          <p className="big">{t("intro.big")}</p>
          <div className="cols"><p>{t("intro.a")}</p><p>{t("intro.b")}</p></div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <div><p className="eyebrow">{t("nav.fleet")}</p><h2>{t("fl.title")}</h2></div>
            <Link className="btn btn-line" href={`/${lang}/flota/`}>{t("all.fleet")}</Link>
          </div>
          <div className="grid">{["suv", "suvarm"].map(id => <CarCard key={id} car={FLEET.find(c => c.id === id)} lang={lang} />)}</div>
        </div>
      </section>

      <ServiceList lang={lang} limit={3} more />
      <Armored lang={lang} href={`/${lang}/blindaje/`} label={t("more")} />
      <Coverage lang={lang} />
      <Band lang={lang} />
    </>
  );
}
