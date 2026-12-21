"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { friendlyAuthError } from "../../lib/auth-errors";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Masukkan alamat email yang valid, contoh: nama@email.com.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (resetError) throw resetError;
      setSent(true);
    } catch (err) {
      setError(friendlyAuthError(err, "Email reset gagal dikirim. Coba lagi."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="dt-recovery-v2">
      <section className="dt-recovery-v2-card" aria-labelledby="recovery-title">
        <Link href="/" className="dt-recovery-v2-brand" aria-label="DiTapAja — beranda"><img src="/brand/ditapaja-wordmark-white.png" alt="DiTapAja" width="300" height="74" /></Link>
        <p className="dt-recovery-v2-kicker">PEMULIHAN AKUN</p>
        <h1 id="recovery-title">Lupa password?</h1>
        <p className="dt-recovery-v2-copy">Masukkan email akunmu. Kami akan mengirim tautan untuk membuat password baru jika alamat tersebut terdaftar.</p>
        {sent ? (
          <div className="dt-recovery-v2-success" role="status"><strong>Periksa emailmu</strong><p>Jika alamat tersebut terdaftar, tautan pemulihan sudah dikirim. Periksa inbox dan folder spam.</p></div>
        ) : (
          <form onSubmit={submit}>
            <label htmlFor="recovery-email">Email akun</label>
            <input id="recovery-email" type="email" required autoComplete="email" inputMode="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="nama@email.com" aria-invalid={Boolean(error)} aria-describedby={error ? "recovery-error" : "recovery-hint"} />
            <small id="recovery-hint">Gunakan email yang dipakai saat membuat akun.</small>
            {error && <p id="recovery-error" className="dt-recovery-v2-error" role="alert">{error}</p>}
            <button type="submit" disabled={loading || !email.trim()}>{loading ? "Mengirim tautan..." : "Kirim tautan reset"}</button>
          </form>
        )}
        <Link href="/login" className="dt-recovery-v2-back"><span aria-hidden="true">←</span> Kembali ke login</Link>
      </section>
    </main>
  );
}
