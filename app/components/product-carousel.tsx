"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronRight, Nfc, RotateCw } from "lucide-react";
import { formatProductPrice, type ProductConfig } from "../lib/product-catalog";

type Product = ProductConfig;

function ProductObject({ product, flipped }: { product: Product; flipped: boolean }) {
  return (
    <div className={"dt-neo-display dt-neo-" + product.tone + " dt-deck-object" + (flipped ? " is-flipped" : "")}
      role="img" aria-label={"Kartu DiTapAja " + product.label + (flipped ? ", sisi belakang" : ", sisi depan")}>
      <div className="dt-deck-flip">
        <div className="dt-neo-card dt-deck-face dt-deck-front">
          <span className="dt-neo-grain" aria-hidden="true"/>
          <span className="dt-neo-rail" aria-hidden="true"/>
          <span className="dt-neo-top">
            <span className="dt-neo-brand"><i/>DITAPAJA<span>®</span></span>
          </span>
          <span className="dt-neo-main">
            <span className="dt-neo-copy"><strong>{product.label}</strong></span>
            <span className="dt-neo-emblem" aria-hidden="true"><i/><i/><i/><Nfc size={27} strokeWidth={1.25}/></span>
          </span>
          <span className="dt-neo-bottom">
            <span className="dt-neo-material">{product.tone === "noir" ? "MIDNIGHT MATTE" : product.tone === "blanc" ? "FROST SATIN" : "CUSTOM FINISH"}</span>
            <span className="dt-neo-signal"><i/>DITAPAJA</span>
          </span>
          <span className="dt-neo-scan" aria-hidden="true"/>
        </div>
        <div className="dt-neo-card dt-deck-face dt-deck-back" aria-hidden="true">
          <span className="dt-neo-grain"/>
          <span className="dt-deck-back-mark">D.</span>
          <span className="dt-deck-back-word">DITAPAJA</span>
          <span className="dt-deck-back-line"/>
          <span className="dt-deck-back-caption">A BETTER WAY TO CONNECT</span>
        </div>
      </div>
      <div className="dt-neo-caption"><span>DESIGNED FOR YOUR SPACE</span></div>
    </div>
  );
}

export default function ProductCarousel({ products }: { products: readonly Product[] }) {
  const [selected, setSelected] = useState(products[0]?.tone ?? "");
  const [flipped, setFlipped] = useState(false);
  const pointerStart = useRef<number | null>(null);
  const product = products.find(item => item.tone === selected) ?? products[0];
  if (!product) return null;
  const activeIndex = Math.max(0, products.findIndex(item => item.tone === product.tone));
  const selectIndex = (index: number) => {
    const next = (index + products.length) % products.length;
    setSelected(products[next].tone);
    setFlipped(false);
  };
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerStart.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) > 48) selectIndex(activeIndex + (delta < 0 ? 1 : -1));
  };

  return (
    <div className="dt-collection-experience dt-collection-editorial dt-neo-collection dt-deck-collection">
      <div className="dt-collection-toolbar">
        <span>EXPLORE THE COLLECTION</span>
        <span className="dt-deck-count">{String(activeIndex + 1).padStart(2, "0")} <i/> {String(products.length).padStart(2, "0")}</span>
      </div>

      <div className="dt-collection-stage dt-deck-stage" data-tone={product.tone} key={product.tone}>
        <div className="dt-stage-copy">
          <div className="dt-stage-title">
            <span className="dt-editorial-kicker">MADE FOR EVERYDAY BUSINESS</span>
            <h3>{product.label}<em>.</em></h3>
            <p className="dt-stage-description">{product.description}</p>
          </div>
          <div className="dt-stage-price">
            <span>PEMBAYARAN SEKALI</span>
            <strong>{formatProductPrice(product.price)}</strong><small> per kartu</small>
            <span className="dt-stage-availability">{product.order}</span>
          </div>
          <div className="dt-stage-actions">
            <Link href={"/pesan?product=" + product.tone} className="dt-stage-primary">
              {product.mode === "preorder" ? "Request pre-order" : "Pilih edisi ini"}<ArrowUpRight size={18}/>
            </Link>
            <Link href={"/products/" + product.tone} className="dt-stage-detail">Detail produk<ArrowUpRight size={15}/></Link>
          </div>
        </div>

        <div className="dt-stage-art dt-deck-art" data-tone={product.tone}
          onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}
          onPointerCancel={() => { pointerStart.current = null; }}
          onLostPointerCapture={() => { pointerStart.current = null; }}
          aria-label="Area kartu interaktif. Geser ke kiri atau kanan untuk mengganti desain.">
          <div className="dt-art-grid"/>
          <div className="dt-art-glow"/>
          <div className="dt-deck-stack" aria-hidden="true"><i/><i/></div>
          <ProductObject product={product} flipped={flipped}/>
          <div className="dt-deck-controls">
            <button type="button" onPointerDown={event => event.stopPropagation()} onClick={() => selectIndex(activeIndex - 1)} aria-label="Desain sebelumnya"><ArrowLeft size={16}/></button>
            <button type="button" className="dt-deck-flip-button" onPointerDown={event => event.stopPropagation()} onClick={() => setFlipped(value => !value)} aria-pressed={flipped}><RotateCw size={14}/><span>{flipped ? "Sisi belakang" : "Balik kartu"}</span></button>
            <button type="button" onPointerDown={event => event.stopPropagation()} onClick={() => selectIndex(activeIndex + 1)} aria-label="Desain berikutnya"><ArrowRight size={16}/></button>
          </div>
          <span className="dt-deck-gesture-hint"><i/> DRAG TO EXPLORE</span>
        </div>
      </div>

      <div className="dt-edition-selector dt-neo-selector">
        <div className="dt-selector-heading">
          <span>SELECT A DESIGN</span>
          <small>Sentuh desain untuk mengganti kartu utama</small>
        </div>
        <div className="dt-selector-options" role="group" aria-label="Pilih desain kartu">
          {products.map((item, index) => (
            <button type="button" key={item.tone}
              className={"dt-neo-option dt-neo-option-" + item.tone + (item.tone === product.tone ? " is-active" : "")}
              onClick={() => selectIndex(index)} aria-pressed={item.tone === product.tone}>
              <span className="dt-neo-option-preview"><i/><i/></span>
              <span className="dt-neo-option-copy">
                <small>{item.mode === "preorder" ? "MADE TO ORDER" : "READY TO ORDER"}</small>
                <b>{item.label}</b>
                <em>{formatProductPrice(item.price)}</em>
              </span>
              <span className="dt-neo-option-state">{item.tone === product.tone ? <Check size={15}/> : <ChevronRight size={16}/>}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
