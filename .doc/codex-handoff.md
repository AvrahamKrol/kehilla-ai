# Kehilla AI — Codex Handoff

Read this file and the product, architecture, and glossary documents when resuming work. The project is `/Users/Avraham/PROGRAMMING/pet_projects/kehilla-ai`; do not confuse it with the separate `TaskFlow` project.

## Current state

The project has a small React, Vite, TypeScript, and Tailwind frontend with Home, Yahrzeit, Services, and Contact routes. Russian is the default. Home, Yahrzeit, and Services support Hebrew with right-to-left layout; Contact remains Russian. Read `.doc/product.md` and `.doc/architecture.md` as the current product and implementation decisions; older uncertainties below have been resolved there.

The Services page lists the ten service names supplied by the user in Russian and Hebrew, with an image card and a detail route per service. Service descriptions are localized in `src/data/services.ts`. Detail pages contain a shared request form scaffold with name, phone, city, and additional information; request delivery is not enabled until a destination is confirmed. Pricing and service availability details are still pending. The UI uses clear placeholders for the official community name and description, announcements, and contact details. Do not invent real community information. The Yahrzeit page reads the supplied static month and day notes from `src/data/hebrewCalendarDays.json`; Hebrew mode uses `descriptionHe` and marks entries flagged `descriptionHeNeedsReview`. These are calendar notes, not personal yahrzeit submissions. On entry, the Yahrzeit page opens and scrolls to the current Tiberias sunset-aware Hebrew date. Hebrew mode displays Hebrew letter numerals for dates. Its sticky month bar hides on mobile while scrolling down and returns while scrolling up; the Today button stays fixed at bottom left on mobile and sits opposite the month links on desktop. The Home page uses the same date basis and shows the Israel parsha schedule with `@hebcal/core`, localized with `@hebcal/locales` and Hebrew support.

## Next work

- Review the visual prototype with the user and apply their feedback.
- Add approved community content when supplied.
- Keep the implementation small; add backend or editing features only after the product requirements call for them.
