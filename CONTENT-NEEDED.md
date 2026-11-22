# Content needed

Nothing on the site is invented. Everything below is hidden, or written in neutral wording, until real content exists.

## 1. Switch on in `main.js` → `CONFIG`
- [ ] `email`
- [ ] `responseTime`, for example `2 hours`
- [ ] `guarantee`: the exact wording Edward will stand behind
- [ ] `license`: the exact licensing and insurance wording (see the licensing note in `LOCAL-SEO.md`)
- [ ] `price.note` and the "From $…" prices per service. Suggested format: `$__ minimum visit, then $__ per hour`, plus `From $__` for furniture assembly (per piece), TV mounting and deck repair.

## 2. Hidden sections in `index.html` (search for `SHOW WHEN READY`)
- [ ] Photo of Edward: save as `assets/edward.webp` (about 960 px wide), update `src` and `alt`, remove `hidden`
- [ ] Facts row: `[[YEARS]]` and `[[JOBS_DONE]]`, real numbers only
- [ ] Before/after: 3 real photo pairs in the `#ba-tpl` template, and titles in `WORK` in `main.js`
- [ ] Reviews: 3 real reviews, used with the customer's permission
- [ ] Star rating line in the hero (commented out), once Google reviews exist
- [ ] Swap the job-keyword marquee for a strip of real job photos

## 3. Live now, but confirm with Edward
- [ ] FAQ answers: pricing, quotes from photos, extra work, materials, payment, how soon
- [ ] The privacy line under the form
- [ ] Service towns: Matthews, Huntersville, Concord, Gastonia, Fort Mill, Rock Hill
- [ ] Furniture examples beyond dressers and beds: wardrobes, desks, tables, shelving
- [ ] Copy on the three service pages (furniture assembly, TV mounting, deck repair)

## 4. Tech
- [ ] Form endpoint in `action=""` on `#estimate`. Until then, the form sends as a text message.
- [ ] Custom domain. Then replace `https://edward-handyman.vercel.app` everywhere.
- [ ] Analytics (see README)
- [ ] City pages, once the towns are confirmed (see `LOCAL-SEO.md`)
