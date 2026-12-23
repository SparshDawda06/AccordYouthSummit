import { readFileSync } from "node:fs";

const src = readFileSync(
  new URL("../src/components/hero/collage-data.ts", import.meta.url),
  "utf8",
);

const ids = [...src.matchAll(/^\s+id:\s*"([^"]+)"/gm)].map((m) => m[1]);
const unique = new Set(ids);
if (unique.size !== ids.length) {
  console.error("duplicate collage ids", ids);
  process.exit(1);
}
if (ids.length < 20) {
  console.error("expected ≥20 pieces (all Downloads cutouts), got", ids.length);
  process.exit(1);
}

const assetKeys = [...src.matchAll(/"([^"]+\.png)":/g)].map((m) => m[1]);
if (assetKeys.length < 20) {
  console.error("ASSET_MAP too small", assetKeys.length);
  process.exit(1);
}

const layouts = [
  ...src.matchAll(
    /\{ x: (-?[\d.]+), y: (-?[\d.]+), w: ([\d.]+), rotate: (-?[\d.]+)/g,
  ),
];
for (const m of layouts) {
  const x = Number(m[1]);
  const y = Number(m[2]);
  const w = Number(m[3]);
  if (y < -5 || y > 105 || w < 3 || w > 55) {
    console.error("layout out of bounds", { x, y, w });
    process.exit(1);
  }
}

const mobileHidden = (src.match(/mobile: \{[^}]*hidden: true/g) || []).length;
const desktopHidden = (src.match(/desktop: \{[^}]*hidden: true/g) || []).length;
// 58c7b7b shows more stickers on phones and keeps 4 hidden
if (mobileHidden < 4) {
  console.error("expected mobile-hidden secondaries, got", mobileHidden);
  process.exit(1);
}

console.log(
  `ok: ${ids.length} pieces, ${layouts.length} layouts, desktop-hidden ${desktopHidden}, mobile-hidden ${mobileHidden}, ${assetKeys.length} assets`,
);
