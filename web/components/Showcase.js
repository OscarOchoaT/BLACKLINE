"use client";
import Link from "next/link";
import { useState } from "react";
import { FLEET, getT } from "@/lib/site";

export default function Showcase({ lang }) {
  const t = getT(lang);
  const [id, setId] = useState("suv");
  const car = FLEET.find(c => c.id === id);
  return (
    <section className="show">
      <div className="wrap">
        <div className="head">
          <div><p className="eyebrow">{t("nav.fleet")}</p><h2>{t("fl.title")}</h2></div>
          <Link className="btn btn-line" href={`/${lang}/flota/`}>{t("all.fleet")}</Link>
        </div>
        <div className="show-tabs" role="group" aria-label={t("nav.fleet")}>
          {FLEET.map(c => <button key={c.id} aria-pressed={c.id === id} onClick={() => setId(c.id)}>{t(`car.${c.id}`)}</button>)}
        </div>
        <div className="show-stage">
          {/* todas montadas: el cambio es instantáneo, sin parpadeo */}
          {FLEET.map(c => <img key={c.id} className={c.id === id ? "on" : ""} src={`/img/${c.img}.webp`} alt={c.id === id ? t(`car.${c.id}`) : ""} />)}
          <span className="tag">{t(car.arm ? "tag.arm" : "tag.std")}</span>
        </div>
        <div className="show-info">
          <div>
            <h3>{t(`car.${car.id}`)}</h3>
            <p className="fine">{car.model} {t("similar")}</p>
          </div>
          <div className="specs">
            <div><b>{car.pax}</b><span>{t("sp.pax")}</span></div>
            <div><b>{car.bags}</b><span>{t("sp.bags")}</span></div>
          </div>
          <div className="actions">
            <Link className="btn btn-line" href={`/${lang}/flota/${car.slug}/`}>{t("more")}</Link>
            <Link className="btn btn-solid" href={`/${lang}/contacto/?vehicle=${car.id}`}>{t("cta.quote")}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
