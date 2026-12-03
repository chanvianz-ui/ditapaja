"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle, Bell, Check, CheckCheck, CircleAlert, Info, Loader2,
  RefreshCw, ShieldAlert, Smartphone, ArrowUpRight, Inbox, Search,
} from "lucide-react";
import AdminMenu from "@/app/admin/admin-menu";
import AdminSidebar from "@/app/admin/admin-sidebar";
import { supabase } from "@/lib/supabase";
import styles from "./notifications.module.css";

type Notification = {
  id: string;
  event_type: string;
  severity: "info" | "important" | "critical";
  title: string;
  message: string;
  action_url: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
  read_at: string | null;
  whatsapp_eligible: boolean;
  whatsapp_status: string;
  whatsapp_attempts: number;
  whatsapp_last_error: string | null;
  whatsapp_sent_at: string | null;
  whatsapp_delivered_at: string | null;
};
type Filter = "all" | "unread" | "critical";

const eventLabels: Record<string, string> = {
  account_created: "Akun baru", account_suspended: "Akun ditangguhkan",
  account_activated: "Akun diaktifkan", order_created: "Pesanan baru",
  payment_proof_submitted: "Bukti pembayaran", payment_approved: "Pembayaran disetujui",
  payment_rejected: "Pembayaran ditolak", payment_refunded: "Refund",
  order_cancelled: "Pesanan dibatalkan", order_status_changed: "Status pesanan",
  shipping_updated: "Pengiriman",
};
const whatsappLabels: Record<string, string> = {
  skipped: "Tidak dikirim", pending: "Menunggu", processing: "Diproses",
  sent: "Terkirim", delivered: "Diterima", read: "Dibaca", failed: "Gagal",
};
function dateLabel(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Waktu tidak tersedia";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(date);
}
function safeHref(value: string | null) {
  return value && /^\/admin(?:\/|$)/.test(value) ? value : "/admin/orders";
}

export default function AdminNotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [whatsappConfigured, setWhatsappConfigured] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [pendingPaymentReviewCount, setPendingPaymentReviewCount] = useState(0);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !data.session) { router.replace("/login"); return; }
      const response = await fetch("/api/admin/notifications?limit=50", {
        headers: { Authorization: "Bearer " + data.session.access_token },
        cache: "no-store",
      });
      if (response.status === 401) { router.replace("/login"); return; }
      if (response.status === 403) throw new Error("Akun ini tidak memiliki akses Superadmin.");
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Gagal memuat notifikasi.");
      setNotifications(Array.isArray(result.notifications) ? result.notifications : []);
      setUnreadCount(Number(result.unreadCount) || 0);
      setPendingPaymentReviewCount(Number(result.pendingPaymentReviewCount) || 0);
      setWhatsappConfigured(Boolean(result.whatsappConfigured));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan saat memuat notifikasi.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [router]);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    let active = true;
    let channel: ReturnType<typeof supabase.channel> | null = null;
    const connect = async () => {
      const { data } = await supabase.auth.getSession();
      const session = data.session;
      if (!active || !session || session.user.app_metadata?.role !== "superadmin") return;
      channel = supabase.channel("superadmin-notification-center-" + session.user.id)
        .on("postgres_changes", {
          event: "*", schema: "public", table: "superadmin_notifications",
          filter: "recipient_id=eq." + session.user.id,
        }, () => { if (active) void load(); })
        .subscribe();
    };
    void connect();
    return () => { active = false; if (channel) void supabase.removeChannel(channel); };
  }, [load]);

  const visible = useMemo(() => notifications.filter(item => {
    if (filter === "unread") return !item.read_at;
    if (filter === "critical") return item.severity === "critical";
    return true;
  }), [notifications, filter]);

  async function mutate(action: string, id?: string) {
    setBusyId(id || action);
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) { router.replace("/login"); return; }
      const response = await fetch("/api/admin/notifications", {
        method: "PATCH",
        headers: { Authorization: "Bearer " + data.session.access_token, "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...(id ? { id } : {}) }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Aksi gagal diproses.");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Aksi gagal diproses.");
    } finally { setBusyId(""); }
  }

  async function openNotification(item: Notification) {
    if (!item.read_at) await mutate("mark_read", item.id);
    router.push(safeHref(item.action_url));
  }

  return (
    <main className={styles.shell}>
      <AdminSidebar active="notifications" />
      <section className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.mobileMenu}><AdminMenu /></div>
            <div><p className={styles.breadcrumb}>DiTapAja <span>/</span> Superadmin</p><h1>Pusat notifikasi</h1></div>
          </div>
          <button type="button" className={styles.refresh} onClick={() => { setRefreshing(true); void load(); }} disabled={loading || refreshing}>
            <RefreshCw size={15} className={refreshing ? styles.spin : ""}/><span>Perbarui</span>
          </button>
        </header>

        <div className={styles.content}>
          <section className={styles.intro}>
            <div><span className={styles.eyebrow}>PUSAT AKTIVITAS</span><h2>Semua hal penting,<br className={styles.desktopBreak}/> dalam satu tempat.</h2><p>Pantau akun, pesanan, dan pembayaran yang membutuhkan perhatian.</p></div>
            <div className={styles.introIcon}><Bell size={34}/><i /></div>
          </section>

          {error && <div className={styles.error}><AlertCircle size={17}/><span>{error}</span><button type="button" onClick={() => setError("")} aria-label="Tutup pesan">×</button></div>}

          <section className={styles.stats} aria-label="Ringkasan notifikasi">
            <article className={styles.statCard}><span className={styles.statIcon}><Bell size={17}/></span><div><small>Belum dibaca</small><strong>{unreadCount}</strong><p>Perlu ditinjau</p></div></article>
            <article className={styles.statCard}><span className={styles.statIcon + " " + styles.mint}><CheckCheck size={17}/></span><div><small>Bukti pembayaran</small><strong>{pendingPaymentReviewCount}</strong><p>Menunggu pemeriksaan</p></div></article>
            <article className={styles.statCard}><span className={styles.statIcon + " " + styles.blue}><Smartphone size={17}/></span><div><small>WhatsApp admin</small><strong className={styles.statusValue}>{whatsappConfigured ? "Aktif" : "Belum aktif"}</strong><p>{whatsappConfigured ? "Pengiriman dikonfigurasi" : "Notifikasi tersimpan di dashboard"}</p></div></article>
          </section>

          {!whatsappConfigured && <aside className={styles.whatsappNotice}><span><Smartphone size={18}/></span><div><b>Integrasi WhatsApp belum aktif</b><p>Tambahkan kredensial WhatsApp Cloud API dan nomor admin melalui Environment Variables Vercel. Simpan token hanya di environment, jangan di kode.</p><a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/overview" target="_blank" rel="noreferrer">Dokumentasi Meta <ArrowUpRight size={12}/></a></div></aside>}

          <section className={styles.activity}>
            <div className={styles.activityHead}>
              <div><span className={styles.eyebrow}>INBOX OPERASIONAL</span><h3>Aktivitas terbaru</h3><p>Menampilkan hingga 50 notifikasi terbaru.</p></div>
              <button type="button" className={styles.markAll} onClick={() => void mutate("mark_all_read")} disabled={unreadCount === 0 || !!busyId}><CheckCheck size={15}/><span>Tandai semua dibaca</span></button>
            </div>
            <div className={styles.filters} role="tablist" aria-label="Filter notifikasi">
              {([{id:"all",label:"Semua",count:notifications.length},{id:"unread",label:"Belum dibaca",count:unreadCount},{id:"critical",label:"Prioritas tinggi",count:notifications.filter(n=>n.severity==="critical").length}] as const).map(item =>
                <button key={item.id} type="button" role="tab" aria-selected={filter===item.id} className={filter===item.id ? styles.filterActive : ""} onClick={() => setFilter(item.id)}>{item.label}<span>{item.count}</span></button>
              )}
            </div>

            {loading ? <div className={styles.state}><Loader2 className={styles.spin} size={20}/><span>Memuat aktivitas...</span></div>
              : visible.length === 0 ? <div className={styles.empty}><span><Inbox size={25}/></span><b>{filter==="all" ? "Belum ada aktivitas" : "Tidak ada notifikasi di filter ini"}</b><p>Aktivitas baru akan muncul otomatis di sini.</p></div>
              : <div className={styles.list}>{visible.map(item => {
                const Icon = item.severity === "critical" ? ShieldAlert : item.severity === "important" ? CircleAlert : Info;
                const severity = item.severity === "critical" ? styles.critical : item.severity === "important" ? styles.important : styles.normal;
                const isBusy = busyId === item.id;
                return <article key={item.id} className={styles.item + (!item.read_at ? " " + styles.unread : "")}>
                  <span className={styles.itemIcon + " " + severity}><Icon size={18}/></span>
                  <div className={styles.itemBody}>
                    <div className={styles.itemTitle}><b>{item.title}</b>{!item.read_at && <span className={styles.newTag}>BARU</span>}<span className={styles.eventTag}>{eventLabels[item.event_type] || "Aktivitas"}</span></div>
                    <p>{item.message}</p>
                    <div className={styles.meta}><time dateTime={item.created_at}>{dateLabel(item.created_at)}</time><span className={styles.metaDot}>·</span><span>WhatsApp: {whatsappLabels[item.whatsapp_status] || item.whatsapp_status}</span>{item.whatsapp_last_error && <span className={styles.waError}>{item.whatsapp_last_error}</span>}</div>
                    <div className={styles.itemActions}>
                      <button type="button" className={styles.openAction} onClick={() => void openNotification(item)}>Buka detail <ArrowUpRight size={13}/></button>
                      {!item.read_at && <button type="button" className={styles.readAction} onClick={() => void mutate("mark_read", item.id)} disabled={!!busyId}><Check size={14}/> Tandai dibaca</button>}
                      {item.whatsapp_status==="failed" && item.whatsapp_eligible && <button type="button" className={styles.retryAction} onClick={() => void mutate("retry_whatsapp", item.id)} disabled={!whatsappConfigured || !!busyId}>{isBusy ? <Loader2 size={13} className={styles.spin}/> : <RefreshCw size={13}/>} Coba lagi</button>}
                    </div>
                  </div>
                </article>;
              })}</div>}
          </section>
          <footer className={styles.footer}>DiTapAja <span>·</span> Kontrol operasional Superadmin</footer>
        </div>
      </section>
    </main>
  );
}
