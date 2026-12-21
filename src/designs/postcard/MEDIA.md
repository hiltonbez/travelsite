# Postcard — media

Revamp of 21 Dec 2026: every photograph on the Postcard home deck and its sub-pages is an original. No Unsplash
photos, no `src/assets/*`, no `/images/studio/*` and no video are used any more. The old files in
`public/images/postcard/*.webp` are no longer referenced by this design; they are kept until Hilton decides
whether to delete them.

All files: original image generated for AiFundi with ElevenLabs (gpt-image-2.5), 21 Dec 2026. Candid
medium-format film look (Kodak Portra). WebP in `public/images/postcard/film/`.

| File | Size | Subject | Used for |
| --- | --- | --- | --- |
| `film/hero.webp` | 2000×1125 | Pale-blue scooter, faded pink wall, two fishermen mending yellow nets on a Sicilian quay | Hero postcard (front), Marzamemi on the rack, stamp on the hero card's back, contact sheet |
| `film/zanzibar.webp` | 2000×1125 | Silhouettes diving off a wooden jetty at sunset, a dhow on the horizon | Zanzibar on the rack, contact sheet, "Stay in touch" print |
| `film/rack.webp` | 2000×1500 | Wire rack of postcards outside a seaside kiosk | Live offers slide |
| `film/paternoster.webp` | 1500×2000 | Whitewashed West Coast fishermen's cottages, boats on the beach, a dog | Hero (card underneath), rack, featured holiday, contact sheet; sub-page photo |
| `film/azores.webp` | 1500×2000 | São Miguel crater lake in mist, hydrangeas along a lane, cows | Rack, featured holiday, contact sheet; sub-page photo |
| `film/mozambique.webp` | 1500×2000 | Dhow with a patched sail on clear water, Bazaruto at sunset | Rack, featured holiday, postcard front, contact sheet; sub-page photo |
| `film/hydra.webp` | 1500×2000 | Man and donkeys on whitewashed steps above Hydra harbour | Rack, letter, postcard front, contact sheet; sub-page photo |
| `film/lofoten.webp` | 1500×2000 | Red cabins and drying racks on a snowy winter fjord | Rack, letter, postcard front, contact sheet |
| `film/tidalpool.webp` | 1500×2000 | Swimmer in a red cap in a False Bay tidal pool, Kalk Bay | Kalk Bay on the rack, letter, contact sheet |

Sub-pages (`src/site-kit/looks.ts`, `postcard.photos`): `film/hydra`, `film/azores`, `film/paternoster`,
`film/mozambique`.

Destinations grid on the sub-pages (`placePhotos` in `src/site-kit/looks.ts`), 1024×768, made the same way on
21 Dec 2026:

| File | Subject |
| --- | --- |
| `film/mauritius.webp` | Wooden pirogue on a Mauritian lagoon beach, Le Morne in the haze |
| `film/zanzibar.webp` | (the home deck's Zanzibar print) |
| `film/vicfalls.webp` | Two walkers in yellow ponchos on the spray path at Victoria Falls |
| `film/kruger.webp` | Enamel coffee pot on a safari vehicle bonnet at dawn, impala beyond |
| `film/capetown.webp` | Lunch at a long table outside a Cape Dutch farmhouse in the Winelands |
| `film/greek.webp` | Whitewashed chapel with a blue door and a sleeping cat on a Greek island |
