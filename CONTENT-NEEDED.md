# Content needed

Nothing on the site is invented. Everything below is either hidden or written in neutral wording until real content exists.

## 1. Switch on in `main.js` → `CONFIG`
- [ ] `email`
- [ ] `responseTime`, for example `2 hours`. Only if Edward can keep it during open hours. It shows as "I reply within …" in the quote form and in the thank-you message.
- [ ] `guarantee`: the exact wording Edward will stand behind
- [ ] `license`: the exact licensing and insurance wording (see the licensing note in `LOCAL-SEO.md`)
- [ ] `price.note` and the "From $…" prices per service
  - Suggested format: `$__ minimum visit, then $__ per hour`.
  - Add `From $__` for furniture assembly (per piece), TV mounting, deck repair, drywall and smart home.

## 2. Hero trust row (index.html)
Right now the trust row shows only what's confirmed: free estimates, clear price first, open 7 days 8 AM–7 PM. Add these only if they're true:
- [ ] "Same-week availability"
- [ ] Google rating and number of reviews (a commented-out line is ready in the hero)

## 3. Real photos (`assets/real-photos/`, shot list in its README)
- [ ] Portraits of Edward. Then show the hidden portrait in *Why Edward* (search `SHOW WHEN READY`).
- [ ] Edward at work, and finished results. These replace the stock photos marked `STOCK: replace with real photo`.
- [ ] Before/after pairs for the hidden *Recent work* section. Real photos only.
- [ ] When every stock photo is replaced: delete the footer line about stock photos and the rows in `assets/credits.md`.

## 4. Hidden sections in `index.html` (search for `SHOW WHEN READY`)
- [ ] Facts row: `[[YEARS]]` and `[[JOBS_DONE]]`, real numbers only
- [ ] Before/after: 3 real photo pairs in the `#ba-tpl` template, and titles in `WORK` in `main.js`
- [ ] Reviews: 3 real reviews, used with the customer's permission

## 5. Live now, but confirm with Edward
- [ ] FAQ answers: pricing, quotes from photos, extra work, materials, payment, how soon
- [ ] The privacy line under the form
- [ ] Service towns: Matthews, Huntersville, Concord, Gastonia, Fort Mill, Rock Hill
- [ ] Furniture examples beyond dressers and beds: wardrobes, desks, tables, shelving
- [ ] Copy on the five service pages. Two of them are new:
  - **Drywall repair & painting:** built from the "Interior repairs & painting" list.
  - **Smart home & safety:** smart locks, video doorbells, cameras, smart thermostats, grab bars and handrails, child-proofing, all on existing wiring or battery.

## 6. Tech
- [ ] Form endpoint in `action=""` on `#estimate`. Until then, the form sends as a text message.
- [ ] Custom domain. Then replace `https://edward-handyman.vercel.app` everywhere.
- [ ] Analytics (see README)
- [ ] City pages, once the towns are confirmed (see `LOCAL-SEO.md`)
