"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { formatProductPrice, type ProductConfig } from "../lib/product-catalog";
import styles from "./product-carousel.module.css";
import CardArtwork from "./card-artwork";

type Product = ProductConfig;

function ProductVisual({ product }: { product: Product }) {
  return (
    <span className={styles.productVisualFrame}>
      <CardArtwork
        variant={product.slug === "blanc" ? "blanc" : "noir"}
        label={product.label}
        compact
        className={styles.productVisual}
      />
      {product.draft && (
        <span className={styles.comingSoonOverlay}>
          <b>COMING SOON</b>
          <small>Signature Edition</small>
        </span>
      )}
    </span>
  );
}

export default function ProductCarousel({ products }: { products: readonly Product[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number; moved: boolean } | null>(null);
  const clickGuardRef = useRef(false);
  const clickGuardTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frameRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const viewport = viewportRef.current;
    if (!viewport || products.length === 0) return;
    const next = Math.max(0, Math.min(products.length - 1, index));
    const slide = viewport.querySelector<HTMLElement>(`[data-slide-index="${next}"]`);
    if (!slide) return;

    setActiveIndex(next);
    const slideRect = slide.getBoundingClientRect();
    const viewportRect = viewport.getBoundingClientRect();
    const left = viewport.scrollLeft + slideRect.left + slideRect.width / 2 - (viewportRect.left + viewport.clientWidth / 2);
    viewport.scrollTo({
      left: Math.max(0, Math.min(viewport.scrollWidth - viewport.clientWidth, left)),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [products.length]);

  const updateActiveSlide = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const center = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
    const slides = viewport.querySelectorAll<HTMLElement>("[data-slide-index]");
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;

    slides.forEach((slide) => {
      const rect = slide.getBoundingClientRect();
      const slideCenter = rect.left + rect.width / 2;
      const nextDistance = Math.abs(slideCenter - center);
      if (nextDistance < distance) {
        distance = nextDistance;
        nearest = Number(slide.dataset.slideIndex ?? 0);
      }
    });
    setActiveIndex((current) => current === nearest ? current : nearest);
  }, []);

  const handleScroll = useCallback(() => {
    if (frameRef.current !== null) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null;
      updateActiveSlide();
    });
  }, [updateActiveSlide]);

  useEffect(() => {
    const initial = window.requestAnimationFrame(updateActiveSlide);
    return () => {
      window.cancelAnimationFrame(initial);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      if (clickGuardTimerRef.current !== null) clearTimeout(clickGuardTimerRef.current);
    };
  }, [updateActiveSlide]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: viewport.scrollLeft,
      moved: false,
    };
    viewport.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag || !viewport || drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (!drag.moved && Math.abs(delta) < 7) return;
    drag.moved = true;
    clickGuardRef.current = true;
    viewport.scrollLeft = drag.startScroll - delta;
  };

  const finishPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) return;
    if (clickGuardTimerRef.current !== null) clearTimeout(clickGuardTimerRef.current);
    clickGuardTimerRef.current = setTimeout(() => {
      clickGuardRef.current = false;
      clickGuardTimerRef.current = null;
    }, 180);
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!clickGuardRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    clickGuardRef.current = false;
    if (clickGuardTimerRef.current !== null) {
      clearTimeout(clickGuardTimerRef.current);
      clickGuardTimerRef.current = null;
    }
  };

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport || viewport.scrollWidth <= viewport.clientWidth) return;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
    if (!horizontal) return;
    const delta = event.shiftKey && Math.abs(event.deltaX) < 1 ? event.deltaY : event.deltaX;
    if (Math.abs(delta) < 1) return;
    event.preventDefault();
    const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1;
    viewport.scrollLeft += delta * multiplier;
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToIndex(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToIndex(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      scrollToIndex(products.length - 1);
    }
  };

  if (products.length === 0) return null;

  return (
    <section className={styles.catalog} aria-label="Katalog produk DiTapAja">
      <div
        ref={viewportRef}
        className={styles.viewport}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={finishPointer}
        onLostPointerCapture={() => { dragRef.current = null; }}
        onClickCapture={handleClickCapture}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Katalog horizontal. Gunakan tombol panah kiri dan kanan untuk berpindah desain."
      >
        <div className={styles.track}>
          {products.map((product, index) => {
            const active = index === activeIndex;
            return (
              <article
                key={product.slug}
                data-slide-index={index}
                className={`${styles.slide} ${active ? styles.active : ""}`}
                aria-current={active ? "true" : undefined}
              >
                <div className={`${styles.visualWrap} ${product.slug === "blanc" ? styles.visualBlanc : styles.visualNoir}`}>
                  <ProductVisual product={product} />
                </div>

                <div className={styles.productInfo}>
                  <div className={styles.productHeading}>
                    <strong className={styles.productInfoName}>{product.label}</strong>
                    <span className={styles.productInfoStatus}>
                      {product.draft ? "SEGERA HADIR" : "READY TO ORDER"}
                    </span>
                  </div>
                  <div className={styles.productActions}>
                    <span className={styles.productInfoPrice}>
                      {product.draft ? "Dalam pengembangan" : formatProductPrice(product.price)}
                    </span>
                    <Link className={styles.productInfoLink} href={`/products/${product.slug}`}>
                      Lihat detail <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {products.length > 1 && (
        <div className={styles.navigation} aria-label="Navigasi koleksi">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Produk sebelumnya"
          >
            <ArrowLeft size={16} />
          </button>
          <div className={styles.dots} aria-label={`Produk ${activeIndex + 1} dari ${products.length}`}>
            {products.map((product, index) => (
              <button
                key={product.slug}
                type="button"
                className={index === activeIndex ? styles.activeDot : ""}
                onClick={() => scrollToIndex(index)}
                aria-label={`Tampilkan ${product.label}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === products.length - 1}
            aria-label="Produk berikutnya"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
