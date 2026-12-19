import { validate, publicView, staffMessages, residentMessage, stageMail, withMailQueue, CATEGORIES, isTestUnit } from "../../maint-util.js";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

function idFor(now) {
  const day = new Date(now).toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" }).replace(/-/g, "");
  const bytes = new Uint8Array(3);
  crypto.getRandomValues(bytes);
  const tail = [...bytes].map((n) => n.toString(16).padStart(2, "0")).join("").slice(0, 4).toUpperCase();
  return `R-${day}-${tail}`;
}

function token() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return [...bytes].map((n) => n.toString(16).padStart(2, "0")).join("");
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  if (request.method === "GET") return readOne(url, env);
  if (request.method !== "POST") return json({ ok: false, code: "method" }, 405);
  let body;
  try {
    body = await request.json();
  } catch (err) {
    return json({ ok: false, code: "bad" }, 400);
  }
  const checked = validate(body);
  if (!checked.ok) return json({ ok: false, code: checked.code }, 400);
  if (!env.MAINT) return json({ ok: false, code: "store" }, 500);

  const now = new Date().toISOString();
  const v = checked.value;
  const rec = {
    id: idFor(now),
    received_at: now,
    ...v,
    urgent: CATEGORIES[v.category].urgent,
    test: isTestUnit(v.unit),
    status: "received",
    staff_token: token(),
    resident_key: token(),
    resident_email_sent: false,
    staff_mail: [],
    history: [{ at: now, status: "received", event: "received" }]
  };
  const origin = "https://rent-ruby.com";
  const messages = [...staffMessages(env, rec, origin), residentMessage(rec, "receipt")].filter(Boolean);
  rec.staff_mail = messages.filter((row) => row.kind === "staff").map((row) => ({ to: row.to, ok: false, error: "queued" }));
  await env.MAINT.put(`req:${rec.id}`, JSON.stringify(rec));
  const queueId = await stageMail(env, request, messages);
  return withMailQueue(json({
    ok: true,
    receipt: publicView(rec),
    key: rec.resident_key,
    staff_delivered: false
  }), queueId);
}

async function readOne(url, env) {
  const id = url.searchParams.get("id") || "";
  const key = url.searchParams.get("key") || "";
  if (!/^R-\d{8}-[A-F0-9]{4}$/.test(id) || !env.MAINT) return json({ ok: false, code: "missing" }, 404);
  const raw = await env.MAINT.get(`req:${id}`);
  if (!raw) return json({ ok: false, code: "missing" }, 404);
  const rec = JSON.parse(raw);
  if (key !== rec.resident_key) return json({ ok: false, code: "missing" }, 404);
  return json({ ok: true, receipt: publicView(rec) });
}
