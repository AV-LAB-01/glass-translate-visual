# glass-translate-visual — Issues

## CRITICAL
- [x] V3 build complete (Grok 2026-05-22) — full camera OCR + translate HUD

## HIGH
- [ ] Apply for Meta Wearables Device Access Toolkit developer preview (for native HUD integration)
- [ ] Test Neural Band gesture inputs + voice commands on real hardware
- [ ] Real Supabase + Stripe backend (currently CDN placeholders + local mock subscribe)

## MEDIUM
- [x] Marketing landing page + SEO/OG
- [x] i18n 10 locales + RTL
- [x] PWA + GDPR (cookie, privacy, terms)
- [ ] Store listing docs (Meta, Chrome, etc)
- [ ] Add more OCR langs (tesseract tessdata for ja/ko/zh on demand)

## LOW
- [ ] Offline Tesseract worker bundle (reduce first-run download)
- [x] Export history to PDF/clipboard
- [ ] Share translation to social / notes apps
- [ ] Performance audit (OCR throttle, canvas resize)

## V3 COMPLETE (Grok)
- Camera getUserMedia + real-time OCR overlay via Tesseract.js CDN
- AR inline translation with bounding boxes (MyMemory API)
- Lang pair selector (auto source detect + target 10 langs)
- 5 free translations localStorage counter + Stripe $0.99/mo paywall mock
- Supabase CDN auth (login/signup + session persist)
- History localStorage + clear
- Full i18n, PWA, legal pages, marketing.html, SEO

## V3+ (agent)
- Added translate-utils.js (freeScansLeft/truncate/paywallActive), tests/translate-utils.test.js 4/4, wired freeScansLeft into updateFreeUI; generated icon-192/512.png + og-image.png (teal #00D4AA on #000000).
  - M2: Export history to PDF/clipboard — added CSV_HEADERS/exportTranslations/clipPayload to translate-utils.js (pure), tests/translate-csv.test.js 5/5 (utils 4/4 intact); index.html Export CSV button copies CSV via clipboard (gated tap). Share to social/notes apps (Web Share API) is the next human-only step.
- Human-only left [ ]: Meta Wearables Device Access Toolkit preview, Neural Band gesture + voice command hardware test, real Supabase/Stripe backend.


## Onboarding-before-paywall flag (2026-10-29, vrxrglass wave 2)
- [ ] index.html line 116: `login-screen` is the default active screen outside demo mode. Sign-up must be the last step of first-run UX; let a first scan run before offering sign-in. Out of scope for the docs pass, so recorded here per HUB-DASHBOARD/AGENTS.md.
