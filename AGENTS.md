# AGENTS.md — glass-translate-visual

## What it is
Point-and-translate HUD for Meta Ray-Ban Display (600×600): camera OCR with inline
translation over the live view, language-pair selector, history and export. 5 free
translations then a $0.99/mo paywall (mock). Source: `README.md`; there is **no
`PRD.md`** (round-1 review used `SOUL.md`).

## Stack and layout
Vanilla HTML/CSS/JS PWA, no dependencies, 600×600 HUD, `mrbd-web-app-capable`.
- `index.html` — full app: getUserMedia camera, Tesseract.js OCR (CDN), MyMemory
  translation API, bounding-box overlay, history, CSV export, placeholder Supabase
  auth and Stripe paywall, i18n/RTL, GDPR/legal pages.
- `build.js` — dependency-free build to `dist/`; writes `dist/index.html` and an
  offline `dist/demo.html` (fixed English sample, no camera/mic/CDN, separate storage).
- `translate-utils.js` — pure helpers (free scans, truncate, paywall, CSV) shared by
  app and tests; `test.html` absent — checks live in `tests/`.
- `tests/` — `demo.test.js`, `sw.test.js`, `translate-csv.test.js`, `translate-utils.test.js`.
- `assets/`, `locales/` (10 locales + RTL), `store-art/`, `dist/` (generated).
- `v101*`/`v201*`/`v301*` — empty Unreal stub folders, gitignored, not the product.
- `CREDENTIALS.md` — placeholders only, gitignored; never commit or print it.

## Run, build, test
- `npm test` → `node --test tests/*.test.js`.
- `npm run build` → `node build.js` (validates page assets and inline JS syntax).
- No serve script on disk — serve `dist/` over localhost/HTTPS for the camera app and PWA.
- For a hardware-free check open `dist/demo.html`, pick a target language and tap SCAN.

## Current state
- `npm test`: 15 passed / 0 failed; `npm run build` succeeds (10 files in `dist/`) — verified 2026-10-28.
- Works: OCR + overlay pipeline (needs network for models/API), target-language
  selector, fuzzy free-scan counter, history, CSV export via clipboard, i18n/RTL,
  PWA + scoped SW, legal pages, marketing page.
- Stubbed/limited: auth and subscriptions are mocks; default OCR source is labelled
  English (no auto-detect); CSV export needs clipboard permission; OCR models load
  from CDN (offline Tesseract bundle not done).
- Git repo with origin `git@github.com:AV-LAB-01/glass-translate-visual.git` (private); 2 commits.
- Phone layout, live OCR, speech, clipboard and headset behaviour are unverified.

## Next 3 steps
1. Human: run `dist/demo.html` on a phone, then the camera app on Ray-Ban Display;
   verify OCR quality and the clipboard export prompt.
2. Offline Tesseract worker bundle so first run is not CDN-dependent.
3. Share translation via Web Share API (next step named in `ISSUES.md`).

## Human-only
Meta Wearables Device Access Toolkit developer preview application; Neural Band
gesture + voice hardware test; real Supabase/Stripe backend and live keys;
GlassApps/store submission; device testing; any spend.

## Rules
Code changes follow `D:\AV-HUB\HUB-DASHBOARD\HUB-OPS\fleet\rules\PONYTAIL.md`.
Hub rules: `D:\AV-HUB\HUB-DASHBOARD\HUB-VRXR\GLASS\AGENTS.md`.
Secrets (`CREDENTIALS.md`, `.env*`, keys) are gitignored — never commit or print them.
