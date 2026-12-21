# Tamboti (living-map) media

All photographs are hotlinked from the Unsplash CDN (`https://images.unsplash.com/photo-<id>?auto=format&fit=crop&w=…&q=78`,
see `img()` in `theme.ts`); nothing is stored in the repo. [Unsplash License](https://unsplash.com/license). Each id was
checked on 21 Dec 2026: HTTP 200, and looked at. "Shows" describes what is in the frame; where the photo's location is not
known, the page uses it as illustration only and does not claim it was taken there. Replace with the operator's own or
supplier-approved photography before going live.

| Key (`PHOTO` in content.ts) | Unsplash id | Shows | Used for |
| --- | --- | --- | --- |
| elephantsDusk | 1564760055775-d63b17a55c44 | Two African elephants on a green plain under a pink dusk sky | Home hero |
| elephantGrass | 1535941339077-2dd1c7963098 | An African elephant walking through golden grassland | Okavango hero, story |
| elephantPlains | 1557050543-4d5f4e07ef46 | A tusked African elephant walking on a dry open plain | Amboseli gallery |
| elephantWalk | 1581852017103-68ac65514cf7 | An African elephant walking through grass, blue sky | (spare) |
| elephantForest | 1549366021-9f761d450615 | An elephant among dark green trees, moody light | Conservation slide, About hero |
| leopardRock | 1534759846116-5799c33ce22a | A leopard sitting on a rock against a pale sky | Sabi Sand hero, story |
| leopardDark | 1517825738774-7de9363ef735 | A leopard's face emerging from black | (spare) |
| rhinos | 1547970810-dc1eac37d174 | Two white rhino walking through dry bush | (spare) |
| rhinoCalf | 1535338454770-8be927b5a00b | A rhino and her calf in dry grassland | Sabi Sand gallery, About commitments, specials offer |
| lionesses | 1504173010664-32509aeebb62 | Two lionesses lying in green grass | Serengeti gallery, Guest stories hero |
| lionTree | 1546182990-dffeafbe841d | A male lion standing beside a tree | Home "The house" |
| lionsNuzzle | 1583499871880-de841d1ace2a | Two lions nuzzling, close-up | (spare) |
| cruiserSunset | 1516426122078-c23e76319801 | A safari vehicle in long grass with acacias at sunset | Serengeti hero, Departures hero |
| acaciaSunset | 1547471080-7cc2caa01a7e | A lone acacia on golden savanna at sunset, hills behind | Regions hero |
| acaciaDusk | 1516026672322-bc52d61a55d5 | An acacia silhouette under a dusk sky | (spare) |
| giraffeDusk | 1523805009345-7448845a9e53 | A giraffe silhouette beside an acacia in orange haze | Amboseli and Namib galleries |
| kilimanjaro | 1489392191049-fc10c97e64b6 | Snow-capped Kilimanjaro above plains with acacias | Amboseli hero |
| buffaloSunset | 1528277342758-f1d7613953a2 | A buffalo herd under acacias at a red sunset | Serengeti gallery, Departures "Private", story |
| zebra | 1526095179574-86e545346ae6 | A plains zebra in tall dry grass | Okavango gallery, specials offer |
| roller | 1535083783855-76ae62b2914e | A lilac-breasted roller perched on a branch | Okavango gallery, About "Our story" |
| eland | 1518709766631-a6a7f45921c3 | A herd of antelope in golden grass | (spare) |
| blyde | 1484318571209-661cf29a69c3 | Blyde River Canyon, Mpumalanga, South Africa | Sabi Sand gallery |
| dunes | 1542401886-65d6c61db217 | Red sand dunes under a pale sky (location not stated) | Namib hero, story |
| desertDusk | 1612892483236-52d32a0e0ac1 | Red desert sand and rock hills at dusk (location not stated) | Namib gallery, specials offer |
| beach | 1586500036706-41963de24d8b | Palm trees over white sand and turquoise water (location not stated) | Specials hero, Zanzibar gallery, rate-card fallback (example rates only) |
| coastAerial | 1547036967-23d11aacaee0 | Aerial view of a turquoise coast with rocks and sand (location not stated) | Zanzibar hero, rate-card fallback |
| capeTown | 1580060839134-75a5edca2e99 | Aerial view of Cape Town and Table Mountain | (spare) |
| campsBay | 1576485290814-1c72aa4bbb8e | Camps Bay and the Twelve Apostles above a turquoise sea, Cape Town | Contact |

Not used: `public/videos/studio/wilderness.mp4` (Asian elephants, never presented as Africa).

## Local copies (21 Dec 2026)

Every Unsplash photo this design uses is now stored in `public/images/living-map/` (downloaded from images.unsplash.com as WebP, about 2000px wide, under 400 KB; very detailed photos were taken narrower or at lower quality to stay under that). Nothing is hotlinked any more; where the text below says "hotlinked", read "stored locally". Licence: [Unsplash License](https://unsplash.com/license), free for commercial use, credit appreciated but not required. The photographer column comes from the credit embedded in each file (imgix `fm=json`); where there was none, it says so.

| File | Source | Photographer |
| --- | --- | --- |
| `public/images/living-map/1484318571209-661cf29a69c3.webp` (326 KB) | https://images.unsplash.com/photo-1484318571209-661cf29a69c3 | Lina Loos |
| `public/images/living-map/1489392191049-fc10c97e64b6.webp` (330 KB) | https://images.unsplash.com/photo-1489392191049-fc10c97e64b6 | Sergey Pesterev |
| `public/images/living-map/1504173010664-32509aeebb62.webp` (265 KB) | https://images.unsplash.com/photo-1504173010664-32509aeebb62 | Jan Blid |
| `public/images/living-map/1516026672322-bc52d61a55d5.webp` (338 KB) | https://images.unsplash.com/photo-1516026672322-bc52d61a55d5 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1516426122078-c23e76319801.webp` (323 KB) | https://images.unsplash.com/photo-1516426122078-c23e76319801 | Hu Chen |
| `public/images/living-map/1517825738774-7de9363ef735.webp` (123 KB) | https://images.unsplash.com/photo-1517825738774-7de9363ef735 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1518709766631-a6a7f45921c3.webp` (388 KB) | https://images.unsplash.com/photo-1518709766631-a6a7f45921c3 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1523805009345-7448845a9e53.webp` (343 KB) | https://images.unsplash.com/photo-1523805009345-7448845a9e53 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1526095179574-86e545346ae6.webp` (373 KB) | https://images.unsplash.com/photo-1526095179574-86e545346ae6 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1528277342758-f1d7613953a2.webp` (386 KB) | https://images.unsplash.com/photo-1528277342758-f1d7613953a2 |      |
| `public/images/living-map/1534759846116-5799c33ce22a.webp` (327 KB) | https://images.unsplash.com/photo-1534759846116-5799c33ce22a | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1535083783855-76ae62b2914e.webp` (375 KB) | https://images.unsplash.com/photo-1535083783855-76ae62b2914e | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1535338454770-8be927b5a00b.webp` (349 KB) | https://images.unsplash.com/photo-1535338454770-8be927b5a00b | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1535941339077-2dd1c7963098.webp` (359 KB) | https://images.unsplash.com/photo-1535941339077-2dd1c7963098 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1542401886-65d6c61db217.webp` (75 KB) | https://images.unsplash.com/photo-1542401886-65d6c61db217 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1546182990-dffeafbe841d.webp` (382 KB) | https://images.unsplash.com/photo-1546182990-dffeafbe841d | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1547036967-23d11aacaee0.webp` (465 KB) | https://images.unsplash.com/photo-1547036967-23d11aacaee0 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1547471080-7cc2caa01a7e.webp` (360 KB) | https://images.unsplash.com/photo-1547471080-7cc2caa01a7e | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1547970810-dc1eac37d174.webp` (379 KB) | https://images.unsplash.com/photo-1547970810-dc1eac37d174 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1549366021-9f761d450615.webp` (375 KB) | https://images.unsplash.com/photo-1549366021-9f761d450615 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1557050543-4d5f4e07ef46.webp` (347 KB) | https://images.unsplash.com/photo-1557050543-4d5f4e07ef46 | OLOF VON GAWINSKI |
| `public/images/living-map/1564760055775-d63b17a55c44.webp` (366 KB) | https://images.unsplash.com/photo-1564760055775-d63b17a55c44 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1576485290814-1c72aa4bbb8e.webp` (253 KB) | https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1580060839134-75a5edca2e99.webp` (346 KB) | https://images.unsplash.com/photo-1580060839134-75a5edca2e99 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1581852017103-68ac65514cf7.webp` (377 KB) | https://images.unsplash.com/photo-1581852017103-68ac65514cf7 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1583499871880-de841d1ace2a.webp` (325 KB) | https://images.unsplash.com/photo-1583499871880-de841d1ace2a | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1586500036706-41963de24d8b.webp` (342 KB) | https://images.unsplash.com/photo-1586500036706-41963de24d8b | not in the photo's embedded metadata: look it up on unsplash.com before launch |
| `public/images/living-map/1612892483236-52d32a0e0ac1.webp` (240 KB) | https://images.unsplash.com/photo-1612892483236-52d32a0e0ac1 | not in the photo's embedded metadata: look it up on unsplash.com before launch |
