"use client";

import { useEffect, useRef, useState } from "react";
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
      <span className={styles.brandMark} aria-hidden="true"><i/><i/><i/></span>
      <span className={styles.brandWord}><b>DiTap<span>Aja</span><i>.</i></b><small>MAKE EVERY TAP COUNT</small></span>
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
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

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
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
  }, [open]);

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
      setOpen(false);
      router.replace("/");
      router.refresh();
    } catch {
      setSignOutError("Tidak dapat keluar. Periksa koneksi lalu coba lagi.");
    } finally {
      setSigningOut(false);
    }
  };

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
            <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-label="Buka navigasi" aria-expanded={open} aria-controls="dt-v3-mobile-menu"><Menu size={20}/></button>
          </div>
        </div>
      </header>
      {open && createPortal(
        <div className={styles.backdrop} onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}>
          <section ref={panelRef} id="dt-v3-mobile-menu" className={styles.panel} role="dialog" aria-modal="true" aria-label="Navigasi DiTapAja">
            <div className={styles.top}>
              <Brand />
              <button ref={closeRef} className={styles.close} type="button" onClick={() => setOpen(false)} aria-label="Tutup navigasi"><X size={19}/></button>
            </div>

            <div className={styles.intro}>
              <span className={styles.kicker}>EXPLORE DITAPAJA</span>
              <span className={styles.introLine} aria-hidden="true"/>
            </div>

            <nav className={styles.nav} aria-label="Halaman DiTapAja">
              {links.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} className={active ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink}>
                    <span className={styles.navIcon}><Icon size={17}/></span>
                    <strong>{item.label}</strong>
                    <ArrowUpRight className={styles.navArrow} size={17}/>
                  </Link>
                );
              })}
            </nav>

            <div className={styles.actions}>
              <Link className={styles.action} href="/activate" onClick={() => setOpen(false)}>
                <span className={styles.actionIcon}><Nfc size={19}/></span>
                <span className={styles.actionText}>Aktivasi kartu</span>
                <ArrowUpRight size={15}/>
              </Link>
              {authenticated ? (
                <Link className={`${styles.action} ${styles.loginAction}`} href="/dashboard" onClick={() => setOpen(false)}>
                  <span className={styles.actionIcon}><LayoutDashboard size={17}/></span>
                  <span className={styles.actionText}>Dashboard</span>
                  <ArrowUpRight size={15}/>
                </Link>
              ) : (
                <Link className={`${styles.action} ${styles.loginAction}`} href="/login" onClick={() => setOpen(false)}>
                  <span className={styles.actionIcon}><LogIn size={17}/></span>
                  <span className={styles.actionText}>Login</span>
                  <ArrowUpRight size={15}/>
                </Link>
              )}
            </div>

            <div className={styles.footer}>
              <span className={styles.footerMark}><i/> DITAPAJA®</span>
              {authenticated && <button type="button" className={styles.signOut} onClick={handleSignOut} disabled={signingOut}><LogOut size={14}/>{signingOut ? "MEMPROSES…" : "SIGN OUT"}</button>}
            </div>
            {signOutError && <p className={styles.error} role="alert">{signOutError}</p>}
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
