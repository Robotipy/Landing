// Atribución de campañas: guarda de dónde llegó el visitante (UTM, gclid, fbclid)
// para adjuntarlo al lead aunque llene el formulario en otra página.
// Primer toque (first) se guarda una sola vez; último toque (last) se pisa
// cada vez que llega con parámetros de campaña.

const KEY_FIRST = "rb_attr_first";
const KEY_LAST = "rb_attr_last";
const PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "fbclid",
];

function read(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  const qs = new URLSearchParams(window.location.search);
  const found = {};
  for (const p of PARAMS) {
    const v = qs.get(p);
    if (v) found[p] = v.slice(0, 200);
  }
  if (!Object.keys(found).length) return;
  const touch = {
    ...found,
    landing: window.location.pathname,
    at: new Date().toISOString(),
  };
  try {
    if (!read(KEY_FIRST)) window.localStorage.setItem(KEY_FIRST, JSON.stringify(touch));
    window.localStorage.setItem(KEY_LAST, JSON.stringify(touch));
  } catch {
    /* almacenamiento bloqueado: se ignora */
  }
}

function cookie(name) {
  if (typeof document === "undefined") return "";
  const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return m ? decodeURIComponent(m[1]) : "";
}

/** Datos para el lead: primer y último toque + cookies de Meta (_fbp/_fbc). */
export function getAttribution() {
  if (typeof window === "undefined") return {};
  return {
    first: read(KEY_FIRST),
    last: read(KEY_LAST),
    fbp: cookie("_fbp"),
    fbc: cookie("_fbc"),
    pageUrl: window.location.href,
  };
}
