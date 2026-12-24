# Pictures for the Aiko's Quest menu

Everything in `images/quest` is photographed from the game's own models. To make them again (needs `npm i three@0.170 esbuild playwright`, Chrome, and the site served at 127.0.0.1:8123):

1. `esbuild studio.js --bundle --format=iife --outfile=studio.bundle.js`, then `node people.mjs` for characters and weapons.
2. `node scenes.mjs` for backgrounds, places and bosses.
3. `node wear.mjs` for the outfits in the shop.
4. Save the results as WebP in `images/quest`, then run `scripts/build_world3d.sh` and `scripts/bust_cache.py`.

People stand with the game's own walking code (`stride.js`), so heels, grip and cloth look the same as in play.
