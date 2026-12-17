import Link from "next/link";
import { getT, WHATSAPP, PHONE, INSTAGRAM } from "@/lib/site";

export default function Footer({ lang }) {
  const t = getT(lang);
  return (
    <>
      <footer>
        <div className="wrap">
          <img src="/img/logo.png" alt="Black Line Group" className="foot-logo" />
          <p>{t("ft.line")}</p>
          <p><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">{PHONE}</a> · <a href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noopener">@{INSTAGRAM}</a></p>
          <p className="fine">© {new Date().getFullYear()} Black Line Group · Bogotá, Colombia · <Link href={`/${lang}/privacidad/`}>{t("pv.title")}</Link> · <Link href={`/${lang}/creditos/`}>{t("ft.credits")}</Link></p>
        </div>
      </footer>
      <div className="dock">
        <Link className="btn btn-solid" href={`/${lang}/contacto/`}>{t("cta.quote")}</Link>
        <a className="btn btn-line" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">WhatsApp</a>
      </div>
      <a className="wa" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M3 21l1.6-4.7A8.8 8.8 0 1 1 8 19.6L3 21z" />
          <path fill="currentColor" d="M9 7.6c.3 0 .5 0 .7.4l.9 2c.1.2 0 .4-.1.6l-.6.7c.8 1.6 2 2.7 3.6 3.4l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.3.3.6-.2 1-1.3 1.7-2.2 1.7-3.4 0-7.7-4-7.7-7.2 0-1 .9-2.2 1.9-2.2z" />
        </svg>
      </a>
    </>
  );
}
