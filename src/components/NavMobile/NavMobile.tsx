'use client';

import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Hamburger from "hamburger-react";
import { useTranslation } from "react-i18next";
import LocalizedLink, { useLang, stripLang, localize } from "../LocalizedLink/LocalizedLink";
import "./navMobile.scss";

interface NavSubItem {
  href: string;
  translationKey: string;
}

interface NavSubGroup {
  titleKey: string;
  href?: string;
  items: NavSubItem[];
}

interface NavItem {
  href?: string;
  translationKey: string;
  isExternal?: boolean;
  subGroups?: NavSubGroup[];
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", translationKey: "nav.home" },
  {
    translationKey: "nav.paintings",
    subGroups: [
      {
        titleKey: "nav.sub.technique",
        href: "/#technique",
        items: [
          { href: "/categories/oil-paintings", translationKey: "categories.oil_paintings" },
          { href: "/categories/drawings", translationKey: "categories.drawings" },
          { href: "/categories/watercolors", translationKey: "categories.watercolors" },
          { href: "/categories/tempera", translationKey: "categories.tempera" },
        ],
      },
      {
        titleKey: "nav.sub.genre",
        href: "/#genre",
        items: [
          { href: "/stylecategories/portrait", translationKey: "styleCategories.portrait" },
          { href: "/stylecategories/nude", translationKey: "styleCategories.nude" },
          { href: "/stylecategories/landscape-still-life", translationKey: "styleCategories.landscapeStillLife" },
          { href: "/stylecategories/memento-mori", translationKey: "styleCategories.mementoMori" },
          { href: "/stylecategories/psychological-realism", translationKey: "styleCategories.psychologicalRealism" },
          { href: "/stylecategories/heritage-antiques", translationKey: "styleCategories.heritageAntiques" },
        ],
      },
    ],
  },
  { href: "/video", translationKey: "nav.video" },
  { href: "/about", translationKey: "about.title" },
  {
    href: "https://profineart.ch",
    translationKey: "nav.fine_art_school",
    isExternal: true,
  },
];

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "de", label: "DE" },
  { code: "fr", label: "FR" },
  { code: "ru", label: "RU" },
];

const LANG_KEY = "site-lang";

const NavMobile = () => {
  const [isOpen, setOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isPaintingsOpen, setIsPaintingsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isTop, setIsTop] = useState(true);

  const pathname = usePathname() || "/";
  const lang = useLang();
  const plainPath = stripLang(pathname);
  const isHome = plainPath === "/";
  const { t } = useTranslation("translation");
  const langRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  const handleClose = () => {
    setOpen(false);
    setIsLangOpen(false);
    setIsPaintingsOpen(false);
  };

  const goToSection = (href: string) => {
    handleClose();
    const id = href.split("#")[1];
    if (id) {
      window.dispatchEvent(new CustomEvent("curtain:skip", { detail: id }));
    }
  };

  // Переход на тот же адрес с другим префиксом языка
  const changeLanguage = (lng: string) => {
    try {
      localStorage.setItem(LANG_KEY, lng);
    } catch {
      /* localStorage недоступен */
    }
    setIsLangOpen(false);
    const target = localize(plainPath, lng) + window.location.search + window.location.hash;
    window.location.assign(target);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;

      setIsTop(y < 24);

      if (y < 80) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -8) {
        setHidden(false);
      }
      lastY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentLangLabel =
    LANGUAGES.find((l) => l.code === lang)?.label || "EN";

  const isHidden = hidden && !isOpen && !isLangOpen;
  const transparent = isTop && !isOpen;

  const headerClass = [
    "header-mobile",
    isHidden ? "is-hidden" : "",
    transparent ? "is-top" : "",
    isHome ? "is-overlay" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClass}>
      <nav className="navbarmobile" aria-label="Primary Navigation">
        <LocalizedLink href="/" className="mobile-logo" onClick={handleClose}>
          <img src="/logo.svg" alt="Ilya Medvedev" className="mobile-logo-img" />
        </LocalizedLink>

        <div className="mobile-right">
          <div className="mobile-lang-dropdown" ref={langRef}>
            <button
              className={`lang-trigger ${isLangOpen ? "open" : ""}`}
              onClick={() => setIsLangOpen(!isLangOpen)}
              aria-label="Change Language"
              aria-expanded={isLangOpen}
            >
              {currentLangLabel}
              <span className="lang-chevron" />
            </button>

            {isLangOpen && (
              <ul className="lang-menu">
                {LANGUAGES.map((l) => (
                  <li key={l.code}>
                    <button
                      className={`lang-option ${lang === l.code ? "selected" : ""}`}
                      onClick={() => changeLanguage(l.code)}
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mobile-hamburger" aria-expanded={isOpen} aria-label="Toggle menu">
            <Hamburger toggled={isOpen} toggle={setOpen} size={25} color="#ffffff" />
          </div>
        </div>
      </nav>

      <div
        className={`mobile-menu ${isOpen ? "active" : ""}`}
        role="dialog"
        aria-hidden={!isOpen}
      >
        <ul className="mobile-list">
          {NAV_ITEMS.map((item) => {
            const labelText = t(item.translationKey);

            if (item.subGroups) {
              return (
                <li key={item.translationKey} className="mobile-item has-submenu">
                  <button
                    className={`mobile-link submenu-toggle ${isPaintingsOpen ? "open" : ""}`}
                    onClick={() => setIsPaintingsOpen(!isPaintingsOpen)}
                    aria-expanded={isPaintingsOpen}
                  >
                    <span>{labelText}</span>
                    <span className="chevron-arrow" aria-hidden="true" />
                  </button>

                  <div className={`submenu-wrapper ${isPaintingsOpen ? "expanded" : ""}`}>
                    {item.subGroups.map((group) => (
                      <div key={group.titleKey} className="submenu-group">
                        {group.href ? (
                          <LocalizedLink
                            href={group.href}
                            className="submenu-heading submenu-heading-link"
                            onClick={() => goToSection(group.href!)}
                          >
                            {t(group.titleKey)}
                          </LocalizedLink>
                        ) : (
                          <span className="submenu-heading">{t(group.titleKey)}</span>
                        )}

                        <ul className="submenu-list">
                          {group.items.map((subItem) => {
                            const isSubActive = plainPath === subItem.href;
                            return (
                              <li key={subItem.href}>
                                <LocalizedLink
                                  href={subItem.href}
                                  className={`mobile-link sub-link ${isSubActive ? "active" : ""}`}
                                  onClick={handleClose}
                                >
                                  {t(subItem.translationKey)}
                                </LocalizedLink>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </li>
              );
            }

            const isActive = plainPath === item.href;

            return (
              <li key={item.href} className="mobile-item">
                {item.isExternal ? (
                  <a
                    href={item.href}
                    className="mobile-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClose}
                  >
                    {labelText}
                  </a>
                ) : (
                  <LocalizedLink
                    href={item.href!}
                    className={`mobile-link ${isActive ? "active" : ""}`}
                    onClick={handleClose}
                  >
                    {labelText}
                  </LocalizedLink>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mobile-menu-bottom">
          <img
            src="/logo.svg"
            alt="Ilya Medvedev"
            className="mobile-menu-mark"
          />
        </div>
      </div>
    </header>
  );
};

export default NavMobile;