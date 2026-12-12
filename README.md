# All In One Digital Agency — Official Website

Professional multi-page static website. Live: **https://allinonedigitalagency.com/**

## Structure

```
├── index.html                  Home
├── about.html                  Agency story, values, team
├── services.html               All 10 services overview
├── website-development.html    ★ Flagship — 80+ services, 9 specialisations
├── google-ads.html             ★ Flagship — Google Ads marketing
├── seo.html                    SEO services
├── technical-seo.html          Technical SEO & audits
├── local-ecommerce-seo.html    Local & e-commerce SEO
├── ga4-tracking.html           GA4 tracking & analytics
├── ui-ux-design.html           UI/UX design
├── branding.html               Branding & graphic design
├── social-media-content.html   Social media & content
├── ppc.html                    PPC & paid advertising
├── pricing.html                Plans + one-off project addons
├── reviews.html                8 client reviews (5/5)
├── insights.html               6 long-form insights
├── faq.html                    FAQ (with FAQPage schema)
├── contact.html                Contact + free audit brief form
├── growth-check.html           Interactive 60-second growth score tool
├── 404.html                    Branded not-found page
├── vercel.json                 cleanUrls — serves /google-ads for google-ads.html
├── sitemap.xml                 SEO sitemap (19 clean URLs, www domain)
├── robots.txt
└── assets/
    ├── css/style.css           Full design system (~31 KB)
    ├── js/main.js              Shared front-end (~9 KB)
    ├── favicon.svg
    └── img/                    hero-bg.webp, dashboard.webp,
                                manifesto-texture.jpg, og-image.png
```

## Features

- **Multi-page architecture** — every service has its own real URL (best for SEO)
- **Clean URLs** — `vercel.json` `cleanUrls` serves `/google-ads` (no `.html` in links, canonicals or sitemap); old `.html` links 308-redirect automatically
- **Full SEO on every page** — unique title, meta description, canonical, Open Graph + Twitter cards, JSON-LD schema (ProfessionalService / Service / FAQPage / Review)
- **Marquee that always slides** — driven by JS so OS "reduce motion" settings can't freeze it
- **Interactive tools** — growth score checker, pricing toggle, reviews slider, accordion services
- **Performance** — no inline base64; separate cached CSS/JS; lazy images; every page 8–25 KB
- **Accessible** — skip link, focus styles, ARIA on nav/accordion/slider

## Editing content

All pages are generated from a single source of truth:

```bash
node tools/site.mjs     # regenerate all pages, css, js, sitemap
python tools/og-image.py  # regenerate the social share image
node tools/check-links.mjs  # verify no broken internal links
node tools/test-telegram.mjs  # test the Telegram form notification end-to-end
```

Edit content in `tools/site.mjs` (SERVICES data, page bodies), re-run the generator, then commit both the source and the generated HTML.

## Contact form → Telegram notification

`contact.html` submits to the Vercel serverless function `api/contact.js`,
which sends an instant Telegram notification with the client's brief.

Setup (one time, in Vercel dashboard → Project → Settings → Environment Variables):

| Name | Value |
|---|---|
| `TELEGRAM_BOT_TOKEN` | bot token from @BotFather (stored locally in `API.txt`) |
| `TELEGRAM_CHAT_ID` | your Telegram numeric chat id (stored locally in `API.txt`) |

Add both for **Production, Preview and Development**, then redeploy.
`API.txt` is git-ignored — the token never reaches the public repository.

Flow: form submit → `/api/contact` → Telegram message to your chat.
If the API is unreachable, the form automatically falls back to the old
email-app (mailto) flow, so no lead is ever lost. Includes honeypot
spam trap, per-IP rate limiting and input validation.

