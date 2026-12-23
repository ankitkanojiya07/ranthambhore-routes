import nodemailer from "nodemailer";

// Sends enquiry-form submissions by email.
// Configure in Vercel → Settings → Environment Variables:
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  (e.g. a Gmail app password)
//   ENQUIRY_TO  (defaults to SMTP_USER)
// Without them the route answers 503 and the form falls back to a pre-filled WhatsApp message.

const FIELDS = ["interest", "name", "email", "phone", "nationality", "people", "date", "message"] as const;
const LABELS: Record<(typeof FIELDS)[number], string> = {
  interest: "Interested in",
  name: "Name",
  email: "Email",
  phone: "Phone",
  nationality: "Nationality",
  people: "People travelling",
  date: "Date of travel",
  message: "Message",
};

const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot filled → silently accept and drop.
  if (clean(body.company)) return Response.json({ ok: true });

  const data = Object.fromEntries(FIELDS.map((f) => [f, clean(body[f])])) as Record<(typeof FIELDS)[number], string>;
  if (!data.name || (!data.email && !data.phone)) {
    return Response.json({ ok: false, error: "Name and an email or phone number are required" }, { status: 422 });
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return Response.json({ ok: false, error: "Invalid email" }, { status: 422 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return Response.json({ ok: false, error: "Email is not configured" }, { status: 503 });
  }

  const rows = FIELDS.filter((f) => data[f]);
  const text = rows.map((f) => `${LABELS[f]}: ${data[f]}`).join("\n");
  const html = `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows
    .map((f) => `<tr><td style="color:#6a6155">${LABELS[f]}</td><td><strong>${escape(data[f]).replace(/\n/g, "<br>")}</strong></td></tr>`)
    .join("")}</table>`;

  try {
    const port = Number(SMTP_PORT || 465);
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"Ranthambore Routes website" <${SMTP_USER}>`,
      to: ENQUIRY_TO || SMTP_USER,
      replyTo: data.email || undefined,
      subject: `New enquiry — ${data.name}${data.interest ? ` (${data.interest})` : ""}`,
      text,
      html,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Enquiry email failed", err);
    return Response.json({ ok: false, error: "Could not send" }, { status: 502 });
  }
}
