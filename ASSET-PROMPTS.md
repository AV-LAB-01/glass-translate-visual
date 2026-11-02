# glass-translate-visual — Store asset prompts

Generated 2026-10-28. Features below were read in the actual source (`index.html`, `translate-utils.js`, `manifest.json`, `README.md`, `ISSUES.md`). Features not in the code are not described anywhere in this file.

## Device and HUD resolution

- **HUD viewport: 600×600.** Verified in code: `body` sized `min(100vw,600px)` / `min(100dvh,600px)` in `index.html`; footer chip "600×600 HUD"; settings footer. `manifest.json` exposes the app fullscreen/landscape, yet the CSS viewport is the same 600×600 HUD.
- **Device from code: Meta Ray-Ban** smart glasses (meta description, keywords, manifest description). The specific display model is named "Meta Ray-Ban" only in copy tags, not in code logic; treat the *native panel resolution* as **unverified**. Frames are composed at the verified 600×600 viewport.
- **Default OCR source language is English** and automatic language detection is not implemented (`README.md`; code read of `scanText()` confirms `sourceLang==='auto'` recovers to `en`). Assets must not imply auto-detect.

## Brand colours (verified from code, not just docs)

- `--accent: #14B8A6` (teal), `--bg: #0F172A`, `--surface: #1E293B`, `--surface2: #334155`, `--text: #F8FAFC` (`index.html` CSS variables). Theme colour `#14B8A6` in `index.html`; `manifest.json` theme is `#00D4AA`; the og-image is teal `#00D4AA` on `#000000` (`ISSUES.md` V3+ note). `BRAND.md` carries both teal shades. This file uses **`#14B8A6`** for anything drawn against the app's own surfaces and notes `#00D4AA` as the manifest/OG legacy value.
- In-OCR overlay: black translucent chip with teal 1 px border; tiny grey original line, bold teal translation; dashed teal reticle central; teal SCAN pill; black TRANSLATE top bar.

## 1. App icon 1024×1024 (and 512×512)

- **File:** `store-art/generated/icon-1024.png` — **1024×1024** PNG (file exists; if regenerated back it up as `icon-1024.png.bak-2026-10-04` first). 512×512 = downscale (`icon-512.png` exists, unverified).
- **Shows:** dark `#0F172A` tile, teal speech-bubble glyph split into two halves (left grey, right teal) with a thin chip border — the "original → translated" pair abstraction.
- **ComfyUI prompt (SDXL/Flux), 1:1, fixed seed e.g. 7:**
  - Positive: `flat vector app icon, dark navy square tile, teal split speech bubble glyph, half muted grey half bright teal, thin chip border, minimal smart-glasses HUD style, two-colour palette, crisp edges, centred`
  - Negative: `photo, gradients, bevels, flags or country symbols, national text letters other than the glyph, brand logos, trademarked names, watermark`
  - Aspect: 1:1. Seed note: keep one seed per batch; never vary mid-set.
- Status: 1024 exists (unverified content), 512 exists.

## 2. HUD mock frames — 600×600 captures

All frames render from the real app; the shipped `dist/demo.html` (or the demo flag) gives a fixed English sample with a sample scene and no camera or network calls, so these are **captures, not ComfyUI prompts**. Shots:

- **File:** `store-art/hud-frame-01-login.png`, **600×600**. **Login screen.** Teal title "TRANSLATE VISUAL", tagline "AR text translation on your glasses", email/password fields, Sign In and Google buttons, "Demo mode — any email works" line.
  Capture: serve `dist/` over localhost, fresh storage, open, screenshot (demo accepts any email).
- **File:** `store-art/hud-frame-02-sample-scene.png`, **600×600**. **Sample scene + reticle.** App screen with video-wrap showing demo scene, dashed teal reticle centred, top bar: TRANSLATE brand, source/target selects, CAM/SCAN/HIST/SET jewel buttons; bottom: "SAMPLE SCENE" button, "5 free", SPEAK.
  Capture: run demo, enter app, screenshot with camera button showing SAMPLE SCENE label.
- **File:** `store-art/hud-frame-03-scan.png`, **600×600**. **OCR boxes on text.** After SCAN in demo mode: one overlay chip ("Hello" grey / "Hola" teal) positioned mid-frame.
  Capture: demo mode → SCAN → screenshot within the 9 s overlay window.
- **File:** `store-art/hud-frame-04-history.png`, **600×600**. **History panel.** HIST panel open: rows "original → translated", language pair and time underneath, Clear and Export CSV buttons.
  Capture: two SCANs for material, tap HIST, screenshot.
- **File:** `store-art/hud-frame-05-freesleft.png`, **600×600**. **Free-trials counter.** Main HUD with "3 free" visible in the bottom count and the settings panel showing "Free left 3 / 5" (or the paywall state with 0 free if preferred, one frame per state).
  Capture: set two demo scans in localStorage then open; screenshot.

Due in upstream code note: demo translation strings live in the demo block of `scanText()` (`{en:'Hello', es:'Hola', ...}`), so the chip text will read exactly "Hello → Hola" if using the shipped demo. Do not generate synthetic menus to imply more than one demo line, keep the chip as-shipped.

## 3. Lifestyle hero 1920×1080

- **File:** `store-art/generated/lifestyle-hero-1920x1080.png` — **1920×1080**.
- **Shows:** a traveller looking slightly off-camera at signage in a station, wearing slim display smart glasses; a small floating teal-bordered chip overlays the sign in frame, pairing the original line with a teal translation underneath (original tiny grey, translation bolder teal — the real overlay chip look). Nothing implies vehicle-use or safety (BRAND tone rules "user is walking/driving"; assets stay to the walking, stationary case so the copy stays safe).
- **ComfyUI prompt:**
  - Positive: `photorealistic travel scene, person wearing slim black smart glasses looking at a plain public sign, small floating dark chip overlay on the sign with tiny grey text above one teal translation line, restrained minimal HUD, soft daylight, shallow depth of field, 35mm documentary`
  - Negative: `motion/vehicle use, readable brand logos, trademarked eyewear names, flag symbols, gibberish lettering overload, watermark, busy HUD`
  - Aspect: 16:9. Seed note: same family; chip text may need in-painting against real glyphs.
- Status pending.

## 4. Social card 1200×630

- **File:** `store-art/generated/social-card-1200x630.png` — **1200×630**.
- **Shows:** dark canvas with the split speech glyph large, one grey-to-teal text pair sample in a chip beneath, small glasses glyph. no pricing words (the paywall/price claims are placeholders in code, so no "$0.99/mo" claims on the card).
- **ComfyUI prompt:**
  - Positive: `flat minimal product graphic, dark navy, teal split bubble glyph, small dark chip with grey line above brighter teal line below, small glasses glyph, high contrast, negative space`
  - Negative: `prices, reviews, ratings, logos, trademark names, photo textures, watermark`
  - Aspect: 1200×630 direct. Seed note: share family with §3.
- Status pending.

## 5. Page hero 1600×900 (aeternusvita.io)

- **File:** `store-art/generated/page-hero-1600x900.png` — **1600×900**.
- **Shows:** wide layout: left = flat dark panel with large teal split glyph; right = station-lifestyle crop from §3. Headline space reserved for the site; no baked text.
- **ComfyUI prompt:**
  - Positive: `wide flat editorial hero, dark navy left panel with oversized teal glyph, right half photographic travel scene, thin teal accent rule, no headline text, high contrast`
  - Negative: `baked-in headlines, logos, trademark names, clutter, watermark`
  - Aspect: 16:9. Seed note: same family.
- Status pending.

## Summary table

| Asset | Size | Prompt or capture | Status |
|---|---|---|---|
| icon-1024.png | 1024×1024 | ComfyUI prompt §1 | Exists (unverified content) |
| icon-512.png | 512×512 | Downscale of 1024 | Exists |
| hud-frame-01-login.png | 600×600 | Capture §2 (shot list) | Not captured |
| hud-frame-02-sample-scene.png | 600×600 | Capture §2 | Not captured |
| hud-frame-03-scan.png | 600×600 | Capture §2 | Not captured |
| hud-frame-04-history.png | 600×600 | Capture §2 | Not captured |
| hud-frame-05-freesleft.png | 600×600 | Capture §2 | Not captured |
| lifestyle-hero-1920x1080.png | 1920×1080 | ComfyUI prompt §3 | Pending |
| social-card-1200x630.png | 1200×630 | ComfyUI prompt §4 | Pending |
| page-hero-1600x900.png | 1600×900 | ComfyUI prompt §5 | Pending |

Existing `hud-still.jpg`, `feature-graphic.jpg`, `ui-hero.png`, `og-image.png` live on disk; contents unverified this pass. `CREDENTIALS.md` sits in the project root and was never opened, never staged; it stays untouched. No trademarked names in any prompt.

Human left: nothing publishable from this file alone; capture the five frames, generate the four graphics, and keep the paywall/subscription wording off assets while Stripe stays a placeholder.
