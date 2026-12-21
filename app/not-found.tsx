import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: "32px 20px", background: "linear-gradient(155deg,#0d1f2f,#07111c)", color: "#f1f8fc" }}>
      <section style={{ maxWidth: 520, textAlign: "center" }}>
        <img src="/brand/ditapaja-wordmark-white.png" alt="DiTapAja" width="180" height="48" style={{ margin: "0 auto 28px", display: "block", height: "auto" }} />
        <p style={{ margin: 0, color: "#7ee8dc", fontSize: 13, fontWeight: 800, letterSpacing: ".14em" }}>404 · HALAMAN TIDAK DITEMUKAN</p>
        <h1 style={{ margin: "14px 0 12px", fontSize: "clamp(30px,6vw,44px)", lineHeight: 1.12, letterSpacing: "-.04em" }}>Halaman ini tidak ada.</h1>
        <p style={{ margin: "0 auto 28px", maxWidth: 420, color: "#9db2c2", lineHeight: 1.7 }}>
          Tautan yang kamu buka mungkin sudah berubah atau salah ketik. Kembali ke beranda, atau buat akun untuk mulai memakai DiTapAja.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" style={{ padding: "13px 20px", borderRadius: 10, background: "linear-gradient(90deg,#37bbc5,#7ee8dc)", color: "#06202b", fontWeight: 800, textDecoration: "none" }}>Ke beranda</Link>
          <Link href="/register" style={{ padding: "13px 20px", borderRadius: 10, border: "1px solid rgba(126,232,220,.55)", color: "#f1f8fc", fontWeight: 700, textDecoration: "none" }}>Buat akun</Link>
        </div>
      </section>
    </main>
  );
}
