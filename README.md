# EdwardCanFixit website

Static site for EdwardCanFixit, a one-man handyman business in Charlotte, NC.

- No build step and no framework.
- No third-party requests: fonts, icons and photos are all self-hosted.

## Files
| File | What it is |
|---|---|
| `index.html` | Homepage |
| `furniture-assembly-charlotte.html`, `tv-mounting-charlotte.html`, `drywall-repair-painting-charlotte.html`, `deck-repair-charlotte.html`, `smart-home-installation-charlotte.html` | Service landing pages (served without `.html`) |
| `404.html` | Not-found page |
| `styles.css` | Design system tokens and all styles |
| `main.js` | All behavior. **`CONFIG` at the top** switches content on. |
| `assets/icons.svg` | The line-icon sprite: one `<symbol>` per icon, used with `<svg class="i"><use href="assets/icons.svg#i-name"/></svg>` |
| `assets/img/` | Licensed stock photos as AVIF and WebP in several widths. They are mood images only, see `assets/credits.md`. |
| `assets/real-photos/` | Where Edward's own photos go. The shot list is in its `README.md`. |
| `assets/` (other files) | Self-hosted fonts, favicon, OG image (`og-image.svg` is the source of `og-image.png`), placeholder portrait |
| `vercel.json` | Clean URLs and long cache for fonts |
| `sitemap.xml`, `robots.txt` | SEO basics |
| `CONTENT-NEEDED.md` | Everything that is hidden or waiting for real content |
| `LOCAL-SEO.md` | Google Business Profile, reviews, NAP and city-page plan |
| `research/` | Design research. Kept in GitHub only, not deployed. |

## Switch content on (no HTML editing)
Fill in `CONFIG` in `main.js`. Empty values stay hidden, so nothing unconfirmed ever shows.

| Key | What appears |
|---|---|
| `email` | Email buttons and links (builder, contact, footer, vCard) |
| `responseTime` | "I reply within …" in step 3 of the quote form and in the thank-you message. Only fill it in if it's true. |
| `guarantee` | A trust line in *Why Edward* and a FAQ answer |
| `license` | A trust line in *Why Edward* and a FAQ answer |
| `price.note` | A pricing line in *How it works* and the pricing FAQ |
| `price.furniture`, `price.tv`, `price.deck`, `price.interior`, `price.smart` … | "From $…" badges on cards and service pages |

## Sections hidden until real content exists
Search `index.html` for `SHOW WHEN READY`. The hidden items are:
- Edward's photo
- The facts row (years, jobs)
- The before/after sliders
- Reviews
- A commented-out rating line in the hero

Never fill these with invented content, and never put stock photos in them.

## Photos: stock now, real later
- **Current photos:** every photo is a licensed Unsplash photo, marked in the HTML with `<!-- STOCK: replace with real photo -->`. They are used as mood images only.
- **Footer note:** the footer says the photos are stock.
- **Credits:** licenses, photographers and source links are in `assets/credits.md`, together with step-by-step instructions for swapping in Edward's real photos.
- **New images:** use `<picture>` with AVIF and WebP sources and a `srcset`. Keep `width`/`height` on the `<img>`, and use `loading="lazy"` below the fold.

## Quote form (3 steps)
- **The steps:** 1) what needs fixing (job types and description), 2) details (when, best time to reach you), 3) contact info.
- **Without JavaScript:** all three steps show as one form.
- **Endpoint:** paste a form endpoint (Formspree or similar) into `action=""` on `<form id="estimate">`. While it's empty, the request becomes a pre-filled text message to Edward, so it works today.
- **Spam protection:** honeypot field `_gotcha` and a 3-second time trap.

## Analytics (optional, lightweight, no cookies from this code)
`main.js` already sends these events to whichever analytics is installed:
- Clicks: `call_click`, `text_click`, `email_click`
- Honey-do list: `list_add`, `list_send`, `list_copy`
- Quote form: `quote_step`, `form_submit`, `form_error`
- Other: `vcard_save`, `share`

**Vercel Web Analytics** is cookieless:
1. Enable it in the Vercel dashboard.
2. Add this to `<head>` on every page:
   ```html
   <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
   <script defer src="/_vercel/insights/script.js"></script>
   ```
GA4 (`gtag`) or Plausible are picked up automatically if you add their snippet instead.

## Deploy, preview and roll back
- Preview (safe, not public by default): `vercel deploy`
- Production: `vercel deploy --prod`
- Roll back production: `vercel rollback`, or check out `main` and run `vercel deploy --prod`.
- Undo code changes: `git revert <commit>` (history is on GitHub).
- After editing `assets/og-image.svg` or `assets/favicon.svg`, re-export `og-image.png` (1200×630) and `apple-touch-icon.png` (180×180).

## Design system v2 "Fresh green" (styles.css)
- **Color:**
  - Fresh green `#0e7a5c` for every action (white text, 5.3:1). Darker `#0a5e47` on hover.
  - Brand navy `#0f1b2a` for text and dark sections.
  - Warm yellow `#f9c339` as the accent: highlights, rings, labels.
  - Pastel section tints: mint `#e5f5ee`, sky `#e3f2fb`, cream `#fff8dc`, lavender `#ebeafd`, peach `#ffece2`.
  - The palette mood is inspired by TaskRabbit. No code, text or images are copied (see `research/06-designbeslut.md`).
- **Type:**
  - Inter (variable, 100–900) for everything; headings are 800 weight with tight tracking.
  - Barlow Condensed 800 for small uppercase labels (`.eyebrow`, footer headings).
  - Scale: `--fs-sm` … `--fs-h1`.
- **Spacing:** 8px scale `--s-1` (8px) to `--s-7` (96px), plus `--s-sec` for section rhythm.
- **Symbols:**
  - Line icons from `assets/icons.svg` on pastel "blob" shapes (`.bl`, `.ico`, `.pc-ico`).
  - Decorations: `.ring`, `.dots`, `.hatch`, blob SVGs.
  - Icons draw themselves in when a section scrolls into view.
- **Components:**
  - Buttons: `.btn-primary` (one main action per section), `.btn-secondary`, `.btn-ghost` (on dark).
  - Content blocks: `.pcard` (photo card), `.tile`, `.steps`, `.faq`, `.callout`, `.cta-band`.
  - Contact and navigation: `.quote-card` (3-step form), `.bcard` (business card), `.cats` (category bar).
- **Motion:**
  - Uses transform, opacity and stroke-drawing only.
  - `prefers-reduced-motion` switches to simple fades and turns off floating and parallax.
- **Performance:**
  - Sections below the fold use `content-visibility: auto`.
  - Clicking an in-page link, or opening a URL with `#`, renders everything first (the `cv-off` class) so the jump lands exactly.

## Rules that keep the site honest
- **Excluded jobs:** never add plumbing, new wiring or panels, roofing, HVAC, foundations and concrete, large remodels or cleaning to cards, chips, FAQ or JSON-LD. Smart devices and fixtures go on existing wiring only.
- **Ratings and reviews:** add `aggregateRating` or `review` markup only with real, publishable reviews.
- **Stock photos:** never present them as Edward's work, before/after or customer photos.
- **Custom domain:** when it's live, replace `https://edward-handyman.vercel.app` everywhere: canonical, Open Graph, JSON-LD, sitemap, robots and `CONFIG.url`.
