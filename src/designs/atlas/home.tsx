// The home page's slides (each one screen): the globe of trips in progress, the three feeds arriving, where we go,
// group departures, how we work, behind the counter, the assistant beside the quote request, and the trip letter.
// pages.tsx puts them in the deck.
import { useEffect, useState } from "react";
import { ArrowRight, MessageSquare, Plane } from "lucide-react";
import { CITIES, DESTINATIONS, PLACE, TRIPS, type Destination } from "@/designs/atlas/content";
import { openChat, reducedMotion, useOnStage } from "@/designs/atlas/hooks";
import { Departures } from "@/designs/atlas/book";
import { DashboardFrame, Kpis, Trends } from "@/designs/atlas/dashboard";
import { FeedStream } from "@/designs/atlas/feeds";
import { FlowDiagram, useSteps } from "@/designs/atlas/flow";
import { Globe } from "@/designs/atlas/globe";
import { FooterRow, Newsletter } from "@/designs/atlas/layout";
import { CountUp, ExampleTag, Eyebrow, Lines, LiveDot, SwipeHint } from "@/designs/atlas/parts";
import { QuoteForm } from "@/designs/atlas/quote";
import { BASE, FEEDS, btnLight, display, em, ghost, h1, h2, label, mono, muted } from "@/designs/atlas/theme";

export const coords = (lat: number, lon: number) =>
  `${Math.abs(lat).toFixed(1)}°${lat < 0 ? "S" : "N"} ${Math.abs(lon).toFixed(1)}°${lon < 0 ? "W" : "E"}`;

/** A slide's heading block: eyebrow, masked headline, a line of intro, and an optional link on the right. */
/** On phones the intro steps back unless `keep` (an "example" note, say). */
export function Heading({ eyebrow, lines, intro, link, dark = false, keep = false, className = "" }: { eyebrow: React.ReactNode; lines: React.ReactNode[]; intro?: React.ReactNode; link?: [string, string]; dark?: boolean; keep?: boolean; className?: string }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-10 gap-y-4 ${className}`}>
      <div className="flex max-w-[760px] flex-col gap-4">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Lines className={h2} lines={lines} />
        {intro && <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[56ch] text-[16px] leading-relaxed md:text-[17px] ${dark ? "text-white/70" : muted} ${keep ? "" : "atl-ph-hide"}`}>{intro}</p>}
      </div>
      {link && <a data-b="" style={{ ["--i" as string]: 3 }} href={link[0]} className={ghost}>{link[1]} <ArrowRight className="h-4 w-4" /></a>}
    </div>
  );
}

// ------------------------------------------------------------------ 1. the globe
export function HeroContent() {
  return (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_1.05fr]">
      <div className="relative z-10 flex flex-col gap-7">
        <Eyebrow><LiveDot colour="#D6B97F" /> {TRIPS.length} trips in progress · example</Eyebrow>
        <Lines as="h1" className={h1} lines={["The world,", <span key="e" className={em}>planned properly.</span>]} />
        <p data-b="" style={{ ["--i" as string]: 3 }} className="max-w-[46ch] text-[17px] leading-relaxed text-white/72 md:text-[19px]">
          Tailor-made holidays from South Africa, priced with live rates from three suppliers. A consultant who has been there replies the same day.
        </p>
        <div data-b="" style={{ ["--i" as string]: 4 }} className="flex flex-wrap gap-3">
          <a href={`${BASE}/contact#quote`} className={`${btnLight} min-h-14 px-8`}>Plan my trip <ArrowRight className="h-4 w-4" /></a>
          <a href={`${BASE}/suppliers`} className={`${ghost} min-h-14 px-7`}>See live packages</a>
        </div>
        <dl data-b="" style={{ ["--i" as string]: 5 }} className="mt-2 grid max-w-[520px] grid-cols-3 gap-6 border-t border-white/12 pt-5">
          {([[3, "", "live supplier feeds"], [24, "h", "to your quote"], [TRIPS.length, "", "trips in progress"]] as [number, string, string][]).map(([n, s, t]) => (
            <div key={t} className="flex flex-col gap-1">
              <dt className="order-2 text-[12px] leading-snug text-white/55">{t}</dt>
              <dd className={`${display} order-1 text-[34px] leading-none`}><CountUp value={n} suffix={s} /></dd>
            </div>
          ))}
        </dl>
      </div>
      <div data-b="" style={{ ["--i" as string]: 2 }} className="relative mx-auto w-full max-w-[min(660px,calc(100svh-190px))] max-lg:hidden">
        <Globe rings label={`A globe turning slowly, with an arc for each of the ${TRIPS.length} trips our travellers are on right now, and three fine rings for our live supplier feeds.`} />
        <TripTicker />
        <RingLegend />
      </div>
    </div>
  );
}

/** One trip in progress at a time, below the globe, while its slide is showing. Example travellers. */
function TripTicker() {
  const [at, setAt] = useState(0);
  const on = useOnStage();
  useEffect(() => {
    if (!on || reducedMotion()) return;
    const id = window.setInterval(() => { if (!document.hidden) setAt((a) => (a + 1) % TRIPS.length); }, 3000);
    return () => clearInterval(id);
  }, [on]);
  const t = TRIPS[at]!;
  return (
    <div className="absolute bottom-[4%] left-0 flex max-w-[78%] items-center gap-3 border border-white/12 bg-[#0B1A28]/70 px-4 py-3 backdrop-blur-md">
      <Plane className="h-4 w-4 flex-none rotate-45 text-[#D6B97F]" aria-hidden="true" strokeWidth={1.6} />
      <span key={at} className="atlas-pop flex min-w-0 flex-col">
        <b className={`${mono} text-[13px] font-normal`}>{t.from} → {t.to} <span className="text-white/55">· {CITIES[t.to].name}</span></b>
        <span className="truncate text-xs text-white/55">{t.who} · {t.day} · example</span>
      </span>
    </div>
  );
}

/** What the three orbit rings are. */
function RingLegend() {
  return (
    <ul aria-label="Supplier feeds" className="absolute top-[3%] right-0 flex flex-col gap-2 border-l border-white/15 py-1 pl-4">
      {FEEDS.map((f) => (
        <li key={f.key} className="flex items-center gap-2.5 text-[12px] text-white/75">
          <span className="h-px w-5" style={{ background: f.colour }} aria-hidden="true" />{f.name}{f.example ? <span className="text-white/45">(example)</span> : ""}
        </li>
      ))}
    </ul>
  );
}

// ------------------------------------------------------------------ 2. the feeds
export function FeedsContent() {
  return (
    <div className="atl-gap grid grid-cols-1 items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
      <div className="atl-gap-s flex flex-col gap-6">
        <Eyebrow>Three supplier feeds · live</Eyebrow>
        <Lines className={h2} lines={["Three suppliers.", <span key="e" className={em}>One page.</span>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`atl-ph-hide max-w-[48ch] text-[17px] leading-relaxed ${muted}`}>
          Our suppliers send their latest packages straight to this site through TribeTravel. Real rooms at today's prices, updated while you look.
        </p>
        <ul data-b="" style={{ ["--i" as string]: 3 }} className="atl-ph-hide flex flex-col border-t border-[#0C1B2A]/10">
          {FEEDS.map((f) => (
            <li key={f.key} className="flex items-center gap-4 border-b border-[#0C1B2A]/10 py-3">
              <span aria-hidden="true" className="h-7 w-7 flex-none rounded-full border p-[5px]" style={{ borderColor: f.colour }}><span className="block h-full w-full rounded-full" style={{ background: f.colour }} /></span>
              <b className="font-semibold">{f.name}</b>
              <span className={`ml-auto text-[13px] ${muted}`}>{f.line}</span>
            </li>
          ))}
        </ul>
        <a data-b="" style={{ ["--i" as string]: 4 }} href={`${BASE}/suppliers`} className={`${ghost} self-start`}>All three feeds <ArrowRight className="h-4 w-4" /></a>
      </div>
      <div data-b="" style={{ ["--i" as string]: 3 }}><FeedStream /></div>
    </div>
  );
}

// ------------------------------------------------------------------ 3. destinations
export function DestinationCard({ d, i = 0, tall = true }: { d: Destination; i?: number; tall?: boolean }) {
  const c = CITIES[PLACE[d.slug] ?? "JNB"];
  return (
    <a href={`${BASE}/destinations/${d.slug}`} data-b="" style={{ ["--i" as string]: 3 + i }}
      className={`atlas-zoom group relative flex flex-col justify-end overflow-hidden bg-[#0B1A28] text-white ${tall ? "h-[clamp(200px,44svh,420px)]" : "atl-dcard-short h-[clamp(200px,34svh,320px)]"}`}>
      <img src={d.photos[0]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-90" />
      <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,26,40,0)_35%,rgba(11,26,40,.85))]" />
      <span className={`absolute top-3 left-3 ${mono} text-[10.5px] tracking-[0.06em] text-white/80`}>{coords(c.lat, c.lon)}</span>
      <span className="relative flex flex-col gap-1 p-4">
        <span className={`${label} text-white/65`}>{d.region}</span>
        <span className={`${display} text-[24px] leading-tight`}>{d.name}</span>
        <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#D6B97F] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">Explore <ArrowRight className="h-3.5 w-3.5" /></span>
      </span>
    </a>
  );
}

export function DestinationsContent() {
  return (
    <div className="atl-gap-s flex flex-col gap-8">
      <Heading eyebrow="Destinations" lines={["Six places we know", <span key="e" className={em}>by heart.</span>]} link={[`${BASE}/destinations`, "All destinations"]} />
      <div className="atl-swipe grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
        {DESTINATIONS.map((d, i) => <DestinationCard key={d.slug} d={d} i={i} />)}
      </div>
      <SwipeHint />
    </div>
  );
}

// ------------------------------------------------------------------ 4. departures
export function DeparturesContent() {
  return (
    <div className="atl-gap-s flex flex-col gap-8">
      <Heading eyebrow={<>Group departures · <span className="normal-case tracking-normal">example trips</span></>} lines={["Pick a date.", <span key="e" className={em}>Take a seat.</span>]}
        intro="Small-group trips with a set number of seats. You see exactly how many are left before you ask." link={[`${BASE}/book`, "All departures"]} />
      <Departures count={3} />
    </div>
  );
}

// ------------------------------------------------------------------ 5. how we work
export function FlowContent() {
  const step = useSteps();
  return (
    <div className="atl-gap flex flex-col gap-12">
      <div className="atl-gap-s flex flex-wrap items-end justify-between gap-6">
        <div className="flex max-w-[760px] flex-col gap-4">
          <Eyebrow>How we work · automated</Eyebrow>
          <Lines className={h2} lines={["Nothing falls", <span key="e" className={em}>through the cracks.</span>]} />
          <p data-b="" style={{ ["--i" as string]: 2 }} className="atl-ph-hide max-w-[56ch] text-[17px] leading-relaxed text-white/70">Every enquiry runs the same route through our travel system: qualified, quoted, followed up and confirmed with the supplier.</p>
        </div>
        <div data-b="" style={{ ["--i" as string]: 3 }} className="atl-wrap flex items-center gap-4 text-[#D6B97F]">
          <ExampleTag>Example run</ExampleTag>
          <a href={`${BASE}/automation`} className={`${ghost} text-white`}>See the whole flow <ArrowRight className="h-4 w-4" /></a>
        </div>
      </div>
      <div data-b="" style={{ ["--i" as string]: 4 }}><FlowDiagram step={step} dark /></div>
    </div>
  );
}

// ------------------------------------------------------------------ 6. behind the counter
export function DashboardContent() {
  return (
    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[.75fr_1.25fr]">
      <div className="flex flex-col gap-6">
        <Eyebrow>Behind the counter</Eyebrow>
        <Lines className={h2} lines={["You see the trip.", <span key="e" className={em}>We see everything.</span>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[44ch] text-[17px] leading-relaxed ${muted}`}>Our own dashboard tracks every enquiry, quote and booking, so we know what's working and who needs a call back.</p>
        <a data-b="" style={{ ["--i" as string]: 3 }} href={`${BASE}/dashboard`} className={`${ghost} self-start`}>Open the dashboard <ArrowRight className="h-4 w-4" /></a>
      </div>
      <div data-b="" style={{ ["--i" as string]: 3 }}><DashboardFrame><Kpis /><div className="max-md:hidden"><Trends /></div></DashboardFrame></div>
    </div>
  );
}

// ------------------------------------------------------------------ 7. plan
export function PlanContent({ place }: { place?: string }) {
  return (
    <div className="atl-gap grid grid-cols-1 items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div className="atl-gap-s flex flex-col gap-6">
        <Eyebrow>Plan my trip</Eyebrow>
        <Lines className={h2} lines={place ? [`Your ${place},`, <span key="e" className={em}>your way.</span>] : ["Three questions.", <span key="e" className={em}>One quote.</span>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`atl-ph-hide max-w-[44ch] text-[17px] leading-relaxed ${muted}`}>Tell us where, when and who's going. A consultant who knows the place sends your quote within a day.</p>
        <button data-b="" style={{ ["--i" as string]: 3 }} type="button" onClick={openChat} className="atl-ph-hide group flex items-center gap-4 self-start border border-[#0C1B2A]/12 bg-white p-4 pr-6 text-left transition-colors hover:border-[#0C1B2A]/40">
          <span className="flex h-12 w-12 flex-none items-center justify-center bg-[#0C1B2A] text-white"><MessageSquare className="h-5 w-5" strokeWidth={1.6} /></span>
          <span className="flex flex-col"><b className="font-semibold">Rather ask first?</b><span className={`text-[13px] ${muted}`}>Our AI assistant answers at midnight. It says it's AI.</span></span>
          <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      <div data-b="" style={{ ["--i" as string]: 3 }}><QuoteForm place={place} /></div>
    </div>
  );
}

// ------------------------------------------------------------------ 8. the trip letter
export function LetterContent({ title }: { title?: React.ReactNode[] }) {
  return (
    <div className="flex flex-col">
      <div className="atl-gap grid grid-cols-1 items-end gap-12 lg:grid-cols-[1fr_1fr]">
        <div className="atl-gap-s flex flex-col gap-5">
          <Eyebrow>The trip letter</Eyebrow>
          <Lines className={h1} lines={title ?? ["New trips,", <span key="e" className={em}>once a month.</span>]} />
          <p data-b="" style={{ ["--i" as string]: 3 }} className="atl-ph-hide max-w-[46ch] text-[17px] leading-relaxed text-white/70">Group departures before they're announced, and the specials our suppliers send us first. No more than one a month.</p>
        </div>
        <div data-b="" style={{ ["--i" as string]: 4 }}><Newsletter /></div>
      </div>
      <FooterRow />
    </div>
  );
}

