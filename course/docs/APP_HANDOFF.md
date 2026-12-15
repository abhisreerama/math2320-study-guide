# App handoff - version 3

## Entry points

`course.json` aggregates the course. `manifest.json` indexes all days. Each `days/Day_XX/day.json` is self-contained lesson data. `app_data.js` embeds the course and a pre-rendered MathML map so the viewer does not need to fetch JSON from file URLs or download a math library.

## Practice and progress

`practice` contains both groups. `group` is `core` or `additional`. Existing P IDs are unchanged; new IDs use X, e.g. `D01-X01`. Use `core_problem_ids` and `gate.assessed_problem_ids` for checkpoint scoring. Do not let additional correct answers compensate for missed core questions. Keep independence, repaired answers, completion, and errors separate. Earlier progress exports can be imported by matching IDs; new X items start unattempted.

## Narration

`audio_segments.json` has `tracks.full_session`, `tracks.teaching`, and `tracks.recall`, each an ordered array. Speech entries contain `type: speech`, `role`, and `text`. Pause entries contain `type: pause`, `seconds: 15`. There are no absolute timestamps. Do not synthesize a pause instruction or repeat a component. The full track equals teaching followed by recall. All durations in the package are estimates, and `duration_seconds` is null until real audio is generated. Audio files are intentionally absent.

Generate `audio/00_commute.mp3`, or the two component files, per day. After generation, populate measured durations in both course and per-day data, then rebuild the embedded app data as needed. Use completed audio duration to revise the day's desk allocation while keeping 45 minutes total. Do not retain the old 1800-second assumption or old `00_commute_30min.mp3` name.

## Timing

Listening estimates use 130 words/minute plus 30 seconds of thinking time. The calendar rounds the estimate upward to a whole minute and assigns the remainder of 45 minutes to desk work. Desk work consists of 15 minutes core, 20 minutes added practice, and the remaining checking/repair time. Stop at the cap; unfinished problems are a bank for later, not mandatory overtime.

## Calendar

Run `python tools/reschedule_calendar.py --help`. It reads revised timing from `course.json`. The original dates are retained by default. A real deployed base URL can be supplied; relative paths alone are not hosted links. Import one master calendar, not both the master and its per-day copies.

## Validation

Run `python tools/validate_package.py` with the Python standard library. It checks daily counts, IDs, timing totals, transcript/segment equality, 15-second pauses, no duplicate speech paragraphs within a lesson, calendar event counts, and missing local assets. Expected MP3 paths are allowed to be absent because the user generates them. Mathematical check results for the new set are in `VALIDATION_NOTES.md`.
