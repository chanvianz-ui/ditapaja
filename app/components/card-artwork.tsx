"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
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
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [backgroundRemoved, setBackgroundRemoved] = useState(false);
  useEffect(() => {
    const image = imageRef.current;
    const canvas = canvasRef.current;
    if (!image || !canvas) return;
    let cancelled = false;
    const processImage = () => {
      if (cancelled || !image.complete || !image.naturalWidth) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      const w = image.naturalWidth, h = image.naturalHeight, count = w * h;
      canvas.width = w; canvas.height = h; ctx.drawImage(image, 0, 0);
      const frame = ctx.getImageData(0, 0, w, h), px = frame.data;
      const corner = [px[0], px[1], px[2], px[3]];
      if (corner[3] === 0) {
        const cardBottom = Math.floor(h * 0.93);
        for (let y = cardBottom; y < h; y++) {
          const rowStart = y * w * 4;
          for (let x = 0; x < w; x++) px[rowStart + x * 4 + 3] = 0;
        }
        ctx.putImageData(frame, 0, 0);
        setBackgroundRemoved(true);
        return;
      }
      const matches = (i: number) => {
        const p = i * 4, t = variant === "blanc" ? 34 : 42;
        return px[p + 3] > 0 && Math.abs(px[p] - corner[0]) <= t && Math.abs(px[p + 1] - corner[1]) <= t && Math.abs(px[p + 2] - corner[2]) <= t;
      };
      const seen = new Uint8Array(count), stack = new Int32Array(count);
      let top = 0;
      const add = (i: number) => { if (i >= 0 && i < count && !seen[i] && matches(i)) { seen[i] = 1; stack[top++] = i; } };
      for (let x = 0; x < w; x++) { add(x); add((h - 1) * w + x); }
      for (let y = 1; y < h - 1; y++) { add(y * w); add(y * w + w - 1); }
      while (top) {
        const i = stack[--top], x = i % w;
        px[i * 4 + 3] = 0;
        if (x) add(i - 1);
        if (x < w - 1) add(i + 1);
        if (i >= w) add(i - w);
        if (i < count - w) add(i + w);
      }
      // Remove the legacy Powered by lockup below the physical card.
      const cardBottom = Math.floor(h * 0.93);
      for (let y = cardBottom; y < h; y++) {
        const rowStart = y * w * 4;
        for (let x = 0; x < w; x++) px[rowStart + x * 4 + 3] = 0;
      }
      ctx.putImageData(frame, 0, 0);
      setBackgroundRemoved(true);
    };
    if (image.complete) processImage();
    else image.addEventListener("load", processImage, { once: true });
    return () => { cancelled = true; image.removeEventListener("load", processImage); };
  }, [variant]);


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
              ref={imageRef}
              className={styles.image}
              style={{ opacity: backgroundRemoved ? 0 : 1 }}
              src={artwork[variant]}
              alt=""
              width={600}
              height={600}
              loading={compact ? "lazy" : "eager"}
              decoding="async"
              draggable={false}
            />
            <canvas ref={canvasRef} className={styles.cutout} aria-hidden="true" />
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
