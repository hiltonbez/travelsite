// How each collection design dresses its five other pages (/destinations, /about, /quote, /contact, /privacy), so they
// read as part of the same site as its home deck: the home's own fonts, palette and photographs. The photos are the
// design's local Unsplash copies in public/images/<id>/ (credits in src/designs/<id>/MEDIA.md).
export type Look = {
  /** Page and slide background. */
  bg: string;
  /** Main text colour. */
  fg: string;
  /** A second surface: cards, fields, the policy panel. */
  panel: string;
  /** Links, rules, the active nav item and the primary button. */
  accent: string;
  /** Text on an accent fill. */
  onAccent: string;
  /** "dark" or "light": which way the deck bar and the demo badge go. */
  tone: "dark" | "light";
  display: string;
  /** Display weight and style, e.g. "400" or "italic 400". */
  displayStyle: string;
  /** Uppercase display (poster designs). */
  caps?: boolean;
  body: string;
  mono: string;
  fonts: string;
  /** The wordmark's small second word. */
  tag: string;
  /** Four photos (ids in public/images/<id>/), one per page title slide. */
  photos: [string, string, string, string];
  /** The title photo's credit line, when it is not the Unsplash default. */
  credit?: string;
  /** Photos for the six shared places (place slug → photo id in public/images/<id>/), when the design has its own. */
  placePhotos?: Record<string, string>;
  /** A design's own six places, shown in place of the shared ones (photo ids in public/images/<id>/). */
  places?: Place[];
};

import { PLACES, type Place } from "@/site-kit/content";

const GF = "https://fonts.googleapis.com/css2?";

/** The design's own originals for the six shared places, in public/images/<id>/places/<slug>.webp. */
const OWN_PLACES: Record<string, string> = Object.fromEntries(
  ["mauritius", "zanzibar", "victoria-falls", "kruger", "cape-town", "santorini"].map((slug) => [slug, `places/${slug}`]),
);

export const LOOKS: Record<string, Look> = {
  vector: {
    bg: "#0e2420", fg: "#e9e7df", panel: "#17342e", accent: "#d39a62", onAccent: "#0e2420", tone: "dark",
    display: "'Bodoni Moda', Georgia, serif", displayStyle: "400", body: "'Inter Tight', Arial, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, monospace", tag: "Corporate travel",
    fonts: `${GF}family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap`,
    photos: ["1486406146926-c627a92ad1ab", "1431540015161-0bf868a2d407", "1511578314322-379afb476865", "1414235077428-338989a2e8c0"],
    placePhotos: OWN_PLACES,
  },
  altitude: {
    bg: "#08121c", fg: "#ece3d0", panel: "#0f1d2b", accent: "#c8a46a", onAccent: "#08121c", tone: "dark",
    display: "'Cormorant Garamond', Georgia, serif", displayStyle: "400", body: "Jost, 'Helvetica Neue', Arial, sans-serif",
    mono: "Jost, Arial, sans-serif", tag: "Business travel",
    fonts: `${GF}family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@300;400;500&display=swap`,
    photos: ["1542296332-2e4473faf563", "1540575467063-178a50c2df87", "1431540015161-0bf868a2d407", "1551882547-ff40c63fe5fa"],
    placePhotos: OWN_PLACES,
  },
  "little-big": {
    bg: "#f2ece2", fg: "#1d2422", panel: "#faf7f1", accent: "#b4643f", onAccent: "#faf7f1", tone: "light",
    display: "Fraunces, Georgia, serif", displayStyle: "400", body: "'Bricolage Grotesque', Arial, sans-serif",
    mono: "'Bricolage Grotesque', Arial, sans-serif", tag: "Family holidays",
    fonts: `${GF}family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&display=swap`,
    photos: ["1475503572774-15a45e5d60b9", "1471286174890-9c112ffca5b4", "1516426122078-c23e76319801", "1535941339077-2dd1c7963098"],
    placePhotos: OWN_PLACES,
  },
  wildlings: {
    bg: "#141c17", fg: "#ede7da", panel: "#1d2820", accent: "#c08a3e", onAccent: "#141c17", tone: "dark",
    display: "'Young Serif', Georgia, serif", displayStyle: "400", body: "'Schibsted Grotesk', Arial, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, monospace", tag: "Family expeditions",
    fonts: `${GF}family=IBM+Plex+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600&family=Young+Serif&display=swap`,
    photos: ["1540479859555-17af45c78602", "1501555088652-021faa106b9b", "1504280390367-361c6d9f38f4", "1564760055775-d63b17a55c44"],
    placePhotos: OWN_PLACES,
  },
  maison: {
    bg: "#f3efe6", fg: "#2b2f28", panel: "#e8e1d4", accent: "#363d33", onAccent: "#f3efe6", tone: "light",
    display: "'Bodoni Moda', Georgia, serif", displayStyle: "400", body: "Jost, Arial, sans-serif",
    mono: "Jost, Arial, sans-serif", tag: "Travel atelier",
    fonts: `${GF}family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Jost:wght@300;400;500&display=swap`,
    photos: ["1514282401047-d79a71a590e8", "1499678329028-101435549a4e", "1533104816931-20fa691ff6ca", "1493976040374-85c8e12f0c0e"],
    placePhotos: OWN_PLACES,
  },
  nocturne: {
    bg: "#0c110e", fg: "#e7ddc8", panel: "#121a15", accent: "#c9a66b", onAccent: "#0c110e", tone: "dark",
    display: "'Cormorant Garamond', Georgia, serif", displayStyle: "300", body: "Manrope, Arial, sans-serif",
    mono: "Manrope, Arial, sans-serif", tag: "Private collection",
    fonts: `${GF}family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@300;400;500;600&display=swap`,
    photos: ["1523805009345-7448845a9e53", "1495616811223-4d98c6e9c869", "1509316785289-025f5b846b35", "1519681393784-d120267933ba"],
    placePhotos: OWN_PLACES,
  },
  offscript: {
    bg: "#0b0b0a", fg: "#efece4", panel: "#171715", accent: "#ff6b1a", onAccent: "#0b0b0a", tone: "dark",
    display: "'Big Shoulders Display', Impact, sans-serif", displayStyle: "800", caps: true, body: "Archivo, Arial, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace", tag: "Group trips",
    fonts: `${GF}family=Archivo:wght@400;500;600;700&family=Big+Shoulders+Display:wght@600;700;800&family=JetBrains+Mono:wght@400&display=swap`,
    photos: ["1555881400-74d7acaacd8b", "1534351590666-13e3e96b5017", "1537996194471-e657df975ab4", "1570077188670-e3a8d69ac5ff"],
    placePhotos: OWN_PLACES,
  },
  sidequest: {
    bg: "#f4f1ea", fg: "#111113", panel: "#ebe7dd", accent: "#2b3cff", onAccent: "#f4f1ea", tone: "light",
    display: "'Instrument Serif', Georgia, serif", displayStyle: "400", body: "'Familjen Grotesk', Arial, sans-serif",
    mono: "'Fragment Mono', ui-monospace, monospace", tag: "Travel zine",
    fonts: `${GF}family=Familjen+Grotesk:wght@400;500;600;700&family=Fragment+Mono&family=Instrument+Serif:ital@0;1&display=swap`,
    photos: ["1580060839134-75a5edca2e99", "1534351590666-13e3e96b5017", "1570077188670-e3a8d69ac5ff", "1537996194471-e657df975ab4"],
    placePhotos: OWN_PLACES,
  },
  meridian: {
    bg: "#0e3b3e", fg: "#f3e6c8", panel: "#164b4f", accent: "#e5a92c", onAccent: "#1c1e1d", tone: "dark",
    display: "Gloock, Georgia, serif", displayStyle: "400", body: "Barlow, Arial, sans-serif",
    mono: "'Barlow Condensed', 'Arial Narrow', sans-serif", tag: "Travel Bureau",
    fonts: `${GF}family=Gloock&family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@500;600;700&display=swap`,
    photos: ["poster/kyoto", "poster/rome", "poster/lisbon", "poster/rockies"],
    placePhotos: {
      mauritius: "poster/mauritius", zanzibar: "poster/zanzibar", "victoria-falls": "poster/vicfalls",
      kruger: "poster/safari", "cape-town": "poster/capetown", santorini: "poster/greek",
    },
  },
  postcard: {
    bg: "#ebd3c8", fg: "#19202d", panel: "#fbfaf6", accent: "#c8372d", onAccent: "#fbfaf6", tone: "light",
    display: "'Hepta Slab', Rockwell, Georgia, serif", displayStyle: "600", body: "'Albert Sans', system-ui, sans-serif",
    mono: "'Courier Prime', 'Courier New', ui-monospace, monospace", tag: "Classic holidays",
    fonts: `${GF}family=Albert+Sans:wght@400;500;600;700&family=Courier+Prime:wght@400;700&family=Hepta+Slab:wght@400..800&display=swap`,
    photos: ["film/hydra", "film/azores", "film/paternoster", "film/mozambique"],
    placePhotos: {
      mauritius: "film/mauritius", zanzibar: "film/zanzibar", "victoria-falls": "film/vicfalls",
      kruger: "film/kruger", "cape-town": "film/capetown", santorini: "film/greek",
    },
    credit: "Photograph: an original made for this design. Illustrative.",
  },

  solazo: {
    bg: "#1e0b3a", fg: "#fff4e6", panel: "#2e1356", accent: "#ff2e88", onAccent: "#fff4e6", tone: "dark",
    display: "Shrikhand, 'Arial Black', sans-serif", displayStyle: "400", body: "Figtree, Arial, sans-serif",
    mono: "Unbounded, Arial, sans-serif", tag: "Party trips",
    fonts: `${GF}family=Figtree:wght@400;500;600;700;800&family=Shrikhand&family=Unbounded:wght@500;700;900&display=swap`,
    photos: ["ibiza", "hvar", "barcelona", "lisbon"],
    places: [
      { slug: "ibiza", name: "Ibiza", region: "Spain", tagline: "Villa days, a boat to Formentera, sunsets on the cliffs.", intro: "", photo: "ibiza" },
      { slug: "hvar", name: "Hvar", region: "Croatia", tagline: "A week on a boat between islands, swims before breakfast.", intro: "", photo: "hvar" },
      { slug: "algarve", name: "The Algarve", region: "Portugal", tagline: "Sea caves, surf lessons and a road trip to Sagres.", intro: "", photo: "algarve" },
      { slug: "barcelona", name: "Barcelona", region: "Spain", tagline: "Rooftops, tapas crawls and the beach after dark.", intro: "", photo: "barcelona" },
      { slug: "lisbon", name: "Lisbon", region: "Portugal", tagline: "Trams, miradouros and nights in the Bairro Alto.", intro: "", photo: "lisbon" },
      { slug: "greek-islands", name: "Ios, Naxos & Mykonos", region: "Greece", tagline: "Ferries between three islands, beach clubs on all of them.", intro: "", photo: "beachclub" },
    ],
    credit: "Photograph: an original made for this design. Illustrative.",
  },
};

export const lookPhoto = (id: string, photo: string) => `/images/${id}/${photo}.webp`;

/** The six places on a design's Destinations page, each with a photo URL: the design's own, or the shared originals. */
export function placesFor(id: string): Place[] {
  const look = LOOKS[id];
  if (look?.places) return look.places.map((p) => ({ ...p, photo: lookPhoto(id, p.photo) }));
  return PLACES.map((p) => ({ ...p, photo: look?.placePhotos?.[p.slug] ? lookPhoto(id, look.placePhotos[p.slug]!) : p.photo }));
}
