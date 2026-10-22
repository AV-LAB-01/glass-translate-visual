# Glass Translate Visual

Run npm test for helper and simulated HUD checks. Run npm run build to generate and validate dist/ using Node built-ins. Existing files are retained.

Open dist/demo.html for a fixed English sample. Choose a target language and tap SCAN. The demo uses no camera, microphone or CDN. Demo storage is separate from the main app. Serve dist/ over localhost or HTTPS for the main camera app and PWA; nested paths are supported.

The main app needs external OCR scripts/models and the translation API. Default OCR source is English; automatic language detection is not implemented. Auth and subscriptions remain mocks.

Tests use a minimal DOM harness, not a browser layout engine. Phone layout, camera OCR, speech, clipboard permissions and headset behaviour need human checks. CSV export requires clipboard access.
