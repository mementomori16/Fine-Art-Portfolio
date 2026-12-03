"use client";

import React from "react";
import { useTranslation } from "react-i18next";
import ArtworkCard from "../ArtworkCard/ArtworkCard";
import "../CategoryGallery/categoryGallery.scss";

interface Work {
  id: string;
  category: string;
  image: string;
}

export default function SelectedWorksGallery({ works }: { works: Work[] }) {
  const { t } = useTranslation();

  return (
    <main className="category-gallery-page">
      <div className="category-container">
        <header className="section-header">
          <h1 className="category-main-title">{t("selected.title", "Selected Works")}</h1>
        </header>

        <div className="artwork-grid">
          {works.map((w, i) => (
            <div key={w.id} className="artwork-card-wrapper">
              <div className="individual-artwork-glow" />
              <ArtworkCard
                id={w.id}
                category={w.category}
                image={w.image}
                title={`artwork.${w.id}.title`}
                index={i}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}