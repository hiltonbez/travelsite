// The Enterprise design's look, shared by every page: a private travel office at night. Deep ink, warm ivory and one
// restrained metal (champagne brass). A high-contrast serif for the voice, a precise sans for the facts. No red, no
// orange, no gradients on words. Every page is a full-screen deck (src/site-kit/deck.tsx).
export const ENTERPRISE_FONTS =
  "family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Instrument+Sans:wght@400;500;600";

/** Colours, for the few places that need them as values (SVG, the deck theme). */
export const C = {
  ink: "#0C1016",
  deep: "#080B10",
  panel: "#121822",
  ivory: "#F1ECE3",
  stone: "#E4DDD0",
  paper: "#ECE6DA",
  mute: "#A39F95",
  brass: "#B8996A",
  brassLight: "#D6C09A",
  brassDark: "#7E6440",
  inkText: "#161B22",
};

export const serif = "font-['Cormorant_Garamond',Georgia,serif] font-medium tracking-[-0.012em]";
export const sans = "font-['Instrument_Sans',system-ui,sans-serif]";
/** The small spaced capitals every section opens with. */
export const label = "text-[11px] font-semibold uppercase tracking-[0.24em]";
export const brass = "text-[#D6C09A]";
export const brassOnLight = "text-[#7E6440]";
export const soft = "text-[#A39F95]";
export const softOnLight = "text-[#5D6068]";
export const h1 = `${serif} text-[clamp(44px,6.4vw,108px)] leading-[0.95]`;
export const h2 = `ent-h2 ${serif} text-[clamp(36px,4.2vw,68px)] leading-[0.98] max-[860px]:text-[32px]`;
export const h3 = `${serif} text-[clamp(26px,2.3vw,36px)] leading-[1.05]`;
export const panel = "border border-[#ECE6DA]/12 bg-[#121822]/80";
export const btn =
  "inline-flex min-h-12 items-center justify-center gap-3 bg-[#ECE6DA] px-7 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#0C1016] transition-colors duration-500 hover:bg-[#D6C09A] disabled:cursor-wait disabled:opacity-60";
export const ghost =
  "inline-flex min-h-12 items-center justify-center gap-3 border border-[#ECE6DA]/35 px-7 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 hover:border-[#D6C09A] hover:text-[#D6C09A]";
export const btnOnLight =
  "inline-flex min-h-12 items-center justify-center gap-3 bg-[#0C1016] px-7 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#F1ECE3] transition-colors duration-500 hover:bg-[#7E6440] disabled:cursor-wait disabled:opacity-60";
export const ghostOnLight =
  "inline-flex min-h-12 items-center justify-center gap-3 border border-[#161B22]/30 px-7 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors duration-500 hover:border-[#7E6440] hover:text-[#7E6440]";
/** An underlined field, for forms on a dark slide. */
export const input =
  "ent-input min-h-11 w-full rounded-none border-0 border-b border-[#ECE6DA]/25 bg-transparent px-0 text-[16px] text-[#ECE6DA] outline-none transition-colors placeholder:text-[#A39F95]/70 focus:border-[#D6C09A] [color-scheme:dark]";
/** A boxed field, for dialogs and chat. */
export const inputBox =
  "min-h-12 w-full rounded-none border border-[#ECE6DA]/18 bg-[#080B10]/60 px-4 text-[15px] text-[#ECE6DA] outline-none transition-colors placeholder:text-[#A39F95]/70 focus:border-[#D6C09A] [color-scheme:dark]";
/** Room for the fixed header above a slide's content, and the gutter either side. On phones the top is tighter and
 *  the bottom keeps clear of the demo badge's bar, so each slide fits one screen (short phones: see enterprise.css). */
export const pad = "ent-pad px-[clamp(20px,5vw,88px)] pt-[clamp(84px,12vh,124px)] pb-[clamp(20px,4.5vh,52px)] max-[860px]:pt-[84px] max-[860px]:pb-[56px]";

/** Every page of the Enterprise site lives under this path. */
export const BASE = "/designs/enterprise";

export const MENU: [string, string][] = [
  [`${BASE}/destinations`, "Destinations"],
  [`${BASE}#live`, "Book"],
  [`${BASE}/gallery`, "Gallery"],
  [`${BASE}/news`, "Journal"],
  [`${BASE}/about`, "The office"],
  [`${BASE}/contact`, "Contact"],
];

/** The concierge panel opens from its slide, the header and the app slide; this keeps them in step. */
export const OPEN_EVENT = "tt-concierge-open";
/** A package card in the concierge chat opens that package's dialog in the live slide (detail: { kind, id }). */
export const PACKAGE_EVENT = "tt-open-package";
