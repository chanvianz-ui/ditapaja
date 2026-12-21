"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle, Bell, Check, CheckCheck, CircleAlert, Info, Loader2,
  RefreshCw, ShieldAlert, Smartphone, ArrowUpRight, Inbox, Search,
  X, ChevronRight, Clock3, ExternalLink,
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
  return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
}
function safeHref(value: string | null) {
  return value && /^\/admin(?:\/|$)/.test(value) ? value : "/admin/orders";
}
function timeGroup(value: string) {
  const date = new Date(value);
  const now = new Date();
  if (date.toDateString() === now.toDateString()) return "Hari ini";
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "Kemarin";
  return "Sebelumnya";
}

export default function AdminNotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [detailOpen, setDetailOpen] = useState(false);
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
      if (sessionError || !data.session) { router.replace("/login?next=" + encodeURIComponent(window.location.pathname)); return; }
      const response = await fetch("/api/admin/notifications?limit=50", {
        headers: { Authorization: "Bearer " + data.session.access_token }, cache: "no-store",
      });
      if (response.status === 401) { router.replace("/login?next=" + encodeURIComponent(window.location.pathname)); return; }
      if (response.status === 403) throw new Error("Akun ini tidak memiliki akses Superadmin.");
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Gagal memuat notifikasi.");
      const rows = Array.isArray(result.notifications) ? result.notifications : [];
      setNotifications(rows);
      setUnreadCount(Number(result.unreadCount) || 0);
      setPendingPaymentReviewCount(Number(result.pendingPaymentReviewCount) || 0);
      setWhatsappConfigured(Boolean(result.whatsappConfigured));
      setSelectedId(current => current && rows.some((n: Notification) => n.id === current) ? current : rows[0]?.id || "");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan saat memuat notifikasi.");
    } finally { setLoading(false); setRefreshing(false); }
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
        .on("postgres_changes", { event: "*", schema: "public", table: "superadmin_notifications", filter: "recipient_id=eq." + session.user.id }, () => { if (active) void load(); })
        .subscribe();
    };
    void connect();
    return () => { active = false; if (channel) void supabase.removeChannel(channel); };
  }, [load]);

  const visible = useMemo(() => notifications.filter(item => {
    if (filter === "unread" && item.read_at) return false;
    if (filter === "critical" && item.severity !== "critical") return false;
    const text = (item.title + " " + item.message + " " + (eventLabels[item.event_type] || "")).toLowerCase();
    return text.includes(query.trim().toLowerCase());
  }), [notifications, filter, query]);
  const selected = visible.find(item => item.id === selectedId) || notifications.find(item => item.id === selectedId) || null;
  const grouped = useMemo(() => {
    const groups: { label: string; items: Notification[] }[] = [];
    for (const item of visible) {
      const label = timeGroup(item.created_at);
      let group = groups.find(g => g.label === label);
      if (!group) { group = { label, items: [] }; groups.push(group); }
      group.items.push(item);
    }
    return groups;
  }, [visible]);

  async function mutate(action: string, id?: string) {
    setBusyId(id || action);
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) { router.replace("/login?next=" + encodeURIComponent(window.location.pathname)); return; }
      const response = await fetch("/api/admin/notifications", {
        method: "PATCH",
        headers: { Authorization: "Bearer " + data.session.access_token, "Content-Type": "application/json" },
        body: JSON.stringify({ action, ...(id ? { id } : {}) }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || "Aksi gagal diproses.");
      await load();
    } catch (err) { setError(err instanceof Error ? err.message : "Aksi gagal diproses."); }
    finally { setBusyId(""); }
  }
  async function openNotification(item: Notification) {
    setSelectedId(item.id);
    setDetailOpen(true);
    if (!item.read_at) await mutate("mark_read", item.id);
  }
  const iconFor = (item: Notification) => item.severity === "critical" ? ShieldAlert : item.severity === "important" ? CircleAlert : Info;

  return (
    <main className={styles.shell}>
      <AdminSidebar active="notifications" />
      <section className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.mobileMenu}><AdminMenu /></div>
            <div className={styles.heading}><p className={styles.breadcrumb}>DiTapAja <span>/</span> Superadmin <span>/</span> Aktivitas</p><h1>Notifikasi</h1></div>
          </div>
          <div className={styles.headerActions}>
            <span className={styles.live}><i /> LIVE ACTIVITY</span>
            <button type="button" className={styles.refresh} onClick={() => { setRefreshing(true); void load(); }} disabled={loading || refreshing}>
              <RefreshCw size={15} className={refreshing ? styles.spin : ""}/><span>Refresh</span>
            </button>
          </div>
        </header>

        <div className={styles.content}>
          <section className={styles.overview}>
            <div className={styles.overviewCopy}>
              <span className={styles.eyebrow}>OPERATION CENTER</span>
              <h2>Aktivitas platform,<br/>terpantau dalam satu alur.</h2>
              <p>Prioritaskan hal yang perlu ditindaklanjuti. Aktivitas baru masuk otomatis tanpa perlu memuat ulang halaman.</p>
            </div>
            <div className={styles.overviewStats}>
              <div className={styles.metric}><span className={styles.metricIcon}><Bell size={16}/></span><div><small>Belum dibaca</small><b>{unreadCount}</b></div></div>
              <div className={styles.metric}><span className={styles.metricIcon + " " + styles.mint}><CheckCheck size={16}/></span><div><small>Review pembayaran</small><b>{pendingPaymentReviewCount}</b></div></div>
              <div className={styles.metric}><span className={styles.metricIcon + " " + styles.blue}><Smartphone size={16}/></span><div><small>WhatsApp</small><b className={styles.metricStatus}>{whatsappConfigured ? "Terhubung" : "Belum aktif"}</b></div></div>
            </div>
          </section>

          {error && <div className={styles.error}><AlertCircle size={17}/><span>{error}</span><button type="button" onClick={() => setError("")} aria-label="Tutup pesan"><X size={16}/></button></div>}
          {!whatsappConfigured && <aside className={styles.waNotice}><Smartphone size={17}/><div><b>Pengiriman WhatsApp belum dikonfigurasi</b><span>Notifikasi tetap tersimpan di pusat aktivitas. Atur kredensial WhatsApp Cloud API melalui Environment Variables Vercel.</span></div><a href="https://developers.facebook.com/documentation/business-messaging/whatsapp/overview" target="_blank" rel="noreferrer">Panduan <ExternalLink size={12}/></a></aside>}

          <section className={styles.workspace}>
            <aside className={styles.rail}>
              <div className={styles.railTitle}>INBOX <span>{notifications.length}</span></div>
              <button className={filter === "all" ? styles.railActive : styles.railLink} onClick={() => setFilter("all")}><Inbox size={17}/><span>Semua aktivitas</span><b>{notifications.length}</b></button>
              <button className={filter === "unread" ? styles.railActive : styles.railLink} onClick={() => setFilter("unread")}><Bell size={17}/><span>Belum dibaca</span><b>{unreadCount}</b></button>
              <button className={filter === "critical" ? styles.railActive : styles.railLink} onClick={() => setFilter("critical")}><ShieldAlert size={17}/><span>Prioritas tinggi</span><b>{notifications.filter(n => n.severity === "critical").length}</b></button>
              <div className={styles.railFoot}><span className={styles.railDot}/><span>Sinkronisasi realtime aktif</span></div>
            </aside>

            <section className={styles.feed}>
              <div className={styles.feedHead}>
                <div><span className={styles.eyebrow}>ACTIVITY FEED</span><h3>Linimasa aktivitas</h3><p>Riwayat terbaru dari seluruh platform</p></div>
                <button type="button" className={styles.markAll} onClick={() => void mutate("mark_all_read")} disabled={unreadCount === 0 || !!busyId}><CheckCheck size={15}/><span>Baca semua</span></button>
              </div>
              <label className={styles.search}><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Cari aktivitas, akun, pesanan..."/>{query && <button type="button" onClick={() => setQuery("")} aria-label="Hapus pencarian"><X size={14}/></button>}</label>
              <div className={styles.mobileFilters}>
                <button className={filter === "all" ? styles.chipActive : ""} onClick={() => setFilter("all")}>Semua</button>
                <button className={filter === "unread" ? styles.chipActive : ""} onClick={() => setFilter("unread")}>Belum dibaca</button>
                <button className={filter === "critical" ? styles.chipActive : ""} onClick={() => setFilter("critical")}>Prioritas</button>
              </div>
              {loading ? <div className={styles.state}><Loader2 size={21} className={styles.spin}/>Memuat aktivitas...</div>
                : visible.length === 0 ? <div className={styles.empty}><Inbox size={28}/><b>{query ? "Aktivitas tidak ditemukan" : "Belum ada aktivitas"}</b><span>{query ? "Coba kata kunci lain." : "Aktivitas baru akan muncul di sini."}</span></div>
                : <div className={styles.timeline}>{grouped.map(group => <div className={styles.group} key={group.label}><div className={styles.groupLabel}>{group.label}</div>{group.items.map(item => {
                  const Icon = iconFor(item);
                  const active = selectedId === item.id;
                  return <button type="button" key={item.id} className={[styles.entry, !item.read_at ? styles.entryUnread : "", active ? styles.entrySelected : ""].filter(Boolean).join(" ")} onClick={() => void openNotification(item)}>
                    <span className={styles.entryIcon + " " + (item.severity === "critical" ? styles.critical : item.severity === "important" ? styles.important : "")}><Icon size={17}/></span>
                    <span className={styles.entryContent}><span className={styles.entryTop}><b>{item.title}</b>{!item.read_at && <i/>}</span><span className={styles.entryMessage}>{item.message}</span><span className={styles.entryMeta}>{eventLabels[item.event_type] || "Aktivitas"} <span>·</span> {dateLabel(item.created_at)}</span></span>
                    <ChevronRight size={16} className={styles.entryArrow}/>
                  </button>;
                })}</div>)}</div>}
              <div className={styles.feedFoot}>Menampilkan {visible.length} dari {notifications.length} aktivitas terbaru</div>
            </section>

            <aside className={styles.detail}>
              {selected ? <DetailPanel item={selected} whatsappConfigured={whatsappConfigured} busy={busyId === selected.id} onRead={() => void mutate("mark_read", selected.id)} onRetry={() => void mutate("retry_whatsapp", selected.id)} onOpen={() => router.push(safeHref(selected.action_url))} /> : <div className={styles.detailEmpty}><Bell size={26}/><b>Pilih notifikasi</b><span>Detail aktivitas akan ditampilkan di sini.</span></div>}
            </aside>
          </section>
          <footer className={styles.footer}>DiTapAja <span>·</span> Superadmin Activity Center</footer>
        </div>
      </section>

      {detailOpen && selected && <div className={styles.mobileDetailBackdrop} onClick={() => setDetailOpen(false)}><section className={styles.mobileDetail} onClick={e => e.stopPropagation()}><button className={styles.mobileDetailClose} onClick={() => setDetailOpen(false)} aria-label="Tutup detail"><X size={18}/></button><DetailPanel item={selected} whatsappConfigured={whatsappConfigured} busy={busyId === selected.id} onRead={() => void mutate("mark_read", selected.id)} onRetry={() => void mutate("retry_whatsapp", selected.id)} onOpen={() => router.push(safeHref(selected.action_url))}/></section></div>}
    </main>
  );
}

function DetailPanel({ item, whatsappConfigured, busy, onRead, onRetry, onOpen }: {
  item: Notification; whatsappConfigured: boolean; busy: boolean; onRead: () => void; onRetry: () => void; onOpen: () => void;
}) {
  const Icon = item.severity === "critical" ? ShieldAlert : item.severity === "important" ? CircleAlert : Info;
  return <div className={styles.detailInner}>
    <div className={styles.detailTop}><span className={styles.detailEyebrow}>DETAIL AKTIVITAS</span><span className={item.read_at ? styles.readState : styles.unreadState}>{item.read_at ? "Sudah dibaca" : "Belum dibaca"}</span></div>
    <span className={styles.detailIcon}><Icon size={22}/></span>
    <span className={styles.detailCategory}>{eventLabels[item.event_type] || "Aktivitas platform"}</span>
    <h3>{item.title}</h3><p className={styles.detailMessage}>{item.message}</p>
    <div className={styles.detailTime}><Clock3 size={14}/>{dateLabel(item.created_at)}</div>
    <div className={styles.detailDivider}/>
    <div className={styles.detailSection}><span>STATUS WHATSAPP</span><b className={item.whatsapp_status === "failed" ? styles.statusFailed : ""}>{whatsappLabels[item.whatsapp_status] || item.whatsapp_status || "Tidak tersedia"}</b>{item.whatsapp_attempts > 0 && <small>{item.whatsapp_attempts} percobaan pengiriman</small>}{item.whatsapp_last_error && <small className={styles.waError}>{item.whatsapp_last_error}</small>}</div>
    <div className={styles.detailActions}>
      <button type="button" className={styles.primaryAction} onClick={onOpen}>Buka halaman terkait <ArrowUpRight size={15}/></button>
      {!item.read_at && <button type="button" className={styles.secondaryAction} onClick={onRead} disabled={busy}><Check size={15}/> Tandai dibaca</button>}
      {item.whatsapp_status === "failed" && item.whatsapp_eligible && <button type="button" className={styles.secondaryAction} onClick={onRetry} disabled={!whatsappConfigured || busy}><RefreshCw size={14} className={busy ? styles.spin : ""}/> Kirim ulang WhatsApp</button>}
    </div>
  </div>;
}
