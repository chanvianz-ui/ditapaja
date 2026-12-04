"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight, Menu, X, Nfc, LayoutDashboard, LogIn, LogOut,
  Home, Layers3, Workflow, Sparkles, CircleHelp,
} from "lucide-react";
import { supabase } from "../../lib/supabase";
import styles from "./site-header.module.css";

const links = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Koleksi", href: "/koleksi", icon: Layers3 },
  { label: "Cara kerja", href: "/cara-kerja", icon: Workflow },
  { label: "Fitur", href: "/fitur", icon: Sparkles },
  { label: "FAQ", href: "/faq", icon: CircleHelp },
];

function Brand() {
  return (
    <Link href="/" className={styles.brand} aria-label="DiTapAja — Beranda">
      <span className={styles.brandWord}><b>DiTapAja</b><small>TAP TO REVIEW, TAP TO REACH MORE</small></span><span className={styles.brandWaves} aria-hidden="true"><i/><i/><i/></span>
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let alive = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (alive) setAuthenticated(Boolean(data.session?.user));
    }).catch(() => {
      if (alive) setAuthenticated(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthenticated(Boolean(session?.user));
    });
    return () => {
      alive = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const openDrawer = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setClosing(false);
    setOpen(true);
  };

  const closeDrawer = useCallback(() => {
    if (!open || closing) return;
    setClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      setClosing(false);
      closeTimerRef.current = null;
    }, 260);
  }, [open, closing]);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'
      );
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panelRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open, closeDrawer]);

  const isActive = (href: string) => href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(href + "/");

  const handleSignOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    setSignOutError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setAuthenticated(false);
      closeDrawer();
      router.replace("/");
      router.refresh();
    } catch {
      setSignOutError("Tidak dapat keluar. Periksa koneksi lalu coba lagi.");
    } finally {
      setSigningOut(false);
    }
  };

  const closeOnNavigate = () => closeDrawer();

  return (
    <>
      <header className="dt-v3-header">
        <div className="dt-v3-header-inner">
          <Brand />
          <nav className="dt-v3-nav" aria-label="Navigasi utama">
            {links.map((item) => (
              <Link href={item.href} key={item.href} aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
            ))}
          </nav>
          <div className="dt-v3-header-actions">
            <Link href="/dashboard" className="dt-v3-login"><LayoutDashboard size={15}/> Dashboard</Link>
            <Link href="/login" className="dt-v3-login">Login</Link>
            <Link href="/koleksi" className="dt-v3-header-cta">Pilih kartu <ArrowUpRight size={16}/></Link>
          </div>
          <div className="dt-v3-mobile-actions">
            <Link href="/koleksi" className="dt-v3-mobile-shop">Koleksi <ArrowUpRight size={14}/></Link>
            <button ref={triggerRef} type="button" onClick={openDrawer} aria-label="Buka navigasi" aria-expanded={open} aria-controls="dt-v3-mobile-menu"><Menu size={20}/></button>
          </div>
        </div>
      </header>
      {open && createPortal(
        <div
          className={closing ? `${styles.backdrop} ${styles.backdropClosing}` : styles.backdrop}
          onClick={event => { if (event.target === event.currentTarget) closeDrawer(); }}
        >
          <section
            ref={panelRef}
            id="dt-v3-mobile-menu"
            className={closing ? `${styles.panel} ${styles.panelClosing}` : styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi DiTapAja"
          >
            <div className={styles.top}>
              <Brand />
              <button ref={closeRef} className={styles.close} type="button" onClick={closeDrawer} aria-label="Tutup navigasi"><X size={19}/></button>
            </div>

            <nav className={styles.nav} aria-label="Halaman DiTapAja">
              {links.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeOnNavigate}
                    aria-current={active ? "page" : undefined}
                    className={active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}
                    style={{ "--item-index": index } as CSSProperties}
                  >
                    <span className={styles.navIcon}><Icon size={18}/></span>
                    <strong>{item.label}</strong>
                    <ArrowUpRight className={styles.navArrow} size={18}/>
                  </Link>
                );
              })}
            </nav>

            <div className={styles.quickActions}>
              <Link className={styles.activateAction} href="/activate" onClick={closeOnNavigate}>
                <span className={styles.actionIcon}><Nfc size={21}/></span>
                <span className={styles.actionCopy}><small>SUDAH PUNYA KARTU?</small><strong>Aktivasi kartu</strong></span>
                <ArrowUpRight size={18}/>
              </Link>
              {authenticated ? (
                <Link className={styles.loginAction} href="/dashboard" onClick={closeOnNavigate}>
                  <span className={styles.actionIcon}><LayoutDashboard size={19}/></span>
                  <span className={styles.actionCopy}><small>AREA PERSONAL</small><strong>Dashboard</strong></span>
                  <ArrowUpRight size={17}/>
                </Link>
              ) : (
                <Link className={styles.loginAction} href="/login" onClick={closeOnNavigate}>
                  <span className={styles.actionIcon}><LogIn size={19}/></span>
                  <span className={styles.actionCopy}><small>SUDAH TERDAFTAR?</small><strong>Masuk akun</strong></span>
                  <ArrowUpRight size={17}/>
                </Link>
              )}
            </div>

            <div className={styles.footer}>
              <span className={styles.footerMark}><i/> DITAPAJA®</span>
              {authenticated && (
                <button type="button" className={styles.signOut} onClick={handleSignOut} disabled={signingOut}>
                  <LogOut size={15}/>{signingOut ? "Memproses…" : "Keluar"}
                </button>
              )}
            </div>
            {signOutError && <p className={styles.error} role="alert">{signOutError}</p>}
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
