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
- `node scripts/check-collage-data.mjs` checks the collage data. It currently fails: it expects at least 5 pieces hidden on phones, and there are 4.
- After the December 2026 package updates, only the lock file and `package.json` were changed. Nothing was installed, built, linted or run with the new versions.
