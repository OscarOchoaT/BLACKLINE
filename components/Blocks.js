import Link from "next/link";
import { getT, SERVICES, WHATSAPP } from "@/lib/site";

export function PageHero({ img, eyebrow, title, lead }) {
  return (
    <section className="page-hero" style={{ backgroundImage: `url(/img/${img}.webp)` }}>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}

export function Band({ lang }) {
  const t = getT(lang);
  return (
    <section className="band">
      <div className="wrap">
        <h2>{t("band.title")}</h2>
        <div className="actions">
          <Link className="btn btn-solid" href={`/${lang}/contacto/`}>{t("cta.request")}</Link>
          <a className="btn btn-line" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function ServiceList({ lang, limit, more }) {
  const t = getT(lang);
  return (
    <section className="light">
      <div className="wrap">
        <p className="eyebrow">{t("nav.services")}</p>
        <h2>{t("srv.title")}</h2>
        <ol className="srv-list">
          {SERVICES.slice(0, limit).map(([id, k]) => <li key={id} id={id}><h3>{t(`${k}.t`)}</h3><p>{t(`${k}.d`)}</p></li>)}
        </ol>
        {!limit && <p className="extra">{t("srv.extra")}</p>}
        {more && <Link className="btn btn-line more" href={`/${lang}/servicios/`}>{t("all.services")}</Link>}
      </div>
    </section>
  );
}

export function Standard({ lang }) {
  const t = getT(lang);
  return (
    <section className="light">
      <div className="wrap">
        <p className="eyebrow">{t("st.eye")}</p>
        <h2>{t("st.title")}</h2>
        <div className="quad">
          {[1, 2, 3, 4, 5].map(i => <article key={i}><h3>{t(`q${i}.t`)}</h3><p>{t(`q${i}.d`)}</p></article>)}
        </div>
      </div>
    </section>
  );
}

export function Steps({ lang }) {
  const t = getT(lang);
  return (
    <section className="corp">
      <div className="wrap steps" style={{ marginTop: 0 }}>
        {[1, 2, 3].map(i => <article key={i}><b>0{i}</b><h3>{t(`h${i}.t`)}</h3><p>{t(`h${i}.d`)}</p></article>)}
      </div>
    </section>
  );
}

export function Coverage({ lang }) {
  const t = getT(lang);
  return (
    <section className="coverage">
      <div className="wrap">
        <p className="eyebrow">{t("cv.eye")}</p>
        <h2>{t("cv.title")}</h2>
        <div className="places">
          <div><strong>Bogotá</strong><span>{t("cv.1")}</span></div>
          <div><strong>Colombia</strong><span>{t("cv.2")}</span></div>
          <div className="soon"><strong>{t("cv.us")}</strong><span>{t("cv.3")}</span></div>
        </div>
      </div>
    </section>
  );
}

export function Armored({ lang, href, label }) {
  const t = getT(lang);
  return (
    <section className="armored">
      <div className="armored-img" />
      <div className="armored-copy">
        <p className="eyebrow">{t("nav.armored")}</p>
        <h2>{t("ar.title")}</h2>
        <p>{t("ar.lead")}</p>
        <ul>{[1, 2, 3].map(i => <li key={i}>{t(`ar.${i}`)}</li>)}</ul>
        <Link className="btn btn-solid" href={href}>{label}</Link>
      </div>
    </section>
  );
}

export function Faq({ lang }) {
  const t = getT(lang);
  return (
    <section className="faq light">
      <div className="wrap narrow">
        <h2>{t("fq.title")}</h2>
        {[1, 2, 3, 4].map(i => <details key={i}><summary>{t(`fq${i}.q`)}</summary><p>{t(`fq${i}.a`)}</p></details>)}
      </div>
    </section>
  );
}
