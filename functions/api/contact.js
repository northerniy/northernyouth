// Cloudflare Pages Function: POST /api/contact
//
// Receives the site's contact / volunteer / partner forms and emails them to
// NYI through Resend's HTTP API (https://resend.com/docs/api-reference/emails/send-email).
//
// Environment variables (Cloudflare Pages -> Settings -> Variables and Secrets):
//   RESEND_API_KEY      required, secret
//   CONTACT_TO_EMAIL    optional, default info@northernyouth.org
//   CONTACT_FROM_EMAIL  optional, default noreply@northernyouth.org
//                       (its domain must be verified in Resend)
// Local dev: put them in .dev.vars and run `npm run preview`.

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

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const bad = (error, status = 400) => json({ error }, status);

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return bad("Invalid request.");
  }

  // Honeypot filled in: pretend success so bots don't retry.
  if (body.website) return json({ ok: true });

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

  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set; cannot send form submission.");
    return bad("The form is temporarily unavailable. Please email us directly.", 503);
  }

  const to = env.CONTACT_TO_EMAIL || "info@northernyouth.org";
  const from = env.CONTACT_FROM_EMAIL || "noreply@northernyouth.org";
  // Subject and reply-to name must be single-line.
  const oneLine = (s) => s.replace(/[\r\n]+/g, " ");
  const subject = oneLine(config.subject(data)).slice(0, 200);

  const text = config.fields.map(([key, label]) => `${label}: ${data[key]}`).join("\n\n");
  const html = config.fields
    .map(
      ([key, label]) =>
        `<p><strong>${escapeHtml(label)}:</strong><br>${escapeHtml(data[key]).replace(/\n/g, "<br>")}</p>`
    )
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: `NYI Website <${from}>`,
      to: [to],
      reply_to: data.email,
      subject,
      text,
      html,
    }),
  });

  if (!res.ok) {
    console.error("Resend send failed", res.status, await res.text().catch(() => ""));
    return bad("We couldn't send your message right now. Please try again or email us directly.", 502);
  }

  return json({ ok: true });
}

// Anything other than POST.
export function onRequest() {
  return bad("Method not allowed.", 405);
}
