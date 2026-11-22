# EdwardCanFixit website

Static site for EdwardCanFixit, a one-man handyman business in Charlotte, NC. No build step, no framework, no third-party requests (fonts are self-hosted).

## Files
| File | What it is |
|---|---|
| `index.html` | Homepage |
| `furniture-assembly-charlotte.html`, `tv-mounting-charlotte.html`, `deck-repair-charlotte.html` | Service landing pages (served without `.html`) |
| `404.html` | Not-found page |
| `styles.css` | Design system tokens + all styles |
| `main.js` | All behavior. **`CONFIG` at the top** switches content on. |
| `assets/` | Self-hosted fonts, favicon, OG image (`og-image.svg` is the source of `og-image.png`), placeholder portrait |
| `vercel.json` | Clean URLs, long cache for fonts |
| `sitemap.xml`, `robots.txt` | SEO basics |
| `CONTENT-NEEDED.md` | Everything that is hidden or waiting for real content |
| `LOCAL-SEO.md` | Google Business Profile, reviews, NAP and city-page plan |

## Switch content on (no HTML editing)
Fill in `CONFIG` in `main.js`. Empty values stay hidden, so nothing unconfirmed ever shows.

| Key | What appears |
|---|---|
| `email` | Email buttons and links (builder, contact, footer, vCard) |
| `responseTime` | "I reply within …" under the form and in the thank-you message |
| `guarantee` | A trust line in *Why Edward* + a FAQ answer |
| `license` | A trust line in *Why Edward* + a FAQ answer |
| `price.note` | A pricing line in *How it works* + the pricing FAQ |
| `price.furniture`, `price.tv`, `price.deck`, `price.interior` … | "From $…" badges on cards and service pages |

## Sections hidden until real content exists
Search `index.html` for `SHOW WHEN READY`: Edward's photo, the facts row (years, jobs), before/after sliders, reviews, and a commented-out star-rating line in the hero. Never fill these with invented content.

## Quote form
Paste a form endpoint (Formspree or similar) into `action=""` on `<form id="estimate">`. While it's empty, the form turns the request into a pre-filled text message to Edward, so it works today. Spam protection: honeypot field `_gotcha` + a 3-second time trap.

## Analytics (optional, lightweight)
`main.js` already sends these events to whichever analytics is installed: `call_click`, `text_click`, `email_click`, `list_add`, `list_send`, `list_copy`, `form_submit`, `form_error`, `vcard_save`, `share`.
- **Vercel Web Analytics:** enable it in the Vercel dashboard, then add to `<head>` on every page:
  ```html
  <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
  <script defer src="/_vercel/insights/script.js"></script>
  ```
  Page views work on every plan; custom events need a paid plan.
- GA4 (`gtag`) or Plausible are picked up automatically if you add their snippet instead.

## Deploy, preview and roll back
- Preview (safe, not public by default): `vercel deploy`
- Production: `vercel deploy --prod`
- Roll back production: `vercel rollback`, or check out `main` and run `vercel deploy --prod`.
- Undo code changes: `git revert <commit>` (history is on GitHub).

## Design system (styles.css)
- **Color:** navy base `#0f1b2a`, paper neutrals `#f5efe3` / `#ece4d2`, one action color `#ff6b1a` (`#a34100` for orange text on light backgrounds, AA contrast).
- **Type:** Barlow Condensed (headings, buttons) + Inter (body). Scale: `--fs-sm`, `--fs-base`, `--fs-lg`, `--fs-h3`, `--fs-h2`, `--fs-h1`.
- **Spacing:** `--s-1` (4px) to `--s-7` (48px), plus `--s-sec` for section rhythm.
- **Components:** `.btn-primary` (one per section), `.btn-outline` (secondary), `.tile`, `.card`, `.steps`, `.faq`, `.callout`, `.cta-band`.
- Motion uses only transform and opacity, and `prefers-reduced-motion` switches to simple fades.

## Rules that keep the site honest
- Never add excluded jobs (plumbing, new wiring or panels, roofing, HVAC, foundations and concrete, large remodels, cleaning) to cards, chips, FAQ or JSON-LD.
- Add `aggregateRating` or `review` markup only with real, publishable reviews.
- When the custom domain is live, replace `https://edward-handyman.vercel.app` everywhere (canonical, Open Graph, JSON-LD, sitemap, robots, `CONFIG.url`).
