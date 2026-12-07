import { readRequestBodyLimited } from "../../../lib/read-request-body-limited";
import { createHash, randomBytes, randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/admin-auth";

async function readJsonObject(request: NextRequest, maxBytes = 8192): Promise<Record<string, unknown> | null> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return null;
  let bytes: Uint8Array;
  try {
    bytes = await readRequestBodyLimited(request, maxBytes);
  } catch {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? parsed as Record<string, unknown>
      : null;
  } catch {
    return null;
  }
}


function makePin() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(8);
  let raw = "";
  for (let i = 0; i < 8; i++) raw += alphabet[bytes[i] % alphabet.length];
  return `DTJ-${raw.slice(0, 4)}-${raw.slice(4)}`;
}

function validReviewUrl(value: string) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    return url.protocol === "https:" && (
      (host === "search.google.com" && url.pathname === "/local/writereview" && Boolean(url.searchParams.get("placeid"))) ||
      host === "maps.app.goo.gl" || host === "maps.google.com" || host === "goo.gl" ||
      ((host === "google.com" || host === "www.google.com") && url.pathname.startsWith("/maps"))
    );
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyAdmin(request);
    if (!auth.authorized) return auth.response;

    const body = await readJsonObject(request);
    if (!body) return NextResponse.json({ success: false, error: "Format permintaan tidak valid atau terlalu besar." }, { status: 400 });
    const cardName = String(body.cardName || "").trim();
    const destinationUrl = String(body.destinationUrl || "").trim();

    if (!cardName || cardName.length > 60) {
      return NextResponse.json({ success: false, error: "Nama kartu wajib diisi (maksimal 60 karakter)." }, { status: 400 });
    }
    if (!validReviewUrl(destinationUrl)) {
      return NextResponse.json({ success: false, error: "Masukkan tautan Google Maps Review yang valid." }, { status: 400 });
    }

    const pin = makePin();
    const pinHash = createHash("sha256").update(pin).digest("hex");
    const publicCode = randomUUID().replace(/-/g, "").slice(0, 12);

    const { data, error } = await auth.supabase!.rpc("create_nfc_card_pin_inventory", {
      p_card_name: cardName,
      p_destination_url: destinationUrl,
      p_public_code: publicCode,
      p_pin_hash: pinHash,
      p_pin_hint: pin.slice(-4),
      p_created_by: auth.user!.id,
    });
    if (error) throw error;

    return NextResponse.json({
      success: true,
      pin,
      cardUrl: `${request.nextUrl.origin}/c/${publicCode}`,
      cardName,
      message: "Kartu dan PIN berhasil dibuat sebagai satu paket.",
    }, { status: 201 });
  } catch (error) {
    console.error("Admin card inventory error:", error);
    return NextResponse.json({ success: false, error: "Gagal membuat kartu dan PIN. Silakan coba lagi." }, { status: 500 });
  }
}


export async function PATCH(request: NextRequest) {
  try {
    const auth = await verifyAdmin(request);
    if (!auth.authorized) return auth.response;

    const body = await request.json();

    if (body.action === "set_status") {
      const id = String(body.id || "");
      const active = body.active;
      if (!/^[0-9a-f-]{36}$/i.test(id) || typeof active !== "boolean") {
        return NextResponse.json({ success: false, error: "Data status kartu tidak valid." }, { status: 400 });
      }
      const { data: card, error: cardError } = await auth.supabase!.from("nfc_cards")
        .select("id,active,user_id,archived_at").eq("id", id).maybeSingle();
      if (cardError) throw cardError;
      if (!card || card.archived_at) {
        return NextResponse.json({ success: false, error: "Kartu tidak ditemukan atau sudah diarsipkan." }, { status: 404 });
      }
      if (active && !card.active) {
        const { data: pin, error: pinError } = await auth.supabase!.from("nfc_activation_pins")
          .select("id,status").eq("card_id", id).maybeSingle();
        if (pinError) throw pinError;
        if (pin?.status !== "claimed") {
          return NextResponse.json({ success: false, error: "Kartu belum menyelesaikan aktivasi PIN." }, { status: 409 });
        }
      }
      const { data: updated, error: updateError } = await auth.supabase!.from("nfc_cards")
        .update({ active }).eq("id", id).is("archived_at", null).select("id,active").maybeSingle();
      if (updateError) throw updateError;
      if (!updated) return NextResponse.json({ success: false, error: "Status kartu gagal diperbarui." }, { status: 409 });
      return NextResponse.json({ success: true, active: updated.active });
    }

    const id = String(body.id || "");
    const cardName = String(body.cardName || "").trim();
    const destinationUrl = String(body.destinationUrl || "").trim();

    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      return NextResponse.json({ success: false, error: "ID kartu tidak valid." }, { status: 400 });
    }
    if (!cardName || cardName.length > 60) {
      return NextResponse.json({ success: false, error: "Nama kartu wajib diisi (maksimal 60 karakter)." }, { status: 400 });
    }
    if (!validReviewUrl(destinationUrl)) {
      return NextResponse.json({ success: false, error: "Masukkan tautan Google Maps Review yang valid." }, { status: 400 });
    }

    const { data, error } = await auth.supabase!.from("nfc_cards")
      .update({ card_name: cardName, destination_url: destinationUrl })
      .eq("id", id).is("archived_at", null)
      .select("id").maybeSingle();
    if (error) throw error;
    if (!data) {
      return NextResponse.json({ success: false, error: "Kartu tidak ditemukan atau sudah diarsipkan." }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "Detail kartu berhasil diperbarui." });
  } catch (error) {
    console.error("Admin card update error:", error);
    return NextResponse.json({ success: false, error: "Gagal memperbarui kartu." }, { status: 500 });
  }
}
