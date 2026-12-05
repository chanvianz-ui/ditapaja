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
    event.currentTarget.style.setProperty("--card-tilt-x", `${(0.5 - y) * 9}deg`);
    event.currentTarget.style.setProperty("--card-tilt-y", `${(x - 0.5) * 11}deg`);
    event.currentTarget.style.setProperty("--card-glare-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--card-glare-y", `${y * 100}%`);
    event.currentTarget.dataset.hovered = "true";
  }, []);

  const resetPointer = useCallback((event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--card-tilt-x", "0deg");
    event.currentTarget.style.setProperty("--card-tilt-y", "0deg");
    event.currentTarget.style.setProperty("--card-glare-x", "50%");
    event.currentTarget.style.setProperty("--card-glare-y", "50%");
    delete event.currentTarget.dataset.hovered;
  }, []);

  return (
    <div
      className={[styles.stage, variant === "noir" ? styles.noir : styles.blanc, compact ? styles.compact : "", className].filter(Boolean).join(" ")}
      role="img"
      aria-label={`Kartu DiTapAja ${label}, desain fisik dengan akses NFC dan QR Code`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerUp={resetPointer}
      onPointerCancel={resetPointer}
    >
      <div className={styles.shell}>
        <div className={styles.topline}>
          <span className={styles.productType}>DITAPAJA / REVIEW CARD</span>
          <span className={styles.edition}><i />{label.toUpperCase()}</span>
        </div>
        <div className={styles.artwork}>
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
          <span className={styles.glare} aria-hidden="true" />
        </div>
        <div className={styles.bottomline}>
          <span className={styles.productName}>NFC REVIEW CARD</span>
          <span className={styles.methods}><i>NFC</i><i>QR CODE</i></span>
        </div>
      </div>
    </div>
  );
}
