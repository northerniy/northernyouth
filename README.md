# Northern Youth Initiative website

Website for [Northern Youth Initiative (NYI)](https://northernyouth.org), a
community-based organization in Moyale, Kenya.

Built with [Next.js 14](https://nextjs.org/) (App Router), React 18,
Tailwind CSS 3 and Font Awesome Free.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000 (pages only; forms need `npm run preview`)
```

Other scripts:

| Script | What it does |
|---|---|
| `npm run build` | Static export of the whole site into `out/` |
| `npm run preview` | Build, then serve `out/` + the Pages Function locally with Wrangler (http://localhost:8788; downloads Wrangler on first run). Put `RESEND_API_KEY` in `.dev.vars` to test the forms. |
| `npm run lint` | ESLint |

## Project layout

```
functions/
  api/contact.js         Cloudflare Pages Function: emails form submissions via Resend
src/
  app/
    layout.js            fonts, Font Awesome, header + footer, site metadata
    page.jsx             home page
    about/ team/ programs/ events/ get-involved/ gallery/ resources/
                         one folder per page (page.jsx)
  components/            header, footer, contact section (home #contact), donate modal, carousel, forms, UI helpers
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

The contact, volunteer and partner forms post to `/api/contact`
(`functions/api/contact.js`), which emails `info@northernyouth.org` through
[Resend](https://resend.com) from `noreply@northernyouth.org`, with the
visitor's address as Reply-To.

Setup:

1. In Resend, add the domain `northernyouth.org` and copy its DNS records
   (DKIM TXT on `resend._domainkey`, MX + SPF TXT on `send`) into
   Namecheap -> Advanced DNS. These do not affect the Zoho mail records.
2. Create an API key with sending access.
3. Set `RESEND_API_KEY` as a secret in Cloudflare Pages (see `.env.example`).

Without the key the forms show a friendly "temporarily unavailable" message.

## Deployment (Cloudflare Pages)

The site is exported as static files (`output: "export"`), and Cloudflare
Pages runs `functions/` automatically.

Git-connected project settings:

- Framework preset: None
- Build command: `npm run build`
- Build output directory: `out`
- Environment variables: `RESEND_API_KEY` (secret), `NODE_VERSION` = `22`

Then add `northernyouth.org` and `www.northernyouth.org` under the project's
Custom domains.
