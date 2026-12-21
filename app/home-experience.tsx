import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import SiteHeader from "./components/site-header";
import CardArtwork from "./components/card-artwork";
import { PRODUCT_LIST, formatProductPrice } from "./lib/product-catalog";
import styles from "./home.module.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const steps = [
  {
    title: "Letakkan di kasir",
    body: "Atau di meja, dekat pintu keluar. Di tempat pelanggan berhenti sebentar sebelum pulang.",
  },
  {
    title: "Pelanggan menempelkan ponsel",
    body: "Halaman review Google bisnismu terbuka langsung. Tidak perlu unduh aplikasi apa pun, dan QR di kartu yang sama bisa dipindai kamera biasa.",
  },
  {
    title: "Kamu lihat aktivitasnya",
    body: "Berapa kali kartu ditempel dan dipindai tercatat di dashboard. Tujuan tautannya bisa kamu ganti kapan saja.",
  },
];

const faqs = [
  {
    q: "Apakah dashboard dikenakan biaya bulanan?",
    a: "Tidak. Dashboard termasuk dalam pembelian kartu DiTapAja.",
  },
  {
    q: "Bagaimana jika ponsel pelanggan tidak mendukung NFC?",
    a: "Pelanggan tetap dapat memindai QR Code yang tercetak pada kartu yang sama.",
  },
  {
    q: "Apakah link tujuan bisa diganti?",
    a: "Bisa. Link tujuan dapat dikelola melalui dashboard selama kartu dan akun aktif.",
  },
  {
    q: "Apakah DiTapAja menjamin pelanggan memberikan ulasan?",
    a: "Tidak. DiTapAja mempermudah akses ke halaman review, tetapi keputusan menulis ulasan tetap berada pada pelanggan.",
  },
  {
    q: "Bagaimana cara memesan?",
    a: "Pilih Noir atau Blanc, isi formulir pemesanan, lalu transfer ke rekening tujuan dan unggah bukti pembayaran. Kami konfirmasi secara manual lewat WhatsApp.",
  },
];

export default function Home() {
  return (
    <main className={`${styles.page} ${jakarta.className}`} id="top">
      <SiteHeader />

      <section className={styles.hero} aria-labelledby="home-title">
        <p className={styles.kicker}>Kartu NFC untuk review Google</p>
        <h1 id="home-title" className={styles.title}>
          Pelanggan selesai makan, <em>review-nya</em> jangan sampai lupa.
        </h1>
        <p className={styles.lead}>
          DiTapAja adalah kartu NFC dan QR yang kamu letakkan di kasir atau meja.
          Pelanggan menempelkan ponselnya, halaman review Google bisnismu terbuka,
          selesai. <strong>Harga Rp50.000 per kartu</strong>, dashboard pemantauan
          termasuk, tidak ada biaya bulanan.
        </p>
        <div className={styles.actions}>
          <Link href="#koleksi" className={styles.primary}>Pesan kartu</Link>
          <Link href="#cara-kerja" className={styles.secondary}>Lihat cara kerjanya</Link>
        </div>
        <p className={styles.note}>
          Pembayaran transfer BCA/BNI, konfirmasi manual lewat WhatsApp.
        </p>

        <div className={styles.panel}>
          <div className={styles.cardWrap}>
            <CardArtwork variant="noir" label="Noir" />
          </div>
          <div className={styles.panelCopy}>
            <h2>DiTapAja Noir, yang paling banyak dipesan</h2>
            <p>
              Hitam matte, tulisan putih, QR tercetak di kartu yang sama. Kalau
              ponsel pelanggan tidak mendukung NFC, QR-nya tetap bisa dipindai
              kamera biasa.
            </p>
            <Link href="/products/noir" className={styles.textLink}>
              Lihat detail Noir
            </Link>
          </div>
        </div>

        <dl className={styles.specs}>
          <div><dt>Harga</dt><dd>Rp50.000 / kartu</dd></div>
          <div><dt>Teknologi</dt><dd>NFC dan QR Code</dd></div>
          <div><dt>Dashboard</dt><dd>Termasuk, tanpa biaya bulanan</dd></div>
          <div><dt>Tujuan tautan</dt><dd>Bisa diganti dari dashboard</dd></div>
        </dl>
      </section>

      <section className={styles.section} id="cara-kerja" aria-labelledby="how-title">
        <p className={styles.kicker}>Cara kerja</p>
        <h2 id="how-title" className={styles.sectionTitle}>Tiga langkah, tidak lebih.</h2>
        <div className={styles.steps}>
          {steps.map((step, index) => (
            <article key={step.title} className={styles.step}>
              <small>Langkah {index + 1}</small>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} id="koleksi" aria-labelledby="collection-title">
        <p className={styles.kicker}>Koleksi</p>
        <h2 id="collection-title" className={styles.sectionTitle}>Dua desain, fungsi yang sama.</h2>
        <p className={styles.sectionLead}>
          Noir dan Blanc berbeda warna saja. Keduanya NFC, QR, dan dashboard yang
          sama. Signature masih kami siapkan dan belum dijual.
        </p>
        <div className={styles.products}>
          {PRODUCT_LIST.map((product) => (
            <article key={product.slug} className={styles.product}>
              <div className={styles.productArt}>
                <CardArtwork
                  variant={product.slug === "blanc" ? "blanc" : "noir"}
                  label={product.label}
                  compact
                />
              </div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className={styles.productFoot}>
                <strong>{product.draft ? "Segera hadir" : formatProductPrice(product.price)}</strong>
                <Link href={`/products/${product.slug}`} className={styles.textLink}>
                  Lihat detail
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="dashboard-title">
        <div className={styles.dashboard}>
          <div>
            <p className={styles.kicker}>Dashboard</p>
            <h2 id="dashboard-title" className={styles.sectionTitle}>
              Kartu dan tautannya kamu atur sendiri.
            </h2>
            <p className={styles.sectionLead}>
              Ganti tujuan review, tambah kartu, dan lihat berapa kali kartu
              ditempel atau dipindai. Semua dari satu akun, tanpa biaya bulanan.
            </p>
            <Link href="/login" className={styles.secondary}>
              Masuk untuk membuka dashboard
            </Link>
          </div>
          <dl className={styles.specs}>
            <div><dt>Kelola kartu</dt><dd>Tambah dan atur kartu NFC</dd></div>
            <div><dt>Tautan tujuan</dt><dd>Perbarui kapan saja</dd></div>
            <div><dt>Aktivitas</dt><dd>Tap dan pindaian tercatat</dd></div>
          </dl>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <p className={styles.kicker}>Pertanyaan umum</p>
        <h2 id="faq-title" className={styles.sectionTitle}>Yang sering ditanyakan.</h2>
        <div className={styles.faq}>
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <h2 id="closing-title">Mulai dari satu kartu di kasir.</h2>
        <p>
          Pesan Noir atau Blanc hari ini, aktifkan dengan PIN yang kami kirim,
          dan letakkan di tempat pelangganmu berhenti sebentar.
        </p>
        <div className={styles.actions}>
          <Link href="/pesan?product=noir" className={styles.primary}>Pesan Noir</Link>
          <a
            href="https://wa.me/6281321778081"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondary}
          >
            Tanya lewat WhatsApp
          </a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <strong>DiTapAja</strong>
          <p>Jakarta, Indonesia</p>
          <p>
            <a href="https://wa.me/6281321778081" target="_blank" rel="noopener noreferrer">
              WhatsApp 0813-2177-8081
            </a>
          </p>
        </div>
        <nav aria-label="Jelajahi">
          <Link href="/koleksi">Koleksi</Link>
          <Link href="/cara-kerja">Cara kerja</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/kontak">Kontak</Link>
        </nav>
        <nav aria-label="Akun dan legal">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/activate">Aktivasi kartu</Link>
          <Link href="/syarat-ketentuan">Syarat dan ketentuan</Link>
          <Link href="/kebijakan-privasi">Kebijakan privasi</Link>
        </nav>
        <p className={styles.copyright}>© 2026 DiTapAja</p>
      </footer>
    </main>
  );
}
