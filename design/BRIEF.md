# BGMail homepage: design brief

BGMail is a fast, simple, elegant desktop e-mail client for macOS, Windows and Linux. It is a native
app written in Rust on GPUI (the GPU UI framework from the Zed editor); no Electron, no web runtime.
Source: https://github.com/belizariogr/bgmail. Latest release: v0.5.0.

The homepage has one job: a visitor understands what BGMail is and downloads it for their system.

## Deliverable

`design/mock/index.html` + `design/mock/style.css` (and `design/mock/script.js` only if needed): a
static, dependency-free mock of the complete homepage, in English. It will be ported to Astro by
another developer, so use clean semantic HTML, CSS custom properties for every color/size, one
`<section>` per block, and no build step or CSS framework. Webfonts: at most two families, via
Google Fonts in the mock (they will be self-hosted later).

## Content (all true; do not invent features, numbers, benchmarks, testimonials or user counts)

1. Header: icon + name, links (Features, Download, GitHub), language switch EN / PT-BR.
2. Hero: what it is, one primary download button that changes with the visitor's system, a discreet
   "other platforms" link, the app's screenshot as the star.
3. Features. Pick and group the strongest, don't list all:
   - Native and quick to start; small download (11 to 18 MB)
   - All accounts in one inbox; Gmail, iCloud, Yahoo, Fastmail, or any IMAP/SMTP server
   - Remote images and tracking pixels blocked until you allow them; message HTML sanitized;
     passwords in the system keychain; no BGMail server between you and your provider
   - Instant local search over every synced message (accent-insensitive)
   - Command palette (Ctrl/Cmd+Shift+P) and keyboard navigation
   - Rich composer with formatting, images, signatures; HTML mail rendered natively
   - Verified brand logos (BIMI); light and dark themes; English and Brazilian Portuguese
   - New mail notifications; updates itself
4. Download: one block per platform, detected one highlighted.
   - macOS: .dmg Apple silicon, .dmg Intel (signed and notarized)
   - Windows x64: installer .exe, .msi
   - Linux x86_64: the command `curl -fL https://github.com/belizariogr/bgmail/releases/latest/download/install.sh | sh`
     with a copy button; .deb, .rpm, Arch .pkg.tar.zst, .AppImage, .tar.gz
   States to design: macOS / Windows / Linux detected, and phone or unknown (no detection: the hero
   button reads "Download" and leads to the download section). Show them with
   `<html data-os="macos|windows|linux|unknown">`, so each can be checked by editing the attribute.
5. Open source: short, links to GitHub.
6. Footer.

## Look

- App palette: icon gradient #4FA8FF to #0A47BA; accent #0078D4; dark UI #1F1F1F / #181818,
  light UI #FFFFFF / #F8F8F8. Light and dark, following `prefers-color-scheme`.
- Beautiful, elegant and simple. Generous space, precise alignment, confident typography. It should
  feel designed for this product; avoid the generic template look (purple gradients, glass cards,
  a grid of identical icon cards, emoji, eyebrow label over every heading, fake stats).
- Copy: plain and concrete; sentence case; no hype, no exclamation marks.
- Screenshots: `design/mock/img/app-{en,pt}-{dark,light}.png` (2560x1600). They are PROVISIONAL Linux
  captures; the final ones are real macOS windows, with traffic lights, rounded corners and shadow,
  at a 16:10 ratio on a transparent background. So don't draw any window frame around them.
- Responsive from 360 to 1920 px, no horizontal scroll. WCAG AA contrast, visible focus, keyboard
  usable, `prefers-reduced-motion` respected.
