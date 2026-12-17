import { Outfit } from "next/font/google";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Splash from "@/components/Splash";
import { LANGS, SITE_URL, htmlLang } from "@/lib/site";
import "../globals.css";

const outfit = Outfit({ subsets: ["latin"], weight: ["200", "300", "400", "500"], variable: "--font" });

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map(lang => ({ lang }));
export const viewport = { themeColor: "#050506" };
export const metadata = { metadataBase: new URL(SITE_URL), icons: { icon: "/img/favicon.png" } };

export default async function Layout({ children, params }) {
  const { lang } = await params;
  if (!LANGS.includes(lang)) notFound();
  return (
    <html lang={htmlLang(lang)} className={outfit.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Splash />
        <Header lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
