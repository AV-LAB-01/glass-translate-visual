---
project: glass-translate-visual
hub: VRXR (GLASS range)
niche: visual text translation
stack: vanilla HTML/JS PWA (600x600 HUD), Tesseract.js OCR, MyMemory translation API
platforms: [meta-glasses, glassapps, web]
stage: V3
updated: 2026-10-29
---

# Translate Visual

> Written 2026-10-29 from SOUL.md, BRAND.md, README.md, ISSUES.md, STORE-LISTING files, the code in `index.html` and `translate-utils.js`, and `GLASS/_research/GLASS-MARKET-2026-10.md`. Anything not on disk is marked [NEED].

## 1. The vision - no constraints

You look at a menu, a sign, a train timetable or a medicine box in a language you cannot read, and the words simply change to yours, in place, at the size and angle of the original. No phone comes out, no photo is taken, no network is needed, and it reads handwriting, curved bottles and neon. It tells you when it is unsure and shows the original beside the translation. Every language on earth works, including the ones that other tools skip.

**The one-sentence version:** Read any sign in your own language without taking a phone out.

## 2. Best in class - the thing to beat

| | |
|---|---|
| Benchmark | Google Translate camera translation (and Google Lens) |
| Beat it on | Hands-free glance: the result appears in the wearer's line of sight without raising a phone, so a menu can be read while still holding it. Observable as the number of hand actions needed per translation (target: one tap or one voice command). |
| Do NOT copy | Offline packs for 100+ languages, conversation mode, handwriting recognition, a full-screen camera app. |

## 3. What it is in one line

Scan text through the camera and see the translation overlaid on a 600x600 glasses display.

## 4. Core loop / core job

Point at text, tap SCAN, OCR reads it (Tesseract.js), the text goes to the MyMemory translation API, and the translation is drawn over the original. History is kept on the device and can be copied as CSV.

Built (tests 15 of 15 pass): ten target languages, source and target selectors, scan on tap (not a continuous live feed), history, CSV to clipboard, phone demo with a fixed English sample, ten locales with Arabic right-to-left.

**Explicitly out of scope for V1:** automatic source-language detection (README says it is not implemented; the selector's 'auto' falls back to English OCR), offline OCR bundle, PDF export, sharing to other apps.

## 5. Monetisation

| Product | Type | Price | Grants |
|---|---|---|---|
| Free tier | free | none | 5 translations |
| Translate Visual Pro | subscription | $0.99 a month (SOUL.md) | unlimited translations |

Paywall is a local mock; Stripe and Supabase are placeholders. [NEED: confirm price and currency for a UK launch.] Onboarding must show the scan result before any sign-up prompt.

## 6. Milestones

Ladder: `D:\AV-HUB\HUB-DASHBOARD\milestones.json`. Unusual about this product:

- Meta production publishing does not accept camera streaming yet (GLASS-MARKET-2026-10.md), so the Developer Mode URL route and GlassApps are the open routes; a phone-companion is the fit.
- OCR scripts and language data download at run time, so the first scan needs a network.

## 7. Human gates

- [ ] `GATE_DEVICE` - Ray-Ban Display: can the camera read a real sign at wearing distance, is the overlay legible in the 600x600 window, do voice and gesture inputs work.
- [ ] `GATE_SUBMIT` - GlassApps account and submission (human only).
- [ ] `GATE_PAYMENTS` - live Stripe and Supabase keys in `.env` only.

Record passes in `D:\AV-HUB\HUB-DASHBOARD\data\gates.json`.

## 8. Twelve-month promotional plan

| Month | Beat | Asset |
|---|---|---|
| 1 | launch (after device test and privacy page) | 30-second clip, 3 posts, screenshots from the device |
| 2 | first update from device-test findings | short capture and changelog post |
| 3 | travel-season hook | one short on reading a menu, no invented numbers |
| 6 | half-year note | which languages were added |
| 12 | one-year note | what we learned |

**Evergreen angles:** original and translation side by side; no photo is saved; works for travel and field work; history stays on the device.

## 9. Open questions

- Add true auto-detect, or remove 'auto' from the selector? (SOUL.md claims detection; README says it is not implemented.)
- The recognised text is sent to MyMemory, a free public service. Is its availability and fair-use limit good enough for a paid product? [NEED: check its terms].
- Does the OCR language set need ja, ko and zh data on demand (ISSUES.md)?
- Camera permission string for any wrapped build: write one before wrapping.
