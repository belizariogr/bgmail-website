# BGMail website

Homepage of [BGMail](https://github.com/belizariogr/bgmail), built with [Astro](https://astro.build)
and served by a Cloudflare Worker with static assets. English at `/`, Brazilian Portuguese at `/pt-br/`.

This repository lives in the `website/` folder of the app's checkout, which ignores it:

```bash
cd bgmail && git clone git@github.com:belizariogr/bgmail-website.git website
```

## Commands

```bash
npm install
npm run dev       # pages only, with live reload (no /download or /api)
npm run preview   # build and run the whole site in the Workers runtime
npm test          # platform detection, release files, Worker
npm run check     # types
```

## Downloads

Buttons link to `/download/<target>` (`macos-arm64`, `windows-exe`, `linux-deb`…). The Worker finds the
latest release on GitHub and redirects to its file, so a new release of the app needs no change or
deploy here; it shows within 5 minutes. If GitHub or the file doesn't answer, the visitor goes to the
release page. The file names are in `src/lib/releases.ts` and follow the app's `release.yml`.

## Publishing (once)

1. Cloudflare dashboard ▸ Workers & Pages ▸ Create ▸ import this repository. The Worker's name must be
   `bgmail-website`, as in `wrangler.jsonc`.
2. Build command `npm test && npm run build`, deploy command `npx wrangler deploy`, production branch `main`.
3. The Worker ▸ Settings ▸ Domains & Routes ▸ Add ▸ Custom domain: the site's domain.
4. Settings ▸ Build ▸ Variables: `SITE_URL` = `https://<domain>`, for the canonical, language and
   social preview addresses, then run the build again.

From then on, every push to `main` is tested, built and published.
