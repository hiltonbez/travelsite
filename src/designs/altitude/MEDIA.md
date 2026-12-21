# Altitude — media

Local (see docs/studio-media-sources.md): `/images/studio/altitude-editorial.webp` and `/videos/studio/altitude-lounge.mp4`
(hero: private lounge at dusk), `/images/studio/city-night.jpg` (travel desk), `/images/studio/city-film.jpg` (contact).

Unsplash (hotlinked, `?auto=format&fit=crop&w=2000&q=80`, Unsplash License). Each checked for HTTP 200 and viewed on 21 Dec 2026.

| Use | URL | Subject |
| --- | --- | --- |
| Event desk | https://images.unsplash.com/photo-1542296332-2e4473faf563 | Airliner at the gate at sunset |
| Meetings card | https://images.unsplash.com/photo-1431540015161-0bf868a2d407 | Empty boardroom with windows |
| Incentives card | https://images.unsplash.com/photo-1551882547-ff40c63fe5fa | Resort pool and palms at dusk |
| Conferences card | https://images.unsplash.com/photo-1540575467063-178a50c2df87 | Audience in a darkened conference hall |
| Hosted evenings card | https://images.unsplash.com/photo-1515169067868-5387ec356754 | Guests talking over drinks at a bar, evening |
| Concierge slide | https://images.unsplash.com/photo-1474302770737-173ee21bab63 | Private jet on the apron at sunset |
| Standard slide | https://images.unsplash.com/photo-1464037866556-6812c9d1c72e | Aircraft at the gate under a dusk sky |

The map is drawn in SVG from `../vector/world.ts`. Shared parts come from `../vector/kit.tsx` and `kit.css`.

## Local copies (21 Dec 2026)

Every Unsplash photo this design uses is now stored in `public/images/altitude/` (downloaded from images.unsplash.com as WebP, about 2000px wide, under 400 KB; very detailed photos were taken narrower or at lower quality to stay under that). Nothing is hotlinked any more; where the text below says "hotlinked", read "stored locally". Licence: [Unsplash License](https://unsplash.com/license), free for commercial use, credit appreciated but not required. The photographer column comes from the credit embedded in each file (imgix `fm=json`); where there was none, it says so.

| File | Source | Photographer |
| --- | --- | --- |
| `public/images/altitude/1431540015161-0bf868a2d407.webp` (291 KB) | https://images.unsplash.com/photo-1431540015161-0bf868a2d407 | Ben Child |
| `public/images/altitude/1464037866556-6812c9d1c72e.webp` (352 KB) | https://images.unsplash.com/photo-1464037866556-6812c9d1c72e | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/altitude/1474302770737-173ee21bab63.webp` (193 KB) | https://images.unsplash.com/photo-1474302770737-173ee21bab63 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/altitude/1515169067868-5387ec356754.webp` (289 KB) | https://images.unsplash.com/photo-1515169067868-5387ec356754 | Josefina López Ovalle |
| `public/images/altitude/1540575467063-178a50c2df87.webp` (224 KB) | https://images.unsplash.com/photo-1540575467063-178a50c2df87 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/altitude/1542296332-2e4473faf563.webp` (363 KB) | https://images.unsplash.com/photo-1542296332-2e4473faf563 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/altitude/1551882547-ff40c63fe5fa.webp` (372 KB) | https://images.unsplash.com/photo-1551882547-ff40c63fe5fa | not in the photo's embedded metadata: look it up on unsplash.com before launch |
