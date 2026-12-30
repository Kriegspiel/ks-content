# Vanishing achievement artwork

Each achievement has a stable ID and one transparent 768 by 768 WebP illustration. The seven original painted designs live in `artwork/`. Editable vectors for the remaining illustrations live in `sources/`. The colour in `manifest.json` identifies the category palette. The app uses the 160 pixel files in `thumbnails/` for small badges.

## Render a badge

Run `npm ci` at the repository root and change to `binary/achievements`. These commands work offline after installation.

```sh
node tools/export.mjs knightfall 100 /tmp/knightfall.png 768
node tools/preview.mjs /tmp/levels.png knightfall
node tools/preview.mjs /tmp/contact-sheet.png
node tools/validate.mjs
```

Browser code imports `badge` from `render.mjs` and passes the parsed manifest, stable achievement ID, positive integer level and desired pixel width. In a 1000 by 1000 SVG, put `art` at (38.75, 38.75) with width and height 922.5. Draw `overlay` over the whole viewport when present. Apply `transform` to the group of numeral paths. Each path takes `d` and a horizontal translation of `x`. Use a rounded 14-unit stroke in `#fff1d5` with no fill. Give interactive controls a text alternative with the achievement name and level. See `tools/shared.mjs` for standalone composition.

Checker fields grow at levels 5, 10, 25 and 50. Level 100 earns white laurels. Bronze, silver and gold frames and laurels start at 250, 500 and 1,000 respectively. Each level keeps its own number. The client supplies interaction, animation and opponent fading. The backend determines earning and rarity.

## Maintain the library

Add the ID and category-relative filename to the manifest. Provide a square SVG in `sources/<category>/<id>.svg` or a transparent WebP master in `artwork/<category>/<id>.webp`. Leave the lower centre clear for numerals. Run `node tools/thumbnails.mjs`, then inspect both previews. Commit generated artwork and thumbnails with the sources. Update the expected catalogue size when adding new badges.

Run `npm run validate:achievements` from the repository root. To check ID parity with a sibling backend checkout, set `KS_BADGE_CATALOGUE=../ks-backend/src/app/achievements/catalogue.json`. Only the renderer, manifest, illustration files, thumbnails and overlays are intended for browser use.
