"use client";

import SiteHeader from "../components/site-header";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, KeyRound, Loader2, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { supabase } from "@/lib/supabase";
import styles from "./activate.module.css";

export default function ActivateCardPage() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    supabase.auth.getUser().then(({ data }) => {
      if (alive) {
        setSignedIn(Boolean(data.user));
        setChecking(false);
      }
    });
    return () => { alive = false; };
  }, []);

  async function submit(action: "activate" | "link") {
    setError("");
    setSuccess("");
    const cleanPin = pin.trim().toUpperCase();
    if (!/^DTJ-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/.test(cleanPin)) {
      setError("Masukkan PIN kartu dengan format DTJ-XXXX-XXXX.");
      return;
    }

    setLoading(true);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (action === "link") {
        const { data } = await supabase.auth.getSession();
        if (!data.session) {
          router.push("/login?next=" + encodeURIComponent("/activate?mode=link"));
          return;
        }
        headers.Authorization = `Bearer ${data.session.access_token}`;
      }
      const response = await fetch("/api/activation/pin", {
        method: "POST",
        headers,
        body: JSON.stringify({ pin: cleanPin, action }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Aktivasi belum berhasil.");
      setSuccess(result.message || "Berhasil.");
      setPin("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <div className={styles.ambient} aria-hidden="true" />
        <div className={styles.container}>
          <Link href="/" className={styles.backLink}><span aria-hidden="true">←</span> Kembali ke DiTapAja</Link>

          <header className={styles.intro}>
            <span className={styles.eyebrow}><Sparkles size={13} /> CARD ACTIVATION</span>
            <h1>Aktifkan kartu.<br /><em>Mulai terhubung.</em></h1>
            <p>Satu PIN untuk membuka pengalaman NFC dan QR milik bisnismu. Prosesnya singkat, tanpa aplikasi tambahan.</p>
          </header>

          <div className={styles.workspace}>
            <section className={styles.formPanel} aria-labelledby="activation-title">
              <div className={styles.panelTop}>
                <span className={styles.panelIcon}><KeyRound size={20} /></span>
                <span className={styles.panelStatus}><i /> SECURE ACTIVATION</span>
              </div>
              <div className={styles.formHeading}>
                <span>LANGKAH 01 / VERIFIKASI KARTU</span>
                <h2 id="activation-title">Masukkan PIN kartu</h2>
                <p>PIN bisa ditemukan pada kartu atau kemasan DiTapAja yang kamu terima.</p>
              </div>

              <label htmlFor="activation-pin" className={styles.pinLabel}>PIN KARTU</label>
              <input
                id="activation-pin"
                value={pin}
                onChange={(event) => setPin(event.target.value.toUpperCase())}
                placeholder="DTJ-XXXX-XXXX"
                autoCapitalize="characters"
                autoComplete="off"
                maxLength={13}
                spellCheck={false}
                className={styles.pinInput}
                aria-describedby="pin-hint"
                aria-invalid={Boolean(error)}
              />
              <p id="pin-hint" className={styles.hint}>Gunakan huruf kapital dan tanda hubung sesuai format PIN.</p>

              {error && <p role="alert" className={styles.error}><LockKeyhole size={16} />{error}</p>}
              {success && (
                <div role="status" className={styles.success}>
                  <CheckCircle2 size={19} />
                  <div><strong>{success}</strong>{!signedIn && <p>Ingin mengelola kartu dari dashboard? <Link href="/login?next=%2Factivate%3Fmode%3Dlink">Login atau daftar</Link>, lalu hubungkan kartu menggunakan PIN yang sama.</p>}</div>
                </div>
              )}

              <button disabled={loading || checking} onClick={() => void submit("activate")} className={styles.primaryButton}>
                {loading ? <Loader2 size={17} className={styles.spinner} /> : <KeyRound size={17} />}
                Aktifkan tanpa akun <ArrowRight size={16} />
              </button>

              <div className={styles.accountOption}>
                <div>
                  <span className={styles.accountIcon}><ShieldCheck size={17} /></span>
                  <div><strong>{signedIn ? "Simpan kartu ke akunmu" : "Punya akun DiTapAja?"}</strong><p>{signedIn ? "Hubungkan kartu agar bisa dikelola dari dashboard." : "Login untuk menghubungkan kartu dan mengelolanya dari dashboard."}</p></div>
                </div>
                {signedIn ? (
                  <button disabled={loading || checking} onClick={() => void submit("link")} className={styles.secondaryButton}>Hubungkan kartu <ArrowRight size={15} /></button>
                ) : (
                  <Link href="/login?next=%2Factivate%3Fmode%3Dlink" className={styles.secondaryButton}>Login / Daftar <ArrowRight size={15} /></Link>
                )}
              </div>
              <p className={styles.privacy}><LockKeyhole size={13} /> Jangan bagikan PIN kartu kepada orang lain.</p>
            </section>

            <aside className={styles.sidePanel}>
              <div className={styles.sideVisual}>
                <div className={`${styles.orbit} ${styles.orbitOne}`} aria-hidden="true" /><div className={`${styles.orbit} ${styles.orbitTwo}`} aria-hidden="true" />
                <div className={styles.cardMock}>
                  <span className={styles.cardBrand}><i /><i /><i /> DiTapAja</span>
                  <div><small>YOUR BUSINESS</small><strong>ONE TAP<br /><em>AWAY.</em></strong></div>
                  <span className={styles.cardFoot}><span>NFC + QR READY</span><span>DTJ®</span></span>
                </div>
                <span className={styles.visualTag}><i /> READY TO CONNECT</span>
              </div>
              <div className={styles.sideCopy}>
                <span>HOW IT WORKS</span>
                <h3>Dari kartu fisik ke pengalaman digital.</h3>
                <ul>
                  <li><span>01</span><div><strong>Temukan PIN</strong><p>Cek kartu atau kemasan pesananmu.</p></div></li>
                  <li><span>02</span><div><strong>Aktifkan kartu</strong><p>Masukkan PIN dan selesaikan aktivasi.</p></div></li>
                  <li><span>03</span><div><strong>Mulai gunakan</strong><p>Kartu siap diarahkan ke tujuan bisnismu.</p></div></li>
                </ul>
              </div>
            </aside>
          </div>
          <footer className={styles.footer}><span>DITAPAJA® / CARD ACTIVATION</span><span>SECURE · SIMPLE · READY</span></footer>
        </div>
      </main>
    </>
  );
}
