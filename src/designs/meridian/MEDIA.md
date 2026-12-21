# Meridian — media

Every picture in this design is an original illustration in a mid-century railway / travel-poster style (gouache
and screenprint look, deep teal, mustard, coral, cream and charcoal). Original image generated for AiFundi with
ElevenLabs (gpt-image-2.5), 21 Dec 2026. They are stored in `public/images/meridian/poster/` as WebP; none of
them is a photograph or a stock image, and none is hotlinked.

The home deck shows them as numbered, framed prints ("Nº 01" … "Nº 17"). The sub-pages (destinations, about,
quote, contact) use `poster/kyoto`, `poster/rome`, `poster/lisbon` and `poster/rockies` (see `src/site-kit/looks.ts`).

| File | Size (px) | Used for | Subject |
| --- | --- | --- | --- |
| `poster/hero.webp` | 1280×720 | Hero poster Nº 01; journal story (Switzerland); planner idea "rail" | An evening train crossing a stone viaduct above an alpine valley and lake |
| `poster/kyoto.webp` | 768×1024 | Seasons (autumn); destinations sub-page | Stone temple steps under red and gold maples, a figure with a red umbrella |
| `poster/rome.webp` | 768×1024 | Seasons (spring); about sub-page | Terrace café table above Rome's domes at sunset |
| `poster/lisbon.webp` | 768×1024 | Seasons (spring); quote sub-page | A yellow tram on a steep cobbled street, the river and bridge beyond |
| `poster/greek.webp` | 768×1024 | Seasons (spring); journal story (Greece) | Whitewashed lane and blue-dome chapel with bougainvillea above the sea |
| `poster/rockies.webp` | 768×1024 | Seasons (summer); contact sub-page | Two people in a red canoe on a glacier lake under snowy peaks |
| `poster/liguria.webp` | 768×1024 | Seasons (summer); journal story (Liguria) | Coloured cliff village at dusk with boats pulled up on the slipway |
| `poster/zanzibar.webp` | 768×1024 | Seasons (summer) | Carved doorway, palms and a dhow sailing into the sunset |
| `poster/venice.webp` | 768×1024 | Seasons (autumn) | A quiet back canal with a gondola, striped poles and a small bridge |
| `poster/capetown.webp` | 768×1024 | Seasons (autumn); planner idea "city" | Bo-Kaap houses and proteas below Table Mountain and the bay |
| `poster/zermatt.webp` | 768×1024 | Seasons (winter); journey "Swiss Alps by window seat" | A red cable car in front of the Matterhorn, a skier below |
| `poster/thailand.webp` | 768×1024 | Seasons (winter); planner idea "coast" | Longtail boats with ribbons among limestone islands |
| `poster/mauritius.webp` | 768×1024 | Seasons (winter); live-offers poster Nº 13; planner idea "island" | A red pirogue on a clear lagoon below a green mountain |
| `poster/dolomites.webp` | 1280×720 | Journey "Hut to hut in the Dolomites"; planner idea "mountain" | Two walkers on a meadow path below a hut and pink limestone spires |
| `poster/safari.webp` | 1280×720 | Journey "Two camps, one slow safari"; planner idea "wildlife" | An open safari vehicle watching elephants under an acacia at sunset |
| `poster/table.webp` | 1280×720 | "Why book with us" poster Nº 16 | Friends at a long dinner table under lanterns in an olive grove |
| `poster/journal.webp` | 1024×768 | Journal cover poster Nº 17 | Desk still life: open travel journal with sketches, map, compass, coffee |
| `poster/vicfalls.webp` | 1024×768 | Sub-page destinations grid (Victoria Falls) | Victoria Falls from the rainforest path, rainbow in the spray, a figure with a red umbrella |

The sub-page destinations grid (`placePhotos` in `src/site-kit/looks.ts`) uses `poster/mauritius`, `poster/zanzibar`,
`poster/vicfalls`, `poster/safari`, `poster/capetown` and `poster/greek`.

Places on the captions are illustrative: the pictures are imagined scenes in the spirit of each destination, not
records of a particular view.

The older Unsplash copies in `public/images/meridian/*.webp` are no longer used by this design. They were left on
disk for Hilton to decide on (another page may still point at them).
