# Interactive demo quality checks
Run the static site with `python3 -m http.server 8000 --bind 127.0.0.1`.
Run core tests with `node --test demos/video-core.test.mjs`.
For browser checks, install `@playwright/test@1.56.1`, install Chromium with `npx playwright install chromium`, then run `npx playwright test demos/browser.spec.mjs --workers=1`.

The browser checks cover ProofStack synthetic document retrieval and export, AirKeys manual input (not webcam inference), FrameBrief clip selection and export, and mobile overflow. They do not prove live model inference, remote API uptime, camera permissions, or production scalability.

ProofStack browser edition accepts plain text only and keeps content in memory. AirKeys requires browser camera permission and CDN-hosted MediaPipe model files for gestures. FrameBrief accepts timestamped captions; raw audio transcription and rendered MP4 export are outside this browser edition's scope.
