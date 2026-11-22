import { Resend } from "resend";

interface Req {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}
interface Res {
  status(code: number): Res;
  json(body: unknown): void;
  setHeader(name: string, value: string): void;
  end(): void;
}

const AGREEMENTS = ["", "Under 10", "10 – 50", "50 – 200", "200+"];
const SINGLE_LINE = /[\r\n\u0000-\u001f]/;
const EMAIL_RE = /^[^\s@,;<>()"]+@[^\s@,;<>()"]+\.[^\s@,;<>()"]+$/;
const MAX_BODY = 12_000;

export interface DemoRequest {
  firstName: string;
  lastName: string;
  company: string;
  role: string;
  email: string;
  erp: string;
  agreements: string;
  message: string;
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function validate(input: unknown): { ok: true; data: DemoRequest } | { ok: false } {
  if (typeof input !== "object" || input === null) return { ok: false };
  const raw = input as Record<string, unknown>;
  const field = (key: string, max: number, required: boolean, singleLine = true): string | null => {
    const v = raw[key] ?? "";
    if (typeof v !== "string") return null;
    const t = v.trim();
    if (t.length > max || (required && !t) || (singleLine && SINGLE_LINE.test(t))) return null;
    return t;
  };
  const firstName = field("firstName", 60, true);
  const lastName = field("lastName", 60, false);
  const company = field("company", 120, true);
  const role = field("role", 80, true);
  const email = field("email", 254, true);
  const erp = field("erp", 80, false);
  const agreements = field("agreements", 20, false);
  const message = field("message", 2000, false, false);
  if ([firstName, lastName, company, role, email, erp, agreements, message].includes(null)) return { ok: false };
  if (!EMAIL_RE.test(email!) || !AGREEMENTS.includes(agreements!)) return { ok: false };
  return {
    ok: true,
    data: { firstName, lastName, company, role, email, erp, agreements, message } as DemoRequest,
  };
}

function render(d: DemoRequest) {
  const rows: [string, string][] = [
    ["Name", `${d.firstName} ${d.lastName}`.trim()],
    ["Company", d.company],
    ["Role", d.role],
    ["Email", d.email],
    ["Current ERP", d.erp || "—"],
    ["Active agreements", d.agreements || "—"],
    ["Message", d.message || "—"],
  ];
  const html = `<div style="font-family:system-ui,sans-serif;max-width:560px"><h2 style="margin:0 0 16px">New demo request</h2><table cellpadding="8" style="border-collapse:collapse;width:100%">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="border-bottom:1px solid #e5e7eb;color:#6b7280;width:150px;vertical-align:top">${escapeHtml(k)}</td><td style="border-bottom:1px solid #e5e7eb;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table></div>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  return { html, text };
}

const header = (req: Req, name: string) => {
  const v = req.headers[name];
  return Array.isArray(v) ? v[0] : v;
};

export default async function handler(req: Req, res: Res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return req.method === "OPTIONS" ? res.status(204).end() : res.status(405).json({ error: "Method not allowed" });
  }

  // Same-origin only: no CORS headers are sent, and cross-site browser posts are refused.
  const origin = header(req, "origin");
  if (origin) {
    let ok = false;
    try {
      ok = new URL(origin).host === header(req, "host");
    } catch {
      /* invalid origin */
    }
    if (!ok) return res.status(403).json({ error: "Forbidden" });
  }

  if (!header(req, "content-type")?.includes("application/json")) return res.status(415).json({ error: "Unsupported media type" });
  if (JSON.stringify(req.body ?? "").length > MAX_BODY) return res.status(413).json({ error: "Payload too large" });

  // Honeypot: pretend success so bots learn nothing.
  const body = req.body as Record<string, unknown> | null;
  if (body && typeof body.company_website === "string" && body.company_website.trim()) return res.status(200).json({ ok: true });

  const parsed = validate(req.body);
  if (!parsed.ok) return res.status(400).json({ error: "Invalid request" });

  const { RESEND_API_KEY, DEMO_RECIPIENT_EMAIL, DEMO_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !DEMO_RECIPIENT_EMAIL || !DEMO_FROM_EMAIL) {
    console.error("demo-request: missing email environment variables");
    return res.status(500).json({ error: "Server not configured" });
  }

  const { html, text } = render(parsed.data);
  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: DEMO_FROM_EMAIL,
      to: DEMO_RECIPIENT_EMAIL,
      replyTo: parsed.data.email,
      subject: `Demo request — ${parsed.data.company}`,
      html,
      text,
    });
    if (error) throw new Error(error.message);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("demo-request: send failed", err instanceof Error ? err.message : "unknown");
    return res.status(502).json({ error: "Could not send request" });
  }
}

// shortcut: no rate limiting (stateless function); add a Vercel Firewall rate-limit rule on /api/demo-request when abuse appears.
