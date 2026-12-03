"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { PAINTINGS } from "@/app/data/paintings";
import { SELECTED_COVER_ID, SELECTED_COVER_IMAGE } from "@/app/data/selectedWorks";
import "./selectedWorks.scss";

export default function SelectedWorksCard() {
  const { t } = useTranslation();

  const fallback = PAINTINGS.find((p) => p.id === SELECTED_COVER_ID);
  const coverSrc = SELECTED_COVER_IMAGE || fallback?.images.large;
  if (!coverSrc) return null;

  return (
    <section className="home-categories-section selected-works-section">
      <div className="home-categories-header">
        <h2 className="home-categories-subtitle">{t("selected.title", "Selected Works")}</h2>
        <div className="home-categories-divider" />
      </div>

      <div className="selected-works-showcase">
        <Link href="/selected-works" className="home-category-card">
          <div className="home-category-frame-wrap">
            <div className="home-category-glow" />
            <div className="home-category-gold-edge">
              <div className="home-category-img-box">
                <Image
                  src={coverSrc}
                  alt={t("selected.title", "Selected Works")}
                  fill
                  sizes="(max-width: 1000px) 95vw, 1600px"
                  className="home-category-img"
                />
              </div>
            </div>
            <div className="home-category-shadow" />
          </div>

          <div className="home-category-info">
            <h3 className="home-category-title">{t("common.viewGallery", "View Gallery")}</h3>
          </div>
        </Link>
      </div>
    </section>
  );
}