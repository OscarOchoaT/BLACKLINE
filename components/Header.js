"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LANGS, LANG_LABEL, getT } from "@/lib/site";

const NAV = [["/servicios", "nav.services"], ["/flota", "nav.fleet"], ["/blindaje", "nav.armored"],
  ["/empresas", "nav.corp"], ["/nosotros", "nav.about"], ["/contacto", "nav.contact"]];

export default function Header({ lang }) {
  const t = getT(lang), path = usePathname(), router = useRouter();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = e => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  const change = l => {
    try { localStorage.setItem("lang", l); } catch {}
    router.push(path.replace(/^\/[a-z]{2}/, `/${l}`) + window.location.search);
  };

  return (
    <header className={`top${solid ? " solid" : ""}${open ? " open" : ""}`}>
      <button id="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><i aria-hidden="true" /><span>{t("nav.menu")}</span></button>
      <Link className="brand" href={`/${lang}/`} aria-label="BLACKLINE Group">
        <img className="brand-mark" src="/img/mark.png" alt="" />
        <span className="brand-text"><img src="/img/wordmark.png" alt="BLACKLINE" /><img src="/img/group.png" alt="Group" /></span>
      </Link>
      <nav id="nav" aria-label="Principal">
        {NAV.map(([href, key]) => (
          <Link key={href} href={`/${lang}${href}/`} aria-current={path.startsWith(`/${lang}${href}`) ? "page" : undefined}>{t(key)}</Link>
        ))}
      </nav>
      <div className="top-right">
        <select id="lang" aria-label="Idioma / Language" value={lang} onChange={e => change(e.target.value)}>
          {LANGS.map(l => <option key={l} value={l}>{LANG_LABEL[l]}</option>)}
        </select>
        <Link className="btn btn-line small" href={`/${lang}/contacto/`}>{t("cta.quote")}</Link>
      </div>
    </header>
  );
}
