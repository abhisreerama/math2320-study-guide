# MATH 2320 Daily Study Guide App

A mobile-first single-screen study guide web app / PWA built around the **MATH 2320 (45-Minute Readiness Bridge)** package (`Dec 14, 2026 – Jan 10, 2027`).

## How it works

- **Main screen:** Opens automatically to today's lesson with the 30-minute guided audio player (including chapter jumps, live reflection-pause indicators, and **Save for Offline Driving** caching for zero-signal commutes), formulas rendered in native MathML, concept explanation, worked example, common trap callout, and oral recall checks.
- **Swipe Left / Right** (or `←` / `→` arrows, trackpad two-finger swipe, or side buttons): Move forward or back a day across all 28 days.
- **Swipe Up** (or drag/click the bottom bar, or press `P` / `Shift+↑`): Open **Practice & Resources** for that day — 15-minute desk timer, practice problems with progressive hints & worked solutions, independent vs. repaired tracking, readiness gate status, targeted repair, error log, transcripts, audio timestamps, PDFs, and `.ics` calendars.
- **Swipe Down** (or drag/click the top pill, or press `A` / `Shift+↓`): Generate a tailored, ready-to-copy **AI Practice Prompt** incorporating the day's objective, formulas, common errors, and your live progress / error log.

## Running locally

Start the included Range-capable local server (supports MP3 seeking and chapter jumping across Safari, Chrome, and mobile browsers):

```bash
python3 serve.py
```

Then open **http://127.0.0.1:8080/** in your browser.

### Use on your phone (same Wi-Fi)

```bash
python3 serve.py --host 0.0.0.0
```

Open the printed `http://<your-mac-ip>:8080/` URL on your phone, and use **Add to Home Screen** to install it like a native app.

### Hosting online

Deploy this entire folder (`index.html`, `styles.css`, `app.js`, `gestures.js`, `prompt-generator.js`, `manifest.webmanifest`, `sw.js`, `icons/`, and `Math_2320_45min_App_Ready/`) to any static host (GitHub Pages, Netlify, Cloudflare Pages, or Vercel).
