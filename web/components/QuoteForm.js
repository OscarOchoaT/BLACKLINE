"use client";
import { useEffect, useRef, useState } from "react";
import { FLEET, SERVICES, WHATSAPP, getT } from "@/lib/site";

export default function QuoteForm({ lang }) {
  const t = getT(lang), ref = useRef(null);
  const [today, setToday] = useState("");

  // Rellena el formulario con lo elegido en otras páginas (?vehicle=, ?service=, ...)
  useEffect(() => {
    const now = new Date();
    setToday(new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    const q = new URLSearchParams(window.location.search), form = ref.current;
    ["service", "vehicle", "date", "pickup"].forEach(n => { if (q.get(n)) form.elements[n].value = q.get(n); });
    const car = FLEET.find(c => c.id === q.get("vehicle"));
    if (car?.arm || q.get("armored")) form.elements.armored.checked = true;
  }, []);

  const send = e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const service = SERVICES.find(([id]) => id === d.get("service"));
    const rows = [
      ["f.name", d.get("name")],
      ["f.company", d.get("company")],
      ["f.service", service && t(`${service[1]}.t`)],
      ["f.vehicle", d.get("vehicle") ? t(`car.${d.get("vehicle")}`) : t("f.advise")],
      ["f.armored", d.get("armored") ? t("yes") : "No"],
      ["f.date", d.get("date")],
      ["f.time", d.get("time")],
      ["f.pickup", d.get("pickup")],
      ["f.drop", d.get("drop")],
      ["f.pax", d.get("pax")],
      ["f.notes", d.get("notes")],
    ].filter(r => r[1]).map(([k, v]) => `• ${t(k)}: ${v}`);
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`${t("wa.hello")}\n\n${rows.join("\n")}`)}`, "_blank", "noopener");
  };

  const field = (name, props) => <label><span>{t(`f.${name}`)}</span><input name={name} {...props} /></label>;

  return (
    <form id="quote" ref={ref} onSubmit={send}>
      {field("name", { required: true, autoComplete: "name" })}
      {field("company", { autoComplete: "organization" })}
      <label><span>{t("f.service")}</span>
        <select name="service">{SERVICES.map(([id, k]) => <option key={id} value={id}>{t(`${k}.t`)}</option>)}</select></label>
      <label><span>{t("f.vehicle")}</span>
        <select name="vehicle">
          <option value="">{t("f.advise")}</option>
          {FLEET.map(c => <option key={c.id} value={c.id}>{t(`car.${c.id}`)}</option>)}
        </select></label>
      {field("date", { type: "date", min: today })}
      {field("time", { type: "time" })}
      {field("pickup")}
      {field("drop")}
      {field("pax", { type: "number", min: 1, max: 100 })}
      <label className="check"><input type="checkbox" name="armored" /><span>{t("f.armored")}</span></label>
      <label className="full"><span>{t("f.notes")}</span><textarea name="notes" rows={3} /></label>
      <label className="check full"><input type="checkbox" required /><span>{t("f.consent")}</span></label>
      <button className="btn btn-solid full" type="submit">{t("f.send")}</button>
    </form>
  );
}
