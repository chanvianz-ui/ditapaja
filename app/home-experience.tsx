"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type CSSProperties } from "react";
import { ArrowDownRight, ArrowUpRight, BarChart3, Check, Link2, MapPin, Nfc, QrCode, Smartphone, Star, RotateCcw, Wifi, MessageCircle, Coffee, CalendarDays } from "lucide-react";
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


type UseCaseKey = "review" | "menu" | "whatsapp" | "booking";

function UseCaseExplorer() {
  const [active, setActive] = useState<UseCaseKey>("review");
  const cases = {
    review: { label: "GOOGLE REVIEW", title: "Lebih mudah meminta ulasan.", description: "Arahkan pelanggan langsung ke halaman review bisnismu setelah mereka menikmati layanan.", step: "Pelanggan tap kartu → halaman review terbuka → pelanggan menulis ulasan.", previewTitle: "Bagaimana pengalamanmu?", previewBody: "Bagikan pengalamanmu bersama kami.", action: "Beri ulasan", icon: Star },
    menu: { label: "MENU DIGITAL", title: "Menu selalu mudah ditemukan.", description: "Letakkan kartu di meja atau kasir agar pelanggan bisa membuka menu digital dari ponsel mereka.", step: "Pelanggan scan QR atau tap kartu → menu digital terbuka.", previewTitle: "Explore our menu.", previewBody: "Lihat pilihan menu dan informasi terbaru.", action: "Lihat menu", icon: Coffee },
    whatsapp: { label: "WHATSAPP", title: "Percakapan dimulai lebih cepat.", description: "Hubungkan kartu ke WhatsApp bisnis agar pelanggan bisa langsung bertanya atau menghubungi tim.", step: "Pelanggan tap kartu → WhatsApp bisnis terbuka.", previewTitle: "Ada yang bisa kami bantu?", previewBody: "Mulai percakapan dengan tim bisnis.", action: "Chat sekarang", icon: MessageCircle },
    booking: { label: "BOOKING & RESERVASI", title: "Akses pemesanan tanpa mencari-cari.", description: "Arahkan pelanggan ke halaman reservasi atau formulir booking yang sudah digunakan bisnismu.", step: "Pelanggan tap kartu → halaman booking terbuka.", previewTitle: "Make a reservation.", previewBody: "Pilih jadwal dan kirim permintaan reservasi.", action: "Buat reservasi", icon: CalendarDays }
  };
  const item = cases[active];
  const PreviewIcon = item.icon;

  return (
    <section className="dt-usecase-section" id="use-case">
      <div className="dt-usecase-heading">
        <div><span className="dt-usecase-kicker">POSSIBILITIES</span><h2>Satu kartu.<br/><em>Banyak kemungkinan.</em></h2></div>
        <p>Gunakan kartu NFC untuk mengarahkan pelanggan ke tautan yang paling dibutuhkan bisnismu. Pilih contoh penggunaan di bawah ini.</p>
      </div>
      <div className="dt-usecase-layout">
        <div className="dt-usecase-options" role="tablist" aria-label="Contoh penggunaan kartu NFC">
          {(Object.keys(cases) as UseCaseKey[]).map((key) => {
            const option = cases[key];
            const Icon = option.icon;
            return <button key={key} type="button" role="tab" id={"dt-usecase-tab-" + key} aria-selected={active === key} aria-controls="dt-usecase-panel" className={"dt-usecase-option" + (active === key ? " is-active" : "")} onClick={() => setActive(key)}>
              <span className="dt-usecase-option-icon"><Icon size={18}/></span><span><small>{option.label}</small><strong>{option.title}</strong></span><ArrowUpRight size={16}/>
            </button>;
          })}
        </div>
        <div className="dt-usecase-preview" id="dt-usecase-panel" role="tabpanel" aria-labelledby={"dt-usecase-tab-" + active}>
          <div className="dt-usecase-preview-top"><span><i/> LIVE USE-CASE PREVIEW</span><span>EXAMPLE {String((Object.keys(cases) as UseCaseKey[]).indexOf(active) + 1).padStart(2, "0")} / 04</span></div>
          <div className="dt-usecase-preview-content">
            <div className="dt-usecase-phone"><div className="dt-usecase-phone-top"><span>9:41</span><span>●●● ▰</span></div><div className="dt-usecase-phone-screen">
              <span className="dt-usecase-preview-icon"><PreviewIcon size={22}/></span><small>DITAPAJA · DESTINATION PREVIEW</small><strong>{item.previewTitle}</strong><p>{item.previewBody}</p><span className="dt-usecase-preview-button">{item.action}<ArrowUpRight size={13}/></span><span className="dt-usecase-preview-url">Contoh tampilan tujuan</span>
            </div><span className="dt-usecase-phone-home"/></div>
            <div className="dt-usecase-explainer"><span className="dt-usecase-label">CUSTOMER JOURNEY</span><h3>{item.title}</h3><p>{item.description}</p><div className="dt-usecase-flow"><Nfc size={16}/><span>{item.step}</span></div><a href="/koleksi" className="dt-usecase-cta">Pilih kartu NFC <ArrowUpRight size={16}/></a></div>
          </div>
          <p className="dt-usecase-disclaimer">Ilustrasi alur penggunaan. Tujuan akhir mengikuti tautan yang diatur pemilik kartu.</p>
        </div>
      </div>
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

function HeroProductObject() {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [connection, setConnection] = useState<"idle" | "nfc" | "qr">("idle");
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [dashboardTab, setDashboardTab] = useState<"activity" | "cards">("activity");
  const [tapCount, setTapCount] = useState(0);
  const handleMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -13, y: x * 16 });
  };
  const simulateNfc = () => {
    setConnection("nfc");
    setFlipped(false);
    setTapCount((count) => count + 1);
  };
  const simulateQr = () => {
    setConnection("qr");
    setFlipped(true);
  };
  return (
    <div className={"dt-home-object-stage" + (connection !== "idle" ? " is-connected" : "") + (connection === "nfc" ? " is-nfc-active" : connection === "qr" ? " is-qr-active" : "")} aria-label="Kartu NFC DiTapAja dan pratinjau dashboard interaktif">
      <div className="dt-home-stage-grid" aria-hidden="true"/>
      <div className="dt-home-object-shadow"/>
      <div className="dt-home-orbit dt-home-orbit-one"/><div className="dt-home-orbit dt-home-orbit-two"/>
      <div className="dt-home-signal"><span/><span/><span/><i><Wifi size={17}/></i></div>
      <div className="dt-home-stage-label"><i/> PRODUCT EXPERIENCE <span>01 / 03</span></div>
      <div className="dt-home-float-panel dt-home-float-analytics">
        <span className="dt-home-float-eyebrow"><i/> LIVE DASHBOARD PREVIEW</span>
        <strong>Insight <em>at a glance.</em></strong>
        <div className="dt-home-mini-chart" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
        <span className="dt-home-float-foot"><BarChart3 size={13}/> Aktivitas kartu dalam satu tempat</span>
      </div>
      <div className="dt-home-float-panel dt-home-float-scan">
        <span className="dt-home-float-icon">{connection === "qr" ? <QrCode size={16}/> : <Nfc size={16}/>}</span>
        <span><strong>{connection === "nfc" ? "NFC connected" : connection === "qr" ? "QR detected" : "Ready to connect"}</strong><small>{connection === "nfc" ? "Tap berhasil disimulasikan" : connection === "qr" ? "QR berhasil dipindai" : "Pilih cara untuk mencoba"}</small></span>
        <i/>
      </div>
      <div className="dt-home-card-halo" aria-hidden="true"/>
      <button type="button" className={"dt-home-object-card" + (flipped ? " is-flipped" : "")}
        onClick={() => setFlipped((value) => !value)}
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        style={{ "--card-tilt-x": tilt.x + "deg", "--card-tilt-y": tilt.y + "deg" } as CSSProperties}
        aria-pressed={flipped}
        aria-label={flipped ? "Tampilkan sisi depan kartu" : "Balik kartu untuk melihat fitur NFC dan QR"}>
        <span className="dt-home-object-face dt-home-object-front">
          <span className="dt-home-object-brand"><BrandMark/> DITAPAJA <small>REVIEW CARD</small></span>
          <strong>YOUR<br/><em>review</em><br/>STARTS HERE.</strong>
          <span className="dt-home-object-bottom">NFC REVIEW CARD <span>QR READY</span></span>
        </span>
        <span className="dt-home-object-face dt-home-object-back">
          <span className="dt-home-object-brand"><BrandMark/> DITAPAJA · CONNECT</span>
          <span className="dt-home-object-qr"><QrCode size={74}/></span>
          <strong>ONE TAP.<br/><em>ONE SCAN.</em></strong>
          <span className="dt-home-object-bottom">NFC CHIP INSIDE <span>SCAN TO CONNECT</span></span>
        </span>
        <span className="dt-home-object-card-hint">{flipped ? "TAP TO VIEW FRONT" : "TAP TO FLIP"}</span>
      </button>
      <div className="dt-home-connection-path" aria-hidden="true"><span/><i/><span/></div>
      <div className="dt-home-object-controls" aria-label="Simulasi pengalaman kartu">
        <button type="button" className={connection === "nfc" ? "is-active" : ""} aria-pressed={connection === "nfc"} onClick={simulateNfc}><Nfc size={14}/> Simulasikan NFC</button>
        <button type="button" className={connection === "qr" ? "is-active" : ""} aria-pressed={connection === "qr"} onClick={simulateQr}><QrCode size={14}/> Scan QR</button>
        <button type="button" className={dashboardOpen ? "is-active" : ""} aria-expanded={dashboardOpen} onClick={() => setDashboardOpen((value) => !value)}><BarChart3 size={14}/> Dashboard</button>
      </div>
      {connection !== "idle" && <div className="dt-home-connection-toast" role="status"><span><Check size={13}/></span><div><strong>{connection === "nfc" ? "Tap berhasil!" : "QR berhasil dipindai!"}</strong><small>{connection === "nfc" ? "Ponsel siap membuka halaman tujuan." : "Kode QR membawa pelanggan ke tautan tujuan."}</small></div><button type="button" onClick={() => setConnection("idle")} aria-label="Tutup notifikasi">×</button></div>}
      {dashboardOpen && <div className="dt-home-dashboard-pop">
        <div className="dt-home-dashboard-top"><span>YOUR WORKSPACE</span><button type="button" onClick={() => setDashboardOpen(false)} aria-label="Tutup dashboard preview">×</button></div>
        <strong>Semua kartu, satu dashboard.</strong>
        <div className="dt-home-dashboard-tabs" role="tablist" aria-label="Dashboard preview"><button type="button" role="tab" aria-selected={dashboardTab === "activity"} className={dashboardTab === "activity" ? "is-active" : ""} onClick={() => setDashboardTab("activity")}>Aktivitas</button><button type="button" role="tab" aria-selected={dashboardTab === "cards"} className={dashboardTab === "cards" ? "is-active" : ""} onClick={() => setDashboardTab("cards")}>Kartu</button></div>
        {dashboardTab === "activity" ? <div className="dt-home-dashboard-data"><span><small>SIMULASI TAP</small><b>{tapCount}</b></span><span><small>STATUS</small><b>Aktif</b></span></div> : <div className="dt-home-dashboard-card-row"><Nfc size={16}/><span><b>Review Card</b><small>NFC + QR · Active</small></span><i/></div>}
        <small className="dt-home-dashboard-note">Pratinjau interaktif · data simulasi</small>
      </div>}
      <span className="dt-home-object-caption">A PHYSICAL TOUCHPOINT FOR YOUR BUSINESS · INTERACTIVE 3D</span>
    </div>
  );
}

function HeroCardSpotlight() {
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState<"ready" | "nfc" | "qr">("ready");
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [tapCount, setTapCount] = useState(0);
  const [clock, setClock] = useState("--:--:--");
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragOrigin = useRef({ x: 0, y: 0 });
  const moved = useRef(false);

  useEffect(() => {
    const updateClock = () => setClock(new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).format(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const moveCard = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (dragging) {
      const dx = event.clientX - dragOrigin.current.x;
      const dy = event.clientY - dragOrigin.current.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) moved.current = true;
      setDragOffset({ x: dx, y: dy });
      return;
    }
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - .5;
    const py = (event.clientY - rect.top) / rect.height - .5;
    setTilt({ x: py * -12, y: px * 15 });
  };
  const startDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    moved.current = false;
    dragOrigin.current = { x: event.clientX, y: event.clientY };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const finishDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!dragging) return;
    const target = document.querySelector(".dt-spotlight-map-preview");
    const rect = target?.getBoundingClientRect();
    const dropped = !!rect && event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
    setDragging(false);
    setDragOffset({ x: 0, y: 0 });
    setTilt({ x: 0, y: 0 });
    if (dropped) {
      setMapOpen(true);
      setMode("nfc");
      setTapCount((value) => value + 1);
      setFlipped(false);
    }
  };
  const runNfc = () => {
    setMode("nfc");
    setFlipped(false);
    setTapCount((value) => value + 1);
    setMapOpen(true);
  };
  const runQr = () => {
    setMode("qr");
    setFlipped(true);
    setMapOpen(true);
  };

  return (
    <div className={"dt-product-spotlight" + (mode !== "ready" ? " is-active" : "")}>
      <div className="dt-spotlight-topline"><span><i/> TRY THE EXPERIENCE</span></div>
      <div className="dt-spotlight-scene">
        <div className="dt-spotlight-orbit dt-spotlight-orbit-a"/>
        <div className="dt-spotlight-orbit dt-spotlight-orbit-b"/>
        <div className="dt-spotlight-glow"/>
        <button
          type="button"
          className={"dt-spotlight-card" + (flipped ? " is-flipped" : "") + (dragging ? " is-dragging" : "")}
          onClick={() => { if (!moved.current) { setFlipped((value) => !value); setMode("ready"); } }}
          onPointerDown={startDrag}
          onPointerMove={moveCard}
          onPointerUp={finishDrag}
          onPointerCancel={() => { setDragging(false); setDragOffset({ x: 0, y: 0 }); }}
          onLostPointerCapture={() => { setDragging(false); setDragOffset({ x: 0, y: 0 }); }}
          onPointerLeave={() => { if (!dragging) setTilt({ x: 0, y: 0 }); }}
          style={{ "--spotlight-tilt-x": tilt.x + "deg", "--spotlight-tilt-y": tilt.y + "deg", "--spotlight-drag-x": dragOffset.x + "px", "--spotlight-drag-y": dragOffset.y + "px" } as CSSProperties}
          aria-label={flipped ? "Balik kartu ke sisi depan atau seret ke pratinjau peta" : "Balik kartu atau seret ke pratinjau peta"}
          aria-pressed={flipped}
        >
          <span className="dt-spotlight-face dt-spotlight-front">
            <span className="dt-spotlight-brand"><BrandMark/> DITAPAJA <small>REVIEW CARD</small></span>
            <span className="dt-spotlight-title">MAKE IT<br/><em>easier.</em></span>
            <span className="dt-spotlight-card-foot"><span>DESIGNED FOR YOUR BUSINESS</span><Nfc size={20}/></span>
          </span>
          <span className="dt-spotlight-face dt-spotlight-back">
            <span className="dt-spotlight-brand"><BrandMark/> DITAPAJA <small>SCAN TO OPEN</small></span>
            <span className="dt-spotlight-qr"><QrCode size={82}/></span>
            <span className="dt-spotlight-back-title">TAP OR<br/><em>SCAN.</em></span>
            <span className="dt-spotlight-card-foot"><span>YOUR DESTINATION</span><ArrowUpRight size={18}/></span>
          </span>
        </button>
        <div className="dt-spotlight-float dt-spotlight-float-top"><span className="dt-spotlight-float-icon"><Wifi size={15}/></span><span><b>{mode === "nfc" ? "Connected" : mode === "qr" ? "QR detected" : "Ready when you are"}</b><small>{mode === "ready" ? "Drag the card to the phone" : mode === "nfc" ? "Destination preview opened" : "QR scan simulated"}</small></span><i/></div>
        <div className="dt-spotlight-float dt-spotlight-float-bottom"><span className="dt-spotlight-float-icon"><MapPin size={15}/></span><span><b>Destination preview</b><small>Interactive map card</small></span></div>
        <div className="dt-spotlight-map-preview" id="dt-spotlight-map-preview" aria-live="polite">
          <div className="dt-spotlight-map-preview-head"><span><MapPin size={12}/> GOOGLE MAPS PREVIEW</span><time className="dt-spotlight-map-preview-clock">{clock}</time></div>
          <div className="dt-spotlight-map-art" aria-label="Ilustrasi peta lokasi"><span className="dt-spotlight-map-pin"><MapPin size={17}/></span></div>
          <a href="https://maps.app.goo.gl/kQR7hMfPdd7EKAh6" target="_blank" rel="noopener noreferrer">Buka lokasi tujuan <ArrowUpRight size={13}/></a>
        </div>
        <span className="dt-spotlight-drop-hint"><Smartphone size={13}/> SERET KARTU KE AREA PONSEL</span>
      </div>
      <div className="dt-spotlight-bottom">
        <span role="status">{mode === "nfc" ? "Terhubung — pratinjau tujuan terbuka." : mode === "qr" ? "QR berhasil dipindai secara simulasi." : "Flip kartu atau seret ke area ponsel untuk mencoba."}</span>
        <div>
          <button type="button" className={"dt-spotlight-tap" + (mode === "nfc" ? " is-active" : "")} onClick={runNfc}><Nfc size={14}/> Simulasikan tap</button>
          <button type="button" className={"dt-spotlight-flip" + (mode === "qr" ? " is-active" : "")} onClick={runQr}><QrCode size={13}/> Scan QR</button>
          <button type="button" className="dt-spotlight-flip" onClick={() => setDashboardOpen((value) => !value)} aria-expanded={dashboardOpen}><BarChart3 size={13}/> Dashboard</button>
        </div>
      </div>
      {dashboardOpen && <div className="dt-spotlight-dashboard">
        <div><span>DITAPAJA WORKSPACE</span><button type="button" onClick={() => setDashboardOpen(false)} aria-label="Tutup preview dashboard">×</button></div>
        <strong>Aktivitas kartu</strong>
        <section><span><small>SIMULASI TAP</small><b>{tapCount}</b></span><span><small>METODE</small><b>{mode === "ready" ? "Menunggu" : mode === "nfc" ? "NFC" : "QR"}</b></span></section>
        <small>Pratinjau interaktif · bukan data akun asli</small>
      </div>}
    </div>
  );
}

export default function Home() {
  return <main className="dt-next-home dt-editorial-home dt-home-rebuild" id="top">
    <div className="dt-home-scroll-progress" aria-hidden="true"/>
    <HomeMotionController/>
    <SiteHeader/>

    <section className="ed-hero dt-clean-hero dt-product-hero">
      <div className="dt-clean-hero-grid dt-product-hero-grid">
        <div className="ed-hero-copy dt-clean-hero-copy dt-product-hero-copy">
          <span className="home-kicker"><i/> NFC REVIEW CARD · DASHBOARD GRATIS</span>
          <h1>Make every<br/><em>tap count.</em></h1>
          <p className="ed-hero-lead">Beri pelanggan cara yang lebih praktis untuk membuka halaman review bisnismu. Satu kartu NFC, satu scan QR, tanpa aplikasi tambahan.</p>
          <div className="ed-hero-actions">
            <a href="#koleksi" className="ed-button">Temukan kartu <ArrowUpRight size={17}/></a>
            <a href="#cara-kerja" className="ed-text-link">Cara kerjanya <ArrowDownRight size={16}/></a>
          </div>
          <div className="dt-product-hero-proof">
            <span><Nfc size={16}/> Tap dengan NFC</span><span><QrCode size={16}/> Scan dengan QR</span><span><Check size={16}/> Dashboard gratis</span>
          </div>
          <div className="dt-product-hero-note"><span>MADE FOR EVERYDAY BUSINESS</span><span>DITAPAJA®</span></div>
        </div>
        <div className="dt-product-hero-visual"><HeroCardSpotlight/></div>
      </div>
    </section>

    <section className="nx-collection ed-collection" id="koleksi">
      <div className="ed-section-heading">
        <div><span className="home-section-index">THE COLLECTION</span><h2>Find your<br/>business <em>style.</em></h2></div>
        <p>Pilih tampilan yang paling cocok untuk bisnismu. Setiap kartu sudah dilengkapi NFC, QR Code, dan dashboard gratis.</p>
      </div>
      <ProductCarousel products={products}/>
    </section>

    <HowItWorks/>

    <UseCaseExplorer/>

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
