"use client";

import { useCallback, type PointerEvent } from "react";
import styles from "./card-artwork.module.css";

type Props = {
  variant?: "noir" | "blanc";
  className?: string;
  compact?: boolean;
};

const artwork = {
  noir: "/brand/card-noir.png",
  blanc: "/brand/card-blanc.png",
} as const;

export default function CardArtwork({ variant = "noir", className = "", compact = false }: Props) {
  const label = variant === "noir" ? "Noir" : "Blanc";

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    event.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 13}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 16}deg`);
    event.currentTarget.style.setProperty("--light-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--light-y", `${y * 100}%`);
    event.currentTarget.dataset.active = "true";
  }, []);

  const resetPointer = useCallback((event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--light-x", "50%");
    event.currentTarget.style.setProperty("--light-y", "38%");
    delete event.currentTarget.dataset.active;
    delete event.currentTarget.dataset.pressed;
  }, []);

  return (
    <div
      className={[styles.stage, variant === "noir" ? styles.noir : styles.blanc, compact ? styles.compact : "", className].filter(Boolean).join(" ")}
      role="img"
      aria-label={`Display kartu DiTapAja ${label}, akses ulasan melalui NFC atau QR Code`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerUp={resetPointer}
      onPointerCancel={resetPointer}
      onPointerDown={(event) => {
        if (event.pointerType !== "mouse") event.currentTarget.dataset.pressed = "true";
      }}
    >
      <div className={styles.product}>
        <div className={styles.edge} aria-hidden="true" />
        <div className={styles.face}>
          <div className={styles.imageStage}>
            <img
              className={styles.image}
              src={artwork[variant]}
              alt=""
              width={600}
              height={600}
              loading={compact ? "lazy" : "eager"}
              decoding="async"
              draggable={false}
            />
            <span className={styles.reflection} aria-hidden="true" />
          </div>
          <span className={styles.microBrand}>DiTapAja <i>®</i></span>
        </div>
        <div className={styles.base} aria-hidden="true">
          <span />
        </div>
      </div>
      <div className={styles.groundShadow} aria-hidden="true" />
      <div className={styles.productCaption}>
        <span className={styles.captionDot} />
        <span>{label.toUpperCase()} EDITION</span>
        <i />
        <span>NFC · QR</span>
      </div>
    </div>
  );
}
