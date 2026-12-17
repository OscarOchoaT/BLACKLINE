import "./globals.css";
import { Outfit } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400"], variable: "--font" });

export const metadata = { title: "404 | Black Line Group" };

export default function NotFound() {
  return (
    <html lang="es" className={outfit.variable}>
      <body>
        <main className="lost">
          <img src="/img/logo.png" alt="Black Line Group" />
          <p>Esta página no existe. · This page does not exist.</p>
          <a className="btn btn-line" href="/">Inicio · Home</a>
        </main>
      </body>
    </html>
  );
}
