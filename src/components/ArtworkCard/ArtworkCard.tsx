"use client";

import React, { useState } from "react";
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

// Ручная точка фокуса для отдельных картин: "x% y%".
// Пример: oil_08: "50% 15%" (лицо высоко), drw_21: "30% 40%".
const FOCUS: Record<string, string> = {
  // oil_08: "50% 15%",
};

// Вертикальные картины в рамке 16:9 привязываем к верху: голова обычно в верхней трети
const PORTRAIT_FOCUS = "center 22%";

export default function ArtworkCard({
  id,
  category,
  image,
  title,
  index = 99,
}: ArtworkCardProps) {
  const { t } = useTranslation();
  const [autoFocus, setAutoFocus] = useState("center center");

  const objectPosition = FOCUS[String(id)] ?? autoFocus;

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
                style={{ objectPosition }}
                priority={index < 3}
                onLoad={(e) => {
                  const img = e.currentTarget;
                  if (img.naturalHeight > img.naturalWidth * 1.1) {
                    setAutoFocus(PORTRAIT_FOCUS);
                  }
                }}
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