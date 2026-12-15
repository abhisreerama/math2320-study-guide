# MATH 2320 Daily Study Guide App

A mobile-first single-screen study guide web app / PWA built around the **MATH 2320 Condensed & Expanded Readiness Bridge** (`Dec 14, 2026 – Jan 10, 2027`, 45-minute daily cap).

## Live App
- **GitHub Pages:** https://abhisreerama.github.io/math2320-study-guide/

## Daily structure (45-minute cap)
- **Condensed audio lesson (~3–4 min):** Narrated once with **Kokoro-82M (`af_bella`)** — concept explanation, worked example, and one brief two-question review with two exact 15-second thinking pauses (no padding or automatic replay). Play **Full Lesson** *or* **Teaching Only + Review Only**, not all three.
- **Core desk assignment (15 min):** Original 61 `P` questions (`D01-P01`, …) — the only questions counted toward readiness gates and checkpoint scores.
- **Additional practice bank (up to 20 min):** 112 added `X` questions (4 per day) with hints and worked solutions — a bank, not a daily quota.
- **Check & repair (6–7 min):** Review solutions, record the first wrong step in the error log, and stop at the 45-minute cap.

## Gestures & controls
- **Swipe Left / Right** *(or `←` / `→`, trackpad two-finger swipe, mouse drag, or side arrows)*: Move forward or back a day across all 28 days.
- **Swipe Up** *(or drag/click the bottom bar, or press `P` / `Shift+↑`)*: Open **Practice & Resources** — multi-preset desk timer (`Core 15m` / `Extra 20m` / `Check` / `Full Desk`), core & additional practice questions, readiness gate, repair drill, error log, transcripts, PDFs, and revised `.ics` calendars.
- **Swipe Down** *(or drag/click the top pill, or press `A` / `Shift+↓`)*: Generate a tailored, ready-to-copy **AI Practice Prompt** grounded in the day's objective, formulas, common error, and your live core/extra progress & error log.
- **Save for Offline Driving:** Cache a day, the next 7 days, or all 28 days of Kokoro-82M audio on Wi-Fi for dead-zone-free playback (with iOS Safari offline range seeking and lock-screen controls).

## Running locally
```bash
python3 serve.py
```
Open **http://127.0.0.1:8080/** (or `python3 serve.py --host 0.0.0.0` to access from your phone on the same Wi-Fi).
