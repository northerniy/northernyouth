import { NextResponse } from "next/server";

// Receives the site's contact / volunteer / partner forms and emails them to
// NYI through Zoho ZeptoMail's HTTP API (fetch only, so it runs on Cloudflare,
// Vercel or Node; SMTP is not available on Cloudflare's runtime).
//
// Required environment variables:
//   ZEPTOMAIL_TOKEN      Send Mail token from ZeptoMail (the part after "Zoho-enczapikey ")
// Optional:
//   ZEPTOMAIL_API_URL    defaults to https://api.zeptomail.com/v1.1/email
//                        (use api.zeptomail.eu / .in if your Zoho account is in that region)
//   CONTACT_TO_EMAIL     inbox that receives submissions, default info@northernyouth.org
//   CONTACT_FROM_EMAIL   verified ZeptoMail sender, default noreply@northernyouth.org

const FORM_TYPES = {
  contact: {
    subject: (d) => `Website message from ${d.name}`,
    fields: [["name", "Name"], ["email", "Email"], ["message", "Message"]],
  },
  volunteer: {
    subject: (d) => `Volunteer application: ${d.name} (${d.area})`,
    fields: [["name", "Name"], ["email", "Email"], ["area", "Area of interest"], ["message", "About them"]],
  },
  partner: {
    subject: (d) => `Partnership proposal: ${d.organization}`,
    fields: [
      ["organization", "Organization"],
      ["name", "Contact person"],
      ["email", "Email"],
      ["partnershipType", "Partnership type"],
      ["message", "Proposal"],
    ],
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LEN = 5000;

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const bad = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return bad("Invalid request.");
  }

  // Honeypot filled in: pretend success so bots don't retry.
  if (body.website) return NextResponse.json({ ok: true });

  const config = FORM_TYPES[body.formType];
  if (!config) return bad("Unknown form.");

  const data = {};
  for (const [key, label] of config.fields) {
    const value = typeof body[key] === "string" ? body[key].trim() : "";
    if (!value) return bad(`${label} is required.`);
    if (value.length > MAX_LEN) return bad(`${label} is too long.`);
    data[key] = value;
  }
  if (!EMAIL_RE.test(data.email)) return bad("Please enter a valid email address.");

  const token = process.env.ZEPTOMAIL_TOKEN;
  if (!token) {
    console.error("ZEPTOMAIL_TOKEN is not set; cannot send form submission.");
    return bad("The form is temporarily unavailable. Please email us directly.", 503);
  }

  const to = process.env.CONTACT_TO_EMAIL || "info@northernyouth.org";
  const from = process.env.CONTACT_FROM_EMAIL || "noreply@northernyouth.org";
  const apiUrl = process.env.ZEPTOMAIL_API_URL || "https://api.zeptomail.com/v1.1/email";
  // Subject must be a single line.
  const subject = config.subject(data).replace(/[\r\n]+/g, " ").slice(0, 200);

  const text = config.fields.map(([key, label]) => `${label}: ${data[key]}`).join("\n\n");
  const html = config.fields
    .map(
      ([key, label]) =>
        `<p><strong>${escapeHtml(label)}:</strong><br>${escapeHtml(data[key]).replace(/\n/g, "<br>")}</p>`
    )
    .join("");

  const res = await fetch(apiUrl, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Zoho-enczapikey ${token}`,
    },
    body: JSON.stringify({
      from: { address: from, name: "NYI Website" },
      to: [{ email_address: { address: to, name: "Northern Youth Initiative" } }],
      reply_to: [{ address: data.email, name: data.name }],
      subject,
      textbody: text,
      htmlbody: html,
    }),
  });

  if (!res.ok) {
    console.error("ZeptoMail send failed", res.status, await res.text().catch(() => ""));
    return bad("We couldn't send your message right now. Please try again or email us directly.", 502);
  }

  return NextResponse.json({ ok: true });
}
