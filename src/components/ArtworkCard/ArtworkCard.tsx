"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import "./artworkCard.scss";

interface ArtworkCardProps {
  id: string | number;
  category: string;
  image: string;
  title: string;
  index?: number;
}

export default function ArtworkCard({
  id,
  category,
  image,
  title,
  index = 99, // было 0: из-за этого priority включался у всех карточек
}: ArtworkCardProps) {
  const { t } = useTranslation();

  return (
    <Link href={`/artwork/${category}/${id}`} className="artwork-card">
      <div className="category-frame-wrapper">
        <div className="category-ambient-glow" />
        <div className="category-spotlight-beam" />

        <div className="category-luxury-edge">
          <div className="category-canvas-container">
            {image ? (
              <Image
                src={image}
                alt={t(title)}
                fill
                sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 320px"
                className="category-masterpiece-image"
                priority={index < 3}
              />
            ) : (
              <div className="artwork-missing-canvas">{t("common.missingImage", "Canvas Missing")}</div>
            )}
          </div>
        </div>

        <div className="category-floor-shadow" />
      </div>

      <div className="category-curatorial-details">
        <h3 className="category-artwork-title">{t(title)}</h3>
      </div>
    </Link>
  );
}