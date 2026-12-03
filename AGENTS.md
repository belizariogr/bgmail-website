# AGENTS.md: BGMail website

- Astro, static output, no UI framework and no CSS framework. The only server code is `src/worker/`.
- Every user-facing text is in `src/i18n/`, in every language of `src/lib/locales.ts` (the 404 page is in
  English): a change to one is a change to all. The app itself is only in English and Brazilian Portuguese,
  and the pages say so.
- Arabic runs right to left: use logical CSS properties (`inline-start`), and `dir="ltr"` on commands,
  shortcuts and file extensions.
- Only state what the app does today: check its repository (`TODO.md`) before adding a feature.
- Release file names live only in `src/lib/releases.ts`; pages link through `downloadPath`.
- `design/` keeps the original brief and mock, as reference; it isn't published.
- Screenshots are real macOS windows of BGMail with fictional mail, never a real mailbox.
- Run `npm test`, `npm run check` and `npm run build` before committing. A push to `main` publishes.
