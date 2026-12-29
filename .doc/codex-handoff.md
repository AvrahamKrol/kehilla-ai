# Kehilla AI — Codex Handoff

Read this file and the product, architecture, and glossary documents when resuming work. The project is `/Users/Avraham/PROGRAMMING/pet_projects/kehilla-ai`; do not confuse it with the separate `TaskFlow` project.

## Current state

The project has a small React, Vite, TypeScript, and Tailwind frontend with Home, Yahrzeit, and Contact routes. Russian is the default. Home and Yahrzeit support Hebrew with right-to-left layout; Contact remains Russian. Read `.doc/product.md` and `.doc/architecture.md` as the current product and implementation decisions; older uncertainties below have been resolved there.

The UI intentionally uses clear placeholders for the official community name and description, services, announcements, and contact details. Do not invent real community information. The Yahrzeit page reads the supplied static month and day notes from `src/data/hebrewCalendarDays.json`; Hebrew mode uses `descriptionHe` and marks entries flagged `descriptionHeNeedsReview`. These are calendar notes, not personal yahrzeit submissions. On entry, the Yahrzeit page opens and scrolls to the current Tiberias sunset-aware Hebrew date. The Home page uses the same date basis and shows the Israel parsha schedule with `@hebcal/core`, localized with `@hebcal/locales` and Hebrew support.

## Next work

- Review the visual prototype with the user and apply their feedback.
- Add approved community content when supplied.
- Keep the implementation small; add backend or editing features only after the product requirements call for them.
