"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { friendlyAuthError } from "../../lib/auth-errors";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState("Memvalidasi tautan pemulihan...");

  useEffect(() => {
    let recovered = false;
    let validationTimeout: number | undefined; // eslint-disable-line prefer-const
    const hasCallbackError =
      window.location.hash.includes("error=") ||
      window.location.search.includes("error=");

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session) {
        recovered = true;
        if (validationTimeout !== undefined) window.clearTimeout(validationTimeout);
        setReady(true);
        setMessage("");
      }
    });

    validationTimeout = window.setTimeout(() => {
      if (!recovered && !hasCallbackError) {
        setMessage("Tautan pemulihan tidak dapat diverifikasi atau sudah kedaluwarsa. Minta tautan reset yang baru.");
      }
    }, 6000);

    const hasRecoveryParams =
      window.location.hash.includes("access_token=") ||
      window.location.hash.includes("type=recovery") ||
      window.location.search.includes("code=");
    if (hasCallbackError || !hasRecoveryParams) {
      if (validationTimeout !== undefined) window.clearTimeout(validationTimeout);
      setMessage("Tautan tidak valid atau sudah kedaluwarsa. Minta tautan reset yang baru.");
    }

    return () => {
      window.clearTimeout(validationTimeout);
      listener.subscription.unsubscribe();
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (password.length < 8) return setMessage("Password minimal 8 karakter.");
    if (password !== confirm) return setMessage("Konfirmasi password tidak sama.");
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setDone(true);
      setMessage("Password berhasil diperbarui. Silakan masuk kembali.");
      await supabase.auth.signOut();
    } catch (err) {
      setMessage(friendlyAuthError(err, "Password gagal diperbarui."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="dt-recovery-v2">
      <section className="dt-recovery-v2-card" aria-labelledby="reset-title">
        <Link href="/" className="dt-recovery-v2-brand" aria-label="DiTapAja — beranda"><img src="/brand/ditapaja-wordmark-white.png" alt="DiTapAja" width="300" height="74" /></Link>
        <p className="dt-recovery-v2-kicker">PEMBARUAN PASSWORD</p>
        <h1 id="reset-title">Buat password baru</h1>
        {!ready && <p className="dt-recovery-v2-copy" role="status">{message}</p>}
        {ready && !done && (
          <form onSubmit={submit}>
            <label htmlFor="new-password">Password baru</label>
            <input id="new-password" required minLength={8} type="password" autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} placeholder="Minimal 8 karakter" />
            <label htmlFor="confirm-password">Ulangi password</label>
            <input id="confirm-password" required minLength={8} type="password" autoComplete="new-password" value={confirm} onChange={event => setConfirm(event.target.value)} placeholder="Masukkan ulang password baru" />
            {message && <p className="dt-recovery-v2-error" role="alert">{message}</p>}
            <button type="submit" disabled={loading || password.length < 8 || confirm.length < 8}>{loading ? "Menyimpan..." : "Simpan password baru"}</button>
          </form>
        )}
        {done && <p className="dt-recovery-v2-success" role="status">{message}</p>}
        <Link href="/forgot-password" className="dt-recovery-v2-back">Minta tautan baru</Link>
      </section>
    </main>
  );
}
