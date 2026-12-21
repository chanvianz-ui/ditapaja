"use client";

import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import homeStyles from "./home.module.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400","500","600","700","800"], display: "swap" });
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, ChevronLeft, Sparkles, Bookmark, Check, Clock3, Home as HomeIcon, Image as ImageIcon, Info, Link2, MapPin, MessageCircle, MoreHorizontal, Navigation, Nfc, PenLine, Phone, Search, Smartphone, Wifi, X } from "lucide-react";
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
      number: "01",
      title: "Atur tautan ulasan",
      eyebrow: "PENGATURAN AWAL",
      description: "Masukkan tautan Google Review bisnismu melalui dashboard. Setelah tersimpan, kartu NFC dan QR akan mengarahkan pelanggan ke tautan tersebut.",
      note: "CUKUP DIATUR SEKALI",
      visual: "setup",
      visualTitle: "Siapkan tujuan ulasan.",
      visualCopy: "Gunakan tautan ulasan milik bisnismu."
    },
    {
      number: "02",
      title: "Tap atau scan",
      eyebrow: "SAAT PELANGGAN SELESAI DILAYANI",
      description: "Pelanggan cukup mendekatkan ponsel yang mendukung NFC ke kartu, atau memindai QR Code menggunakan kamera. Tidak perlu memasang aplikasi.",
      note: "NFC ATAU QR CODE",
      visual: "tap",
      visualTitle: "Satu langkah untuk memulai.",
      visualCopy: "Ponsel membuka tautan dari kartu."
    },
    {
      number: "03",
      title: "Halaman ulasan terbuka",
      eyebrow: "TAUTAN LANGSUNG",
      description: "Pelanggan diarahkan ke halaman ulasan Google bisnismu melalui browser. Mereka tidak perlu mencari nama bisnis atau menemukan tautannya sendiri.",
      note: "TERBUKA DI BROWSER",
      visual: "open",
      visualTitle: "Langsung ke halaman tujuan.",
      visualCopy: "Tautan ulasan yang sudah kamu atur."
    },
    {
      number: "04",
      title: "Ulasan dikirim",
      eyebrow: "DARI PENGALAMAN PELANGGAN",
      description: "Pelanggan dapat memilih rating, menulis ulasan sesuai pengalaman, lalu mengirimkannya melalui Google. Keputusan untuk memberi ulasan tetap sepenuhnya di tangan pelanggan.",
      note: "SUKARELA DAN APA ADANYA",
      visual: "review",
      visualTitle: "Pengalaman mereka, cerita mereka.",
      visualCopy: "Pelanggan menulis dan mengirim ulasan sendiri."
    }
  ];
  const step = steps[activeStep];

  return (
    <section className="dt-how-section" id="cara-kerja" aria-labelledby="dt-how-title">
      <div className="dt-how-heading">
        <div>
          <span className="dt-how-kicker">CARA KERJA DITAPAJA</span>
          <h2 id="dt-how-title">Lebih mudah<br/>mengajak pelanggan <em>berbagi.</em></h2>
        </div>
        <p>Atur tautan ulasan sekali. Selanjutnya, pelanggan cukup tap kartu atau scan QR untuk menuju halaman ulasan bisnismu.</p>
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
                const nextIndex = key === "Home" ? 0 : key === "End" ? steps.length - 1 : (index + (key === "ArrowRight" || key === "ArrowDown" ? 1 : -1) + steps.length) % steps.length;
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
            <div className="dt-how-note"><span>{step.note}</span><span>ALUR PENGGUNAAN</span></div>
          </div>
          <div className={"dt-how-visual dt-how-visual-" + step.visual} role="img" aria-label={step.visualTitle}>
            <div className="dt-how-visual-grid"/>
            <div className="dt-how-visual-orbit"/>
            <div className="dt-how-visual-core">
              {activeStep === 0 ? (
                <div className="dt-how-setup-card">
                  <div className="dt-how-setup-head"><span>DITAPAJA DASHBOARD</span><span>TERSIMPAN</span></div>
                  <b>Tujuan ulasan</b>
                  <div className="dt-how-setup-field"><Link2 size={15}/><span>google.com/review/...</span><Check size={14}/></div>
                  <div className="dt-how-setup-foot"><span>TAUTAN BISNIS</span><span>SIAP DIGUNAKAN</span></div>
                </div>
              ) : activeStep === 1 ? (
                <>
                  <div className="dt-how-mini-card"><span>DITAPAJA®</span><b>YOUR<br/><em>review</em><br/>STARTS HERE.</b><small>NFC · QR</small></div>
                  <div className="dt-how-mini-phone"><span/><Smartphone size={31}/><i/></div>
                  <div className="dt-how-signal"><i/><i/><i/></div>
                </>
              ) : activeStep === 2 ? (
                <>
                  <div className="dt-how-browser"><div className="dt-how-browser-bar"><i/><i/><i/><span>GOOGLE REVIEW</span></div><div className="dt-how-browser-content"><span className="dt-how-browser-mark">G.</span><b>Halaman ulasan<br/><em>bisnismu.</em></b><small>TERBUKA DI BROWSER</small><div className="dt-how-browser-line"/></div></div>
                  <div className="dt-how-link-orbit"><Link2 size={22}/></div>
                </>
              ) : (
                <div className="dt-how-review-card"><span>ULASAN PELANGGAN</span><b>Bagaimana<br/>pengalamanmu?</b><div className="dt-how-stars">☆☆☆☆☆</div><small>TULIS ULASAN JUJUR</small><div className="dt-how-review-line"/></div>
              )}
            </div>
            <div className="dt-how-visual-caption"><span>{step.visualTitle}</span><small>{step.visualCopy}</small></div>
          </div>
        </div>
        <div className="dt-how-progress" aria-hidden="true"><span style={{width: ((activeStep + 1) / steps.length * 100) + "%"}}/></div>
      </div>
      <div className="dt-how-footer"><span>MUDAH DIAKSES PELANGGAN.</span><span>ULASAN TETAP SUKARELA.</span></div>
    </section>
  );
}

function RememberSection() {
  const [activeMoment, setActiveMoment] = useState(0);
  const moments = [
    { label: "TAP PERTAMA", title: "Satu langkah mudah.", sub: "Awal yang lebih praktis.", copy: "Pelanggan cukup tap kartu atau scan QR untuk langsung menuju halaman bisnismu.", tag: "DISCOVER" },
    { label: "PENGALAMAN", title: "Buat setiap kunjungan", sub: "lebih mudah diingat.", copy: "Bantu pelanggan menemukan informasi penting tanpa langkah yang berbelit.", tag: "CONNECT" },
    { label: "ULASAN", title: "Bagikan pengalaman", sub: "melalui ulasan.", copy: "Saat pengalaman terasa mudah, pelanggan punya jalan yang lebih jelas untuk meninggalkan ulasan.", tag: "REMEMBER" }
  ];
  const moment = moments[activeMoment];
  return (
    <section className="home-closing dt-closing dt-remember-section dt-remember-upgraded" aria-labelledby="dt-remember-title">
      <div className="dt-remember-top"><span>PENGALAMAN YANG BERKESAN</span><span>DITAPAJA / NFC REVIEW CARD</span></div>
      <div className="dt-remember-main">
        <div className="dt-remember-copy">
          <p className="dt-remember-eyebrow">PENGALAMAN PELANGGAN</p>
          <h2 id="dt-remember-title">Buat bisnis lebih<br/><em>mudah diingat.</em></h2>
          <p className="dt-remember-description">Permudah pelanggan menemukan informasi bisnismu dan membuka halaman ulasan setelah mendapatkan layanan.</p>
          <div className="dt-remember-actions">
            <a className="ed-button" href="/koleksi">Lihat koleksi <ArrowUpRight size={17}/></a>
            <a className="dt-remember-secondary" href="#cara-kerja">Cara kerja <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="dt-memory-experience" aria-label="Jelajahi perjalanan pelanggan dengan DiTapAja">
          <div className="dt-memory-stage-head"><span>ALUR PENGALAMAN PELANGGAN</span></div>
          <div className="dt-memory-scene" data-moment={activeMoment}>
            <div className="dt-memory-glow"/><div className="dt-memory-ring dt-memory-ring-a"/><div className="dt-memory-ring dt-memory-ring-b"/>
            <div className="dt-memory-card-object"><span className="dt-memory-brand"><i/><i/><i/> DiTapAja</span><span className="dt-memory-card-chip"><Nfc size={19}/></span><b>YOUR BUSINESS.<br/><em>ONE TAP AWAY.</em></b><small>NFC · QR READY</small></div>
            <div className="dt-memory-phone-object"><div className="dt-memory-phone-notch"/><div className="dt-memory-phone-top"><span>9:41</span><span className="dt-memory-status-icons" aria-label="Status perangkat"><i/><i/><i/><b/></span></div><div className="dt-memory-phone-content"><span className="dt-memory-phone-kicker">{moment.label}</span><b><span>{moment.title}</span><span>{moment.sub}</span></b><div className="dt-memory-phone-stars">★★★★★</div><small>{moment.tag}</small></div></div>
            <div className="dt-memory-signal"><i/><i/><i/></div>
          </div>
          <div className="dt-memory-controls" role="tablist" aria-label="Tahapan pengalaman pelanggan">
            {moments.map((item,index)=><button key={item.tag} type="button" role="tab" id={"dt-memory-tab-"+index} aria-selected={activeMoment===index} aria-controls="dt-memory-detail" tabIndex={activeMoment===index?0:-1} onClick={()=>setActiveMoment(index)}><span>0{index+1}</span><b>{item.tag}</b><i/></button>)}
          </div>
          <div className="dt-memory-detail" id="dt-memory-detail" role="tabpanel" aria-labelledby={"dt-memory-tab-"+activeMoment} key={activeMoment}><p>{moment.copy}</p><span>{moment.tag} <ArrowUpRight size={13}/></span></div>
        </div>
      </div>
      <div className="dt-remember-bottom"><span>SATU TAP MENUJU HALAMAN ULASAN.</span><span>NFC AND QR READY</span></div>
    </section>
  );
}


function OriginStorySection() {
  const [openQuestion, setOpenQuestion] = useState(0);
  const questions = [
    {
      question: "Kenapa rating dan ulasan penting bagi sebuah bisnis?",
      answer: "Sebelum mencoba tempat atau layanan baru, banyak orang mencari gambaran dari pengalaman pelanggan lain. Rating memberi kesan awal, sementara ulasan membantu calon pelanggan memahami kualitas layanan yang bisa mereka harapkan."
    },
    {
      question: "Kenapa pelanggan puas belum tentu meninggalkan ulasan?",
      answer: "Pelanggan bisa saja merasa puas dan berniat memberi ulasan. Namun setelah transaksi selesai, mereka harus mencari bisnis di Google dan menemukan halaman ulasannya sendiri. Langkah tambahan ini sering membuat niat itu tertunda atau terlupakan."
    },
    {
      question: "Jadi, kenapa kami menjual DiTapAja?",
      answer: "Karena bisnis tidak cukup hanya memberikan pengalaman yang baik—pelanggan juga perlu cara yang mudah untuk menceritakannya. DiTapAja membantu menghubungkan momen setelah pelanggan dilayani dengan halaman ulasan bisnis, cukup melalui satu tap atau scan QR."
    },
    {
      question: "Apakah DiTapAja bisa menaikkan rating Google?",
      answer: "DiTapAja tidak menjamin rating naik atau jumlah ulasan tertentu. Fungsinya mempermudah akses agar pelanggan yang ingin berbagi pengalaman dapat menuju halaman ulasan tanpa langkah pencarian yang panjang. Ulasan tetap ditulis secara sukarela oleh pelanggan."
    }
  ];

  return (
    <section className="dt-origin-section dt-origin-faq" id="cerita-ditapaja" aria-labelledby="dt-origin-title">
      <div className="dt-origin-shell">
        <div className="dt-origin-intro">
          <span className="dt-origin-kicker">RATING &amp; REVIEW BISNIS</span>
          <h2 id="dt-origin-title">Orang percaya<br/><em>pada pengalaman nyata.</em></h2>
          <p>Rating membentuk kesan pertama. Ulasan membantu calon pelanggan mengambil keputusan. Tapi pengalaman baik sering berhenti sebagai cerita yang tidak pernah dituliskan.</p>
          <a className="dt-origin-cta" href="#koleksi">Bantu pelanggan memberi ulasan <ArrowUpRight size={16}/></a>
        </div>
        <div className="dt-origin-faq-list" aria-label="Pertanyaan tentang rating dan ulasan bisnis">
          {questions.map((item, index) => {
            const isOpen = openQuestion === index;
            const answerId = "dt-origin-answer-" + index;
            return (
              <div className={"dt-origin-faq-item" + (isOpen ? " is-open" : "")} key={item.question}>
                <button
                  className="dt-origin-faq-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                >
                  <span className="dt-origin-faq-index">0{index + 1}</span>
                  <span className="dt-origin-faq-question">{item.question}</span>
                  <span className="dt-origin-faq-toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="dt-origin-faq-answer" id={answerId} hidden={!isOpen}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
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
    const sections = Array.from(root.querySelectorAll<HTMLElement>(":scope > section"));
    const revealTargets = Array.from(new Set([
      ...sections,
      ...Array.from(root.querySelectorAll<HTMLElement>(
        ".dt-motion-stage-v2, .dt-collection-stage, .dt-behind-panel, .dt-remember-art"
      ))
    ]));

    sections.forEach((section, index) => {
      section.classList.add("dt-scene");
      section.dataset.sceneDirection = index % 2 === 0 ? "left" : "right";
      section.style.setProperty("--scene-index", String(index));
    });

    let scrollFrame = 0;
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const updateScrollScene = () => {
      scrollFrame = 0;
      const viewport = window.innerHeight || 1;
      const maxScroll = document.documentElement.scrollHeight - viewport;
      root.style.setProperty(
        "--home-scroll-progress",
        maxScroll > 0 ? String(window.scrollY / maxScroll * 100) + "%" : "0%"
      );

      if (reduced) return;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, (viewport - rect.top) / (viewport + rect.height)));
        section.style.setProperty("--section-scroll-progress", progress.toFixed(4));
        const centerDistance = Math.abs((rect.top + rect.height / 2) - viewport / 2);
        section.classList.toggle(
          "is-scroll-active",
          centerDistance < viewport * 0.48 && rect.bottom > 0 && rect.top < viewport
        );
      });
    };

    const requestScrollScene = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollScene);
    };

    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduced) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        const bounds = root.getBoundingClientRect();
        root.style.setProperty("--home-pointer-x", String(pointerX - bounds.left) + "px");
        root.style.setProperty("--home-pointer-y", String(pointerY - bounds.top) + "px");
      });
    };

    requestScrollScene();
    window.addEventListener("scroll", requestScrollScene, { passive: true });
    window.addEventListener("resize", requestScrollScene, { passive: true });

    if (reduced) {
      revealTargets.forEach((element) => element.classList.add("dt-scene-ready", "is-in-view"));
      return () => {
        if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
        window.removeEventListener("scroll", requestScrollScene);
        window.removeEventListener("resize", requestScrollScene);
      };
    }

    root.addEventListener("pointermove", updatePointer, { passive: true });
    revealTargets.forEach((element) => element.classList.add("dt-scene-ready"));

    if (!( "IntersectionObserver" in window)) {
      revealTargets.forEach((element) => element.classList.add("is-in-view"));
    } else {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-in-view", entry.isIntersecting);
        });
      }, {
        threshold: 0.08,
        rootMargin: "0px 0px -7% 0px"
      });
      revealTargets.forEach((element) => observer.observe(element));

      return () => {
        observer.disconnect();
        if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
        if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
        window.removeEventListener("scroll", requestScrollScene);
        window.removeEventListener("resize", requestScrollScene);
        root.removeEventListener("pointermove", updatePointer);
      };
    }

    return () => {
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      window.removeEventListener("scroll", requestScrollScene);
      window.removeEventListener("resize", requestScrollScene);
      root.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  return null;
}

function HeroExperience() {
  const [connected, setConnected] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [phoneView, setPhoneView] = useState<"lock" | "review" | "write" | "photos" | "details" | "thanks">("lock");
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [rating, setRating] = useState(0);
  const [savedPlace, setSavedPlace] = useState(false);
  const [demoNow, setDemoNow] = useState<Date | null>(null);
  const phoneScreenRef = useRef<HTMLDivElement | null>(null);
  const dragStart = useRef<{x:number;y:number;vertical:boolean} | null>(null);
  const dragProgress = useRef(0);
  const suppressCardClick = useRef(false);

  useEffect(() => {
    const screen = phoneScreenRef.current;
    if (screen) screen.scrollTop = 0;
  }, [phoneView, reviewSubmitted]);

  useEffect(() => {
    const updateClock = () => setDemoNow(new Date());
    updateClock();
    const intervalId = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const beginDrag = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    dragStart.current = {x:event.clientX,y:event.clientY,vertical:false};
    dragProgress.current = 0;
    suppressCardClick.current = false;
    setConnected(false);
    setPhoneView("lock");
    setRating(0);
    setReviewText("");
    setReviewSubmitted(false);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveCard = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStart.current === null) return;
    const delta = dragStart.current.vertical ? event.clientY - dragStart.current.y : event.clientX - dragStart.current.x;
    const distance = Math.max(0, Math.min(260, delta));
    if (distance > 8) suppressCardClick.current = true;
    dragProgress.current = distance;
    setDragX(dragStart.current.vertical ? 0 : distance);
    setDragY(dragStart.current.vertical ? distance : 0);
  };

  const finishDrag = () => {
    if (dragStart.current === null) return;
    const didConnect = dragProgress.current > 64;
    setConnected(didConnect);
    if (didConnect) setPhoneView("review");
    dragStart.current = null;
    dragProgress.current = 0;
    setDragX(0);
    setDragY(0);
  };

  const cancelDrag = () => {
    // A cancelled pointer gesture does not produce a reliable click event.
    // Do not leave the next intentional tap suppressed.
    suppressCardClick.current = false;
    dragStart.current = null;
    dragProgress.current = 0;
    setDragX(0);
    setDragY(0);
  };

  const handleCardClick = () => {
    if (suppressCardClick.current) {
      suppressCardClick.current = false;
      return;
    }
    activateDemo();
  };

  const activateDemo = () => {
    if (connected) return;
    setConnected(true);
    setPhoneView("review");
  };

  const resetDemo = () => {
    setConnected(false);
    setPhoneView("lock");
    setRating(0);
    setReviewText("");
    setReviewSubmitted(false);
    setSavedPlace(false);
    setDragX(0);
    setDragY(0);
    suppressCardClick.current = false;
  };

  return (
    <section className="dt-real-hero dt-motion-hero dt-motion-hero-v2" aria-labelledby="dt-real-title">
      <div className="dt-real-hero-photo" aria-hidden="true" />
      <div className="dt-real-hero-shade" aria-hidden="true" />
      <div className="dt-motion-layout">
        <div className="dt-motion-copy">
          <h1 id="dt-real-title">Kartu NFC review<br/>untuk <em>bisnis.</em></h1>
          <p>Bantu pelanggan membuka halaman Google Review bisnismu melalui satu tap NFC atau scan QR. Tanpa aplikasi tambahan.</p>
          <div className="dt-real-actions">
            <a href="#koleksi" className="dt-real-primary">Pilih kartu <ArrowUpRight size={17}/></a>
            <a href="#cara-kerja" className="dt-real-secondary">Cara kerja <ArrowUpRight size={15}/></a>
          </div>
        </div>

        <div className={"dt-motion-stage dt-motion-stage-v2" + (connected ? " is-connected" : "")}>
          <div className="dt-motion-stage-top">
            <span>Coba simulasi NFC</span>
          </div>
          <div className="dt-motion-ambient dt-motion-ambient-one" aria-hidden="true"/>
          <div className="dt-motion-ambient dt-motion-ambient-two" aria-hidden="true"/>
          <div className="dt-motion-grid-floor" aria-hidden="true"/>
          <div className="dt-motion-phone-wrap">
            <div className="device device-iphone-x dt-motion-phone-v2" id="iphone-x">
              <div className="device-frame">
                <div className="device-content">
                  <div className="dt-motion-phone-status"><span aria-label={demoNow ? "Waktu lokal " + demoNow.toLocaleTimeString("id-ID", {hour:"2-digit",minute:"2-digit"}) : "Waktu demo"}>{demoNow ? demoNow.toLocaleTimeString("id-ID", {hour:"2-digit",minute:"2-digit",hour12:false}) : "09:41"}</span><span className="dt-phone-system-icons" aria-label="Sinyal penuh, Wi-Fi aktif, baterai penuh"><i/><Wifi size={10}/><b/></span></div>
              <div ref={phoneScreenRef} className="dt-motion-phone-screen" aria-live="polite" aria-atomic="false">
                {phoneView === "lock" && (
                  <div className="dt-motion-lockscreen">
                    <span className="dt-motion-lock-time">{demoNow ? demoNow.toLocaleTimeString("id-ID", {hour:"2-digit",minute:"2-digit",hour12:false}) : "09:41"}</span>
                    <span className="dt-motion-lock-date">{demoNow ? demoNow.toLocaleDateString("en-US", {weekday:"long",month:"long",day:"numeric"}).toUpperCase() : "TUESDAY, DECEMBER 1"}</span>
                    <div className="dt-motion-lock-widget"><span className="dt-motion-widget-mark">D.</span><span><b>DiTapAja</b><small>Kartu NFC siap membuka pengalaman pelanggan berikutnya.</small></span><ArrowUpRight size={13}/></div>
                    <div className="dt-motion-lock-bottom"><span>READY WHEN YOU ARE<br/>TAP TO EXPLORE</span><span className="dt-motion-lock-nfc"><Nfc size={18}/></span></div>
                  </div>
                )}
                {phoneView === "review" && (
                  <div className="dt-google-screen">
                    <div className="dt-google-topbar dt-google-real-topbar">
                      <button type="button" aria-label="Kembali" onClick={()=>setPhoneView("lock")}><ChevronLeft size={17}/></button>
                      <span className="dt-google-word"><b>G</b>oogle</span>
                      <span className="dt-google-avatar">C</span>
                    </div>
                    <div className="dt-google-search dt-google-real-search"><Search size={14} strokeWidth={2}/><span>Kopi Senja, Jakarta Selatan</span><MoreHorizontal size={16}/></div>
                    <div className="dt-google-map-canvas dt-google-dummy-map" aria-label="Ilustrasi peta area Senopati, Jakarta Selatan">
                      <span className="dt-map-park">KEBAYORAN<br/>BARU</span><span className="dt-map-label map-label-one">Jl. Senopati</span><span className="dt-map-label map-label-two">Jl. Suryo</span><span className="dt-map-label map-label-three">Jl. Gunawarman</span><span className="dt-map-label map-label-four">Kebayoran Baru</span><i className="dt-map-road road-one"/><i className="dt-map-road road-two"/><i className="dt-map-road road-three"/><i className="dt-map-road road-four"/><i className="dt-map-road road-five"/><span className="dt-map-pin"><b>●</b></span>
                      <div className="dt-google-map-controls"><button type="button" aria-label="Lokasi bisnis" onClick={()=>window.open("https://maps.app.goo.gl/kQR7hMfPdd7EKAh6","_blank","noopener,noreferrer")}><MapPin size={13}/></button><button type="button" aria-label="Buka Google Maps" onClick={()=>window.open("https://maps.app.goo.gl/kQR7hMfPdd7EKAh6","_blank","noopener,noreferrer")}><Navigation size={13}/></button></div>
                      <span className="dt-google-map-attribution">Peta ilustrasi · Jakarta Selatan</span>
                    </div>
                    <div className="dt-google-place dt-google-real-place">
                      <div className="dt-google-photo-strip">
                        <div className="dt-google-place-photo photo-main"><span>COFFEE & SLOW MOMENTS</span></div>
                        <div className="dt-google-place-photo photo-side-one"/>
                        <div className="dt-google-place-photo photo-side-two"/>
                      </div>
                      <div className="dt-google-place-heading"><div><h3>Kopi Senja</h3><p>Coffee shop · Kedai kopi</p></div><button type="button" aria-label={savedPlace ? "Hapus dari tempat tersimpan" : "Simpan tempat"} aria-pressed={savedPlace} onClick={()=>setSavedPlace((value)=>!value)}>{savedPlace ? "♥" : "♡"}</button></div>
                      <div className="dt-google-rating-line"><b>4.8</b><span aria-label="5 dari 5 bintang">★★★★★</span><small>248 ulasan</small><span className="dt-google-verified-demo">· Sample</span></div>
                      <button type="button" className="dt-google-write-quick" onClick={()=>{setRating(0);setPhoneView("write");}}>
                        <span className="dt-google-write-quick-stars" aria-hidden="true">★★★★★</span>
                        <span><b>Tulis ulasan</b><small>Bagikan pengalamanmu tentang tempat ini</small></span>
                        <span className="dt-google-write-quick-arrow"><ArrowRight size={16}/></span>
                      </button>
                      <div className="dt-google-open-row"><span className="dt-google-open">Buka</span><span>· Tutup 22.00</span><span>· Rp25–50 rb</span></div>
                      <div className="dt-google-action-pills">
                        <a href="https://maps.app.goo.gl/kQR7hMfPdd7EKAh6" target="_blank" rel="noopener noreferrer"><Navigation size={12}/>Rute</a>
                        <button type="button" onClick={()=>setPhoneView("photos")}><ImageIcon size={12}/>Foto</button>
                        <button type="button" onClick={()=>setPhoneView("write")}><PenLine size={12}/>Ulasan</button>
                        <button type="button" onClick={()=>setSavedPlace((value)=>!value)}><Bookmark size={12}/>Simpan</button>
                      </div>
                      <div className="dt-google-tabs" role="group" aria-label="Informasi bisnis"><button type="button" className="active" aria-current="page">Ringkasan</button><button type="button" onClick={()=>setPhoneView("photos")}>Foto</button><button type="button" onClick={()=>setPhoneView("details")}>Info</button></div>
                      <div className="dt-google-info-list">
                        <div><span className="info-icon"><MapPin size={13}/></span><span><b>Jl. Senopati No. 41, Jakarta Selatan</b><small>Kebayoran Baru, DKI Jakarta</small></span><button type="button" aria-label="Buka petunjuk arah" onClick={()=>window.open("https://maps.app.goo.gl/kQR7hMfPdd7EKAh6","_blank","noopener,noreferrer")}><ArrowUpRight size={13}/></button></div>
                        <div><span className="info-icon"><Clock3 size={13}/></span><span><b><em>Open</em> · Closes 10 PM</b><small>Jam operasional dapat berubah saat hari libur</small></span><button type="button" onClick={()=>setPhoneView("details")}><ChevronLeft size={13}/></button></div>
                        <div><span className="info-icon"><Phone size={13}/></span><span><b>+62 21 7280 8899</b><small>Hubungi bisnis</small></span></div>
                        <div><span className="info-icon"><Info size={13}/></span><span><b>instagram.com/kopisenja</b><small>Profil sosial · Contoh</small></span></div>
                      </div>
                      <div className="dt-google-popular-times"><div><b>Popular times</b><small>MONDAY</small></div><div className="dt-popular-chart">{[18,28,43,65,88,74,51,34,21,12,8,5].map((height,index)=><i key={index} style={{height:height+"%"}} className={index===4?"current":""}/>)}</div><div className="dt-popular-labels"><span>9 AM</span><span>12 PM</span><span>3 PM</span><span>6 PM</span><span>9 PM</span></div></div>
                      <div className="dt-google-review-card">
                        <div className="dt-google-review-heading"><b>Reviews</b><button type="button" onClick={()=>setPhoneView("write")}>Tulis ulasan <Sparkles size={11}/></button></div>
                        <div className="dt-google-review-summary"><strong>4.8</strong><div><span aria-label="5 dari 5 bintang">★★★★★</span><small>248 ulasan · Data simulasi</small></div></div>
                        <div className="dt-google-rating-bars" aria-label="Distribusi rating">
                          {[[ "5",86],["4",9],["3",3],["2",1],["1",1]].map(([label,width])=><div key={label}><span>{label}</span><i><b style={{width:width+"%"}}/></i></div>)}
                        </div>
                        <div className="dt-google-review-quote"><span className="dt-google-review-avatar">A</span><span><b>Aditya P.</b><small>Local Guide · 2 weeks ago · Sample</small><i>★★★★★</i><p>Tempat nyaman, kopi enak, dan pelayanannya ramah. Ambience-nya juga cocok buat kerja.</p></span></div>
                      </div>
                    </div>
                    <div className="dt-google-bottom-note">Pratinjau profil bisnis · Konten simulasi</div>
                  </div>
                )}
                {phoneView === "write" && (
                  <div className="dt-google-write-screen" aria-label="Formulir tulis ulasan">
                    <div className="dt-google-write-header">
                      <button type="button" aria-label="Kembali ke profil bisnis" onClick={()=>setPhoneView("review")}><ChevronLeft size={17}/></button>
                      <b>Tulis ulasan</b>
                      <button type="button" aria-label="Tutup formulir ulasan" onClick={()=>setPhoneView("review")}><X size={17}/></button>
                    </div>
                    {reviewSubmitted ? (
                      <div className="dt-google-posted">
                        <span className="dt-google-posted-check"><Check size={24}/></span><small>DITAPAJA · DEMO</small><b>Terima kasih telah berkontribusi.</b>
                        <p>Ini hanya simulasi. Ulasan tidak dikirim atau dipublikasikan ke Google.</p>
                        <button type="button" onClick={()=>{setReviewSubmitted(false);setPhoneView("review");}}>Kembali ke profil</button>
                      </div>
                    ) : (
                      <div className="dt-google-write-content">
                        <div className="dt-google-write-business">
                          <span className="dt-google-mini-photo" aria-hidden="true">KS</span>
                          <span><b>Kopi Senja</b><small>Jakarta Selatan · Profil contoh</small></span>
                          <span className="dt-google-write-public">Publik</span>
                        </div>
                        <div className="dt-google-write-intro">
                          <h3>Bagaimana pengalamanmu?</h3>
                          <p>Ketuk bintang untuk memberi rating.</p>
                        </div>
                        <div className="dt-google-write-rating">
                          <span className="dt-google-write-section-label">Nilai kunjunganmu</span>
                          <div className="dt-google-write-stars" role="group" aria-label="Pilih rating">
                            {[1,2,3,4,5].map((star)=><button key={star} type="button" aria-label={star+" dari 5 bintang"} aria-pressed={rating===star} onClick={()=>setRating(star)}>★</button>)}
                          </div>
                          <small className="dt-google-rating-hint" aria-live="polite">{rating ? ["","Kurang memuaskan","Biasa saja","Cukup baik","Menyenangkan","Luar biasa!"][rating] : "Ketuk bintang untuk memberi rating"}</small>
                        </div>
                        <div className="dt-google-write-divider"/>
                        <div className="dt-google-write-field">
                          <label className="dt-google-review-label" htmlFor="dt-demo-review">Ceritakan pengalamanmu</label>
                          <textarea id="dt-demo-review" value={reviewText} maxLength={500} onChange={(event)=>setReviewText(event.target.value)} placeholder="Apa yang kamu suka? Bagaimana suasana, produk, atau pelayanannya?" />
                          <div className="dt-google-write-tools"><span>Ulasan akan terlihat publik</span><small>{reviewText.length}/500</small></div>
                        </div>
                        <div className="dt-google-write-submit">
                          <button className="dt-google-post-button" type="button" disabled={!rating || !reviewText.trim()} onClick={()=>setReviewSubmitted(true)}>Kirim ulasan <ArrowUpRight size={14}/></button>
                          <small className="dt-google-disclaimer">Simulasi interaktif · Tidak mengirim data ke Google</small>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {phoneView === "photos" && (
                  <div className="dt-motion-app-screen">
                    <div className="dt-motion-screen-title"><button type="button" aria-label="Kembali ke profil bisnis" onClick={()=>setPhoneView("review")}><ChevronLeft size={15}/></button><span><b>Inside Kopi Senja</b><small>THE SPACE & THE MOMENTS</small></span></div>
                    <div className="dt-motion-photo-grid" aria-label="Foto suasana dan menu Kopi Senja">
                      <figure className="dt-motion-photo photo-one"><img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&auto=format&fit=crop&q=85" alt="Interior kedai kopi dengan cahaya hangat" loading="eager"/><figcaption>Interior</figcaption></figure>
                      <figure className="dt-motion-photo photo-two"><img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700&auto=format&fit=crop&q=85" alt="Barista menyiapkan kopi" loading="eager"/><figcaption>Our coffee</figcaption></figure>
                      <figure className="dt-motion-photo photo-three"><img src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=700&auto=format&fit=crop&q=85" alt="Suasana meja dan area duduk kedai kopi" loading="eager"/><figcaption>The space</figcaption></figure>
                      <figure className="dt-motion-photo photo-four"><img src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=700&auto=format&fit=crop&q=85" alt="Sajian kopi di meja" loading="eager"/><figcaption>Moments</figcaption></figure>
                    </div>
                    <p className="dt-motion-photo-copy">Foto · Contoh visual untuk simulasi DiTapAja.</p>
                    <div className="dt-motion-app-nav"><button type="button" onClick={()=>setPhoneView("review")}><HomeIcon size={13}/>Home</button><button type="button" className="active" onClick={()=>setPhoneView("photos")}><ImageIcon size={13}/>Photos</button><button type="button" onClick={()=>setPhoneView("details")}><Info size={13}/>Info</button></div>
                  </div>
                )}
                {phoneView === "details" && (
                  <div className="dt-motion-app-screen">
                    <div className="dt-motion-screen-title"><button type="button" aria-label="Kembali ke profil bisnis" onClick={()=>setPhoneView("review")}><ChevronLeft size={15}/></button><span><b>Detail bisnis</b><small>KENALI BISNIS KAMI</small></span></div>
                    <div className="dt-motion-detail-map"><span>⌖</span><i>JAKARTA</i></div>
                    <div className="dt-motion-detail-content"><b>Kopi Senja</b><span>Specialty coffee & slow moments</span><p>Jl. Senopati, Jakarta Selatan<br/>Open today · 08.00–22.00</p><button type="button" onClick={()=>setPhoneView("review")}>Kembali ke ulasan <ArrowUpRight size={12}/></button></div>
                    <div className="dt-motion-app-nav"><button type="button" onClick={()=>setPhoneView("review")}><HomeIcon size={13}/>Home</button><button type="button" onClick={()=>setPhoneView("photos")}><ImageIcon size={13}/>Photos</button><button type="button" className="active" onClick={()=>setPhoneView("details")}><Info size={13}/>Info</button></div>
                  </div>
                )}
                {phoneView === "thanks" && (
                  <div className="dt-motion-thanks-screen"><span className="dt-motion-thanks-check"><Check size={23}/></span><small>THANK YOU FOR SHARING</small><b>Pendapatmu<br/>berarti.</b><span className="dt-motion-thanks-stars">{rating ? "★".repeat(rating) : "★★★★★"}</span><p>Terima kasih sudah meluangkan waktu untuk mendukung bisnis lokal.</p><button type="button" onClick={resetDemo}>Coba lagi <ArrowUpRight size={12}/></button></div>
                )}
                  </div>
                  <div className="device-home" aria-hidden="true"/>
                </div>
                <div className="device-stripe" aria-hidden="true"/>
                <div className="device-header" aria-hidden="true"/>
                <div className="device-sensors" aria-hidden="true"/>
                <div className="device-btns" aria-hidden="true"/>
                <div className="device-power" aria-hidden="true"/>
              </div>
            </div>
            <span className="dt-motion-phone-caption">A REAL EXPERIENCE. RIGHT IN THE BROWSER.</span>
          </div>

          <div className="dt-motion-nfc-wave" aria-hidden="true"><i/><i/><i/></div>

          <div className="dt-motion-card-wrap" aria-hidden={connected} data-state={connected ? "dismissed" : "ready"}>
            <button
              type="button"
              tabIndex={connected ? -1 : 0}
              className="dt-motion-card dt-motion-card-v2"
              aria-label="Seret kartu DiTapAja ke arah ponsel untuk mencoba simulasi NFC"
              style={{ "--drag-x": dragX + "px", "--drag-y": dragY + "px", transform: "translate3d(" + dragX + "px, " + dragY + "px, 0)" } as React.CSSProperties}
              onPointerDown={beginDrag}
              onPointerMove={moveCard}
              onPointerUp={finishDrag}
              onPointerCancel={cancelDrag}
              onClick={handleCardClick}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  activateDemo();
                }
              }}
            >
              <span className="dt-motion-card-edge"/>
              <span className="dt-motion-card-top"><BrandMark/><span>DiTapAja<small>SMART REVIEW CARD</small></span><Nfc size={19}/></span>
              <span className="dt-motion-card-center"><small>YOUR BUSINESS, ONE TAP AWAY</small><b>MAKE IT<br/><em>MEMORABLE.</em></b></span>
              <span className="dt-motion-card-bottom"><span>NFC CONTACTLESS</span><span>DESIGNED TO CONNECT</span></span>
              <span className="dt-motion-card-glint" aria-hidden="true"/>
            </button>
            <span className="dt-motion-card-caption">{connected ? "CONNECTED" : "DRAG THE CARD TOWARDS YOUR PHONE"}</span>
          </div>

          <div className="dt-motion-instruction">
            <span className="dt-motion-instruction-icon"><Nfc size={17}/></span>
            <span><b>{connected ? "Now explore the experience." : "One tap changes everything."}</b><small>{connected ? "Coba tombol Home, Photos, Info, dan rating di layar ponsel." : "Geser kartu ke ponsel. Lalu coba fitur di layar."}</small></span>
            {connected && <button type="button" onClick={resetDemo}>Reset demo <ArrowUpRight size={14}/></button>}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return <main className={`dt-next-home dt-editorial-home dt-home-rebuild ${jakarta.className} ${homeStyles.fontScope}`} id="top">

    <SiteHeader/>

    <HeroExperience/>

    <OriginStorySection/>

    <section className="nx-collection ed-collection" id="koleksi">
      <div className="ed-section-heading">
        <div><span className="home-section-index">KOLEKSI KARTU</span><h2>Pilih kartu<br/>untuk <em>bisnismu.</em></h2></div>
        <p>Pilih desain kartu yang sesuai dengan identitas bisnismu. Buka detail untuk melihat karakter setiap koleksi.</p>
      </div>
      <ProductCarousel products={products}/>
    </section>

    <HowItWorks/>

    <section className="home-dashboard-story dt-behind" id="behind-the-card">
      <div className="dt-behind-copy">
        <span className="home-section-index">DASHBOARD DITAPAJA</span>
        <h2>Kelola kartu<br/><em>dalam satu tempat.</em></h2>
        <p className="dt-behind-intro">Atur tautan Google Review, kelola kartu NFC, dan pantau aktivitas penggunaan melalui dashboard DiTapAja.</p>
        <div className="dt-behind-quick-points"><span><Check size={14}/> Kelola kartu</span><span><Check size={14}/> Atur link tujuan</span><span><Check size={14}/> Pantau aktivitas</span></div>
        <a className="ed-button" href="/login">Masuk untuk membuka dashboard <ArrowUpRight size={17}/></a>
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

    <RememberSection/>

    <footer className="dt-footer dt-footer-redesign">
      <div className="dt-footer-main">
        <div className="dt-footer-brand-col">
          <Link href="/" className="dt-footer-brand" aria-label="DiTapAja — beranda"><img src="/brand/ditapaja-wordmark-white.png" alt="DiTapAja" width="300" height="74" /></Link>
          <p>Alat sederhana untuk membantu pelanggan menemukan halaman review bisnismu. Satu tap, satu pengalaman yang lebih mudah.</p>
          <span className="dt-footer-built">MADE FOR BETTER CUSTOMER EXPERIENCES.</span>
        </div>
        <div className="dt-footer-links">
          <div><small>JELAJAHI</small><a href="/koleksi">Koleksi kartu</a><a href="/cara-kerja">Cara kerja</a><a href="/faq">Pertanyaan umum</a></div>
          <div><small>AKUN & BANTUAN</small><a href="/dashboard">Dashboard pengguna</a><a href="/activate">Aktivasi kartu</a><a href="/kontak">Hubungi kami</a></div>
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
