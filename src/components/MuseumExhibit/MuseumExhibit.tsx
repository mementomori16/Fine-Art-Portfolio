"use client";

import React from "react";
import "./museumExhibit.scss";

export type MuseumExhibitVariant = "card" | "category" | "viewer";

export interface MuseumExhibitProps {
  children: React.ReactNode;
  variant?: MuseumExhibitVariant;
  className?: string;
  onClick?: () => void;
}

export default function MuseumExhibit({
  children,
  variant = "card",
  className = "",
  onClick,
}: MuseumExhibitProps) {
  const classes = [
    "museum-exhibit",
    `museum-exhibit--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} onClick={onClick}>
      <div className="museum-exhibit__back-glow" aria-hidden="true" />

      {/* DISABLED FRAME WRAPPER:
      <div className="museum-exhibit__frame">
        <div className="museum-exhibit__surface">{children}</div>
      </div>
      */}

      <div className="museum-exhibit__surface">{children}</div>
      <div className="museum-exhibit__floor-shadow" aria-hidden="true" />
    </div>
  );
}