import { headers } from "next/headers";
import { Open_Sans, Cormorant_Garamond } from "next/font/google";
import NavMobile from "../src/components/NavMobile/NavMobile";
import Footer from "../src/components/Footer/Footer";
import BackToTop from "../src/components/BacktoTop/BacktoTop";
import CookieBanner from "../src/components/CookieBanner/CookieBanner";
import LayoutClientManager from "../src/components/LayoutClientWrapper/LayoutClientWrapper";
import I18nProvider from "../src/I18nProvider";

import "./global.scss";
import "./mainLayout.scss";

const baseFont = Open_Sans({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-base",
});

const displayFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-display",
});

const LOCALES = ["en", "de", "fr", "ru"];

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerLang = (await headers()).get("x-lang") ?? "en";
  const lang = LOCALES.includes(headerLang) ? headerLang : "en";

  return (
    <html lang={lang} className={`${baseFont.variable} ${displayFont.variable}`}>
      <body className="app-container">
        <div className="site-bg" aria-hidden="true" />

        <I18nProvider initialLang={lang}>
          <NavMobile />

          <main className="main-content">
            <LayoutClientManager>
              {children}
            </LayoutClientManager>
          </main>

          <BackToTop />
          <Footer />
          <CookieBanner />
        </I18nProvider>
      </body>
    </html>
  );
}