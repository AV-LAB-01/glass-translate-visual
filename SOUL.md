# glass-translate-visual

## One-Liner
Real-time visual text translation overlay for signs, menus, documents on Meta Ray-Ban HUD

## Hub
WEARABLES (D:\APPS\WEARABLES)

## Stage
V3

## Tech
- HTML/CSS/JS (600x600 HUD viewport)
- Camera via getUserMedia + canvas
- OCR via Tesseract.js v5 from CDN (eng + multi-lang)
- Translation via MyMemory free API (no key)
- AR-style overlay: bounding boxes + inline translations
- Language pair: auto-detect (Tesseract) + target selector
- History of translations in localStorage
- Supabase auth from CDN (placeholder keys, email + Google SSO)
- Stripe payments ($0.99/mo) — 5 free translations then paywall (demo mock)
- i18n: 10 locales (en, es, fr, de, ja, ko, zh, pt, it, ar) with RTL
- PWA with manifest + sw.js offline
- GDPR cookie banner + privacy/terms pages
- SEO + Open Graph + structured data

## Deploy Targets
- Meta Ray-Ban Display (web app via URL)
- aeternusvita.io/wearables/glass-translate-visual (demo/marketing page)

## Price
0.99/mo

## ROI Score
9/10

## Status
V3 COMPLETE — Ready for deploy

## Files
- index.html — Main HUD app (camera OCR, translate, AR overlay, auth, paywall, history, i18n, PWA)
- marketing.html — Conversion landing page
- privacy-policy.html — GDPR-compliant privacy policy
- terms.html — Terms of service
- manifest.json — PWA manifest (fullscreen HUD)
- sw.js — Service worker with offline + Tesseract cache hints
- locales/*.json — 10 locale files for UI strings
- AGENT-LOCK.md — Build lock by Grok
- CREDENTIALS.md — Placeholder keys (never commit real)

## Notes
- Platform is gated developer preview (May 2026)
- Can test with 100 users now
- Open store expected later 2026
- First movers advantage — almost no competition
- 600x600px viewport constraint
- Inputs: swipe, pinch (Neural Band EMG), voice, touchpad
- Tesseract downloads ~10-20MB lang data on first use (cacheable)
- MyMemory free tier: 10000 chars/day per IP

## V3+ (agent)
- translate-utils.js (freeScansLeft/truncate/paywallActive, 4/4 tests) wired into updateFreeUI; PWA icons + og-image.png generated (teal #00D4AA on #000000).
