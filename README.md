# Northern Youth Initiative website

Website for [Northern Youth Initiative (NYI)](https://northernyouth.org), a
community-based organization in Moyale, Kenya.

Built with [Next.js 14](https://nextjs.org/) (App Router), React 18,
Tailwind CSS 3 and Font Awesome Free.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in ZEPTOMAIL_TOKEN to test the forms
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Project layout

```
src/
  app/
    layout.js            fonts, Font Awesome, header + footer, site metadata
    page.jsx             home page
    about/ team/ programs/ events/ get-involved/ gallery/ resources/ contact/
                         one folder per page (page.jsx)
    api/contact/route.js receives form submissions and emails them via ZeptoMail
  components/            header, footer, donate modal, carousel, forms, UI helpers
  lib/
    site.js              shared constants: nav links, contact details, socials, M-Pesa
    uploadcare-loader.js next/image loader that resizes images on Uploadcare's CDN
```

Brand colours and fonts are defined in `tailwind.config.js`
(`brand-purple`, `brand-gold`, `font-montserrat`, `font-raleway`).

### Editing content

- Text and lists live at the top of each page file as plain arrays.
- Events: add to `EVENTS` in `src/app/events/page.jsx` with an `endDate`
  (`YYYY-MM-DD`). Events are split into upcoming/past at build time, so
  redeploy to refresh the split.
- Team members: `src/app/team/page.jsx`. Add `image`, `linkedin` or `twitter`
  URLs to a person to show a photo or social icons.
- Images are hosted on Uploadcare (`https://ucarecdn.com/<id>/-/format/auto/`).

## Forms and email

The contact, volunteer and partner forms post to `/api/contact`, which sends
an email to `info@northernyouth.org` through
[Zoho ZeptoMail](https://www.zoho.com/zeptomail/) (Zoho Mail admin console ->
Transactional Emails). The visitor's address is set as Reply-To.

Setup:

1. In ZeptoMail, add the domain `northernyouth.org` and add the DKIM and
   bounce (CNAME) DNS records it shows in Namecheap -> Advanced DNS.
2. Create a Mail Agent, copy its **Send Mail token**.
3. Set `ZEPTOMAIL_TOKEN` (see `.env.example`) locally and on the host.
   If your Zoho account is in the EU or India data centre, also set
   `ZEPTOMAIL_API_URL` to `https://api.zeptomail.eu/v1.1/email` or
   `https://api.zeptomail.in/v1.1/email`.

Without the token the forms show a friendly "temporarily unavailable" message.

## Deployment (Cloudflare)

The site is a standard Next.js app with one server route (`/api/contact`),
so it needs a Next.js-aware Cloudflare adapter rather than a plain static
upload. Set `ZEPTOMAIL_TOKEN` as a secret in the Cloudflare project.
