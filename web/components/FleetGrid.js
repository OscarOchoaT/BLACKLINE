"use client";
import { useState } from "react";
import CarCard from "./CarCard";
import { FLEET, getT } from "@/lib/site";

export default function FleetGrid({ lang }) {
  const t = getT(lang);
  const [f, setF] = useState("all");
  return (
    <>
      <div className="head">
        <div className="filters" role="group" aria-label={t("nav.fleet")}>
          {["all", "std", "arm"].map(k => <button key={k} aria-pressed={f === k} onClick={() => setF(k)}>{t(`fl.${k}`)}</button>)}
        </div>
      </div>
      <div className="grid">
        {FLEET.filter(c => f === "all" || c.arm === (f === "arm")).map(c => <CarCard key={c.id} car={c} lang={lang} />)}
      </div>
      <p className="fine">{t("fl.note")}</p>
    </>
  );
}
