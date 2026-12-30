# Kehilla AI — Architecture

## Goals

- Build the first reviewable website prototype in this folder.
- Use React and Tailwind CSS as requested.
- Keep the first version small: Home, Yahrzeit, Services, and Contact.
- Keep content separate from page layout so approved community details can be added without rewriting the UI.
- Avoid a backend until the community confirms that members need to submit or manage data online.

## Proposed stack

- React for the interface.
- Vite for local development and production builds.
- TypeScript for component and content types.
- Tailwind CSS for responsive styling.
- React Router for the three page routes.
- `@hebcal/core` for Hebrew date and Israel parsha calculations; `@hebcal/locales` for Russian translations.
- Static local data for the prototype; no database, authentication, or server API in the first version.

This stack keeps setup light while leaving a straightforward path to add a backend if the Yahrzeit list or news needs member/admin editing later.

## Proposed project tree

The folder organization below uses the referenced Fiverr React project as a model: pages live in `src/pages`, reusable UI in `src/cmps`, and data access in `src/services`. The example project also has hooks, helpers, and a store; this prototype only adds those areas if the feature set needs them.

```text
kehilla-ai/
├── .doc/
│   ├── architecture.md
│   ├── codex-handoff.md
│   ├── glossary.md
│   └── product.md
├── public/
│   └── (static assets, if needed)
├── src/
│   ├── cmps/
│   │   ├── AppHeader.tsx
│   │   ├── AppFooter.tsx
│   │   └── (shared UI components)
│   ├── data/
│   │   ├── yahrzeit.ts
│   │   ├── services.ts
│   │   └── announcements.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   ├── YahrzeitPage.tsx
│   │   └── ContactPage.tsx
│   ├── services/
│   │   └── (data access, if needed later)
│   ├── assets/
│   │   └── styles/
│   │       ├── basics/
│   │       │   ├── base.css
│   │       │   ├── helpers.css
│   │       │   └── layout.css
│   │       ├── cmps/
│   │       │   ├── AppFooter.css
│   │       │   └── AppHeader.css
│   │       ├── pages/
│   │       │   ├── ContactPage.css
│   │       │   ├── HomePage.css
│   │       │   └── InnerPages.css
│   │       ├── setup/
│   │       │   ├── typography.css
│   │       │   └── var.css
│   │       └── main.css
│   ├── RootCmp.tsx
│   └── index.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

This is a proposal, not an implementation. `data/` holds typed prototype content and explicit empty states/placeholders. Keep the project simple: add service modules or state management only when the app needs them.

## Routes

- `/` — Home.
- `/yahrzeit` — Yahrzeit list grouped by Jewish month.
- `/services` — Community service list in Russian and Hebrew.
- `/services/:serviceId` — Service details and the shared service request form.
- `/contact` — Contact details and approved location information.

## Content model direction

- Yahrzeit records should be grouped or sortable by a Jewish month and carry the approved date representation. Do not calculate or convert dates until the community confirms the calendar convention and source.
- Services, announcements, and contact methods should be typed local data for the prototype.
- Render the Home page calendar summary with `@hebcal/core`; calculate the current date using Tiberias local sunset, use the Israel parsha schedule, and render with the active Russian or Hebrew locale.
- Missing values should be represented by an empty state or a visible placeholder, never fabricated content.

## Accessibility and responsive behavior

- Use semantic landmarks, keyboard-accessible navigation, clear focus indicators, and sufficient contrast.
- Design for narrow phone widths first, then expand for desktop.
- Use Russian (`ru`) and left-to-right direction by default. Home, Yahrzeit, and Services can switch to Hebrew (`he`) and right-to-left; Contact remains Russian.

## Deferred decisions

- Whether public users can submit Yahrzeit entries, and who approves or edits them.
- Whether entries should show Gregorian dates, Hebrew dates, or both.
- Whether a backend, authentication, admin interface, reminders, or calendar integration is needed.
- Hosting and deployment target.
