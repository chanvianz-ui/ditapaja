export type NfcTemplate = "ocean" | "midnight";

export type NfcPageVisual = {
  theme?: NfcTemplate;
  font_family?: string;
  accent_color?: string;
  background_style?: "solid" | "gradient" | "aurora";
  background_color?: string;
  text_color?: string;
  muted_text_color?: string;
  button_style?: "solid" | "outline";
  logo_url?: string | null;
  logo_size?: number;
  logo_position?: "left" | "center" | "right";
  business_name?: string;
  branch_name?: string;
  branch_address?: string;
  headline?: string;
  description?: string;
  whatsapp_url?: string;
  instagram_url?: string;
  website_url?: string;
  tiktok_url?: string;
  whatsapp_icon_color?: string;
  whatsapp_icon_bg?: string;
  instagram_icon_color?: string;
  instagram_icon_bg?: string;
  social_icon_size?: number;
  social_icon_shape?: "rounded" | "circle" | "square";
  custom_links?: Array<{ id?: string; title?: string; note?: string; url?: string }>;
  preview?: boolean;
};

const esc = (value: unknown) =>
  String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character] || character));

const validTheme = (value: string | undefined): value is NfcTemplate =>
  value === "ocean" || value === "midnight";

const safeHttpsUrl = (value: string | undefined) => {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
};

export function renderNfcPageDocument(input: NfcPageVisual) {
  const theme: NfcTemplate = validTheme(input.theme) ? input.theme : "ocean";
  const safeColor = (value: string | undefined, fallback: string) => /^#[0-9a-fA-F]{6}$/.test(value || "") ? value! : fallback;
  const accent = safeColor(input.accent_color, "#55dbe8");
  const background = safeColor(input.background_color, "#061522");
  const textColor = safeColor(input.text_color, "#effaff");
  const mutedTextColor = safeColor(input.muted_text_color, "#91aebe");
  const backgroundStyle = input.background_style === "solid" || input.background_style === "gradient" ? input.background_style : "aurora";
  const font = input.font_family === "Arial"
    ? "Arial,sans-serif"
    : input.font_family === "Georgia"
      ? "Georgia,serif"
      : input.font_family === "DM Sans"
        ? '"DM Sans",sans-serif'
        : '"Manrope",sans-serif';
  const logoSize = Math.min(112, Math.max(40, Number(input.logo_size) || 72));
  const logoAlign = ["left", "center", "right"].includes(input.logo_position || "")
    ? input.logo_position!
    : "center";
  const name = esc(input.business_name || "Bisnis Kami");
  const branch = esc(input.branch_name || "");
  const address = esc(input.branch_address || "");
  const headline = esc(input.headline || "Temukan semua tentang kami");
  const description = esc(input.description || "Terhubung dengan kami melalui tautan di bawah ini.");
  const logoUrl = safeHttpsUrl(input.logo_url || undefined);
  const logo = logoUrl
    ? '<img class="avatar-image" src="' + esc(logoUrl) + '" alt="Logo ' + name + '" style="width:' + logoSize + 'px;height:' + logoSize + 'px">'
    : '<span class="avatar-fallback" aria-hidden="true">' + esc((input.business_name || "D").trim().charAt(0).toUpperCase()) + '</span>';

  const socialIcons: Record<string, string> = {
    WhatsApp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.09.55 4.13 1.6 5.93L.12 24l6.35-1.66a11.9 11.9 0 0 0 5.63 1.43h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.23-6.15-3.47-8.41ZM12.1 21.75a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.77.99 1.01-3.67-.23-.38a9.82 9.82 0 0 1-1.51-5.23c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.8-1.49-1.78-1.66-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="instagram-dot"/></svg>',
    Website: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.1a4.1 4.1 0 1 1-3.5-4.05M14 3c.5 3.1 2.4 5 5.5 5.2"/></svg>'
  };
  const socialIconSize = Math.min(36, Math.max(14, Number(input.social_icon_size) || 22));
  const socialIconShape = input.social_icon_shape === "circle" ? "50%" : input.social_icon_shape === "square" ? "7px" : "15px";
  const waColor = safeColor(input.whatsapp_icon_color, "#25D366");
  const waBg = safeColor(input.whatsapp_icon_bg, "#102D45");
  const igColor = safeColor(input.instagram_icon_color, "#E1306C");
  const igBg = safeColor(input.instagram_icon_bg, "#102D45");
  const socialLinks = ([
    ["WhatsApp", safeHttpsUrl(input.whatsapp_url)],
    ["Instagram", safeHttpsUrl(input.instagram_url)],
    ["Website", safeHttpsUrl(input.website_url)],
    ["TikTok", safeHttpsUrl(input.tiktok_url)]
  ] as [string, string][])
    .filter(item => Boolean(item[1]))
    .map(([label, url]) =>
      '<a class="social-link social-' + label.toLowerCase() + '" style="--social-color:' + (label === "WhatsApp" ? waColor : label === "Instagram" ? igColor : textColor) + ';--social-size:' + socialIconSize + 'px;--social-radius:' + socialIconShape + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + label + '" title="' + label + '">' +
      '<span class="social-icon">' + socialIcons[label] + '</span></a>'
    ).join("");
  const socialLinksBlock = socialLinks ? '<nav class="social-links" aria-label="Tautan sosial utama">' + socialLinks + '</nav>' : "";
  const customIcon = (title: string) => {
    const value = title.toLowerCase();
    if (/reserv|booking|appointment|jadwal/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M8 17h6"/></svg>';
    if (/menu|makanan|food|drink|minuman/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/></svg>';
    if (/maps|lokasi|alamat|direction|arah/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>';
    if (/order|pesan|belanja|shop|produk|catalog|katalog/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1 13H5L4 8Z M9 8a3 3 0 0 1 6 0"/></svg>';
    if (/delivery|kurir|antar|kirim/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/></svg>';
    if (/telp|telepon|call|hubungi|contact|kontak/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"/></svg>';
    if (/instagram/.test(value)) return socialIcons.Instagram;
    if (/whatsapp/.test(value)) return socialIcons.WhatsApp;
    if (/tiktok/.test(value)) return socialIcons.TikTok;
    if (/youtube|video/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/></svg>';
    if (/ticket|promo|voucher|diskon/.test(value)) return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V7Z M13 7v2M13 12v2M13 17v2"/></svg>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM8 8h8M8 12h8M8 16h5"/></svg>';
  };
  const customLinks = (Array.isArray(input.custom_links) ? input.custom_links : [])
    .filter(item => item && typeof item.title === "string" && typeof item.url === "string")
    .map(item => ({ title: item.title!.trim().slice(0, 80), note: typeof item.note === "string" ? item.note.trim().slice(0, 100) : "", url: safeHttpsUrl(item.url) }))
    .filter(item => item.title && item.url)
    .map(item => '<a class="link-card custom-link" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer"><span class="link-icon custom-link-icon">' + customIcon(item.title) + '</span><span class="link-copy"><b>' + esc(item.title) + '</b>' + (item.note ? '<small>' + esc(item.note) + '</small>' : '') + '</span><span class="link-arrow" aria-hidden="true">↗</span></a>')
    .join("");
  const customLinksBlock = customLinks ? '<div class="custom-links" aria-label="Tombol tambahan">' + customLinks + '</div>' : "";
  const googleMark = '<svg class="google-g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15Z"/><path fill="#4285F4" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.1c-1.8 1.2-4 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2H5.9v5.3A20 20 0 0 0 24 44Z"/><path fill="#4285F4" d="M12.8 27.8a12 12 0 0 1 0-7.6v-5.3H5.9a20 20 0 0 0 0 18.2l6.9-5.3Z"/><path fill="#4285F4" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 6 29.5 4 24 4A20 20 0 0 0 5.9 14.9l6.9 5.3c1.6-4.7 6-8.1 11.2-8.1Z"/></svg>';;
  const reviewAction = '<button class="review-link ' + (input.button_style === "outline" ? "is-outline" : "") +
    '" id="reviewButton" type="button"' + (input.preview ? " disabled" : "") +
    '><span class="review-mark" aria-hidden="true">' + googleMark + '</span><span class="review-copy"><b>Berikan ulasan</b><small>Bantu orang lain mengenal bisnis kami</small></span><span class="link-arrow" aria-hidden="true">↗</span></button>';

  const previewNote = input.preview
    ? '<div class="preview-note"><i></i> LIVE PREVIEW · HANYA TERLIHAT OLEH KAMU</div>'
    : "";
  const profileBlock = '<section class="profile">' +
      '<div class="avatar">' + logo + '</div>' +
      '<div class="profile-name"><h1>' + name + '</h1>' +
      (branch ? '<span class="branch">' + branch + '</span>' : '') +
      (address ? '<p class="address">' + address + '</p>' : '') +
      '</div>' +
      '<div class="profile-intro"><h2>' + headline + '</h2><p>' + description + '</p></div>' +
    '</section>';
  const linksBlock = '<section class="link-stack" aria-label="Tautan bisnis">' +
      '<p class="section-label">CONNECT WITH US</p>' +
      reviewAction + socialLinksBlock + customLinksBlock +
    '</section>';
  const content = theme === "midnight"
    ? previewNote +
      '<div class="spotlight-kicker"><span>DITAPAJA / YOUR DIGITAL SPACE</span><i></i></div>' +
      '<section class="spotlight-hero"><div class="spotlight-copy"><span class="spotlight-label">YOUR EXPERIENCE MATTERS</span><h2>' + headline + '</h2><p>' + description + '</p></div>' +
      '<div class="spotlight-primary-action">' + reviewAction + '<span class="spotlight-action-hint">Bagikan pengalamanmu melalui Google Review</span></div>' +
      '<div class="spotlight-profile">' + profileBlock + '</div></section>' +
      '<section class="spotlight-links"><p class="section-label">TEMUKAN KAMI</p>' + socialLinksBlock + customLinksBlock + '</section>' +
      '<div class="profile-footer"><span>BUILT FOR CONNECTION</span><span>POWERED BY <b>DiTapAja</b></span></div>'
    : previewNote + profileBlock + linksBlock +
      '<div class="profile-footer"><span>ONE TAP. ALL YOUR LINKS.</span><span>POWERED BY <b>DiTapAja</b></span></div>';

  const css = `
    :root{color-scheme:dark;--accent:${accent};--font:${font};--bg:${background};--panel:#0b2236;--panel2:#102d45;--ink:${textColor};--muted:${mutedTextColor};--line:rgba(133,208,220,.17);--mint:#91e8c2}
    *{box-sizing:border-box}
    html{min-height:100%;background:var(--bg)}
    body{min-height:100vh;margin:0;padding:30px 16px;display:flex;align-items:center;justify-content:center;background:${backgroundStyle === "solid" ? "var(--bg)" : backgroundStyle === "gradient" ? "linear-gradient(145deg,color-mix(in srgb,var(--bg) 72%,#17445d),var(--bg) 72%,color-mix(in srgb,var(--bg) 82%,#0b354b))" : "radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--accent) 18%,transparent),transparent 42rem),linear-gradient(155deg,var(--bg),color-mix(in srgb,var(--bg) 82%,#0b354b) 60%,var(--bg))"};color:var(--ink);font-family:var(--font);-webkit-font-smoothing:antialiased}
    .experience{position:relative;width:min(100%,440px);overflow:hidden;padding:34px 25px 20px;border:1px solid var(--line);border-radius:26px;background:linear-gradient(155deg,color-mix(in srgb,var(--bg) 86%,#17445d),var(--bg));box-shadow:0 30px 100px #0008}
    .experience:before{position:absolute;inset:0 0 auto;height:180px;content:"";pointer-events:none;background:radial-gradient(ellipse at 50% 0%,color-mix(in srgb,var(--accent) 18%,transparent),transparent 72%)}
    .profile{position:relative;display:grid;justify-items:center;text-align:center}
    .avatar{display:grid;place-items:center;width:116px;height:116px;margin-bottom:18px;padding:5px;border:1px solid color-mix(in srgb,var(--accent) 55%,var(--line));border-radius:50%;background:linear-gradient(145deg,#173c54,#071a2b);box-shadow:0 12px 36px #0005,0 0 0 6px color-mix(in srgb,var(--accent) 8%,transparent)}
    .avatar-image{display:block;max-width:100%;border-radius:50%;object-fit:cover;background:#fff}
    .avatar-fallback{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:linear-gradient(145deg,#174a60,#0b263b);color:var(--mint);font-size:42px;font-weight:850}
    .profile-name h1{margin:0;color:var(--ink);font-size:clamp(24px,7vw,31px);font-weight:850;line-height:1.12;letter-spacing:-1.1px;overflow-wrap:anywhere}
    .branch{display:inline-flex;margin-top:9px;padding:6px 10px;border:1px solid var(--line);border-radius:99px;background:#102c42;color:#a9d4dc;font-size:10px;font-weight:700}
    .address{margin:8px 0 0;color:var(--muted);font-size:10px;line-height:1.6}
    .profile-intro{max-width:340px;margin:24px auto 0}
    .profile-intro h2{margin:0;color:var(--ink);font-size:18px;font-weight:800;letter-spacing:-.45px;line-height:1.3}
    .profile-intro p{margin:7px 0 0;color:var(--muted);font-size:11px;line-height:1.7;overflow-wrap:anywhere}
    .link-stack{position:relative;display:grid;gap:10px;margin-top:27px}
    .section-label{margin:0 0 2px;color:var(--muted);font-size:8px;font-weight:900;letter-spacing:2px;text-align:center}
    .link-card,.review-link{font:inherit;text-align:left;cursor:pointer;position:relative;display:flex;align-items:center;gap:12px;min-width:0;min-height:67px;padding:11px 14px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(110deg,rgba(20,57,80,.95),rgba(10,36,56,.96));color:var(--ink);text-decoration:none;box-shadow:0 7px 20px #0002;transition:transform .18s ease,border-color .18s ease,background .18s ease}
    .link-card:hover,.review-link:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent) 65%,white);background:linear-gradient(110deg,#17445d,#102f49)}
    .link-icon,.review-mark{display:grid;place-items:center;flex:0 0 38px;width:38px;height:38px;border:1px solid color-mix(in srgb,var(--accent) 35%,var(--line));border-radius:11px;background:color-mix(in srgb,var(--accent) 13%,#0b2236);color:var(--mint);font-size:19px;font-weight:850}
    .custom-links{display:grid;gap:10px}
    .custom-link{min-height:58px}
    .custom-link-icon{color:#fff}.custom-link-icon svg{width:21px;height:21px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    .social-tiktok .social-icon svg{fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}
    .social-links{position:relative;display:flex;align-items:center;justify-content:center;gap:12px;margin-top:4px}
    .social-link{display:grid;place-items:center;width:48px;height:48px;border:1px solid rgba(145,232,194,.2);border-radius:var(--social-radius,15px);background:linear-gradient(145deg,rgba(20,58,79,.96),rgba(8,31,49,.98));color:var(--social-color,var(--ink));text-decoration:none;box-shadow:0 7px 20px #0002;transition:transform .18s ease,border-color .18s ease,background .18s ease}
    .social-link:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--accent) 70%,white);background:linear-gradient(145deg,#17445d,#102f49)}
    .social-icon,.social-icon svg{display:block;width:var(--social-size,22px);height:var(--social-size,22px)}
    .social-icon svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    .social-whatsapp .social-icon svg{fill:currentColor;stroke:none}
    .social-instagram .social-icon svg{stroke-width:1.9}
    .social-instagram .instagram-dot{fill:currentColor;stroke:none}
    .social-website .social-icon svg{stroke-width:1.7}
    .social-link:focus-visible{outline:3px solid color-mix(in srgb,var(--accent) 70%,white);outline-offset:3px}
    .link-copy,.review-copy{display:grid;gap:4px;min-width:0;text-align:left}
    .link-copy b,.review-copy b{color:var(--ink);font-size:12px;font-weight:850}
    .link-copy small{color:var(--muted);font-size:10px;line-height:1.4;font-weight:500}.review-copy small{color:var(--muted);font-size:9px;line-height:1.35}
    .link-arrow{margin-left:auto;color:var(--accent);font-size:17px;font-weight:800}
    .review-link{min-height:76px;border:1px solid rgba(145,232,194,.42);border-radius:18px;background:linear-gradient(112deg,#f8fcff 0%,#eaf5fa 58%,#dff6ee 100%);color:#102b40;box-shadow:0 14px 34px rgba(0,0,0,.2),0 0 0 1px rgba(255,255,255,.12) inset;overflow:hidden}
    .review-link:before{position:absolute;inset:0;content:"";pointer-events:none;background:linear-gradient(105deg,transparent 20%,rgba(255,255,255,.72) 48%,transparent 76%);transform:translateX(-110%);transition:transform .65s ease}
    .review-link:hover:before{transform:translateX(110%)}
    .review-link .review-mark{width:44px;height:44px;flex-basis:44px;border:1px solid #d9e6ee;border-radius:14px;background:#fff;color:#2878a2;font-family:Arial,sans-serif;box-shadow:0 3px 10px #18364b14}
    .review-link .google-g{width:25px;height:25px}
    .review-link .review-copy{gap:5px}
    .review-link .review-copy b{color:#102b40;font-size:14px;letter-spacing:-.2px}
    .review-link .review-copy small{color:#536b7a;font-size:10px}
    .review-link .link-arrow{display:grid;place-items:center;width:30px;height:30px;flex:0 0 30px;margin-left:auto;border-radius:50%;background:#102b40;color:#fff;font-size:16px;transition:transform .2s ease}
    .review-link:hover .link-arrow{transform:translate(2px,-2px)}
    .review-link.is-outline{border-color:rgba(145,232,194,.35);background:linear-gradient(145deg,rgba(18,51,70,.98),rgba(8,31,49,.98));color:var(--ink)}
    .review-link.is-outline .review-mark{border-color:#fff;background:#fff}
    .review-link.is-outline .review-copy b{color:#effaff}
    .review-link.is-outline .review-copy small{color:#a9c2cf}
    .review-link.is-outline .link-arrow{background:var(--accent);color:#062438}
    .review-link:disabled{cursor:default;opacity:.72;transform:none}.review-link[aria-disabled=true]{cursor:default}
    .action-status{min-height:0;margin:8px 0 0;color:var(--muted);font-size:10px;line-height:1.5;text-align:center}.action-status:empty{display:none}.empty-links{padding:18px;border:1px dashed var(--line);border-radius:13px;color:var(--muted);font-size:10px;text-align:center}
    .preview-note{position:relative;display:flex;align-items:center;justify-content:center;gap:7px;margin:0 0 23px;padding:8px;border:1px solid var(--line);border-radius:99px;background:#0a2033;color:#9dbac8;font-size:8px;font-weight:850;letter-spacing:.7px}
    .preview-note i{width:6px;height:6px;border-radius:50%;background:var(--mint);box-shadow:0 0 10px var(--mint)}
    .profile-footer{display:flex;justify-content:space-between;gap:8px;margin-top:25px;padding-top:14px;border-top:1px solid var(--line);color:var(--muted);font-size:7px;font-weight:850;letter-spacing:1px}
    .profile-footer b{color:#b7dce1}
    .link-card:focus-visible,.review-link:focus-visible{outline:3px solid color-mix(in srgb,var(--accent) 70%,white);outline-offset:3px}
    
    .experience.theme-midnight{padding:28px 24px 21px;border-radius:30px;border-color:color-mix(in srgb,var(--accent) 35%,var(--line));background:linear-gradient(145deg,color-mix(in srgb,var(--bg) 88%,#17445d),var(--bg) 72%)}
    .spotlight-kicker{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:30px;color:#83aabd;font-size:8px;font-weight:900;letter-spacing:1.8px}
    .spotlight-kicker i{width:34px;height:2px;background:var(--accent);box-shadow:0 0 14px var(--accent)}
    .spotlight-hero{position:relative;padding:23px 19px 19px;border:1px solid var(--line);border-radius:20px;background:linear-gradient(145deg,rgba(21,62,84,.72),rgba(8,29,47,.75))}
    .spotlight-copy{position:relative;z-index:1}
    .spotlight-label{color:var(--mint);font-size:8px;font-weight:900;letter-spacing:2px}
    .spotlight-copy h2{margin:12px 0 8px;color:var(--ink);font-size:clamp(27px,7vw,37px);font-weight:900;line-height:1.04;letter-spacing:-1.5px;overflow-wrap:anywhere}
    .spotlight-copy p{margin:0;color:var(--muted);font-size:11px;line-height:1.7}
    .spotlight-profile{margin-top:22px;padding-top:18px;border-top:1px solid var(--line)}
    .spotlight-profile .profile{display:flex;align-items:center;gap:13px;text-align:left}
    .spotlight-profile .avatar{width:58px;height:58px;flex:0 0 58px;margin:0;padding:3px;box-shadow:none}
    .spotlight-profile .avatar-fallback{font-size:23px}
    .spotlight-profile .profile-name{min-width:0}
    .spotlight-profile .profile-name h1{font-size:16px;letter-spacing:-.4px}
    .spotlight-profile .branch{margin-top:5px;padding:4px 7px;font-size:8px}
    .spotlight-profile .address,.spotlight-profile .profile-intro{display:none}
    .spotlight-primary-action{display:grid;gap:9px;margin-top:22px}
    .spotlight-primary-action .review-link{width:100%;min-height:82px;padding:14px 16px;border-radius:18px;box-shadow:0 14px 34px rgba(0,0,0,.22),0 0 0 1px rgba(255,255,255,.08) inset}
    .spotlight-primary-action .review-copy b{font-size:15px}
    .spotlight-primary-action .review-copy small{font-size:10px}
    .spotlight-primary-action .review-mark{width:46px;height:46px;flex-basis:46px}
    .spotlight-action-hint{color:var(--muted);font-size:9px;line-height:1.5;text-align:center}
    .spotlight-links{display:grid;gap:10px;margin-top:22px}.spotlight-links .social-links{justify-content:flex-start;margin-top:2px}.spotlight-links .social-link{width:44px;height:44px;border-radius:13px}
    .spotlight-links .link-card{min-height:58px;border-radius:11px}
    .spotlight-links .section-label{text-align:left}
    .experience.theme-midnight .review-link.is-outline{border-color:var(--accent)}
    @media(max-width:430px){.experience.theme-midnight{padding:24px 17px 18px}.spotlight-hero{padding:19px 15px 16px}.spotlight-kicker{margin-bottom:22px}.spotlight-primary-action .review-link{min-height:70px}}
        @media(max-width:430px){body{padding:14px 11px;align-items:flex-start}.experience{padding:29px 17px 17px;border-radius:23px}.avatar{width:104px;height:104px}.profile-intro{margin-top:21px}.link-stack{margin-top:23px}.link-card,.review-link{min-height:64px;padding:10px 12px}}
    @media(prefers-reduced-motion:reduce){.link-card,.review-link,.social-link{transition:none}.link-card:hover,.review-link:hover,.social-link:hover{transform:none}}
  `;

  return '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="theme-color" content="#061522"><title>' + name + ' | DiTapAja</title>' +
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">' +
    '<style>' + css + '</style></head><body class="page-' + theme + '">' +
    '<main class="experience theme-' + theme + '">' + content + '<p id="status" class="action-status" role="status" aria-live="polite"></p></main></body></html>';
}
