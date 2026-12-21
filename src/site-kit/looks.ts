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
};

const GF = "https://fonts.googleapis.com/css2?";

export const LOOKS: Record<string, Look> = {
  vector: {
    bg: "#0e2420", fg: "#e9e7df", panel: "#17342e", accent: "#d39a62", onAccent: "#0e2420", tone: "dark",
    display: "'Bodoni Moda', Georgia, serif", displayStyle: "400", body: "'Inter Tight', Arial, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, monospace", tag: "Corporate travel",
    fonts: `${GF}family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Inter+Tight:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap`,
    photos: ["1486406146926-c627a92ad1ab", "1431540015161-0bf868a2d407", "1511578314322-379afb476865", "1414235077428-338989a2e8c0"],
  },
  altitude: {
    bg: "#08121c", fg: "#ece3d0", panel: "#0f1d2b", accent: "#c8a46a", onAccent: "#08121c", tone: "dark",
    display: "'Cormorant Garamond', Georgia, serif", displayStyle: "400", body: "Jost, 'Helvetica Neue', Arial, sans-serif",
    mono: "Jost, Arial, sans-serif", tag: "Business travel",
    fonts: `${GF}family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&family=Jost:wght@300;400;500&display=swap`,
    photos: ["1542296332-2e4473faf563", "1540575467063-178a50c2df87", "1431540015161-0bf868a2d407", "1551882547-ff40c63fe5fa"],
  },
  "little-big": {
    bg: "#f2ece2", fg: "#1d2422", panel: "#faf7f1", accent: "#b4643f", onAccent: "#faf7f1", tone: "light",
    display: "Fraunces, Georgia, serif", displayStyle: "400", body: "'Bricolage Grotesque', Arial, sans-serif",
    mono: "'Bricolage Grotesque', Arial, sans-serif", tag: "Family holidays",
    fonts: `${GF}family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1&display=swap`,
    photos: ["1475503572774-15a45e5d60b9", "1471286174890-9c112ffca5b4", "1516426122078-c23e76319801", "1535941339077-2dd1c7963098"],
  },
  wildlings: {
    bg: "#141c17", fg: "#ede7da", panel: "#1d2820", accent: "#c08a3e", onAccent: "#141c17", tone: "dark",
    display: "'Young Serif', Georgia, serif", displayStyle: "400", body: "'Schibsted Grotesk', Arial, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, monospace", tag: "Family expeditions",
    fonts: `${GF}family=IBM+Plex+Mono:wght@400;500&family=Schibsted+Grotesk:wght@400;500;600&family=Young+Serif&display=swap`,
    photos: ["1540479859555-17af45c78602", "1501555088652-021faa106b9b", "1504280390367-361c6d9f38f4", "1564760055775-d63b17a55c44"],
  },
  maison: {
    bg: "#f3efe6", fg: "#2b2f28", panel: "#e8e1d4", accent: "#363d33", onAccent: "#f3efe6", tone: "light",
    display: "'Bodoni Moda', Georgia, serif", displayStyle: "400", body: "Jost, Arial, sans-serif",
    mono: "Jost, Arial, sans-serif", tag: "Travel atelier",
    fonts: `${GF}family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;1,6..96,400&family=Jost:wght@300;400;500&display=swap`,
    photos: ["1514282401047-d79a71a590e8", "1499678329028-101435549a4e", "1533104816931-20fa691ff6ca", "1493976040374-85c8e12f0c0e"],
  },
  nocturne: {
    bg: "#0c110e", fg: "#e7ddc8", panel: "#121a15", accent: "#c9a66b", onAccent: "#0c110e", tone: "dark",
    display: "'Cormorant Garamond', Georgia, serif", displayStyle: "300", body: "Manrope, Arial, sans-serif",
    mono: "Manrope, Arial, sans-serif", tag: "Private collection",
    fonts: `${GF}family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@300;400;500;600&display=swap`,
    photos: ["1523805009345-7448845a9e53", "1495616811223-4d98c6e9c869", "1509316785289-025f5b846b35", "1519681393784-d120267933ba"],
  },
  offscript: {
    bg: "#0b0b0a", fg: "#efece4", panel: "#171715", accent: "#ff6b1a", onAccent: "#0b0b0a", tone: "dark",
    display: "'Big Shoulders Display', Impact, sans-serif", displayStyle: "800", caps: true, body: "Archivo, Arial, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace", tag: "Group trips",
    fonts: `${GF}family=Archivo:wght@400;500;600;700&family=Big+Shoulders+Display:wght@600;700;800&family=JetBrains+Mono:wght@400&display=swap`,
    photos: ["1555881400-74d7acaacd8b", "1534351590666-13e3e96b5017", "1537996194471-e657df975ab4", "1570077188670-e3a8d69ac5ff"],
  },
  sidequest: {
    bg: "#f4f1ea", fg: "#111113", panel: "#ebe7dd", accent: "#2b3cff", onAccent: "#f4f1ea", tone: "light",
    display: "'Instrument Serif', Georgia, serif", displayStyle: "400", body: "'Familjen Grotesk', Arial, sans-serif",
    mono: "'Fragment Mono', ui-monospace, monospace", tag: "Travel zine",
    fonts: `${GF}family=Familjen+Grotesk:wght@400;500;600;700&family=Fragment+Mono&family=Instrument+Serif:ital@0;1&display=swap`,
    photos: ["1580060839134-75a5edca2e99", "1534351590666-13e3e96b5017", "1570077188670-e3a8d69ac5ff", "1537996194471-e657df975ab4"],
  },
  meridian: {
    bg: "#f3eee5", fg: "#26241f", panel: "#ebe4d7", accent: "#a8643f", onAccent: "#f3eee5", tone: "light",
    display: "Fraunces, Georgia, serif", displayStyle: "300", body: "Manrope, Arial, sans-serif",
    mono: "Manrope, Arial, sans-serif", tag: "Travel journal",
    fonts: `${GF}family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..500,0..100;1,9..144,300..500,0..100&family=Manrope:wght@400;500;600&display=swap`,
    photos: ["1493976040374-85c8e12f0c0e", "1529260830199-42c24126f198", "1516483638261-f4dbaf036963", "1502003148287-a82ef80a6abc"],
  },
  postcard: {
    bg: "#f6f3ec", fg: "#0f2c3c", panel: "#ebe1cf", accent: "#2f6a86", onAccent: "#f6f3ec", tone: "light",
    display: "'Bodoni Moda', Georgia, serif", displayStyle: "400", body: "Jost, system-ui, sans-serif",
    mono: "'DM Mono', ui-monospace, monospace", tag: "Classic holidays",
    fonts: `${GF}family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..500;1,6..96,400..500&family=Jost:wght@400;500&family=DM+Mono:wght@400&display=swap`,
    photos: ["1516483638261-f4dbaf036963", "1534008897995-27a23e859048", "1528127269322-539801943592", "1510414842594-a61c69b5ae57"],
  },
};

export const lookPhoto = (id: string, photo: string) => `/images/${id}/${photo}.webp`;
