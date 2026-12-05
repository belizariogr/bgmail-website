# AGENTS.md: BGMail website

- Astro, static output, no UI framework and no CSS framework. The only server code is
  `functions/` (Cloudflare Pages) and `src/lib/server.ts`. `/` answers with the visitor's language itself:
  never a redirect or a page in between.
- The language is a state of the page: one address, changed in place (`src/scripts/language.ts`) from the
  built pages in `/lang/<code>/`, which nobody links to. The choice is kept in `localStorage` and in a cookie,
  with which the server sends the next visit in it. The languages share their markup, or the change loses
  its elements.
- Every user-facing text is in `src/i18n/`, in every language of `src/lib/locales.ts` (the 404 page is in
  English): a change to one is a change to all. The app speaks the same twelve languages.
- The page is for people who aren't programmers: no technical word (Rust, GPUI, HTML, BIMI, IMAP, x64,
  notarized, build commands...), only what the app does for them. It always says what BGMail is: a pure, native
  and simple e-mail client that doesn't set out to be anything else. Only the Linux card has a command.
- Each block says one thing a person would care about, and its picture shows that same thing: no feature lists,
  nothing any mail program does. What doesn't work yet and would mislead is said.
- The help (`#help`) says how to add each kind of account as the app does it today: first the service, picked
  from the app's list (Google, Microsoft, iCloud Mail, Yahoo Mail, Other account), then Gmail and Outlook in two
  cards (one button, the browser, done) and every other service below. Its buttons have the app's own words in
  the page's language (`crates/bgmail/src/locale/`), written `[between brackets]` in `src/i18n/` and shown by
  `src/components/Step.astro` as what to click; each step has as many as in English (`tests/locales.test.ts`).
  Its services follow `crates/protocols/src/presets.rs`, and each links to the service's own page. There IMAP,
  SMTP and the like are allowed: they are what people read in those services.
- `/privacy` and `/terms` (`src/pages/`, `src/components/Legal.astro`) are in English and Brazilian Portuguese in one
  page each. They are the addresses given to Google for its sign-in: don't move them, and keep the footer's links.
  When the app connects to something new or keeps new data, update the privacy policy and its date, in both.
- `public/.well-known/microsoft-identity-association.json` proves to Microsoft that the domain is the app's: keep it
  at that address, answered as JSON and without a redirect.
- Light and dark follow the system until the visitor picks one (`src/lib/theme.ts`, `data-theme`, `localStorage`).
  Colors that differ are `light-dark(...)` tokens, and dark pictures a `<source>` with `darkMedia`: never a
  `prefers-color-scheme` query of their own, which the choice can't change.
- Arabic runs right to left: use logical CSS properties (`inline-start`), and `dir="ltr"` on commands,
  shortcuts and file extensions.
- Only state what the app does today: check its repository (`TODO.md`) before adding a feature.
- Release file names live only in `src/lib/releases.ts`; pages link through `downloadPath`. No link may end
  in a missing page: check them all on the published site after changing one.
- `design/` keeps the original brief and mock, as reference; it isn't published.
- Screenshots are real macOS windows of BGMail with fictional mail, never a real mailbox. They live in
  `src/assets/screenshots/` as `<app|compose>-<en|pt>-<light|dark>.png`, go on the page through
  `src/components/Screenshot.astro`, and get no drawn frame. A part of one is a `.crop` (`--x --y --w --h`
  on a 1830-wide window).
- The look: an open page, with the real window over a soft glow, full-width bands cut in an envelope's V
  (`.band`), the navy one for privacy, and the blue gradient only on the opening's and the accounts' titles
  (the part between `*asterisks*` in `src/i18n/`) and on the four verbs. No big icon in the page's body.
  The header is glass (`--color-header` over a blur), and in it GitHub is only its mark, last, after the light or
  dark button. Text keeps WCAG AA in both themes, the header's over every part of the page too. Motion is CSS only
  and off with `prefers-reduced-motion`.
- `public/og.png` (1200×630) repeats the opening: redo it when the opening or the screenshot changes.
- `.temp/` holds working files (ignored by git).
- Run `npm test`, `npm run check` and `npm run build` before committing. A push to `main` publishes.
