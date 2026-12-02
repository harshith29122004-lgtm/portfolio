# Harshith D S — Software & AI Developer Portfolio

**[Open live portfolio](https://harshith29122004-lgtm.github.io/portfolio/)** · [Browser checks](https://github.com/harshith29122004-lgtm/portfolio/actions/workflows/browser-checks.yml) · [Hosted app checks](https://github.com/harshith29122004-lgtm/portfolio/actions/workflows/hosted-evidence.yml)

A lightweight, responsive engineering portfolio built with semantic HTML, CSS and JavaScript. The interactive CSS 3D workspace previews six applications; each project includes architecture, technical decisions, scope and real browser-test captures.

## Project demonstrations

| Application | Demo | Source / implementation |
|---|---|---|
| Atlas | [Try demo](https://harshith-company-research-agent.onrender.com/) | [Repository](https://github.com/harshith29122004-lgtm/ai-company-research-agent) |
| Orbit | [Try demo](https://harshith-orbit-analytics.onrender.com/) | [Repository](https://github.com/harshith29122004-lgtm/github-analytics-dashboard) |
| ProofStack | [Try demo](https://harshith29122004-lgtm.github.io/portfolio/demos/proofstack.html) | [Repository](https://github.com/harshith29122004-lgtm/proofstack) |
| SpendSense | [Try demo](https://harshith-spendsense.onrender.com/) | [Repository](https://github.com/harshith29122004-lgtm/SPENDSENSEAPP) |
| AirKeys | [Try demo](https://harshith29122004-lgtm.github.io/portfolio/demos/airkeys.html) | [Repository](https://github.com/harshith29122004-lgtm/VIRTUAL-KEYBOARD-) |
| FrameBrief | [Try demo](https://harshith29122004-lgtm.github.io/portfolio/demos/framebrief.html) | [Browser implementation](demos/framebrief.html) |

The hosted apps use free infrastructure and may have cold starts. ProofStack, FrameBrief and AirKeys are browser companions; see their case studies for limits.

## Architecture

- `index.html`: responsive semantic page, project case studies and navigation.
- `assets/portfolio-3d.js`: dependency-free 3D perspective, project selection, keyboard controls.
- `demos/`: browser-local evidence search, clip planning and gesture keyboard companions.
- `assets/screenshots/`: genuine captures from automated local and hosted browser sessions.
- GitHub Pages publishes the static site; Render hosts the three server-backed demos.

## Run locally

```bash
git clone https://github.com/harshith29122004-lgtm/portfolio.git
cd portfolio
python -m http.server 8000
```

Open http://localhost:8000/. Camera features require browser permission and HTTPS or localhost.

## Verification

```bash
node --test demos/video-core.test.mjs
npm install --no-save @playwright/test@1.56.1
npx playwright install chromium
# Keep the local server running in another terminal.
npx playwright test demos/browser.spec.mjs demos/visual.spec.mjs --workers=1
```

The hosted-evidence workflow independently exercises public reference lookup, GitHub analytics and the synthetic SpendSense workspace, then captures screenshots. Camera inference is not independently verified.

## Contact

[LinkedIn](https://www.linkedin.com/in/harshith-ds-7a786030b/) · [GitHub profile](https://github.com/harshith29122004-lgtm)
