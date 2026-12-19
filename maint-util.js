// Shared helpers for the Ruby maintenance form. Not a route.

export const STAFF = ["fsu9913@gmail.com", "davecollins01@gmail.com"];
export const FROM = "maintenance@rent-ruby.com";
export const BUILDING_PHONE = "628-999-3912";
export const BUILDING_EMAIL = "hello@rent-ruby.com";

export const CATEGORIES = {
  heat: { en: "No heat", es: "No hay calefacción", urgent: true },
  hot_water: { en: "No hot water", es: "No hay agua caliente", urgent: true },
  leak: { en: "Leak or water that will not stop", es: "Fuga o agua que no para", urgent: true },
  toilet: { en: "Toilet", es: "Inodoro", urgent: true },
  drain: { en: "Clogged drain", es: "Drenaje tapado", urgent: false },
  appliance: { en: "Stove, oven, or refrigerator", es: "Estufa, horno o refrigerador", urgent: false },
  electrical: { en: "Lights, outlet, or breaker", es: "Luces, enchufe o breaker", urgent: true },
  door: { en: "Door, lock, or window", es: "Puerta, cerradura o ventana", urgent: true },
  pest: { en: "Pest in the unit", es: "Plaga en la unidad", urgent: false },
  laundry: { en: "Laundry room", es: "Lavandería", urgent: false },
  mailbox: { en: "Mailbox or package room", es: "Buzón o cuarto de paquetes", urgent: false },
  other: { en: "Other repair", es: "Otra reparación", urgent: false }
};

const STATUSES = {
  received: { en: "Received", es: "Recibido" },
  on_it: { en: "We're on it", es: "Ya lo tenemos" },
  scheduled: { en: "Scheduled", es: "Programado" },
  done: { en: "Done", es: "Hecho" }
};

export function statusLabel(status, lang) {
  const row = STATUSES[status] || STATUSES.received;
  return lang === "es" ? row.es : row.en;
}

export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function oneLine(s, max) {
  return String(s ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

export function pacific(iso) {
  return new Date(iso).toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
  });
}

export function isTestUnit(unit) {
  const t = String(unit || "").toLowerCase().replace(/unit/g, "").replace(/[#\s.-]/g, "");
  return t === "105";
}

function digits(s) {
  return String(s || "").replace(/\D/g, "");
}

export function validate(body) {
  const err = (code) => ({ ok: false, code });
  if (!body || typeof body !== "object") return err("bad");
  if (oneLine(body.company, 80)) return err("spam");
  if (body.ack !== true || body.repair_ack !== true) return err("ack");
  const name = oneLine(body.name, 80);
  const unit = oneLine(body.unit, 20);
  const problem = oneLine(body.problem, 400);
  const notes = oneLine(body.notes, 600);
  const reach = body.reach;
  const contact = oneLine(body.contact, 120);
  const category = body.category;
  const lang = body.lang === "es" ? "es" : "en";
  if (name.length < 2) return err("name");
  if (!/\d/.test(unit)) return err("unit");
  if (!CATEGORIES[category]) return err("category");
  if (problem.length < 12) return err("problem");
  if (!["phone", "text", "email"].includes(reach)) return err("reach");
  if (reach === "email") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return err("contact");
  } else if (digits(contact).length < 10) return err("contact");
  return {
    ok: true,
    value: { name, unit, problem, notes, reach, contact, category, lang }
  };
}

export function publicView(rec) {
  const cat = CATEGORIES[rec.category];
  return {
    id: rec.id,
    received_at: rec.received_at,
    received_label: pacific(rec.received_at),
    name: rec.name,
    unit: rec.unit,
    reach: rec.reach,
    contact: rec.contact,
    category: rec.category,
    category_en: cat.en,
    category_es: cat.es,
    urgent: cat.urgent,
    problem: rec.problem,
    notes: rec.notes,
    status: rec.status,
    lang: rec.lang,
    test: rec.test,
    history: (rec.history || []).map((h) => ({
      at: h.at,
      label: pacific(h.at),
      status: h.status,
      en: statusLabel(h.status, "en"),
      es: statusLabel(h.status, "es")
    })),
    resident_email_sent: !!rec.resident_email_sent
  };
}

function sameSecret(got, want) {
  const x = String(got || "");
  const y = String(want || "");
  if (!y || x.length !== y.length) return false;
  let n = 0;
  for (let i = 0; i < x.length; i++) n |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return n === 0;
}

function queueId() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return [...bytes].map((n) => n.toString(16).padStart(2, "0")).join("");
}

export function staffMessages(env, rec, origin) {
  const cat = CATEGORIES[rec.category];
  const tier = cat.urgent
    ? "URGENT habitability. Same day once a person sees this log. Not a 30-day item."
    : "Other repair. Reasonable time under Civil Code 1942. The 30-day mark is the outer presumption, not the plan.";
  const key = env.MAINT_LOG_KEY || "";
  const logLine = key
    ? `Full log: ${origin}/api/maintenance/log?key=${encodeURIComponent(key)}`
    : "Full log: key not set";
  const text = [
    rec.test ? "TEST from unit 105. This is a form test." : "Ruby maintenance request",
    "",
    `Request: ${rec.id}`,
    `Received: ${pacific(rec.received_at)}`,
    `Unit: ${rec.unit}`,
    `Name: ${rec.name}`,
    `Best contact: ${rec.reach} ${rec.contact}`,
    `Repair: ${cat.en}`,
    `What is broken: ${rec.problem}`,
    rec.notes ? `Notes: ${rec.notes}` : "Notes: (none)",
    `Language on the form: ${rec.lang === "es" ? "Spanish" : "English"}`,
    `Tier: ${tier}`,
    "",
    "This email is the building copy. hello@rent-ruby.com is the public address.",
    rec.test
      ? "Test copy: fsu9913@gmail.com only. Dave gets a real request, not a unit 105 test."
      : "Owner copy: fsu9913@gmail.com. Manager copy: davecollins01@gmail.com.",
    "",
    "Set the status the resident will see. There is no comment box.",
    `We're on it: ${origin}/api/maintenance/update?id=${rec.id}&token=${rec.staff_token}&status=on_it`,
    `Scheduled: ${origin}/api/maintenance/update?id=${rec.id}&token=${rec.staff_token}&status=scheduled`,
    `Done: ${origin}/api/maintenance/update?id=${rec.id}&token=${rec.staff_token}&status=done`,
    "",
    logLine,
    "",
    "Law on this record: Civil Code 1941, 1941.1, 1941.3, 1942, 1954. Written notice starts at the Received time above.",
    `Building phone ${BUILDING_PHONE}. Do not treat gas, fire, or a medical emergency as this form.`
  ].join("\n");
  const subject = `${rec.test ? "TEST · " : ""}Ruby repair · Unit ${rec.unit} · ${cat.en}`;
  const replyTo = rec.reach === "email" ? rec.contact : "";
  const toList = rec.test ? ["fsu9913@gmail.com"] : STAFF;
  return toList.map((to) => ({ kind: "staff", reqId: rec.id, to, subject, text, replyTo }));
}

export function residentMessage(rec, kind) {
  if (rec.reach !== "email") return null;
  const cat = CATEGORIES[rec.category];
  const es = rec.lang === "es";
  const status = statusLabel(rec.status, rec.lang);
  const subject = `Ruby ${rec.id} · ${status}`;
  const text = es
    ? [
        "Ruby en Mosswood · comprobante de reparación",
        "3875 Ruby Street, Oakland, CA 94609",
        "",
        `Solicitud: ${rec.id}`,
        `Recibido: ${pacific(rec.received_at)}`,
        `Unidad: ${rec.unit}`,
        `Nombre: ${rec.name}`,
        `Reparación: ${cat.es}`,
        `Qué está dañado: ${rec.problem}`,
        rec.notes ? `Notas: ${rec.notes}` : "Notas: (ninguna)",
        `Estado: ${status}`,
        "",
        kind === "status"
          ? "Este mensaje es solo el estado. No responde por este correo para quejarse."
          : "Este es el comprobante de lo que recibimos, con la fecha y la hora.",
        "Gas, fuego o una persona herida: llame al 911. Un representante en el edificio: 628-999-3912.",
        "Esto no es una queja sobre el color del azulejo ni sobre el alquiler."
      ].join("\n")
    : [
        "Ruby at Mosswood · repair receipt",
        "3875 Ruby Street, Oakland, CA 94609",
        "",
        `Request: ${rec.id}`,
        `Received: ${pacific(rec.received_at)}`,
        `Unit: ${rec.unit}`,
        `Name: ${rec.name}`,
        `Repair: ${cat.en}`,
        `What is broken: ${rec.problem}`,
        rec.notes ? `Notes: ${rec.notes}` : "Notes: (none)",
        `Status: ${status}`,
        "",
        kind === "status"
          ? "This message is the status only. Do not use this email to complain."
          : "This is the receipt of what we received, with the date and time.",
        "Gas, fire, or someone hurt: call 911. A representative in the building: 628-999-3912.",
        "This is not a complaint about tile color or the rent."
      ].join("\n");
  return { kind: "resident", reqId: rec.id, to: rec.contact, subject, text, replyTo: "" };
}

export async function stageMail(env, request, messages) {
  const clean = (messages || []).filter(Boolean);
  if (!clean.length || !env.MAINT) return "";
  if (!sameSecret(request.headers.get("x-ruby-mail") || "", env.MAINT_LOG_KEY || "")) return "";
  const id = queueId();
  await env.MAINT.put(`mailq:${id}`, JSON.stringify(clean), { expirationTtl: 3600 });
  return id;
}

export function withMailQueue(response, queueId) {
  if (!queueId) return response;
  const headers = new Headers(response.headers);
  headers.set("x-ruby-mailq", queueId);
  return new Response(response.body, { status: response.status, headers });
}

export function pageShell(title, body) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)}</title></head><body style="margin:0;font:16px/1.5 system-ui,sans-serif;background:#ffffff;color:#13294b"><main style="max-width:680px;margin:auto;padding:28px"><h1 style="font:32px Georgia,serif;color:#13294b">${esc(title)}</h1>${body}<p><a style="color:#13294b" href="tel:6289993912">628-999-3912</a> · <a style="color:#13294b" href="mailto:hello@rent-ruby.com">hello@rent-ruby.com</a></p></main></body></html>`;
}
