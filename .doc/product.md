# Kehilla AI — Product Brief

## Purpose

Create a clear, welcoming website for a small Haredi Jewish community from Ukraine that recently moved to Tiberias. The first version should explain the community's basic services and give members one place to find community news and events.

## Audience

- Community members looking for dates, announcements, or service information.
- People who are new to the community and want to understand what it offers.

## First version

The first version is a reviewable frontend prototype with three pages:

### Home

- Brief introduction to the community, using a placeholder until the official name and approved description are provided.
- A concise overview of services, populated only with confirmed information.
- A news and events area. Use visibly marked sample placeholders until real items and dates are supplied.
- Show the current Jewish date for Tiberias and the upcoming Shabbat parsha in the hero, localized with the selected Home page language. Advance the date at local sunset.
- Place the calendar summary at the upper right in Russian and upper left in Hebrew.
- Clear links to the Yahrzeit and Contact pages.

### Yahrzeit (memorial dates)

- Present a list of dates organized by Jewish month.
- Make the Jewish month grouping easy to scan and navigate.
- Use the supplied static month and day notes. Do not treat them as personal yahrzeit submissions or calculate calendar conversions.
- On entry, open the current Tiberias sunset-aware Hebrew month, highlight today's day, and scroll it into view.
- Initial scope is a list. Personal submissions, reminders, search, date conversion, and calendar export are not included unless agreed later.

### Contact

- Show confirmed contact methods and any approved location or visit information.
- Until supplied, show clear placeholders rather than fictional contact details or addresses.

## Language and direction

- Russian is the default interface language.
- The Home and Yahrzeit pages have Hebrew versions with a language toggle and right-to-left layout.
- Contact remains Russian for now. The language toggle is available on Home and Yahrzeit.
- Ukrainian is not included in the first version unless requested.

## Design direction

Use a calm, warm, respectful visual style suitable for a community site. Prioritize readable Russian typography, clear navigation, accessible contrast, and comfortable mobile layouts. Avoid unapproved religious symbols, photography, or claims about the community.

## Success criteria for the prototype

- A visitor can understand the site's purpose and find the three pages.
- The Yahrzeit page visibly groups dates by Jewish month.
- Unknown community details are unmistakably placeholders.
- The pages work at phone and desktop widths and share consistent navigation and styling.

## Open content decisions

These are needed before replacing placeholders with real content:

- Official community name and the wording of its introduction.
- Which services should be listed and the approved descriptions/schedules.
- Approved news and event items, dates, and who maintains them.
- Yahrzeit entry format (for example, name plus Hebrew date), data source, and whether the list is public.
- Contact details and any approved location information.
- Whether Russian remains the only language after the prototype.
