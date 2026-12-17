import { getT } from "@/lib/site";

export default function Specs({ car, lang, children }) {
  const t = getT(lang);
  return (
    <div className="specs">
      <div><b>{car.pax ?? "—"}</b><span>{t("sp.pax")}</span></div>
      <div className="lug">
        <span>{t("sp.bags")}</span>
        <p>{car.bags ? t(`bags.${car.id}`) : t("tbd")}</p>
        {car.id === "h1" && <p>{t("pax.h1")}</p>}
      </div>
      {children}
    </div>
  );
}
