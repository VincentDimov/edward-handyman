# 06 · Designbeslut: TaskRabbit-färger och symboler × dagens Edward-sajt

Datum: 23 november 2026. Branch: `design-v2`.

## Ditt val
En design mitt emellan:
- **TaskRabbit** för färger och symboler.
- **Dagens Edward-sajt** för texter och tjänstebeskrivningar, nu med foton.

## Vad vi tog från TaskRabbit (känsla, inte kopior)
Uppmätt i en riktig webbläsare på taskrabbit.com. Bara principer används.

**Färger:**
- Vit bas med en frisk grön för alla handlingar.
- TaskRabbits gröna är `#0d7a5f`. Vi använder `#0e7a5c`, vilket i praktiken är samma färgton.
- Färger är inte skyddade. Edwards identitet bärs av marinblått, gult, logga och typsnitt.

**Pastellytor** för sektioner: mint, himmelsblått, krämgult, lavendel och persika.

**Symboler:**
- Tunna linjeikoner i kategorirader.
- Mjuka "blob"-former bakom ikonerna.
- Pill-chips med tunn kant.
- Numrerade pastellcirklar i "så funkar det".
- Vita kort med mjuk skugga.
- Dekorationer: ring, prickrutnät och streckmönster.

**Typsnitt:** Inter för allt med tunga rubriker. TaskRabbit använder också Inter, och sajten hade det redan.

## Vad vi behöll från Edward-sajten
**Texter:**
- Alla texter, tjänstebeskrivningar och jobblistor.
- FAQ och "Jobs I don't take".

**Funktioner:**
- Honey-do-listan, kartan och vCard.
- Sms-flödet.

**Identitet:**
- Marinblått `#0f1b2a` för text och mörka partier.
- Barlow Condensed för små etiketter, som ett arv från den gamla stilen.

**Ordning:** möbelmontering lyfts först.

## Vad som INTE kopierades
- **Bilder:** inga logotyper, ikoner, illustrationer eller foton från TaskRabbit.
- **Texter och kod:** ingen text och ingen kod. Alla ikoner är nyritade (`assets/icons.svg`), och all layout och CSS är egen.
- **Sökfältet:** TaskRabbits hero-sök har ersatts av Edwards egna funktioner, kategorirad och listbyggare.

## Nytt i designen
- **Hero:** fotokollage, flytande kort ("Text a photo", "Open 7 days") och markeringsanimation på "small jobs done right."
- **Kategorirad:** 8 symboler med länkar direkt till tjänstesidor eller kort.
- **Tjänstekort:** fotokort med ikonbricka för de 6 tjänsterna.
- **Listbyggaren:** flikar med ikoner, räknare per flik och tangentbordsstöd.
- **Offertflöde i 3 steg:** jobb, detaljer och kontakt, med förloppsindikator. Fungerar utan backend via sms.
- **Visitkort:** Edwards visitkort som grafik, med "Save my number".
- **Tjänstesidor:** 2 nya, Drywall & painting och Smart home & safety. Alla 5 tjänstesidor har nu foton.

## Foton
- **Källa:** 20 licensfria Unsplash-foton, kontrollerade på varje bilds egen sida. Inga Unsplash+.
- **Innehåll:** inga ansikten och inga tydliga varumärken.
- **Filer:** lagrade lokalt som AVIF och WebP. Krediteringar finns i `assets/credits.md`.
- **Märkning:**
  - I koden står `<!-- STOCK: replace with real photo -->`.
  - Sidfoten säger att fotona är stock.
  - De presenteras aldrig som Edwards jobb.

## Kvalitetsportar (lokalt, 23 nov 2026)
- **Lighthouse mobil:**
  - Startsidan 99/100/100/100 (LCP 1,9 s, TBT 120 ms, CLS 0).
  - Tjänstesidorna 99–100 i alla kategorier.
- **WCAG 2.1 AA:** axe-core ger 0 anmärkningar på alla sidor, både mobil och desktop.
- **Automattester:** 152 av 152 godkända. De täcker:
  - Mobil 390/360, surfplatta och desktop.
  - Listbyggaren och offertflödet.
  - Ankarlänkar, karta och FAQ-schema.
  - Reducerad rörelse och sajten utan JavaScript.
