# BGMail website

Homepage of [BGMail](https://github.com/belizariogr/bgmail), built with [Astro](https://astro.build)
and served by Cloudflare Pages, with one function. Each of its 12 languages has an
address (`/en/`, `/pt-br/`, `/ja/`…), and `/` is the page in the visitor's one.

This repository lives in the `website/` folder of the app's checkout, which ignores it:

```bash
cd bgmail && git clone git@github.com:belizariogr/bgmail-website.git website
```

## Commands

```bash
npm install
npm run dev       # pages only, with live reload (no /download or /api)
npm run preview   # build and run the whole site as Cloudflare does
npm test          # platform and language detection, release files, function
npm run check     # types
```

Stop `npm run preview` before building again: the running server loses the replaced `dist/` and answers 404.

## Downloads

Buttons link to `/download/<target>` (`macos-arm64`, `windows-exe`, `linux-deb`…). The function finds the
latest release on GitHub and redirects to its file, so a new release of the app needs no change or
deploy here; it shows within 5 minutes. If GitHub or the file doesn't answer, the visitor goes to the
release page. The file names are in `src/lib/releases.ts` and follow the app's `release.yml`.

## Languages

`/` answers with the page itself, without a redirect. Its language is, in order: the language chosen in the menu (cookie `lang`), the main language of
the visitor's country (Cloudflare's `request.cf.country`; the browser picks where there are several), the
browser's, English. The rules and the countries are in `src/lib/locales.ts`, the texts in `src/i18n/`. To
add a language: its entry in `LOCALES`, its countries, and its file in `src/i18n/`, listed in `index.ts`.

## Publishing (once)

1. Cloudflare dashboard ▸ Workers & Pages ▸ Create ▸ **Pages** ▸ import this repository.
2. Build command `npm test && npm run build`, build output directory `dist`, production branch `main`.
   Pages finds `functions/` by itself; `public/_routes.json` says which addresses run it, and
   `public/_redirects` still leads a download to the release page if it fails.
3. With a domain of its own: Custom domains ▸ Set up a domain, and Settings ▸ Variables ▸ `SITE_URL` =
   `https://<domain>`, for the canonical, language and social preview addresses. Then build again.

From then on, every push to `main` is tested, built and published.
