# Vector — media

Local (see docs/studio-media-sources.md): `/images/studio/vector-editorial.webp` (hero: business traveller in a sunlit
terminal), `/images/studio/alpine.jpg` (incentives panel), `/images/studio/architecture.jpg` (contact slide).

Unsplash (hotlinked, `?auto=format&fit=crop&w=2000&q=80`, Unsplash License). Each checked for HTTP 200 and viewed on 21 Dec 2026.

| Use | URL | Subject |
| --- | --- | --- |
| Travel management | https://images.unsplash.com/photo-1486406146926-c627a92ad1ab | Glass office towers from street level |
| Meetings panel | https://images.unsplash.com/photo-1431540015161-0bf868a2d407 | Empty boardroom with floor-to-ceiling windows |
| Conferences panel | https://images.unsplash.com/photo-1511578314322-379afb476865 | Conference hall set with round tables and screens |
| Events panel | https://images.unsplash.com/photo-1414235077428-338989a2e8c0 | Plated dinner at a restaurant table |
| Support slide | https://images.unsplash.com/photo-1436491865332-7a61a109cc05 | Aircraft wing above clouds at sunset |
| Process slide | https://images.unsplash.com/photo-1517502884422-41eaead166d4 | Boardroom with timber table and city view |

The world map is drawn in SVG from the continent outlines in `world.ts` (copied from atlas/land.ts).

## Local copies (21 Dec 2026)

Every Unsplash photo this design uses is now stored in `public/images/vector/` (downloaded from images.unsplash.com as WebP, about 2000px wide, under 400 KB; very detailed photos were taken narrower or at lower quality to stay under that). Nothing is hotlinked any more; where the text below says "hotlinked", read "stored locally". Licence: [Unsplash License](https://unsplash.com/license), free for commercial use, credit appreciated but not required. The photographer column comes from the credit embedded in each file (imgix `fm=json`); where there was none, it says so.

| File | Source | Photographer |
| --- | --- | --- |
| `public/images/vector/1414235077428-338989a2e8c0.webp` (356 KB) | https://images.unsplash.com/photo-1414235077428-338989a2e8c0 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/vector/1431540015161-0bf868a2d407.webp` (291 KB) | https://images.unsplash.com/photo-1431540015161-0bf868a2d407 | Ben Child |
| `public/images/vector/1436491865332-7a61a109cc05.webp` (183 KB) | https://images.unsplash.com/photo-1436491865332-7a61a109cc05 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/vector/1486406146926-c627a92ad1ab.webp` (343 KB) | https://images.unsplash.com/photo-1486406146926-c627a92ad1ab | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/vector/1511578314322-379afb476865.webp` (317 KB) | https://images.unsplash.com/photo-1511578314322-379afb476865 | CHUTTERSNAP |
| `public/images/vector/1517502884422-41eaead166d4.webp` (394 KB) | https://images.unsplash.com/photo-1517502884422-41eaead166d4 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
