import QuoteForm from "@/components/QuoteForm";
import { Faq } from "@/components/Blocks";
import { WHATSAPP, PHONE, INSTAGRAM } from "@/lib/site";
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/contacto", t("nav.contact"), t("ct.lead"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <section className="contact detail">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{t("nav.contact")}</p>
            <h2>{t("ct.title")}</h2>
            <p>{t("ct.lead")}</p>
            <dl>
              <dt>WhatsApp</dt><dd><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">{PHONE}</a></dd>
              <dt>Instagram</dt><dd><a href={`https://www.instagram.com/${INSTAGRAM}/`} target="_blank" rel="noopener">@{INSTAGRAM}</a></dd>
            </dl>
          </div>
          <QuoteForm lang={lang} />
        </div>
      </section>
      <Faq lang={lang} />
    </>
  );
}
