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
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { formatProductPrice, type ProductConfig } from "../lib/product-catalog";
import styles from "./product-carousel.module.css";

type Product = ProductConfig;

function ProductVisual({ product }: { product: Product }) {
  const material =
    product.tone === "noir"
      ? "MIDNIGHT MATTE"
      : product.tone === "blanc"
        ? "FROST SATIN"
        : "CUSTOM FINISH";

  return (
    <div
      className={`dt-neo-display dt-neo-${product.tone} ${styles.productVisual}`}
      role="img"
      aria-label={`Desain kartu DiTapAja ${product.label}`}
    >
      <div className="dt-neo-card">
        <span className="dt-neo-grain" aria-hidden="true" />
        <span className="dt-neo-rail" aria-hidden="true" />
        <span className="dt-neo-top">
          <span className="dt-neo-brand"><i />DITAPAJA<span>®</span></span>
        </span>
        <span className="dt-neo-main">
          <span className="dt-neo-copy"><strong>{product.label}</strong></span>
          <span className="dt-neo-emblem" aria-hidden="true"><i /><i /><i /></span>
        </span>
        <span className="dt-neo-bottom">
          <span className="dt-neo-material">{material}</span>
          <span className="dt-neo-signal"><i />DITAPAJA</span>
        </span>
        <span className="dt-neo-scan" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function ProductCarousel({ products }: { products: readonly Product[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startScroll: number;
    moved: boolean;
  } | null>(null);
  const clickGuardRef = useRef(false);
  const clickGuardTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollFrameRef = useRef<number | null>(null);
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
    const targetLeft =
      viewport.scrollLeft +
      slideRect.left +
      slideRect.width / 2 -
      (viewportRect.left + viewport.clientWidth / 2);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    viewport.scrollTo({
      left: Math.max(0, Math.min(viewport.scrollWidth - viewport.clientWidth, targetLeft)),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [products.length]);

  const updateActiveSlide = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const viewportCenter = viewport.getBoundingClientRect().left + viewport.clientWidth / 2;
    const slides = viewport.querySelectorAll<HTMLElement>("[data-slide-index]");
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    const halfWidth = Math.max(viewport.clientWidth / 2, 1);
    slides.forEach((slide) => {
      const rect = slide.getBoundingClientRect();
      const signedDistance = (rect.left + rect.width / 2 - viewportCenter) / halfWidth;
      const normalized = Math.max(-1.35, Math.min(1.35, signedDistance));
      const distance = Math.abs(signedDistance);
      slide.style.setProperty("--slide-offset", normalized.toFixed(3));
      slide.style.setProperty("--slide-depth", `${Math.max(0, 1 - Math.min(distance, 1)) * 22}px`);
      slide.style.setProperty("--slide-lift", `${Math.min(distance, 1) * 5}px`);
      slide.style.setProperty("--slide-scale", String(1 - Math.min(distance, 1) * 0.045));
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = Number(slide.dataset.slideIndex ?? 0);
      }
    });

    setActiveIndex((current) => current === closestIndex ? current : closestIndex);
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollFrameRef.current !== null) return;
    scrollFrameRef.current = window.requestAnimationFrame(() => {
      scrollFrameRef.current = null;
      updateActiveSlide();
    });
  }, [updateActiveSlide]);

  const handleSpotlightMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
  };

  const resetSpotlight = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--spotlight-x");
    event.currentTarget.style.removeProperty("--spotlight-y");
  };

  useEffect(() => {
    const initialFrame = window.requestAnimationFrame(updateActiveSlide);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
      if (clickGuardTimerRef.current !== null) {
        clearTimeout(clickGuardTimerRef.current);
      }
    };
  }, [updateActiveSlide]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    if ((event.target as HTMLElement).closest("a")) return;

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

    if (clickGuardTimerRef.current !== null) {
      clearTimeout(clickGuardTimerRef.current);
    }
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

    // Preserve normal page scrolling; only horizontal trackpad input or Shift+wheel moves the catalog.
    const isHorizontalGesture = Math.abs(event.deltaX) > Math.abs(event.deltaY) || event.shiftKey;
    if (!isHorizontalGesture) return;
    const dominantDelta = event.shiftKey && Math.abs(event.deltaX) < 1 ? event.deltaY : event.deltaX;
    if (Math.abs(dominantDelta) < 1) return;

    event.preventDefault();
    const multiplier = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1;
    viewport.scrollLeft += dominantDelta * multiplier;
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

  const selectProduct = (index: number) => {
    if (clickGuardRef.current) return;
    scrollToIndex(index);
  };

  if (products.length === 0) return null;

  const activeProduct = products[activeIndex] ?? products[0];
  const progress = ((activeIndex + 1) / products.length) * 100;

  return (
    <section className={styles.catalog} aria-label="Katalog produk DiTapAja">
      <div className={styles.topline}>
        <div>
          <span className={styles.eyebrow}>KOLEKSI DITAPAJA</span>
          <p className={styles.helper}>Geser atau pilih desain untuk melihat koleksi</p>
        </div>
        <div className={styles.counter} aria-live="polite" aria-atomic="true">
          <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
          <span />
          {String(products.length).padStart(2, "0")}
        </div>
      </div>

      <div className={styles.navigation}>
        <div
          className={styles.progress}
          role="progressbar"
          aria-label="Posisi katalog"
          aria-valuemin={1}
          aria-valuemax={products.length}
          aria-valuenow={activeIndex + 1}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Produk sebelumnya"
          >
            <ArrowLeft size={17} />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === products.length - 1}
            aria-label="Produk berikutnya"
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className={styles.viewport}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={(event) => {
          handleSpotlightMove(event);
          handlePointerMove(event);
        }}
        onPointerLeave={resetSpotlight}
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
                <button
                  type="button"
                  className={styles.productButton}
                  onClick={() => selectProduct(index)}
                  aria-label={`Pilih ${product.name}`}
                  aria-pressed={active}
                >
                  <span className={styles.visualWrap}>
                    <ProductVisual product={product} />
                    <span className={styles.selectedMark} aria-hidden="true">
                      <Check size={13} />
                    </span>
                  </span>
                  <span className={styles.productMeta}>
                    <span className={styles.productName}>{product.label}</span>
                    <span className={styles.productType}>
                      {product.mode === "preorder" ? "CUSTOM · PRE-ORDER" : "READY TO ORDER"}
                    </span>
                  </span>
                </button>

                <div className={styles.slideFooter}>
                  <strong>{formatProductPrice(product.price)}</strong>
                  <Link href={`/products/${product.slug}`}>
                    Detail produk <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div key={activeProduct.slug} className={styles.selectedRow} aria-live="polite" aria-atomic="true">
        <div className={styles.selectedCopy}>
          <span>DESAIN TERPILIH</span>
          <strong>{activeProduct.name}</strong>
          <p>{activeProduct.description}</p>
        </div>
        <Link className={styles.orderLink} href={`/pesan?product=${activeProduct.slug}`}>
          {activeProduct.mode === "preorder" ? "Request pre-order" : "Pilih produk"}
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
