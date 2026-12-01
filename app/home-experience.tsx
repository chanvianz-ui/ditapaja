"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type CSSProperties } from "react";
import { ArrowUpRight, BarChart3, Check, Link2, MapPin, MessageCircle, Nfc, QrCode, Smartphone, Wifi } from "lucide-react";
import SiteHeader from "./components/site-header";
import ProductCarousel from "./components/product-carousel";
import { PRODUCT_LIST } from "./lib/product-catalog";

const products = PRODUCT_LIST;

function BrandMark() {
  return <span className="dt-v2-brand-mark" aria-hidden="true"><i/><i/><i/></span>;
}

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    {
      number: "Tap",
      eyebrow: "THE FIRST CONTACT",
      title: "Tap or scan.",
      description: "Pelanggan cukup mendekatkan smartphone ke kartu NFC atau memindai QR Code yang tersedia. Tidak perlu aplikasi tambahan.",
      note: "NFC + QR CODE",
      visual: "tap",
      visualTitle: "One simple tap.",
      visualCopy: "Dekatkan ponsel. Kartu akan terbaca otomatis."
    },
    {
      number: "Open",
      eyebrow: "INSTANT REDIRECT",
      title: "Your page opens.",
      description: "Browser langsung membuka tautan tujuan yang sudah kamu atur. Pengalaman tetap cepat, familiar, dan mudah diikuti.",
      note: "DIRECT TO YOUR LINK",
      visual: "open",
      visualTitle: "Straight to the point.",
      visualCopy: "Tidak ada aplikasi yang harus diunduh."
    },
    {
      number: "Review",
      eyebrow: "THE MOMENT THAT MATTERS",
      title: "Leave a review.",
      description: "Pelanggan tiba di halaman review bisnismu dan bisa membagikan pengalaman mereka dengan lebih praktis.",
      note: "READY FOR FEEDBACK",
      visual: "review",
      visualTitle: "Make feedback easier.",
      visualCopy: "Satu langkah lebih dekat ke ulasan pelanggan."
    }
  ];
  const step = steps[activeStep];

  return (
    <section className="dt-how-section" id="cara-kerja">
      <div className="dt-how-heading">
        <div>
          <span className="dt-how-kicker">HOW IT WORKS</span>
          <h2>From a tap<br/>to a <em>review.</em></h2>
        </div>
        <p>Teknologi di baliknya sederhana. Pengalaman pelanggan juga harus begitu.</p>
      </div>

      <div className="dt-how-workspace">
        <div className="dt-how-steps" role="tablist" aria-label="Tahapan penggunaan DiTapAja">
          {steps.map((item, index) => (
            <button
              key={item.number}
              type="button"
              role="tab"
              id={"dt-how-tab-" + index}
              aria-selected={activeStep === index}
              aria-controls="dt-how-panel"
              tabIndex={activeStep === index ? 0 : -1}
              className={"dt-how-step" + (activeStep === index ? " is-active" : "")}
              onClick={() => setActiveStep(index)}
              onKeyDown={(event) => {
                const key = event.key;
                if (key !== "ArrowRight" && key !== "ArrowDown" && key !== "ArrowLeft" && key !== "ArrowUp" && key !== "Home" && key !== "End") return;
                event.preventDefault();
                const nextIndex = key === "Home"
                  ? 0
                  : key === "End"
                    ? steps.length - 1
                    : (index + (key === "ArrowRight" || key === "ArrowDown" ? 1 : -1) + steps.length) % steps.length;
                setActiveStep(nextIndex);
                document.getElementById("dt-how-tab-" + nextIndex)?.focus();
              }}
            >
              <span className="dt-how-step-number">{item.number}</span>
              <span className="dt-how-step-label">{item.title}</span>
              <span className="dt-how-step-indicator">{activeStep === index ? <Check size={15}/> : <ArrowUpRight size={14}/>}</span>
            </button>
          ))}
        </div>

        <div className="dt-how-panel" id="dt-how-panel" role="tabpanel" aria-labelledby={"dt-how-tab-" + activeStep}>
          <div className="dt-how-copy" key={step.number}>
            <span className="dt-how-eyebrow">{step.eyebrow}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
            <div className="dt-how-note"><span><i/>{step.note}</span><span>THE CUSTOMER JOURNEY</span></div>
          </div>

          <div className={"dt-how-visual dt-how-visual-" + step.visual} role="img" aria-label={step.visualTitle}>
            <div className="dt-how-visual-grid"/>
            <div className="dt-how-visual-orbit"/>
            <div className="dt-how-visual-core">
              {activeStep === 0 ? (
                <>
                  <div className="dt-how-mini-card"><span>DITAPAJA®</span><b>YOUR<br/><em>review</em><br/>STARTS HERE.</b><small>NFC · QR</small></div>
                  <div className="dt-how-mini-phone"><span/><Smartphone size={31}/><i/></div>
                  <div className="dt-how-signal"><i/><i/><i/></div>
                </>
              ) : activeStep === 1 ? (
                <>
                  <div className="dt-how-browser"><div className="dt-how-browser-bar"><i/><i/><i/><span>YOUR DESTINATION</span></div><div className="dt-how-browser-content"><span className="dt-how-browser-mark">D.</span><b>Business<br/><em>destination.</em></b><small>OPENED IN YOUR BROWSER</small><div className="dt-how-browser-line"/></div></div>
                  <div className="dt-how-link-orbit"><Link2 size={22}/></div>
                </>
              ) : (
                <>
                  <div className="dt-how-review-card"><span>YOUR EXPERIENCE</span><b>How was<br/>your visit?</b><div className="dt-how-stars">★★★★★</div><small>SHARE YOUR FEEDBACK</small><div className="dt-how-review-line"/></div>
                   
                </>
              )}
            </div>
            <div className="dt-how-visual-caption"><span><i/> {step.visualTitle}</span><small>{step.visualCopy}</small></div>
             
          </div>
        </div>
        <div className="dt-how-progress" aria-hidden="true"><span style={{width: ((activeStep + 1) / 3 * 100) + "%"}}/></div>
      </div>
      <div className="dt-how-footer"><span>DESIGNED TO FEEL EFFORTLESS.</span><span>NFC FIRST. QR ALWAYS READY.</span></div>
    </section>
  );
}


function HomeMotionController() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".dt-home-rebuild");
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("section, .dt-home-object-stage, .dt-collection-stage, .dt-behind-panel, .dt-closing-main"));
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--home-scroll-progress", maxScroll > 0 ? String(window.scrollY / maxScroll * 100) + "%" : "0%");
    };
    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduced) return;
      const bounds = root.getBoundingClientRect();
      root.style.setProperty("--home-pointer-x", String(event.clientX - bounds.left) + "px");
      root.style.setProperty("--home-pointer-y", String(event.clientY - bounds.top) + "px");
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    root.addEventListener("pointermove", updatePointer, { passive: true });
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach((element) => element.classList.add("is-in-view"));
      return () => {
        window.removeEventListener("scroll", updateProgress);
        root.removeEventListener("pointermove", updatePointer);
      };
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });
    targets.forEach((element) => {
      element.classList.add("dt-reveal");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      root.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  return null;
}

function HeroExperience() {
  const [state, setState] = useState<"ready" | "connected" | "scanned">("ready");
  const [tapCount, setTapCount] = useState(0);
  const [clock, setClock] = useState("--:--");
  const [dashboardOpen, setDashboardOpen] = useState(false);

  useEffect(() => {
    const update = () => setClock(new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", hour12: false
    }).format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const connectNfc = () => {
    setState("connected");
    setTapCount((count) => count + 1);
  };

  const scanQr = () => setState("scanned");

  return (
    <section className="dt-orbit-hero" aria-labelledby="dt-orbit-title">
      <div className="dt-orbit-hero-noise" aria-hidden="true"/>
      <div className="dt-orbit-hero-grid">
        <div className="dt-orbit-copy">
          <span className="dt-orbit-eyebrow"><i/> NFC REVIEW CARD <b/> DASHBOARD GRATIS</span>
          <h1 id="dt-orbit-title">Make your<br/><em>first impression</em><br/>effortless.</h1>
          <p>Satu kartu untuk menghubungkan pelanggan ke halaman review bisnismu. Cukup tap atau scan — tanpa aplikasi tambahan.</p>
          <div className="dt-orbit-actions">
            <a href="#koleksi" className="dt-orbit-primary">Pilih kartu <ArrowUpRight size={17}/></a>
            <a href="#cara-kerja" className="dt-orbit-secondary">Lihat cara kerja <span>↘</span></a>
          </div>
          <div className="dt-orbit-trust">
            <span><Nfc size={15}/> NFC siap pakai</span>
            <span><QrCode size={15}/> QR alternatif</span>
            <span><Check size={15}/> Dashboard gratis</span>
          </div>
          <div className="dt-orbit-index"><span>DITAPAJA®</span><span>MADE FOR EVERYDAY BUSINESS</span></div>
        </div>

        <div className="dt-orbit-stage">
          <div className="dt-orbit-stage-aura" aria-hidden="true"/>
          <div className="dt-orbit-ring dt-orbit-ring-one" aria-hidden="true"/>
          <div className="dt-orbit-ring dt-orbit-ring-two" aria-hidden="true"/>
          <div className="dt-orbit-stage-label"><span>LIVE PRODUCT DEMO</span><span><i/> INTERACTIVE</span></div>

          <div className={"dt-orbit-phone" + (state !== "ready" ? " is-open" : "")}>
            <div className="dt-orbit-phone-island"/>
            <div className="dt-orbit-phone-status"><span>{clock}</span><span>●●● ▰</span></div>
            <div className="dt-orbit-phone-screen">
              <div className="dt-orbit-phone-brand"><BrandMark/><span>DITAPAJA</span><small>REVIEW EXPERIENCE</small></div>
              {state === "ready" ? (
                <div className="dt-orbit-phone-welcome">
                  <span className="dt-orbit-google-mark">G</span>
                  <small>GOOGLE REVIEW</small>
                  <strong>How was your<br/><em>experience?</em></strong>
                  <div className="dt-orbit-stars">★★★★★</div>
                  <p>Your feedback means a lot to us.</p>
                  <span className="dt-orbit-phone-button">Write a review <ArrowUpRight size={13}/></span>
                </div>
              ) : (
                <div className="dt-orbit-phone-success" role="status">
                  <span><Check size={25}/></span>
                  <small>{state === "connected" ? "NFC CONNECTION" : "QR SCAN"}</small>
                  <strong>Thank you for<br/><em>being here.</em></strong>
                  <p>Terima kasih telah berkontribusi untuk bisnis ini.</p>
                  <div className="dt-orbit-phone-rating">★★★★★</div>
                </div>
              )}
            </div>
            <div className="dt-orbit-phone-home"/>
          </div>

          <button type="button" className={"dt-orbit-card" + (state !== "ready" ? " is-tapped" : "")} onClick={connectNfc} aria-label="Simulasikan tap kartu NFC">
            <span className="dt-orbit-card-top"><BrandMark/><span>DITAPAJA<small>REVIEW CARD</small></span><Nfc size={19}/></span>
            <span className="dt-orbit-card-message">A better<br/><em>way to connect.</em></span>
            <span className="dt-orbit-card-bottom"><span>NFC ENABLED</span><span>01 / DT</span></span>
            <span className="dt-orbit-card-tap"><Wifi size={13}/> TAP TO TRY</span>
          </button>

          <div className="dt-orbit-live-chip"><span><i/>{state === "ready" ? "READY TO CONNECT" : state === "connected" ? "NFC CONNECTED" : "QR SCANNED"}</span><small>{state === "ready" ? "Your phone is waiting" : "Destination opened successfully"}</small></div>
          <div className="dt-orbit-map-chip"><MapPin size={14}/><span><b>Google Maps</b><small>Destination preview</small></span><span className="dt-orbit-map-time">{clock}</span></div>
          <div className="dt-orbit-demo-controls">
            <button type="button" onClick={connectNfc} className={state === "connected" ? "is-active" : ""}><Nfc size={14}/> Try NFC</button>
            <button type="button" onClick={scanQr} className={state === "scanned" ? "is-active" : ""}><QrCode size={14}/> Scan QR</button>
            <button type="button" onClick={() => setDashboardOpen((open) => !open)} aria-expanded={dashboardOpen}><BarChart3 size={14}/> Dashboard</button>
          </div>
          {dashboardOpen && <div className="dt-orbit-dashboard">
            <div><span>DITAPAJA WORKSPACE</span><button type="button" onClick={() => setDashboardOpen(false)} aria-label="Tutup preview">×</button></div>
            <strong>Aktivitas kartu</strong>
            <section><span><small>SIMULASI TAP</small><b>{tapCount}</b></span><span><small>STATUS</small><b>{state === "ready" ? "Standby" : "Terhubung"}</b></span></section>
            <small>Data demo · bukan data akun asli</small>
          </div>}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return <main className="dt-next-home dt-editorial-home dt-home-rebuild" id="top">
    <div className="dt-home-scroll-progress" aria-hidden="true"/>
    <HomeMotionController/>
    <SiteHeader/>

    <HeroExperience/>

    <section className="nx-collection ed-collection" id="koleksi">
      <div className="ed-section-heading">
        <div><span className="home-section-index">THE COLLECTION</span><h2>Find your<br/>business <em>style.</em></h2></div>
        <p>Pilih tampilan yang paling cocok untuk bisnismu. Setiap kartu sudah dilengkapi NFC, QR Code, dan dashboard gratis.</p>
      </div>
      <ProductCarousel products={products}/>
    </section>

    <HowItWorks/>

    <section className="home-dashboard-story dt-behind" id="behind-the-card">
      <div className="dt-behind-copy">
        <span className="home-section-index">BEHIND THE CARD</span>
        <h2>More than<br/><em>a card.</em></h2>
        <p className="dt-behind-intro">Satu dashboard sederhana untuk mengelola kartu, mengatur tujuan, dan melihat aktivitas pelanggan.</p>
        <div className="dt-behind-quick-points"><span><Check size={14}/> Kelola kartu</span><span><Check size={14}/> Atur link tujuan</span><span><Check size={14}/> Pantau aktivitas</span></div>
        <a className="ed-button" href="/login">Buka dashboard <ArrowUpRight size={17}/></a>
      </div>
      <div className="dt-behind-visual">
        <div className="dt-behind-panel">
          <div className="dt-behind-panel-top"><div className="dt-behind-brand"><BrandMark/><span>DITAPAJA <i>STUDIO</i></span></div><span className="dt-behind-preview-tag">DASHBOARD PREVIEW</span></div>
          <div className="dt-behind-panel-heading"><div><small>YOUR WORKSPACE</small><b>Overview<span>.</span></b></div><span className="dt-behind-period">LAST 30 DAYS</span></div>
          <div className="dt-behind-metrics"><div><span>CARD MANAGEMENT</span><b>Kelola kartu</b><small>Atur kartu dalam satu tempat</small></div><div><span>DESTINATION LINKS</span><b>Atur tujuan</b><small>Perbarui tautan kapan saja</small></div></div>
          <div className="dt-behind-card-line"><Nfc size={16}/><b>Noir — Main counter</b><span>ACTIVE</span></div>
          <p className="dt-behind-data-note">Illustrative dashboard data</p>
        </div>
      </div>
    </section>

    <section className="home-closing dt-closing">
      <div className="dt-closing-top"><span>START WITH ONE TAP</span><span>DITAPAJA®</span></div>
      <div className="dt-closing-main">
        <div><p className="dt-closing-eyebrow">MAKE IT EASY TO BE REMEMBERED.</p><h2>Turn every<br/><em>tap into trust.</em></h2></div>
        <div className="dt-closing-action"><p>Mulai dengan satu kartu NFC. Beri pelanggan cara yang lebih cepat untuk menemukan dan mengulas bisnismu.</p><a className="ed-button" href="/koleksi">Temukan kartu kamu <ArrowUpRight size={17}/></a></div>
      </div>
      <div className="dt-closing-bottom"><span>ONE TAP CLOSER TO A GOOD REVIEW.</span><span>NFC AND QR READY</span></div>
    </section>

    <footer className="dt-footer dt-footer-redesign">
      <div className="dt-footer-main">
        <div className="dt-footer-brand-col">
          <a href="/" className="dt-footer-brand"><BrandMark/><span>DiTap<span>Aja</span></span></a>
          <p>Alat sederhana untuk membantu pelanggan menemukan halaman review bisnismu. Satu tap, satu pengalaman yang lebih mudah.</p>
          <span className="dt-footer-built">MADE FOR BETTER CUSTOMER EXPERIENCES.</span>
        </div>
        <div className="dt-footer-links">
          <div><small>JELAJAHI</small><a href="/koleksi">Koleksi kartu</a><a href="/cara-kerja">Cara kerja</a><a href="/faq">Pertanyaan umum</a></div>
          <div><small>AKUN & BANTUAN</small><a href="/login">Dashboard pengguna</a><a href="/activate">Aktivasi kartu</a><a href="/kontak">Hubungi kami</a></div>
        </div>
        <a className="dt-footer-contact" href="https://wa.me/6281321778081" target="_blank" rel="noopener noreferrer">
          <span className="dt-footer-contact-icon"><MessageCircle size={19}/></span>
          <span><small>BUTUH BANTUAN?</small><strong>Let’s talk.</strong><em>Chat langsung melalui WhatsApp</em></span>
          <ArrowUpRight size={18}/>
        </a>
      </div>
      <div className="dt-footer-bottom"><span>DiTapAja. Dibuat untuk pengalaman pelanggan yang lebih baik.</span><a href="#top">Kembali ke atas</a><span>ONE TAP CLOSER TO A GOOD REVIEW.</span></div>
    </footer>
  </main>;
}
