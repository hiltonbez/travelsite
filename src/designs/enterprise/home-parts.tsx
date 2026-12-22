// The home page's own slides: the cinematic arrival with a live-booking widget that types itself in, the route map
// of where we fly, and the enquiry form every page ends on.
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import islandsPoster from "@/assets/islands.jpg";
import { useEnquiry } from "@/lib/enquiry";
import { useSlide } from "@/site-kit/deck";
import { BRAND, BotTrap, FormStatus, WhatsAppIcon, contact, mailto, monthWords, tel } from "@/designs/shared";
import { DESTINATIONS, type Destination } from "@/designs/enterprise/content";
import { flatDots } from "@/designs/enterprise/land";
import { Consent, Counter, Example, Eyebrow, Film, LiveDot, Mask } from "@/designs/enterprise/parts";
import { BASE, brass, btn, ghost, h1, h2, input, label, serif, soft } from "@/designs/enterprise/theme";

// ------------------------------------------------------------------ arrival

export function Hero({ enquire }: { enquire: string }) {
  return (
    <div className="relative h-full min-h-[560px] overflow-hidden">
      <div className="ent-grain absolute inset-0">
        <Film src="/videos/studio/islands.mp4" poster={islandsPoster} className="ent-kb absolute inset-0 h-full w-full object-cover" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,11,16,.88)_0%,rgba(8,11,16,.55)_45%,rgba(8,11,16,.15)_100%)]" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,11,16,.9)_0%,transparent_45%)]" />

      <div className="relative flex h-full flex-col justify-end gap-[clamp(20px,4vh,40px)] px-[clamp(20px,5vw,88px)] pt-28 pb-[clamp(24px,6vh,64px)]">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <div className="flex flex-col gap-6">
            <Eyebrow>{BRAND.name} · Johannesburg</Eyebrow>
            <Mask as="h1" className={h1} lines={["The world,", <em key="e" className="text-[#D6C09A]">privately arranged.</em>]} />
            <p data-b="" style={{ ["--i" as string]: 3 }} className="max-w-[50ch] text-[clamp(15px,1.25vw,18px)] leading-relaxed text-[#ECE6DA]/80">
              Tailor-made journeys from South Africa. Live rates from our suppliers, a concierge at any hour, and a consultant who has stood where you are going.
            </p>
            <div data-b="" style={{ ["--i" as string]: 4 }} className="flex flex-wrap gap-3">
              <a href={enquire} className={btn}>Plan a journey <ArrowRight className="h-4 w-4" strokeWidth={1.5} /></a>
              <a href="#destinations" className={ghost}>Where we go</a>
            </div>
          </div>
          <div data-b="" style={{ ["--i" as string]: 5 }} className="hidden lg:block"><BookingDemo /></div>
        </div>
        <span className="ent-rule max-w-full opacity-60" />
        <ul data-b="" style={{ ["--i" as string]: 6 }} className={`grid grid-cols-2 gap-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ECE6DA]/70 md:grid-cols-4`}>
          <li>Live supplier rates</li><li>Quotes within 24 hours</li><li>Concierge at any hour</li><li>Pay online, securely</li>
        </ul>
      </div>
    </div>
  );
}

/** The live-booking widget: a search that types itself in, checks the suppliers and finds a room. Example data. */
const FIELDS: [string, string][] = [["Destination", "Mauritius, south-west coast"], ["Dates", "12 – 19 April 2027"], ["Guests", "2 adults · 1 room"]];

export function BookingDemo() {
  const { active } = useSlide();
  const [t, setT] = useState(9999);
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setT(0);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const s = now - start;
      setT(s);
      if (s < 9000) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  // Each field types in turn (1.2s in), then the search runs, then the result settles.
  const typed = FIELDS.map(([, v], i) => {
    const begin = 1200 + i * 1150;
    return v.slice(0, Math.max(0, Math.floor((t - begin) / 38)));
  });
  const typingAt = typed.findIndex((v, i) => v.length < FIELDS[i]![1].length);
  const searchStart = 1200 + FIELDS.length * 1150 + 200;
  const searching = t >= searchStart && t < searchStart + 1600;
  const found = t >= searchStart + 1600;
  const progress = Math.min(1, Math.max(0, (t - searchStart) / 1600));

  return (
    <div className="ml-auto w-full max-w-[420px] border border-[#ECE6DA]/16 bg-[#0C1016]/55 p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <span className={`flex items-center gap-2.5 ${label} ${brass}`}><LiveDot /> Live availability</span>
        <Example />
      </div>
      <div className="mt-5 flex flex-col">
        {FIELDS.map(([k], i) => (
          <div key={k} className="grid grid-cols-[96px_1fr] items-baseline gap-3 border-b border-[#ECE6DA]/10 py-2.5">
            <span className={`text-[10.5px] font-semibold uppercase tracking-[0.2em] ${soft}`}>{k}</span>
            <span className={`min-h-[1.4em] text-[14.5px] ${typingAt === i && t > 1000 ? "ent-caret" : ""}`}>{typed[i]}</span>
          </div>
        ))}
      </div>
      <div className="relative mt-4 h-px bg-[#ECE6DA]/10">
        <span className="absolute inset-y-0 left-0 bg-[#D6C09A] transition-[width] duration-200" style={{ width: `${progress * 100}%` }} />
      </div>
      <div className="mt-4 min-h-[74px]">
        {searching && <p className={`text-[13px] ${soft}`}>Checking Beachcomber, Thompsons and our contracted rates…</p>}
        {found && (
          <div className="d-slide flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className={`${serif} text-[24px] leading-none`}>Paradis Beachcomber</span>
              <span className={`text-[12.5px] ${soft}`}>7 nights · half board · 2 rooms left</span>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-[10.5px] uppercase tracking-[0.18em] ${soft}`}>From, per person</span>
              <span className={`${serif} text-[26px] leading-none tabular-nums ${brass}`}>R30,600</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ the route map

/** Map box: 20°W to 62°E, 46°N to 38°S (Africa, Europe's south and the Indian Ocean), 10 units a degree. */
const BOX: [number, number, number, number] = [-20, 62, 46, -38];
const K = 10;
const xy = ([lon, lat]: [number, number]) => [(lon - BOX[0]) * K, (BOX[2] - lat) * K] as const;
const HOME: [number, number] = [28.05, -26.2];
const WHERE: Record<string, [number, number]> = {
  mauritius: [57.6, -20.3], zanzibar: [39.2, -6.2], "victoria-falls": [25.85, -17.93], kruger: [31.6, -24.6], "cape-town": [18.6, -33.95], santorini: [25.45, 36.4],
};

function arc(to: [number, number]) {
  const [x1, y1] = xy(HOME);
  const [x2, y2] = xy(to);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const lift = Math.min(160, len * 0.32);
  // bend to the left of travel
  return `M${x1} ${y1} Q${mx + (dy / len) * lift} ${my - (dx / len) * lift} ${x2} ${y2}`;
}

export function RouteMap({ n = "01" }: { n?: string }) {
  const dots = useMemo(() => flatDots(1.6, BOX), []);
  const [on, setOn] = useState<string | null>(null);
  const W = (BOX[1] - BOX[0]) * K, H = (BOX[2] - BOX[3]) * K;
  const [hx, hy] = xy(HOME);
  const pick = DESTINATIONS.find((d) => d.slug === on);

  return (
    <div className="grid grid-cols-1 min-h-full items-center gap-[clamp(24px,4vw,72px)] lg:grid-cols-[.9fr_1.1fr]">
      <div className="flex flex-col gap-6 [@media(max-height:760px)]:gap-4 max-[860px]:gap-4">
        <Eyebrow n={n}>Where we go</Eyebrow>
        <Mask className={h2} lines={["Six places,", <em key="e" className="text-[#D6C09A]">known by heart.</em>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[44ch] text-[15px] leading-relaxed [@media(max-height:760px)]:text-[14px] max-[860px]:hidden ${soft}`}>
          From a long weekend in the bush to the Greek islands. Every route starts in Johannesburg, and every hotel on it has been stayed in by someone in the office.
        </p>
        <ul className="ent-routes flex flex-col" onMouseLeave={() => setOn(null)}>
          {DESTINATIONS.map((d, i) => (
            <li key={d.slug} data-b="" style={{ ["--i" as string]: 3 + i * 0.5 }}>
              <a href={`${BASE}/destinations/${d.slug}`} onMouseEnter={() => setOn(d.slug)} onFocus={() => setOn(d.slug)}
                className={`group grid grid-cols-[52px_1fr_auto] items-baseline gap-3 border-t border-[#ECE6DA]/10 py-[clamp(7px,1.3vh,12px)] max-[860px]:min-h-11 max-[860px]:items-center transition-colors duration-500 ${on === d.slug ? "text-[#D6C09A]" : ""}`}>
                <span className={`text-[11px] font-semibold tracking-[0.18em] ${on === d.slug ? brass : soft}`}>{d.code}</span>
                <span className={`${serif} text-[clamp(20px,1.7vw,26px)] leading-none`}>{d.name}</span>
                <span className={`ent-sp-hide text-[12px] tabular-nums ${soft}`}>{d.flight.replace(" from JNB", "")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div data-b="" style={{ ["--i" as string]: 2 }} className="relative mx-auto w-full max-w-[min(700px,calc(100svh-250px))] max-[860px]:max-w-[23svh]">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="A map of our routes from Johannesburg" className="h-auto w-full">
          <g fill="#ECE6DA" fillOpacity=".16">
            {dots.map(([lon, lat], i) => {
              const [x, y] = xy([lon, lat]);
              return <circle key={i} cx={x} cy={y} r="2.6" />;
            })}
          </g>
          {DESTINATIONS.map((d, i) => {
            const to = WHERE[d.slug]!;
            const [x, y] = xy(to);
            const lit = on === d.slug;
            const dim = on && !lit;
            return (
              <g key={d.slug} style={{ ["--i" as string]: i }} opacity={dim ? 0.28 : 1} className="transition-opacity duration-500">
                <path d={arc(to)} pathLength={1} fill="none" stroke={lit ? "#D6C09A" : "#B8996A"} strokeWidth={lit ? 2.4 : 1.4} className="ent-arc" />
                <g className="ent-pin" style={{ ["--i" as string]: i }}>
                  <circle cx={x} cy={y} r={lit ? 7 : 5} fill="#0C1016" stroke="#D6C09A" strokeWidth="1.6" />
                  <text x={x > W - 90 ? x - 12 : x + 12} y={y + 5} textAnchor={x > W - 90 ? "end" : "start"} fill={lit ? "#D6C09A" : "#ECE6DA"} fontSize="17" fontWeight="600" letterSpacing="2.5" fontFamily="Instrument Sans, sans-serif">{d.code}</text>
                </g>
              </g>
            );
          })}
          <circle cx={hx} cy={hy} r="14" fill="#D6C09A" className="ent-pulse" opacity=".5" />
          <circle cx={hx} cy={hy} r="6.5" fill="#D6C09A" />
          <text x={hx - 14} y={hy + 30} fill="#D6C09A" fontSize="17" fontWeight="600" letterSpacing="2.5" textAnchor="end" fontFamily="Instrument Sans, sans-serif">JNB</text>
        </svg>
        <div className={`pointer-events-none absolute right-0 bottom-0 w-[44%] max-w-[260px] transition-all duration-700 ${pick ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
          {pick && <MapCard d={pick} />}
        </div>
      </div>
    </div>
  );
}

function MapCard({ d }: { d: Destination }) {
  return (
    <div className="border border-[#ECE6DA]/14 bg-[#0C1016]/85 backdrop-blur">
      <img src={d.photos[0]} alt="" className="aspect-[16/10] w-full object-cover" />
      <div className="flex flex-col gap-1 p-4">
        <span className={`text-[10.5px] font-semibold uppercase tracking-[0.2em] ${brass}`}>{d.region}</span>
        <span className="text-[13px] leading-snug">{d.tagline}</span>
      </div>
    </div>
  );
}

/** The figures under a page title: counters that tick up when the slide arrives. */
export function Figures({ items, note }: { items: [number, (n: number) => string, string][]; note?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
        {items.map(([to, fmt, what], i) => (
          <div key={what} data-b="" style={{ ["--i" as string]: 3 + i }} className="flex flex-col gap-2 border-t border-[#ECE6DA]/14 pt-4">
            <dt className={`order-2 text-[12.5px] ${soft}`}>{what}</dt>
            <dd className={`${serif} order-1 text-[clamp(40px,4.4vw,68px)] leading-none`}><Counter to={to} format={fmt} /></dd>
          </div>
        ))}
      </dl>
      {note && <p className={`text-[11px] tracking-[0.06em] ${soft}`}>{note}</p>}
    </div>
  );
}

// ------------------------------------------------------------------ the enquiry

/** The enquiry every page ends on. On a destination page `place` fills in "Where to". */
export function Enquire({ n, place, children }: { n?: string | undefined; place?: string | undefined; children?: ReactNode }) {
  const { status, onSubmit, sending } = useEnquiry((fd) => ({ travel_dates: monthWords(String(fd.get("travel_dates") ?? "")) }));
  const field = "flex min-w-0 flex-col gap-1";
  const fieldLabel = `text-[10.5px] font-semibold uppercase tracking-[0.22em] ${soft}`;

  return (
    <div className="flex min-h-full flex-col gap-8 max-[860px]:gap-3">
      <div className="grid grid-cols-1 flex-1 items-center gap-[clamp(28px,6vw,110px)] lg:grid-cols-[.9fr_1.1fr] max-[860px]:gap-[18px]">
        <div className="flex flex-col gap-6 max-[860px]:gap-4">
          <Eyebrow n={n}>Plan a journey</Eyebrow>
          <Mask className={h2} lines={place ? [`Plan ${place}`, <em key="e" className="text-[#D6C09A]">with us.</em>] : ["Begin with", <em key="e" className="text-[#D6C09A]">a conversation.</em>]} />
          <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[44ch] text-[15px] leading-relaxed max-[860px]:hidden ${soft}`}>
            Tell us roughly where and when. A consultant prices the trip by hand and replies within a working day. Free, and without obligation.
          </p>
          <div data-b="" style={{ ["--i" as string]: 3 }} className="flex flex-col gap-2 text-[14px] max-[860px]:hidden">
            <a href={tel} className="hover:text-[#D6C09A]">{contact.phoneDisplay}</a>
            <a href={mailto} className="hover:text-[#D6C09A]">{contact.email}</a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#D6C09A]"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
          </div>
        </div>
        <div data-b="" style={{ ["--i" as string]: 3 }}>
          {status.kind === "sent" ? <WhatHappensNow /> : (
            <form onSubmit={onSubmit} className="ent-enquire grid grid-cols-1 gap-x-8 gap-y-5 [@media(max-height:820px)]:gap-y-3 border border-[#ECE6DA]/12 bg-[#0E131B]/80 p-[clamp(20px,3vw,40px)] backdrop-blur sm:grid-cols-2 max-[860px]:grid-cols-2 max-[860px]:gap-x-3 max-[860px]:gap-y-2.5 max-[860px]:p-4">
              <label className={field}>
                <span className={fieldLabel}>Where to</span>
                <select name="destination" className={input} defaultValue={place ?? ""}>
                  {place && <option>{place}</option>}
                  {!place && <option value="">Choose a place</option>}
                  {DESTINATIONS.filter((d) => d.name !== place).map((d) => <option key={d.slug}>{d.name}</option>)}
                  <option>A cruise</option>
                  <option>Somewhere else</option>
                </select>
              </label>
              <label className={field}>
                <span className={fieldLabel}>When</span>
                <input type="month" name="travel_dates" className={input} />
              </label>
              <label className={field}>
                <span className={fieldLabel}>Travellers</span>
                <select name="travellers" className={input}>
                  <option>2 adults</option><option>A family</option><option>Just me</option><option>A group (6+)</option><option>A company trip</option>
                </select>
              </label>
              <label className={field}>
                <span className={fieldLabel}>Your name</span>
                <input name="name" required autoComplete="name" className={input} />
              </label>
              <label className={field}>
                <span className={fieldLabel}>Email</span>
                <input type="email" name="email" required autoComplete="email" className={input} />
              </label>
              <label className={field}>
                <span className={fieldLabel}>Phone (optional)</span>
                <input type="tel" name="phone" autoComplete="tel" className={input} />
              </label>
              <div className="flex flex-col gap-4 sm:col-span-2 max-[860px]:col-span-2 max-[860px]:gap-3">
                <Consent />
                <BotTrap />
                <div className="flex flex-wrap items-center gap-5">
                  <button type="submit" disabled={sending} className={btn}>{sending ? "Sending…" : "Send my request"} <ArrowRight className="h-4 w-4" strokeWidth={1.5} /></button>
                  <span className={`text-[12.5px] max-[860px]:hidden ${soft}`}>A person prices every quote.</span>
                </div>
                <FormStatus status={status} className={brass} />
              </div>
            </form>
          )}
        </div>
      </div>
      <div className="ent-sp-hide contents">{children}</div>
    </div>
  );
}

/** After the enquiry is sent: the WhatsApp and email updates the client will get, shown as examples. */
function WhatHappensNow() {
  return (
    <div role="status" className="d-slide flex flex-col gap-5 border border-[#ECE6DA]/12 bg-[#0E131B]/80 p-[clamp(20px,3vw,40px)]">
      <span className={`${label} ${brass}`}>Received · what happens now</span>
      <p className={`${serif} text-[30px] leading-tight`}>Thank you. Your consultant prices the trip today, and you will hear from us like this:</p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-2 border-l border-[#B8996A] bg-[#ECE6DA]/[.04] p-4 text-[13.5px]">
          <span className={`flex items-center gap-2 text-[11px] ${soft}`}><MessageCircle className="h-3.5 w-3.5" /> WhatsApp · example</span>
          <p>Hello, it's Thandi from {BRAND.name}. Your Mauritius quote <b>Q-1042</b> is ready: 7 nights, half board, flights and transfers. Tap to view and accept.</p>
        </div>
        <div className="flex flex-col gap-1 border-l border-[#ECE6DA]/30 bg-[#ECE6DA]/[.04] p-4 text-[13.5px]">
          <span className={`flex items-center gap-2 text-[11px] ${soft}`}><Mail className="h-3.5 w-3.5" /> Email · example</span>
          <b>Your quote is ready: Mauritius, April 2027</b>
          <span className={soft}>The day-by-day itinerary, prices and photographs, with a button to accept and pay the deposit online.</span>
        </div>
      </div>
    </div>
  );
}
