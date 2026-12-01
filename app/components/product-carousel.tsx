"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { formatProductPrice, type ProductConfig } from "../lib/product-catalog";
import styles from "./product-carousel.module.css";

type Product = ProductConfig;

function ProductVisual({ product }: { product: Product }) {
  return (
    <div className={"dt-neo-display dt-neo-" + product.tone + " " + styles.productVisual}
      role="img" aria-label={"Desain kartu DiTapAja " + product.label}>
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
          <span className="dt-neo-material">{product.tone === "noir" ? "MIDNIGHT MATTE" : product.tone === "blanc" ? "FROST SATIN" : "CUSTOM FINISH"}</span>
          <span className="dt-neo-signal"><i />DITAPAJA</span>
        </span>
        <span className="dt-neo-scan" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function ProductCarousel({ products }: { products: readonly Product[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const viewport = viewportRef.current;
    if (!viewport || products.length === 0) return;
    const next = Math.max(0, Math.min(products.length - 1, index));
    const slide = viewport.querySelector<HTMLElement>("[data-slide-index='" + next + "']");
    if (!slide) return;
    setActiveIndex(next);
    viewport.scrollTo({
      left: slide.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [products.length]);

  const handleScroll = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const slides = Array.from(viewport.querySelectorAll<HTMLElement>("[data-slide-index]"));
    if (!slides.length) return;
    const center = viewport.scrollLeft + viewport.clientWidth / 2;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const nextDistance = Math.abs(slideCenter - center);
      if (nextDistance < distance) {
        distance = nextDistance;
        closest = index;
      }
    });
    setActiveIndex(current => current === closest ? current : closest);
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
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

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag || !viewport || drag.pointerId !== event.pointerId) return;
    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 5) drag.moved = true;
    if (drag.moved) {
      viewport.scrollLeft = drag.startScroll - delta;
      suppressClickRef.current = true;
    }
  };

  const finishPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (drag.moved) {
      window.setTimeout(() => { suppressClickRef.current = false; }, 0);
    }
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    if (viewport.scrollWidth <= viewport.clientWidth) return;
    event.preventDefault();
    viewport.scrollLeft += event.deltaY;
  };

  const selectProduct = (index: number) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    scrollToIndex(index);
  };

  if (!products.length) return null;
  const activeProduct = products[activeIndex] ?? products[0];

  return (
    <section className={styles.catalog} aria-label="Katalog produk DiTapAja">
      <div className={styles.topline}>
        <div>
          <span className={styles.eyebrow}>KOLEKSI DITAPAJA</span>
          <p className={styles.helper}>Geser untuk menjelajahi semua desain</p>
        </div>
        <div className={styles.counter} aria-live="polite">
          <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
          <span />
          {String(products.length).padStart(2, "0")}
        </div>
      </div>

      <div className={styles.navigation}>
        <div className={styles.progress} aria-hidden="true">
          <span style={{ width: ((activeIndex + 1) / products.length) * 100 + "%" }} />
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => scrollToIndex(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Produk sebelumnya">
            <ArrowLeft size={17} />
          </button>
          <button type="button" onClick={() => scrollToIndex(activeIndex + 1)} disabled={activeIndex === products.length - 1} aria-label="Produk berikutnya">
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
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={finishPointer}
        onLostPointerCapture={() => { dragRef.current = null; }}
        onKeyDown={event => {
          if (event.key === "ArrowRight") { event.preventDefault(); scrollToIndex(activeIndex + 1); }
          if (event.key === "ArrowLeft") { event.preventDefault(); scrollToIndex(activeIndex - 1); }
        }}
        tabIndex={0}
        role="region"
        aria-label="Geser katalog produk secara horizontal"
      >
        <div className={styles.track}>
          {products.map((product, index) => {
            const active = index === activeIndex;
            return (
              <article
                key={product.tone}
                data-slide-index={index}
                className={styles.slide + (active ? " " + styles.active : "")}
                aria-current={active ? "true" : undefined}
              >
                <button
                  type="button"
                  className={styles.productButton}
                  onClick={() => selectProduct(index)}
                  aria-label={"Pilih " + product.label}
                  aria-pressed={active}
                >
                  <span className={styles.visualWrap}><ProductVisual product={product} /></span>
                  <span className={styles.productMeta}>
                    <span className={styles.productName}>{product.label}<i>{active ? <Check size={14} /> : <ArrowUpRight size={14} />}</i></span>
                    <span className={styles.productType}>{product.mode === "preorder" ? "CUSTOM · PRE-ORDER" : "READY TO ORDER"}</span>
                  </span>
                </button>
                <div className={styles.slideFooter}>
                  <strong>{formatProductPrice(product.price)}</strong>
                  <Link href={"/products/" + product.slug}>Lihat detail <ArrowUpRight size={14} /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className={styles.selectedRow}>
        <div className={styles.selectedCopy}>
          <span>DESAIN TERPILIH</span>
          <strong>{activeProduct.name}</strong>
          <p>{activeProduct.description}</p>
        </div>
        <Link className={styles.orderLink} href={"/pesan?product=" + activeProduct.slug}>
          {activeProduct.mode === "preorder" ? "Request pre-order" : "Pilih produk"} <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
