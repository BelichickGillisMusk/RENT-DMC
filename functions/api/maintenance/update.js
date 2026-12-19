import { esc, pacific, pageShell, statusLabel, residentMessage, stageMail, withMailQueue } from "../../../maint-util.js";

const ALLOWED = new Set(["on_it", "scheduled", "done"]);

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== "GET") return new Response("Use the link in the repair email.", { status: 405 });
  const url = new URL(request.url);
  const id = url.searchParams.get("id") || "";
  const token = url.searchParams.get("token") || "";
  const status = url.searchParams.get("status") || "";
  if (!env.MAINT || !ALLOWED.has(status) || !/^R-\d{8}-[A-F0-9]{4}$/.test(id)) {
    return html("Not updated", "<p>That link is not a status update.</p>", 400);
  }
  const raw = await env.MAINT.get(`req:${id}`);
  if (!raw) return html("Not updated", "<p>No request with that number.</p>", 404);
  const rec = JSON.parse(raw);
  if (token !== rec.staff_token) return html("Not updated", "<p>That link is not valid.</p>", 403);
  const now = new Date().toISOString();
  let queueId = "";
  if (rec.status !== status) {
    rec.status = status;
    rec.history = rec.history || [];
    rec.history.push({ at: now, status, event: "status" });
    const msg = residentMessage(rec, "status");
    await env.MAINT.put(`req:${id}`, JSON.stringify(rec));
    if (msg) queueId = await stageMail(env, request, [msg]);
  }
  const label = statusLabel(status, "en");
  return withMailQueue(html(
    `Status · ${label}`,
    `<p>Request <strong>${esc(rec.id)}</strong> · Unit ${esc(rec.unit)}</p><p>Status is <strong>${esc(label)}</strong>.</p><p>Logged ${esc(pacific(now))}.</p><p>The resident sees this status on their receipt. There is no reply thread.</p>`
  ), queueId);
}

function html(title, body, status = 200) {
  return new Response(pageShell(title, body), {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }
  });
}
