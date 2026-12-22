// The Atlas design's look, shared by every page: a cartographer's palette. Deep chart navy for the dark slides,
// warm map paper and white for the light ones, a quiet brass for coordinates and details, and one atlas blue for
// links. Fraunces (a refined serif, set light) for headlines, Manrope for reading, DM Mono for coordinates and data.
// Each of the agency's three supplier feeds has its own muted colour, used for its orbit ring and its cards.
export const ATLAS_FONTS = "family=Fraunces:ital,opsz,wght@0,9..144,300..500;1,9..144,300..400&family=Manrope:wght@400;500;600;700&family=DM+Mono:wght@400;500";

export const sans = "font-['Manrope',system-ui,sans-serif]";
export const display = "font-['Fraunces',Georgia,serif] font-[350] tracking-[-0.025em] [text-wrap:balance]";
export const mono = "font-['DM_Mono',ui-monospace,monospace]";
export const label = `${mono} text-[11px] uppercase tracking-[0.18em]`;

// Colours: ink #0C1B2A, muted #566676, paper #F4F1EA, brass #8A6428 (text on light) / #D6B97F (on dark),
// atlas blue #1F4E79 for links on light.
export const ink = "text-[#0C1B2A]";
export const muted = "text-[#566676]";
export const sky = "text-[#1F4E79]";
export const warm = "text-[#8A6428]";

export const h1 = `atl-h1 ${display} text-[clamp(42px,5.4vw,88px)] leading-[0.98]`;
export const h2 = `atl-h2 ${display} text-[clamp(32px,3.7vw,58px)] leading-[1.02]`;
/** The accent words of a headline: set in light italic, never in a gradient. */
export const em = "italic font-[300]";
export const glass = "border border-[#0C1B2A]/10 bg-white/85 backdrop-blur-xl";
export const card = "border border-[#0C1B2A]/10 bg-white";
export const btn = "inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#0C1B2A] px-6 text-[14px] font-semibold tracking-[0.01em] text-white transition-colors duration-300 hover:bg-[#1F4E79] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1F4E79] disabled:cursor-wait disabled:opacity-60";
export const btnLight = "inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#F4F1EA] px-6 text-[14px] font-semibold tracking-[0.01em] text-[#0C1B2A] transition-colors duration-300 hover:bg-[#D6B97F]";
export const ghost = "inline-flex min-h-12 items-center justify-center gap-2.5 border border-current/30 px-6 text-[14px] font-semibold tracking-[0.01em] transition-colors duration-300 hover:border-current";
export const input = "min-h-12 w-full rounded-none border-0 border-b border-[#0C1B2A]/20 bg-transparent px-0 text-[16px] text-[#0C1B2A] outline-none transition-colors placeholder:text-[#566676]/70 focus:border-[#1F4E79]";
export const gutter = "px-[clamp(20px,4.4vw,80px)]";

/** Every page of the Atlas site lives under this path. */
export const BASE = "/designs/atlas";

export const MENU: [string, string][] = [
  [`${BASE}/destinations`, "Destinations"],
  [`${BASE}/suppliers`, "Live packages"],
  [`${BASE}/book`, "Book"],
  [`${BASE}/automation`, "How we work"],
  [`${BASE}/dashboard`, "Behind the counter"],
  [`${BASE}/about`, "About"],
  [`${BASE}/contact`, "Contact"],
];

/** The assistant opens from the header and from any "Ask our assistant" link; this keeps them in step. */
export const CHAT_EVENT = "atlas-chat-open";

/** The agency's three supplier feeds, each an orbit ring around the globe. The third is an example. */
export type FeedKey = "beachcomber" | "thompsons" | "example";
export const FEEDS: { key: FeedKey; name: string; line: string; colour: string; example?: boolean }[] = [
  { key: "beachcomber", name: "Beachcomber", line: "Live rates · book online", colour: "#3C9A96" },
  { key: "thompsons", name: "Thompsons Holidays", line: "Live packages · enquire", colour: "#C29A55" },
  { key: "example", name: "Coastline Cruises", line: "Example supplier · enquire", colour: "#7F9BBE", example: true },
];
