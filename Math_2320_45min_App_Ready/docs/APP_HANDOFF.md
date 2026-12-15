# App handoff

## Data entry points
Read `manifest.json` for the day index. Read `course.json` for a complete in-memory course or fetch a single `days/Day_NN/day.json` when needed. All paths are relative to the PACKAGE ROOT, including paths inside a day JSON file. Resolve them against your deployed asset root, not the individual day folder. IDs are stable (`day-01`, `D01-P01`) even when dates change.

Each day includes its date, objective, stage, 30/15-minute budget, prerequisite day IDs, textbook orientation, core explanation, formulas (LaTeX), worked example, oral checks with answers, spaced-retrieval source days, teach-back prompts, practice questions, hints, worked solutions, repair route, readiness gate, three audio assets, source IDs, and content paths.

Audio `duration_seconds` describes the decoded content duration; MP3 encoder delay/padding may make a player show a fraction of a second extra. The full session has chapters at 0, 720, and 1320 seconds. `audio_segments.json` marks speech and reflection pauses. `spoken_seconds_full` and `reflection_seconds_full` make the pacing inspectable. Short versions are alternatives, not additional mandatory work on top of the 30-minute block.

## Daily user flow
1. Open the selected day, see one objective and its date.
2. Queue an audio option while stationary. Use the full session for automatic pacing or the short tracks within the written 30-minute routine.
3. At the desk, start the 15-minute timer and attempt questions before revealing hints or solutions.
4. Mark each item `independent`, `repaired`, or `not_yet`. `unattempted` is the default.
5. Record the first wrong step and correction. Mark commute, desk attempt, and checking separately.
6. Show the readiness gate and targeted repair. Let the learner navigate manually; do not silently skip unresolved prerequisites or extend the day's duration.

A day is completed when its three process checkboxes are true. This is NOT the same as mastery. A gate passes only when the independent count meets `independent_required` AND every `required_problem_ids` item is marked independent. Some preview days can be swapped for repair. The supplied viewer displays gate results but does not automatically rebuild the dated plan.

## Supplied starter viewer
`START_HERE.html`, `styles.css`, `app.js`, and `app_data.js` provide a local static prototype. It supports day navigation, audio choices, native MathML, hidden hints/solutions, a 15-minute timer, per-item self-assessment, process checkboxes, an error note, and JSON progress export/import.

No external JavaScript libraries or font files are required. The math HTML is precompiled from the LaTeX content, while canonical lesson fields keep the original LaTeX for a future renderer. The prototype has no backend, accounts, cloud sync, server notifications, automatic algebra grading, or service-worker installation. It is not a hosted app. Local-file behavior varies on phones.

`app_data.js` duplicates canonical content to avoid local-file fetch restrictions. For a production app, load the canonical JSON and choose a proper math renderer or retain the precompiled MathML. Do not fetch this generated JS as untrusted user input. Solutions are present in the content files, so UI hiding is a study aid, not answer security.

## Progress contract
See `shared/progress.template.json` and `schemas/progress.schema.json`. Store progress separately from course definitions. Include course ID and schema version. Persist per-day process booleans, a map from problem ID to result status, and an error note. A real app can add dates, time spent, and review scheduling without changing the content IDs.

The local viewer saves to browser localStorage when available. Export/import handles device transfer. Import validates known course/day/problem IDs and result states and treats notes as text. It is not an authentication or backup service. Export before clearing browser storage.

## Calendar integration
The master ICS contains 56 dated events with America/Chicago time, UTC offsets defined in VTIMEZONE, and encoded 10-minute reminders. Each day also supplies a two-event ICS and readable `calendar.txt`. These are alternative imports, not cumulative imports.

Run `python tools/reschedule_calendar.py --commute-start 07:00 --desk-start 07:30 --output my_schedule.ics` to change placeholder times. Add `--start-date YYYY-MM-DD` to move the entire sequence. This utility changes the CALENDAR OUTPUT ONLY; it does not rewrite the canonical plan dates or JSON. A future app should update all affected date fields consistently when rescheduling.

After hosting the package, add `--base-url https://YOUR-ACTUAL-HOST/path` to attach real lesson-page URLs. Do not invent a hosted link before deployment. Local relative paths are deliberately descriptive text, not claimed to be calendar-compatible download links.

UIDs are stable within version 2 but differ from the earlier plan's IDs. Import behavior varies; remove the prior dedicated study calendar before replacing it. Never import both master and per-day files. No live calendar writes were performed.

## Content priorities and boundaries
The diagnostic was 5/8, with attempted answers correct. Early emphasis is chain rule, substitution, and verifying solutions. Retain coverage of untested skills rather than assuming they are mastered. Core gates at Days 7, 15, and 28 are planning criteria, not validated placement tests or grade predictions.

The course description includes Picard, series, boundary values, transforms, and numerical methods. Those are represented, but exact equations, Bernoulli substitutions, systems, full Runge-Kutta calculations, singular-point series, and other later topics are not claimed as mastered. Instructor requirements supersede this bridge.

## Validation and local development
Run `python tools/validate_package.py` from the extracted package; add `--content-only` only when audio assets were intentionally omitted. See `VALIDATION_NOTES.md` for exact tests and limits.

For development, a local static server may be used when your browser restricts `file://` assets: from the package root, run `python -m http.server 8000 --bind 127.0.0.1`, then open `http://127.0.0.1:8000/START_HERE.html`. This serves on your own machine only, not a public hosting service. Stop it with Ctrl+C. Do not expose private progress backups on a public server.

All 28 full commute sessions are indexed in `Commute_Playlist.m3u`. Audio paths, day IDs, and question IDs are stable across the full and content-only archives.
