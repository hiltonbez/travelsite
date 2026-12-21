// Tamboti (Tribe Site Pro, at /designs/living-map): a safari house's site in the spirit of the great African safari
// brands: big quiet photographs, bone, sand and olive, a fine serif with a clean sans, and room to breathe.
// The three looks (Tribe Site Pro: three design looks) are sets of CSS variables in living-map.css.
export const NAME = "Tamboti";
export const FULL_NAME = "Tamboti Safaris";

export const FONTS =
  "family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;0,6..72,500;1,6..72,300;1,6..72,400&family=Hanken+Grotesk:wght@400;500;600";

/** Every page of the site lives under this path. */
export const BASE = "/designs/living-map";

export const MENU: [string, string][] = [
  [`${BASE}/destinations`, "Regions"],
  [`${BASE}/departures`, "Departures"],
  [`${BASE}/specials`, "Specials"],
  [`${BASE}/reviews`, "Guest stories"],
  [`${BASE}/about`, "Conservation"],
  [`${BASE}/contact`, "Contact"],
];

export type Look = "bone" | "dusk" | "sand";
export const LOOKS: { key: Look; name: string; line: string; swatch: [string, string, string] }[] = [
  { key: "bone", name: "Bone", line: "Bone white, charcoal and ochre", swatch: ["#EEE8DD", "#1F1E1A", "#9A6A2F"] },
  { key: "dusk", name: "Dusk", line: "Charcoal, ember and sand", swatch: ["#1B1A16", "#EEE7DA", "#C9A26B"] },
  { key: "sand", name: "Kalahari", line: "Red sand, olive and ink", swatch: ["#DCCDB2", "#2A2418", "#5A5E3A"] },
];
export const LOOK_KEY = "tt-tamboti-look";

/** Unsplash CDN image (see MEDIA.md for what each one shows). */
/** Unsplash photos stored locally in public/images/living-map/ (credits in MEDIA.md). */
export const img = (id: string, _w?: number) => `/images/living-map/${id}.webp`;
