# Edward's digital business card

Static site: `index.html`, `styles.css`, `main.js`, `assets/`. No build step, no framework.

## 5-line setup
1. **Placeholders:** every `[[TOKEN]]` is a find-and-replace across the whole folder (VS Code: Ctrl+Shift+H). The full list is in `PLACEHOLDERS.md`. Do `[[PHONE_E164]]` as `+19195551234` and `[[PHONE]]` as `(919) 555-1234`.
2. **Phone, text, email:** these come from `[[PHONE_E164]]`, `[[PHONE]]` and `[[EMAIL]]`. The same tokens drive the call, text and email buttons, the vCard, the schema and the honey-do message.
3. **Photos:** replace `assets/edward-placeholder.svg` with a real photo (WebP or AVIF) and update the `<img>` in `#why`. For before/after pairs, replace the `.ba-before` and `.ba-after` `<div class="ph …">` blocks in the `#ba-tpl` template with `<img class="ba-before" src="…" alt="…" loading="lazy">` and the same for `.ba-after`. Export `assets/og-image.svg` as a 1200×630 `og-image.png`.
4. **Form endpoint:** create a form at Formspree or Netlify Forms and replace `[[FORM_ENDPOINT]]`. Photo uploads need a plan that supports file uploads. The honeypot field is `_gotcha`. The form won't send until the token is replaced.
5. **Cities:** list them in `#city-list` in `index.html` as `City, ST` (for example `Charlotte, NC`). Known cities appear on the map automatically. Add unknown ones to the `C` lookup in `main.js`.

## Deploy
Drag the folder into Netlify Drop, or run `vercel` in it, or push to GitHub Pages. Any static host works. Then set `[[SITE_URL]]` (no trailing slash), submit `sitemap.xml` in Google Search Console, and claim the Google Business Profile.

## Notes
- Scroll motion is plain JS (`requestAnimationFrame` plus transforms and opacity), and no libraries are loaded. The only external request is Google Fonts. For a stricter privacy and speed setup, self-host Barlow Condensed and Inter.
- `prefers-reduced-motion` switches to simple fades and shows the "fixed" end state of the hero scene.
- Never add excluded jobs (plumbing, new wiring or panels, roofing, HVAC, foundations, large remodels, cleaning) to cards, chips, FAQ or the JSON-LD.
- Add `aggregateRating` or `review` markup only once you have real, publishable reviews.
