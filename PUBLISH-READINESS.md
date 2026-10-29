# PUBLISH-READINESS - Translate Visual (glass-translate-visual)

Checked 2026-10-29 by file inspection, plus `npm test` and `node --check` (no install, no download, nothing published or submitted). Stage on disk: V3 demo (ISSUES.md).

**Target marketplace:** GlassApps catalogue (human account and submission, needs a public listing URL) plus adding the HUD URL in Ray-Ban Display Developer Mode (human, on the headset). Meta's own store does not exist yet (GLASS/SHIP.md). Apple App Store and Google Play are not targets for these folders.

## Test evidence (run 2026-10-29)
- `npm test`: 15 tests, 15 pass.
- `node --check` on translate-utils.js, build.js, sw.js and tests: pass.

## Present
- Own git repo (origin AV-LAB-01/glass-translate-visual); untracked AGENTS.md, ASSET-PROMPTS.md, source-of-truth.htm, and now PRD.md
- Store art: `feature-graphic.jpg`, `hud-still.jpg`, `icon-kit-512.png`, `listing-mock.htm`, plus `store-art/generated/` (icon-1024, ui-hero)
- `privacy-policy.html` (names MyMemory as a third party), `terms.html`, `marketing.html`, `listing.html`, `store-listing.md`, ten locale files, PWA manifest and service worker, `dist/` with demo, `filter-test.html`
- Camera OCR via Tesseract.js, MyMemory translation, source and target selectors, history, CSV export to clipboard, phone demo (`dist/demo.html`, no camera or CDN)

## Missing
- Live Supabase and Stripe keys (placeholders only; payments and sign-in are not live, human-only)
- Source-language auto-detect (README: not implemented)
- Offline OCR bundle (first run downloads scripts and language data)
- Store listing docs for other channels (ISSUES.md)
- Hardware test: camera OCR on a real sign, speech, clipboard permission, Neural Band
- Public listing URL: the AV-LAB-01 repos are private and GitHub Pages is off (SHIP.md); the live copy is on av-linux, tailnet and LAN only
- Live support contact (STORE-LISTING says a human must set it)
- GlassApps account and submission (human only)
- Device test on Ray-Ban Display and screenshots captured from the real device

## Flags (listing or draft claims against the code)
- SOUL.md and ISSUES.md describe 'auto source detect'. The selector defaults to 'auto', but `getWorker` looks up the OCR language in a map that has no 'auto', so it falls back to English OCR. README.md confirms 'automatic language detection is not implemented'. Do not claim it.
- SOUL.md says 'real-time' and the listing says 'Live OCR translation overlay'. The code scans on a tap; there is no continuous loop. Say 'tap to scan'.
- ISSUES.md ticks 'Export history to PDF/clipboard'. Only CSV to clipboard exists. No PDF.
- The privacy page does disclose the MyMemory text requests, which is good. The listing's privacy line is thinner than the page; copy from the page.
- Onboarding-before-paywall: for a new user outside demo mode `index.html` opens on `login-screen` (line 116, class 'screen active'), so sign-in is the first thing shown. HUB-DASHBOARD/AGENTS.md (2026-10-17) forbids this. Flagged in ISSUES.md; not changed here.
- Google Analytics 4 (id G-0985K3ZXDR) loads unconditionally in `index.html` line 6-7, before any consent choice. The hub board already says to strip GA4 from store binaries (hub-glass.htm, 'Machine next').
- GLASS-MARKET-2026-10.md: camera streaming is not publishable on Meta production, so only Developer Mode and directory routes are open.

## Single next human step
Wear it with the Developer Mode URL and try the scan on a real sign, then confirm whether 'auto' stays in the selector.
