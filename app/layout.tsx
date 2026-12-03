import { Open_Sans, Cormorant_Garamond } from "next/font/google";
import NavMobile from "../src/components/NavMobile/NavMobile";
import Footer from "../src/components/Footer/Footer";
import BackToTop from "../src/components/BacktoTop/BacktoTop";
import CookieBanner from "../src/components/CookieBanner/CookieBanner";
import LayoutClientManager from "../src/components/LayoutClientWrapper/LayoutClientWrapper";
import I18nProvider from "../src/I18nProvider";

// Custom SCSS
import "./global.scss";
import "./mainLayout.scss";

// Основной текст: как раньше
const baseFont = Open_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-base",
});

// Заголовки: антиква
const displayFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-display",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${baseFont.variable} ${displayFont.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/clean-curtain.png"
          fetchPriority="high"
        />
      </head>
      <body className="app-container">
        <div className="site-bg" aria-hidden="true" />

        <I18nProvider>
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