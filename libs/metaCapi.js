import crypto from "crypto";

// Conversions API de Meta: envía el Lead desde el servidor, con el mismo
// event_id que el píxel del navegador (Meta deduplica). Sirve cuando el
// navegador bloquea el píxel y mejora la coincidencia de usuarios.
// Se activa solo si existe META_CAPI_TOKEN en las variables de entorno.

const PIXEL_ID = process.env.META_PIXEL_ID || "1418447033419304";
const API_VERSION = process.env.META_API_VERSION || "v21.0";

const sha256 = (v) => crypto.createHash("sha256").update(v).digest("hex");

function normPhone(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits.length >= 8 ? digits : "";
}

export async function sendMetaLead({ eventId, email, phone, name, interest, attribution, ip, userAgent }) {
  const token = process.env.META_CAPI_TOKEN;
  if (!token || !eventId) return { skipped: true };

  const user_data = {
    client_ip_address: ip || undefined,
    client_user_agent: userAgent || undefined,
    fbp: attribution?.fbp || undefined,
    fbc: attribution?.fbc || undefined,
  };
  if (email) user_data.em = [sha256(String(email).trim().toLowerCase())];
  const ph = normPhone(phone);
  if (ph) user_data.ph = [sha256(ph)];
  const first = String(name || "").trim().split(/\s+/)[0];
  if (first) user_data.fn = [sha256(first.toLowerCase())];

  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: "website",
        event_source_url: attribution?.pageUrl || undefined,
        user_data,
        custom_data: { content_name: interest || "contacto" },
      },
    ],
  };
  if (process.env.META_CAPI_TEST_CODE) body.test_event_code = process.env.META_CAPI_TEST_CODE;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${API_VERSION}/${PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
    );
    const json = await res.json();
    if (!res.ok) console.error("Meta CAPI error:", json?.error?.message);
    return json;
  } catch (err) {
    console.error("Meta CAPI fetch failed:", err.message);
    return { error: err.message };
  }
}
