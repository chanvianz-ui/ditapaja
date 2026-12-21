const MESSAGES: Record<string, string> = {
  "Invalid login credentials": "Email/username atau password salah.",
  "Email not confirmed": "Email belum diverifikasi. Periksa kotak masukmu untuk tautan verifikasi.",
  "User already registered": "Email ini sudah terdaftar. Silakan masuk.",
  "Password should be at least 6 characters": "Password minimal 8 karakter.",
  "New password should be different from the old password": "Password baru harus berbeda dari password lama.",
  "Auth session missing!": "Sesi tidak ditemukan. Minta tautan reset yang baru.",
  "Email rate limit exceeded": "Terlalu banyak permintaan email. Coba lagi beberapa saat lagi.",
  "For security purposes, you can only request this after": "Tunggu sebentar sebelum meminta lagi.",
  "Unable to validate email address: invalid format": "Format email tidak valid.",
  "Signups not allowed for this instance": "Pendaftaran sedang ditutup sementara.",
  "Database error saving new user": "Akun belum dapat dibuat. Coba lagi beberapa saat lagi.",
};

export function friendlyAuthError(error: unknown, fallback: string): string {
  const raw = error instanceof Error ? error.message : "";
  if (!raw) return fallback;
  if (MESSAGES[raw]) return MESSAGES[raw];
  for (const [key, value] of Object.entries(MESSAGES)) {
    if (raw.startsWith(key)) return value;
  }
  // Never surface raw provider messages to users.
  return fallback;
}
