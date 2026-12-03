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

  const links = ([
    ["WhatsApp", safeHttpsUrl(input.whatsapp_url), "Chat langsung dengan kami", "◉"],
    ["Instagram", safeHttpsUrl(input.instagram_url), "Ikuti aktivitas terbaru", "◎"],
    ["Website", safeHttpsUrl(input.website_url), "Kunjungi website resmi", "↗"],
  ] as [string, string, string, string][])
    .filter(item => Boolean(item[1]))
    .map(([label, url, hint, icon]) =>
      '<a class="link-card" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="link-icon" aria-hidden="true">' + icon + '</span>' +
      '<span class="link-copy"><b>' + label + '</b><small>' + hint + '</small></span>' +
      '<span class="link-arrow" aria-hidden="true">↗</span></a>'
    ).join("");

  const reviewAction = '<button class="review-link ' + (input.button_style === "outline" ? "is-outline" : "") +
    '" id="reviewButton" type="button"' + (input.preview ? " disabled" : "") +
    '><span class="review-mark" aria-hidden="true">G</span><span class="review-copy"><b>Berikan ulasan</b><small>Bantu orang lain mengenal bisnis kami</small></span><span class="link-arrow" aria-hidden="true">↗</span></button>';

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
      reviewAction + links +
      (!links ? '<div class="empty-links">Tautan bisnis akan tampil di sini.</div>' : '') +
    '</section>';
  const content = theme === "midnight"
    ? previewNote +
      '<div class="spotlight-kicker"><span>DITAPAJA / YOUR DIGITAL SPACE</span><i></i></div>' +
      '<section class="spotlight-hero"><div class="spotlight-copy"><span class="spotlight-label">YOUR EXPERIENCE MATTERS</span><h2>' + headline + '</h2><p>' + description + '</p></div>' +
      '<div class="spotlight-primary-action">' + reviewAction + '<span class="spotlight-action-hint">Bagikan pengalamanmu melalui Google Review</span></div>' +
      '<div class="spotlight-profile">' + profileBlock + '</div></section>' +
      '<section class="spotlight-links"><p class="section-label">HUBUNGI KAMI</p>' + links + '</section>' +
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
    .link-copy,.review-copy{display:grid;gap:4px;min-width:0;text-align:left}
    .link-copy b,.review-copy b{color:var(--ink);font-size:12px;font-weight:850}
    .link-copy small{color:var(--muted)}.review-copy small{color:var(--muted);font-size:9px;line-height:1.35}
    .link-arrow{margin-left:auto;color:var(--accent);font-size:17px;font-weight:800}
    .review-link{border-color:color-mix(in srgb,var(--accent) 70%,white);background:linear-gradient(110deg,var(--accent),color-mix(in srgb,var(--accent) 65%,var(--mint)));color:#062438}
    .review-link .review-mark{border-color:#ffffff66;background:#ffffffd9;color:#2878a2;font-family:Arial,sans-serif}
    .review-link .review-copy b{color:#062438}
    .review-link .review-copy small{color:#123e50}
    .review-link .link-arrow{color:#062438}
    .review-link.is-outline{background:transparent;color:var(--ink)}
    .review-link.is-outline .review-copy b,.review-link.is-outline .review-copy small,.review-link.is-outline .link-arrow{color:var(--ink)}
    .review-link.is-outline .review-mark{background:#fff;color:#2878a2}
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
    .spotlight-primary-action .review-link{width:100%;min-height:76px;padding:13px 15px;border-radius:15px;box-shadow:0 12px 30px color-mix(in srgb,var(--accent) 25%,transparent),0 5px 14px #0003}
    .spotlight-primary-action .review-copy b{font-size:14px}
    .spotlight-primary-action .review-copy small{font-size:10px}
    .spotlight-action-hint{color:var(--muted);font-size:9px;line-height:1.5;text-align:center}
    .spotlight-links{display:grid;gap:10px;margin-top:22px}
    .spotlight-links .link-card{min-height:58px;border-radius:11px}
    .spotlight-links .section-label{text-align:left}
    .experience.theme-midnight .review-link.is-outline{border-color:var(--accent)}
    @media(max-width:430px){.experience.theme-midnight{padding:24px 17px 18px}.spotlight-hero{padding:19px 15px 16px}.spotlight-kicker{margin-bottom:22px}.spotlight-primary-action .review-link{min-height:70px}}
        @media(max-width:430px){body{padding:14px 11px;align-items:flex-start}.experience{padding:29px 17px 17px;border-radius:23px}.avatar{width:104px;height:104px}.profile-intro{margin-top:21px}.link-stack{margin-top:23px}.link-card,.review-link{min-height:64px;padding:10px 12px}}
    @media(prefers-reduced-motion:reduce){.link-card,.review-link{transition:none}.link-card:hover,.review-link:hover{transform:none}}
  `;

  return '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="theme-color" content="#061522"><title>' + name + ' | DiTapAja</title>' +
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">' +
    '<style>' + css + '</style></head><body class="page-' + theme + '">' +
    '<main class="experience theme-' + theme + '">' + content + '<p id="status" class="action-status" role="status" aria-live="polite"></p></main></body></html>';
}
