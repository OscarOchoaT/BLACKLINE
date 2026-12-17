import { Band, PageHero, ServiceList, Standard, Steps } from "@/components/Blocks";
import { getT, pageMeta } from "@/lib/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return pageMeta(lang, "/servicios", t("nav.services"), t("ph.services"));
}

export default async function Page({ params }) {
  const { lang } = await params;
  const t = getT(lang);
  return (
    <>
      <PageHero img="city" eyebrow={t("nav.services")} title={t("srv.title")} lead={t("ph.services")} />
      <ServiceList lang={lang} />
      <Steps lang={lang} />
      <Standard lang={lang} />
      <Band lang={lang} />
    </>
  );
}
