# Photo credits and licenses

All photos in `assets/img/` are **stock photos used as mood images**. None of them shows Edward, his jobs, his customers or a before/after. In the HTML each one is marked `<!-- STOCK: replace with real photo -->`, and the site footer says so in plain words.

- **License:** every photo is under the [Unsplash License](https://unsplash.com/license).
  - Free to use, including commercially.
  - No attribution required, but credited here anyway.
  - No Unsplash+ (paid) photos are used.
- **License check:** each photo's own Unsplash page was checked on **22 November 2026** for the line "Free to use under the Unsplash License".
- **Stored locally:** files are downloaded, cropped and converted to AVIF and WebP. Nothing is hotlinked.
- **Content rules when choosing:**
  - No identifiable faces.
  - No other company's work.
  - No images from competitors, Google Images, Pinterest or unknown sites.

| File (assets/img/…) | Used for | Photographer | Source | License |
|---|---|---|---|---|
| `drill-hands` | Homepage hero (main photo) | [Marissa Daeger](https://unsplash.com/@marissadaeger) | [Unsplash](https://unsplash.com/photos/person-holding-black-and-red-cordless-hand-drill-jCctpZe3sZo) | Unsplash License |
| `tv-living` | Homepage hero, TV mounting page hero | [Caroline Badran](https://unsplash.com/@___atmos) | [Unsplash](https://unsplash.com/photos/modern-living-room-with-large-sectional-sofa-and-tv-vbPICMc4KCg) | Unsplash License |
| `chest-blue` | Homepage hero (small tile), furniture page | [Pebri Ramadhan Mas](https://unsplash.com/@pebri_ramadhan_mas) | [Unsplash](https://unsplash.com/photos/wooden-chest-of-drawers-furniture-TRf7IC-APQ8) | Unsplash License |
| `flatpack-hardware` | Homepage furniture section | [Jay Wennington](https://unsplash.com/@jaywennington) | [Unsplash](https://unsplash.com/photos/person-holding-silver-and-black-gemstone-accessory-BdeMttZx6Fs) | Unsplash License |
| `bracket-screwdriver` | Furniture assembly page hero | [Sleepline](https://unsplash.com/@sleepline) | [Unsplash](https://unsplash.com/photos/person-using-screwdriver-to-attach-metal-bracket-to-white-surface-nvY2UmZI_Vg) | Unsplash License |
| `dresser-bright` | Furniture assembly page | [Oak + Motion](https://unsplash.com/@oakandmotion) | [Unsplash](https://unsplash.com/photos/a-picture-hanging-on-a-wall-above-a-dresser-alrNDNIP0VE) | Unsplash License |
| `bedroom-cozy` | Furniture assembly page | [Franco Debartolo](https://unsplash.com/@francotheshooter) | [Unsplash](https://unsplash.com/photos/a-cozy-bedroom-with-a-bedside-table-and-lamp-kUd6KkVfbCY) | Unsplash License |
| `paint-roller` | Homepage card: Interior repairs & painting; drywall page | [Theme Photos](https://unsplash.com/@themephotos) | [Unsplash](https://unsplash.com/photos/paint-roller-applying-blue-paint-Cl-OpYWFFm0) | Unsplash License |
| `window-repair` | Drywall repair & painting page | [Annie Spratt](https://unsplash.com/@anniespratt) | [Unsplash](https://unsplash.com/photos/hammer-and-drill-on-window-sill-during-repair-1j0NFW5fZUI) | Unsplash License |
| `plaster-trowel` | Drywall repair & painting page hero | [Sasun Bughdaryan](https://unsplash.com/@sasun1990) | [Unsplash](https://unsplash.com/photos/hands-applying-plaster-to-a-wall-with-trowels-Re1O5byZ8bY) | Unsplash License |
| `shelves-hall` | Homepage card: Carpentry & installation | [FlippingBook](https://unsplash.com/@flippingbook) | [Unsplash](https://unsplash.com/photos/hallway-with-modern-art-and-round-mirror-oZK9dNIlQcI) | Unsplash License |
| `deck-house` | Homepage card: Decks, fences & outdoors; deck page hero | [Point3D Commercial Imaging Ltd.](https://unsplash.com/@3dottawa) | [Unsplash](https://unsplash.com/photos/a-deck-with-chairs-and-tables-on-it-next-to-a-house-adTeb8MrQZs) | Unsplash License |
| `deck-boards` | Deck repair page | [Se. Tsuchiya](https://unsplash.com/@s_tsuchiya) | [Unsplash](https://unsplash.com/photos/a-close-up-of-a-wooden-surface-with-nails-DKpkc0QQPzs) | Unsplash License |
| `fence-gate` | Deck repair page | [QY Liu](https://unsplash.com/@qy_liu) | [Unsplash](https://unsplash.com/photos/wooden-fence-with-a-gate-on-a-sunny-day-EE2R5Mh9Dro) | Unsplash License |
| `pendant-teal` | Homepage card: Fixtures & simple swaps | [Pierre Châtel-Innocenti](https://unsplash.com/@chatelp) | [Unsplash](https://unsplash.com/photos/white-pendant-lamp-pxoZSTdAzeU) | Unsplash License |
| `smart-lock` | Homepage card: Smart home; smart home page hero | [Sebastian Scholz (Nuki)](https://unsplash.com/@sebastian_s) | [Unsplash](https://unsplash.com/photos/gold-apple-iphone-smartphone-held-at-the-door-IJkSskfEqrM) | Unsplash License |
| `porch-blue` | Homepage card: Seasonal, storm & property care | [Francesca Tosolini](https://unsplash.com/@fromitaly) | [Unsplash](https://unsplash.com/photos/blue-porch-with-wicker-furniture-XcVm8mn7NUM) | Unsplash License |
| `phone-photo` | Homepage: How it works | [charlesdeluvio](https://unsplash.com/@charlesdeluvio) | [Unsplash](https://unsplash.com/photos/person-using-smartphone-and-capturing-images-lkHNDf-oXTk) | Unsplash License |
| `tools-wood` | 404 page | [Louis Hansel](https://unsplash.com/@louishansel) | [Unsplash](https://unsplash.com/photos/assorted-type-carpentry-tools-on-brown-surface-Rf9eElW3Qxo) | Unsplash License |

## Replacing a stock photo with a real one
1. Put Edward's photo in `assets/real-photos/`. The shot list is in `assets/real-photos/README.md`.
2. Search the HTML for `STOCK: replace with real photo` and swap that `<picture>`.
3. Make AVIF and WebP versions at the same widths. Keep the `width`/`height` attributes so the layout doesn't jump.
4. Write a new `alt` text. A real job photo may say it's Edward's work; a stock photo never does.
5. Remove the row above. When no stock photos are left, delete the footer line "Photos are licensed stock images…".
