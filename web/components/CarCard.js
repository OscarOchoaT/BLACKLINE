import Link from "next/link";
import { getT } from "@/lib/site";

export default function CarCard({ car, lang }) {
  const t = getT(lang), href = `/${lang}/flota/${car.slug}/`, name = t(`car.${car.id}`);
  return (
    <article className="car">
      <figure>
        <span className="tag">{t(car.arm ? "tag.arm" : "tag.std")}</span>
        <Link href={href}><img src={`/img/${car.img}.webp`} alt={name} loading="lazy" /></Link>
      </figure>
      <div className="car-body">
        <h3><Link href={href}>{name}</Link></h3>
        <p className="model">{car.model} {t("similar")}</p>
        <p className="desc">{t(`car.${car.id}.d`)}</p>
        <div className="specs">
          <div><b>{car.pax}</b><span>{t("sp.pax")}</span></div>
          <div><b>{car.bags}</b><span>{t("sp.bags")}</span></div>
          <Link href={`/${lang}/contacto/?vehicle=${car.id}`}>{t("cta.quote")}</Link>
        </div>
      </div>
    </article>
  );
}
