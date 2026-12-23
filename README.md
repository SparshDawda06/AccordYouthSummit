# Accord Youth Summit

Website for Accord Youth Summit, a Model United Nations conference. It is a single page built with Next.js, React and Tailwind CSS: a navigation bar, an animated collage (tap or click a piece to see its caption) and a registration section. Registration is not open yet; the button is disabled.

## Run it

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

Other commands: `npm run build`, `npm start` (serves a build) and `npm run lint`.

## Where things are

- `src/app/` - page, layout and global styles
- `src/components/` - navigation, registration section and collage
- `src/components/hero/collage-data.ts` - collage pieces, captions and positions
- `public/collage/` - collage images

## What is not tested

- There is no test script and no automated test of the page.
- `node scripts/check-collage-data.mjs` checks only the collage data, not the page. It passes.
- After the December 2026 package updates, the site was installed, linted and built, and compared with the old version in Chromium at phone, tablet and desktop sizes. Safari and Firefox were not tried.
