# Validation and known limits

## Completed checks
- 28 consecutive day folders, December 14, 2026 through January 10, 2027.
- 61 unique practice questions, with separate worked solutions and hints.
- All 61 answers reviewed: 59 supported by symbolic, numerical, transform, or polynomial checks; two conceptual items reviewed directly.
- Day and progress JSON validated against the included schemas; day records match the combined course file.
- 84 MP3 files inspected for valid duration metadata. Each full commute recording is 1,800 seconds before MP3 encoder padding (approximately 0.072 seconds).
- 56 calendar events with unique IDs, 30/15-minute durations, America/Chicago time-zone data, CRLF line endings, folded lines, and display reminders.
- Calendar rescheduling tool exercised with alternative times.
- Study guide (34 pages) and worked solutions (14 pages) rendered and visually reviewed; no overfull LaTeX layout warnings.
- Viewer UI exercised in Chromium using the same HTML, CSS, JavaScript, and course data loaded inline: all 28 days, MathML, required-skill checkpoint logic, in-session progress, progress import, timer, and mobile layout.

## Limits
The testing environment blocked direct file and localhost browser navigation. Native local-file storage persistence and end-to-end audio playback inside the viewer were therefore not verified on a real device. Browser and mobile file-manager behavior varies. The MP3s and PDFs are independent files and can be used without the viewer. The recordings are synthetic speech, not human narration; duration checks do not constitute an auditory review of every minute.

The viewer is a local starter, not a deployed service. There is no cloud sync, account system, symbolic auto-grading, push-notification service, or guaranteed background audio behavior. Calendar alerts must be checked after import; no live calendar was changed. Local file paths in events are not public URLs.
