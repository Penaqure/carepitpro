import nodemailer from "nodemailer";
import { enquiryServices } from "@/lib/content";
import { checkEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";

// Simple per-visitor limit. It resets when the server restarts.
const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const fail = (status: number, message: string, errors?: object) => Response.json({ message, errors }, { status });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 10_000) return fail(413, "The message is too long. Shorten it and send again.");
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return fail(400, "The enquiry could not be read. Reload the page and try again.");
  }

  // Hidden field that people never see. Bots fill it in, so pretend it worked.
  if (body.website) return Response.json({ ok: true });

  const { data, errors } = checkEnquiry(body);
  if (Object.keys(errors).length) return fail(422, "Check the highlighted fields.", errors);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return fail(429, "Too many enquiries were sent from this connection. Wait 10 minutes and try again.");

  const { SMTP_HOST, SMTP_USER, SMTP_PASS, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  const port = Number(process.env.SMTP_PORT) || 465;
  if (!SMTP_HOST || !ENQUIRY_TO || !(ENQUIRY_FROM || SMTP_USER)) {
    console.error("Enquiry email is not set up. Fill in the SMTP_ and ENQUIRY_ values from .env.example.");
    return fail(503, "Online enquiries are not available right now. Your message was not sent.");
  }

  const service = enquiryServices.find((s) => s.id === data.service)!.name;
  const rows: [string, string][] = [
    ["Name", data.name], ["Phone", data.phone], ["Email", data.email || "Not given"],
    ["Vehicle", data.vehicle || "Not given"], ["Preferred time", data.when || "Not given"], ["Service", service], ["Message", data.message || "Not given"],
  ];

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    });
    await transport.sendMail({
      from: { name: "Carepit Pro website", address: ENQUIRY_FROM || SMTP_USER! },
      to: ENQUIRY_TO,
      replyTo: data.email ? { name: data.name, address: data.email } : undefined,
      subject: `${service}: enquiry from ${data.name}`.replace(/[\r\n]+/g, " "),
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<div style="font-family:Arial,sans-serif;max-width:560px">
<div style="background:#000;color:#fff;padding:20px 24px;font-size:18px;font-weight:bold;border-bottom:4px solid #18acd3">New website enquiry</div>
<table style="width:100%;border-collapse:collapse;font-size:15px;color:#101d24">${rows
        .map(([k, v]) => `<tr><td style="padding:12px 24px;color:#4d5f68;vertical-align:top;border-bottom:1px solid #dde6ea">${k}</td><td style="padding:12px 24px 12px 0;border-bottom:1px solid #dde6ea;white-space:pre-wrap">${escape(v)}</td></tr>`)
        .join("")}</table></div>`,
    });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Enquiry email failed:", error);
    return fail(502, "The enquiry could not be sent. Try again in a few minutes.");
  }
}
