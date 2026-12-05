"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Check,
  ChevronRight, Link2, Nfc, QrCode, Smartphone, Store, Star,
} from "lucide-react";
import SiteHeader from "../components/site-header";
import CardArtwork from "../components/card-artwork";
import styles from "./cara-kerja-experience.module.css";

const steps = [
  {
    number: "01", label: "Siapkan kartu", title: "Tempatkan kartu di titik yang mudah dijangkau.",
    description: "Letakkan DiTapAja di meja kasir, meja layanan, atau area keluar. Pastikan kartu mudah terlihat setelah pelanggan menerima layanan.",
    detail: "Cukup siapkan sekali. Kartu siap digunakan kapan pun pelanggan ingin berbagi pengalaman.",
    icon: Store, tag: "SETUP SEKALI", visual: "setup",
  },
  {
    number: "02", label: "Tap atau scan", title: "Pelanggan memilih cara akses yang paling mudah.",
    description: "Ponsel yang mendukung NFC cukup didekatkan ke kartu. Jika NFC tidak tersedia, pelanggan dapat memindai QR Code yang tercetak pada kartu.",
    detail: "Tidak perlu memasang aplikasi tambahan.",
    icon: Nfc, tag: "NFC + QR CODE", visual: "tap",
  },
  {
    number: "03", label: "Halaman terbuka", title: "Tautan tujuan langsung terbuka di ponsel.",
    description: "Kartu mengarahkan pelanggan ke tautan yang sudah kamu atur, misalnya halaman Google Review bisnismu. Mereka tidak perlu mencari nama bisnis secara manual.",
    detail: "Tujuan tautan dapat dikelola melalui dashboard.",
    icon: Link2, tag: "DIRECT LINK", visual: "link",
  },
  {
    number: "04", label: "Ulasan & pantau", title: "Pelanggan berbagi pengalaman. Kamu memantau aktivitas.",
    description: "Pelanggan dapat memberikan rating dan menulis ulasan secara sukarela. Dari dashboard, pemilik bisnis dapat melihat aktivitas kartu yang tercatat.",
    detail: "Isi ulasan dan rating tetap sepenuhnya ditentukan pelanggan.",
    icon: BarChart3, tag: "CUSTOMER-LED REVIEW", visual: "review",
  },
];

function ProductCardShowcase({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? styles.productCardCompact : styles.productCard}>
      <div className={styles.productCardTop}>
        <span className={styles.productCardBrand}>DiTapAja<span>®</span></span>
        <span className={styles.productCardEdition}><i/> NOIR EDITION</span>
      </div>
      <div className={styles.productCardArtwork}>
        <CardArtwork variant="noir" />
      </div>
      <div className={styles.productCardBottom}>
        <div className={styles.productCardName}><b>Review Card</b><small>MAKE EVERY EXPERIENCE COUNT</small></div>
        <div className={styles.productCardMethods}><span><Nfc size={13}/> NFC</span><span><QrCode size={13}/> QR</span></div>
      </div>
    </div>
  );
}

function StepVisual({ active }: { active: number }) {
  const step = steps[active];
  return (
    <div className={styles.visual} key={step.visual} aria-label={step.title}>
      <div className={styles.visualGlow} />
      <div className={styles.visualGrid} />
      {active === 0 && (
        <>
          <div className={styles.setupCard}><ProductCardShowcase compact /></div>
          <div className={styles.setupPin}><Store size={17}/><span>MEJA KASIR</span><i/></div>
          <div className={styles.visualHint}>Letakkan di area yang terlihat</div>
        </>
      )}
      {active === 1 && (
        <>
          <div className={styles.tapCard}><ProductCardShowcase compact /></div>
          <div className={styles.tapPhone}><div className={styles.phoneSpeaker}/><div className={styles.phoneScreen}><span>DiTapAja</span><div className={styles.phoneNfc}><Nfc size={35}/></div><b>Tap to open</b><small>NFC DETECTED</small></div></div>
          <div className={styles.signal}><i/><i/><i/></div>
          <div className={styles.visualHint}>NFC atau scan QR</div>
        </>
      )}
      {active === 2 && (
        <>
          <div className={styles.browser}>
            <div className={styles.browserTop}><i/><i/><i/><span>GOOGLE REVIEW</span></div>
            <div className={styles.browserBody}><b className={styles.googleG}>G</b><strong>Nama bisnismu</strong><div className={styles.fakeStars}>★★★★★</div><span>Bagikan pengalaman Anda</span><div className={styles.reviewButton}>Tulis ulasan</div></div>
          </div>
          <div className={styles.linkBadge}><Link2 size={18}/><span>LINK TUJUAN</span><Check size={15}/></div>
          <div className={styles.visualHint}>Terbuka di browser ponsel</div>
        </>
      )}
      {active === 3 && (
        <>
          <div className={styles.reviewPanel}><span>GOOGLE REVIEW</span><strong>Bagaimana pengalamanmu?</strong><div className={styles.ratingStars}><Star/><Star/><Star/><Star/><Star/></div><small>Rating dan ulasan dari pelanggan</small><div className={styles.reviewDivider}/><div className={styles.reviewLines}><i/><i/><i/></div></div>
          <div className={styles.dashboardBadge}><BarChart3 size={18}/><span><b>Aktivitas kartu</b><small>Dashboard DiTapAja</small></span><Check size={15}/></div>
          <div className={styles.visualHint}>Ulasan tetap sukarela</div>
        </>
      )}
      <div className={styles.visualIndex}>{step.number}<span> / 04</span></div>
    </div>
  );
}

export default function CaraKerjaExperience() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Icon = step.icon;
  const move = (next: number) => setActive(Math.max(0, Math.min(steps.length - 1, next)));
  return (
    <main className={styles.page}>
      <SiteHeader />
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}><i/> CARA KERJA <span>DITAPAJA / 01—04</span></div>
            <h1>Semudah satu tap.<br/><em>Sesingkat itu.</em></h1>
            <p>DiTapAja membantu pelanggan menemukan halaman ulasan bisnismu tanpa langkah yang berbelit. Satu kartu, dua cara akses.</p>
            <div className={styles.heroActions}>
              <a href="#alur" className={styles.primary}>Lihat alurnya <ArrowDown size={16}/></a>
              <Link href="/koleksi" className={styles.secondary}>Pilih kartu <ArrowUpRight size={16}/></Link>
            </div>
            <div className={styles.heroMeta}><span><Nfc size={15}/> NFC</span><span><QrCode size={15}/> QR CODE</span><span><Smartphone size={15}/> TANPA APLIKASI</span></div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroCard}><ProductCardShowcase /></div>
            <div className={styles.heroLabel}><span className={styles.liveDot}/><span><b>NOIR EDITION</b><small>NFC + QR READY</small></span></div>
            <div className={styles.heroStamp}>TAP<br/><em>TO</em><br/>REVIEW</div>
          </div>
        </div>
        <div className={styles.heroBottom}><span>01 — 04 / THE EXPERIENCE</span><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span></div>
      </section>

      <section className={styles.flow} id="alur">
        <div className={styles.sectionHeading}>
          <div><span className={styles.sectionEyebrow}>ALUR PENGGUNAAN</span><h2>Empat langkah.<br/><em>Satu pengalaman mudah.</em></h2></div>
          <p>Dari kartu fisik hingga halaman ulasan, setiap langkah dibuat sesederhana mungkin untuk pelanggan dan pemilik bisnis.</p>
        </div>
        <div className={styles.workspace}>
          <div className={styles.stepRail} role="tablist" aria-label="Tahapan penggunaan DiTapAja">
            {steps.map((item, index) => {
              const StepIcon = item.icon;
              return <button key={item.number} type="button" role="tab" id={"step-tab-"+index} aria-selected={active===index} aria-controls="step-panel" tabIndex={active===index?0:-1} className={active===index?styles.activeStep:styles.stepButton} onClick={()=>move(index)} onKeyDown={(event)=>{
                if(!["ArrowRight","ArrowDown","ArrowLeft","ArrowUp","Home","End"].includes(event.key)) return;
                event.preventDefault();
                const next=event.key==="Home"?0:event.key==="End"?3:(index+(event.key==="ArrowRight"||event.key==="ArrowDown"?1:-1)+4)%4;
                move(next); document.getElementById("step-tab-"+next)?.focus();
              }}>
                <span className={styles.stepNumber}>{item.number}</span><span className={styles.stepText}>{item.label}</span><StepIcon size={18}/><ChevronRight size={15} className={styles.stepArrow}/>
              </button>;
            })}
          </div>
          <div className={styles.panel} id="step-panel" role="tabpanel" aria-labelledby={"step-tab-"+active}>
            <div className={styles.panelCopy} key={step.number}>
              <span className={styles.panelTag}><i/>{step.tag}</span>
              <div className={styles.panelIcon}><Icon size={22}/></div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <div className={styles.panelNote}><Check size={16}/>{step.detail}</div>
              <div className={styles.panelNav}><button type="button" onClick={()=>move(active-1)} disabled={active===0} aria-label="Langkah sebelumnya"><ArrowLeft size={17}/></button><span>{String(active+1).padStart(2,"0")} <i/> 04</span><button type="button" onClick={()=>move(active+1)} disabled={active===3} aria-label="Langkah berikutnya"><ArrowRight size={17}/></button></div>
            </div>
            <StepVisual active={active}/>
          </div>
          <div className={styles.progress}><span style={{width:((active+1)/4*100)+"%"}}/></div>
        </div>
        <div className={styles.flowFoot}><span>MUDAH UNTUK PELANGGAN</span><span>TERKONTROL UNTUK BISNIS</span><span>ULASAN TETAP SUKARELA</span></div>
      </section>

      <section className={styles.dual}>
        <div className={styles.dualIntro}><span className={styles.sectionEyebrow}>DUA SISI PENGALAMAN</span><h2>Lebih mudah bagi pelanggan.<br/><em>Tetap praktis untuk bisnis.</em></h2><p>DiTapAja memperpendek langkah menuju halaman ulasan, sekaligus memberi pemilik bisnis cara untuk mengelola tautan dan memantau aktivitas kartu.</p></div>
        <article className={styles.dualCard}><div className={styles.dualIcon}><Smartphone size={21}/></div><span>01 / CUSTOMER</span><h3>Untuk pelanggan</h3><p>Tidak perlu mencari nama bisnis atau mengunduh aplikasi. Cukup tap atau scan, lalu lanjutkan ke halaman tujuan.</p></article>
        <article className={styles.dualCard}><div className={styles.dualIcon}><BarChart3 size={21}/></div><span>02 / BUSINESS</span><h3>Untuk pemilik bisnis</h3><p>Atur tautan tujuan dan pantau aktivitas kartu melalui dashboard yang sudah termasuk dalam pembelian.</p></article>
      </section>

      <section className={styles.access}>
        <div><span className={styles.sectionEyebrow}>SELALU ADA PILIHAN</span><h2>Satu kartu.<br/><em>Dua cara akses.</em></h2></div>
        <div className={styles.accessOptions}><article><Nfc size={23}/><div><b>NFC</b><p>Dekatkan ponsel yang mendukung NFC ke kartu untuk membuka tautan.</p></div></article><article><QrCode size={23}/><div><b>QR Code</b><p>Gunakan kamera ponsel untuk memindai QR ketika NFC tidak tersedia.</p></div></article></div>
      </section>

      <section className={styles.close}>
        <div><span className={styles.sectionEyebrow}>MULAI DARI SINI</span><h2>Buat pengalaman<br/><em>lebih mudah diingat.</em></h2></div>
        <div><p>Pilih desain kartu DiTapAja yang sesuai dengan bisnismu dan mulai permudah pelanggan berbagi pengalaman.</p><Link href="/koleksi" className={styles.closeLink}>Jelajahi koleksi <ArrowUpRight size={17}/></Link></div>
      </section>
      <footer className={styles.footer}><Link href="/" className={styles.footerBrand} aria-label="DiTapAja — Beranda"><img src="/brand/ditapaja-wordmark-white.png" alt="DiTapAja" width="300" height="74"/></Link><span>© 2026 DiTapAja</span><div><Link href="/faq">FAQ</Link><Link href="/kontak">Kontak</Link><Link href="/kebijakan-privasi">Privasi</Link></div></footer>
    </main>
  );
}
