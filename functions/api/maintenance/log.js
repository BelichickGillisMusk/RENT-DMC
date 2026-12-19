import { esc, pacific, pageShell, statusLabel, CATEGORIES } from "../../../maint-util.js";

function same(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let n = 0;
  for (let i = 0; i < a.length; i++) n |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return n === 0;
}

export async function onRequest(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const key = url.searchParams.get("key") || "";
  if (!env.MAINT_LOG_KEY || !same(key, env.MAINT_LOG_KEY) || !env.MAINT) {
    return new Response("Not found", { status: 404 });
  }
  const listed = await env.MAINT.list({ prefix: "req:" });
  const rows = [];
  for (const keyName of listed.keys || []) {
    const raw = await env.MAINT.get(keyName.name);
    if (raw) rows.push(JSON.parse(raw));
  }
  rows.sort((a, b) => (a.received_at < b.received_at ? 1 : -1));
  const body = rows.map((rec) => {
    const cat = CATEGORIES[rec.category] || { en: rec.category };
    const trail = (rec.history || [])
      .map((h) => `${esc(pacific(h.at))} · ${esc(h.event === "mail" ? "Mail attempt" : statusLabel(h.status, "en"))}${h.detail ? " · " + esc(h.detail) : ""}`)
      .join("<br>");
    const mail = (rec.staff_mail || [])
      .map((m) => `${m.ok ? "Sent" : "Not sent"} · ${esc(m.to)}${m.error ? " · " + esc(m.error) : ""}`)
      .join("<br>");
    return `<article style="background:#fff;color:#0c2340;border-radius:8px;padding:16px;margin:0 0 14px">
      <h2 style="font:22px Georgia,serif;margin:0 0 8px">${esc(rec.id)} · Unit ${esc(rec.unit)}${rec.test ? " · TEST" : ""}</h2>
      <p style="margin:0 0 6px"><strong>${esc(statusLabel(rec.status, "en"))}</strong> · ${esc(cat.en)}${rec.urgent ? " · urgent" : ""}</p>
      <p style="margin:0 0 6px">Received ${esc(pacific(rec.received_at))}</p>
      <p style="margin:0 0 6px">${esc(rec.name)} · ${esc(rec.reach)} ${esc(rec.contact)}</p>
      <p style="margin:0 0 6px">${esc(rec.problem)}</p>
      ${rec.notes ? `<p style="margin:0 0 6px">Notes: ${esc(rec.notes)}</p>` : ""}
      <p style="margin:0;font-size:14px">${trail}</p>
      ${mail ? `<p style="margin:8px 0 0;font-size:14px">${mail}</p>` : ""}
    </article>`;
  }).join("");
  const html = pageShell(
    "Ruby repair log",
    `<p>Private record for the building. ${rows.length} request${rows.length === 1 ? "" : "s"}. Printed time is Pacific. This page is the CYA log.</p>${body || "<p>No requests yet.</p>"}`
  );
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }
  });
}
