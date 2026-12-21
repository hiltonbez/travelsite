// Postcard — coastal holidays, timeless and personal (Classic). One of the webdev.aifundi.io sample sites.
// A full-screen deck (src/site-kit/deck.tsx). Sea blues and sand; postal details (a postmark, coordinates) used sparingly.
// Fictional agency identity; holidays and letters are example content, live packages come from the real feed.
import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Loader2, X } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { LivePackages } from "@/site-kit/live-packages";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { SitePagesNav } from "@/site-kit/frame";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact, tel, mailto } from "@/designs/shared";
import leMorne from "@/assets/places/mauritius-1.jpg";
import mauritiusLagoon from "@/assets/places/mauritius-2.jpg";
import zanzibar from "@/assets/places/zanzibar-1.jpg";
import zanzibarBeach from "@/assets/places/zanzibar-2.jpg";
import santorini from "@/assets/places/santorini-3.jpg";
import capetown from "@/assets/places/capetown-3.jpg";
import resortDeck from "@/assets/resort-3.jpg";
import islands from "@/assets/islands.jpg";

/** Unsplash photos stored locally in public/images/postcard/ (credits in MEDIA.md). */
const u = (id: string, _w?: number) => `/images/postcard/${id}.webp`;

const IMG = {
  hero: "/images/studio/postcard-editorial.webp",
  rail: "/images/studio/rail.jpg",
  coastFilm: "/videos/studio/islands.mp4",
  manarola: u("1516483638261-f4dbaf036963"),
  phiphi: u("1534008897995-27a23e859048"),
  halong: u("1528127269322-539801943592"),
  bigsur: u("1510414842594-a61c69b5ae57"),
  boats: u("1506929562872-bb421503ef21", 1400),
  wave: u("1500375592092-40eb2168fd21", 1400),
  desk: u("1488646953014-85cb44e25828", 1400),
};

function goTo(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  a.hidden = true;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function Line({ children, i = 0 }: { children: ReactNode; i?: number }) {
  return (
    <span className="pc-line" style={{ ["--i" as string]: i } as CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

function Count({ to }: { to: number }) {
  const { active } = useSlide();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return setN(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let raf = 0;
    const t0 = performance.now() + 500;
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1400));
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, to]);
  return <>{n}</>;
}

function Eyebrow({ n, children, i = 0 }: { n: string; children: ReactNode; i?: number }) {
  return (
    <B as="p" i={i} className="pc-eyebrow">
      <span>{n}</span>
      {children}
    </B>
  );
}

/** The animated postmark: rings draw, the cancel lines follow, it settles with a press. */
function Postmark({ top = "POSTCARD · SUN-SET TRAVEL", date, className = "" }: { top?: string; date: string; className?: string }) {
  const id = `pm-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg className={`pc-postmark ${className}`} viewBox="0 0 220 120" aria-hidden="true">
      <defs>
        <path id={id} d="M 60 60 m -42 0 a 42 42 0 1 1 84 0 a 42 42 0 1 1 -84 0" />
      </defs>
      <g className="pc-pm-ring">
        <circle cx="60" cy="60" r="54" />
        <circle cx="60" cy="60" r="32" />
      </g>
      <text className="pc-pm-text">
        <textPath href={`#${id}`} startOffset="0">
          {top} ·
        </textPath>
      </text>
      <text className="pc-pm-date" x="60" y="64" textAnchor="middle">
        {date}
      </text>
      <g className="pc-pm-waves">
        {[30, 46, 62, 78, 94].map((y) => (
          <path key={y} d={`M118 ${y} q 12 -7 24 0 t 24 0 t 24 0 t 24 0`} />
        ))}
      </g>
    </svg>
  );
}

/* ——— Coasts by month ——— */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const COASTS = [
  { name: "Le Morne, Mauritius", sea: "Indian Ocean", at: "20.45° S · 57.31° E", months: [5, 6, 7, 8, 9, 10, 11, 12], img: leMorne, note: "Dry, breezy winter months; the lagoon at its clearest." },
  { name: "Zanzibar, east coast", sea: "Indian Ocean", at: "6.16° S · 39.19° E", months: [1, 2, 6, 7, 8, 9, 10, 12], img: zanzibar, note: "Between the rains: white sand, long low tides." },
  { name: "Santorini, Cyclades", sea: "Aegean Sea", at: "36.39° N · 25.46° E", months: [5, 6, 9, 10], img: santorini, note: "Warm sea, easier ferries, the caldera without August." },
  { name: "Cinque Terre, Liguria", sea: "Ligurian Sea", at: "44.13° N · 9.71° E", months: [4, 5, 6, 9, 10], img: IMG.manarola, note: "Swim off the rocks, walk the paths between villages." },
  { name: "Cape Town, Atlantic seaboard", sea: "Atlantic Ocean", at: "33.95° S · 18.38° E", months: [1, 2, 3, 11, 12], img: capetown, note: "Long light, cold clear water, sundowners on the rocks." },
  { name: "Krabi and Phi Phi, Thailand", sea: "Andaman Sea", at: "7.74° N · 98.77° E", months: [1, 2, 3, 4, 11, 12], img: IMG.phiphi, note: "Dry season on the Andaman coast; flat water for boats." },
  { name: "Ha Long Bay, Vietnam", sea: "Gulf of Tonkin", at: "20.91° N · 107.18° E", months: [3, 4, 5, 9, 10, 11], img: IMG.halong, note: "Mild weather for an overnight on the bay." },
  { name: "Big Sur, California", sea: "Pacific Ocean", at: "36.27° N · 121.81° W", months: [4, 5, 9, 10], img: IMG.bigsur, note: "The coast road between the fog seasons." },
];

function CoastsByMonth({ onPick }: { onPick: (place: string, month: string) => void }) {
  const [m, setM] = useState(10);
  const inSeason = COASTS.filter((c) => c.months.includes(m));
  const [pick, setPick] = useState(0);
  const coast = inSeason[Math.min(pick, inSeason.length - 1)]!;
  return (
    <div className="pc-s pc-coasts">
      <div className="pc-coasts-pic" aria-hidden="true">
        {COASTS.map((c) => (
          <img key={c.name} src={c.img} alt="" loading="lazy" className={c === coast ? "on" : ""} />
        ))}
        <div className="pc-coasts-cap">
          <span>{coast.at}</span>
          <span>{coast.sea}</span>
        </div>
      </div>
      <div className="pc-coasts-panel">
        <Eyebrow n="02">Where the water is good</Eyebrow>
        <B as="h2" i={1} className="pc-h2">
          Pick a month. <em>We’ll pick the coast.</em>
        </B>
        <B i={2}>
          <div className="pc-months" role="tablist" aria-label="Month of travel">
          {MONTHS.map((name, i) => {
            const n = COASTS.filter((c) => c.months.includes(i + 1)).length;
            return (
              <button
                key={name}
                role="tab"
                aria-selected={m === i + 1}
                onClick={() => {
                  setM(i + 1);
                  setPick(0);
                }}
                aria-label={`${name}: ${n} coasts in season`}
              >
                {name}
                <i style={{ ["--n" as string]: n } as CSSProperties} />
              </button>
            );
          })}
          </div>
        </B>
        <B i={3} className="pc-coast-list" key={m}>
          {inSeason.map((c, i) => (
            <div key={c.name} className={c === coast ? "on" : ""}>
              <button onMouseEnter={() => setPick(i)} onFocus={() => setPick(i)} onClick={() => setPick(i)} aria-pressed={c === coast}>
                <b>{c.name}</b>
                <small>{c.note}</small>
              </button>
              <a href="#enquire" onClick={() => onPick(c.name, MONTHS[m - 1]!)} aria-label={`Plan ${c.name} in ${MONTHS[m - 1]}`}>
                <ArrowUpRight size={16} />
              </a>
            </div>
          ))}
        </B>
      </div>
    </div>
  );
}

/* ——— Featured holidays ——— */
const HOLIDAYS = [
  {
    title: "Seven nights under Le Morne",
    where: "Mauritius · south-west coast",
    img: mauritiusLagoon,
    lines: ["Return flights from Johannesburg", "Lagoon-facing room, half board", "One morning on the water with a local skipper"],
    tilt: -4,
  },
  {
    title: "Stone Town, then the sand",
    where: "Zanzibar · nine nights",
    img: zanzibarBeach,
    lines: ["Two nights in Stone Town", "Seven nights on the east coast", "A spice farm and a dhow at sunset"],
    tilt: 2,
  },
  {
    title: "The Cyclades, island by island",
    where: "Greece · eleven nights",
    img: santorini,
    lines: ["Athens, Naxos, Paros, Santorini", "Ferries booked and timed for you", "Quiet rooms away from the cruise crowds"],
    tilt: 5,
  },
];

/* ——— Letters home ——— */
const LETTERS = [
  {
    from: "Paros",
    date: "14 SEP",
    title: "The ferry was late. The fish was not.",
    body: "We missed the 11:40 to Naxos and found a taverna in Naoussa instead. Your consultant had already moved our transfer by the time we’d ordered.",
    img: IMG.boats,
  },
  {
    from: "Le Morne",
    date: "02 JUL",
    title: "Winter, they called it. Twenty-six degrees.",
    body: "A note on July in Mauritius: the wind picks up in the afternoon, so book the snorkelling for the morning and the long lunch for after.",
    img: leMorne,
  },
  {
    from: "Cape Point",
    date: "20 JAN",
    title: "The Atlantic is cold. Get in anyway.",
    body: "Our favourite half-day from Cape Town: the coast road south, a swim at Buffels Bay and baboons who have no respect for your picnic.",
    img: IMG.wave,
  },
];

/* ——— Planner: write us a postcard ——— */
const PLACES = [
  { name: "Island time", img: zanzibar },
  { name: "A Mediterranean coast", img: santorini },
  { name: "The scenic railway", img: IMG.rail },
];

function PostcardWriter({ onBrief }: { onBrief: (destination: string, dates: string, travellers: string, notes: string) => void }) {
  const [place, setPlace] = useState(PLACES[0]!.name);
  const [pace, setPace] = useState("Slow mornings, open afternoons");
  const [people, setPeople] = useState(2);
  const [when, setWhen] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const selected = PLACES.find((p) => p.name === place)!;
  function submit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    onBrief(
      place,
      when,
      `${people} travellers`,
      `Our postcard: ${place}. The days should feel like: ${pace.toLowerCase()}. ${message || "Please help us choose the right place and arrangements."} Please confirm the actual destination, stays, transport and inclusions.`,
    );
    setTimeout(() => goTo("enquire"), 1100);
  }
  return (
    <div className="pc-s pc-writer">
      <div className="pc-writer-head">
        <Eyebrow n="06">Plan by postcard</Eyebrow>
        <B as="h2" i={1} className="pc-h2">
          Write to us from <em>the holiday you want.</em>
        </B>
        <B i={2}>
          <div className="pc-place-pick" role="radiogroup" aria-label="Choose the front of your postcard">
          {PLACES.map((p) => (
            <button key={p.name} role="radio" aria-checked={place === p.name} onClick={() => setPlace(p.name)}>
              <img src={p.img} alt="" loading="lazy" />
              <span>{p.name}</span>
            </button>
          ))}
          </div>
        </B>
      </div>
      <B i={3} className="pc-card-wrap">
        <form className={`pc-card ${sent ? "sent" : ""}`} onSubmit={submit}>
          <div className="pc-card-front" key={place}>
            <img src={selected.img} alt={`Front of your postcard: ${place.toLowerCase()}`} />
            <span>Wish we were here.</span>
          </div>
          <div className="pc-card-back">
            <p className="pc-dear">Dear Postcard,</p>
            <label>
              The days should feel like
              <select value={pace} onChange={(e) => setPace(e.target.value)}>
                <option>Slow mornings, open afternoons</option>
                <option>Some discovery, some downtime</option>
                <option>Something new every day</option>
              </select>
            </label>
            <div className="pc-row">
              <label>
                There will be
                <input type="number" min={1} max={12} value={people} onChange={(e) => setPeople(Math.min(12, Math.max(1, Number(e.target.value) || 1)))} />
              </label>
              <label>
                We could go
                <input value={when} onChange={(e) => setWhen(e.target.value)} maxLength={120} placeholder="a month, or dates" />
              </label>
            </div>
            <label>
              And we would love
              <textarea rows={2} maxLength={900} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="a room facing the water, one very good dinner…" />
            </label>
            <div className="pc-card-foot">
              <button className="pc-btn">
                Post it to a consultant <ArrowRight size={16} />
              </button>
            </div>
            <div className="pc-stamp" aria-hidden="true">
              <img src={selected.img} alt="" />
            </div>
            {sent && <Postmark className="pc-card-mark" date="TODAY" top="RECEIVED · POSTCARD TRAVEL" />}
          </div>
        </form>
      </B>
    </div>
  );
}

/* ——— Concierge preview ——— */
const SAMPLE = [
  { who: "You", text: "Somewhere warm in July with two kids under ten. Short flights if possible." },
  {
    who: "Concierge",
    text: "July is a good month for Mauritius or Zanzibar: both are dry, and both are a direct flight from Johannesburg. Would a calm lagoon for the children matter more, or a bit of culture?",
  },
  { who: "You", text: "Calm lagoon, please. And a kids’ club." },
];

function ConciergePreview() {
  const { active } = useSlide();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!active) return setShown(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(SAMPLE.length);
    const ts = SAMPLE.map((_, i) => setTimeout(() => setShown(i + 1), 900 + i * 1500));
    return () => ts.forEach(clearTimeout);
  }, [active]);
  return (
    <div className="pc-chat" aria-label="Example conversation">
      <p className="pc-mono">Example conversation · AI concierge</p>
      {SAMPLE.slice(0, shown).map((m, i) => (
        <div key={i} data-who={m.who}>
          <small>{m.who}</small>
          <p>{m.text}</p>
        </div>
      ))}
      {shown < SAMPLE.length && active && (
        <div className="pc-typing" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
}

function CoastFilm() {
  const { active } = useSlide();
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (active && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    else el.pause();
  }, [active]);
  return <video ref={v} src={IMG.coastFilm} poster={islands} muted loop playsInline preload="none" aria-hidden="true" />;
}

/* ——— Page ——— */
export function PostcardSite() {
  const [chat, setChat] = useState(false);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [travellers, setTravellers] = useState("");
  const [notes, setNotes] = useState("");
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: [notes && `Planning notes: ${notes}`, String(fd.get("message") || "")].filter(Boolean).join("\n\n"),
  }));
  function brief(dest: string, when = "", who = "", n = "") {
    setDestination(dest);
    if (when) setDates(when);
    if (who) setTravellers(who);
    setNotes(n);
  }
  const [today, setToday] = useState("SUN-SET");
  useEffect(() => setToday(new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase()), []);

  const header = (
    <header className="pc-head">
      <a href="#top" className="pc-mark" aria-label="Postcard, back to the start">
        Postcard
        <small>Coastal holidays · personally planned</small>
      </a>
      <nav aria-label="Chapters">
        <a href="#coasts">Coasts</a>
        <a href="#holidays">Holidays</a>
        <a href="#letters">Letters</a>
        <a href="#write">Plan</a>
      </nav>
      <div className="pc-head-cta">
        <button type="button" onClick={() => setChat(true)}>
          Concierge
        </button>
        <a href="#enquire" className="pc-btn pc-btn-sm">
          Enquire
        </a>
      </div>
    </header>
  );

  return (
    <>
    <div className="pc-wrap">
      <Deck className="pc" header={header} label="Postcard" theme={{ accent: "#2F6A86", font: "'Jost', system-ui, sans-serif" }} autoplay>
        {/* 01 — Hero */}
        <Slide name="Wish you were here" tone="light" id="top" dwell={9000}>
          <div className="pc-s pc-hero">
            <div className="pc-hero-frame">
              <div className="pc-hero-img">
                <img src={IMG.hero} alt="A shaded terrace with a straw hat and coffee, above a coastal town and the sea" fetchPriority="high" />
              </div>
              <div className="pc-hero-copy">
                <B as="p" i={0} className="pc-mono pc-hero-kicker">
                  Postcard No. 10 · From somewhere beautiful
                </B>
                <h1 className="pc-h1">
                  <Line i={1}>Wish you</Line>
                  <Line i={2}>
                    <em>were here.</em>
                  </Line>
                </h1>
                <B as="p" i={4} className="pc-hero-lede">
                  Coastal holidays to the islands, harbours and long beaches we know well. A consultant who listens,
                  and handles the detail so you don’t have to.
                </B>
                <B i={5} className="pc-actions">
                  <a href="#coasts" className="pc-btn pc-btn-light">
                    Find your coast <ArrowRight size={16} />
                  </a>
                  <a href="#enquire" className="pc-link">
                    Talk to a consultant
                  </a>
                </B>
              </div>
              <B i={3} className="pc-hero-mark">
                <Postmark date={today} />
              </B>
              <B i={6} className="pc-hero-foot pc-mono">
                <span>Indian Ocean</span>
                <span>Mediterranean</span>
                <span>Atlantic</span>
                <span>Andaman</span>
              </B>
            </div>
          </div>
        </Slide>

        {/* 02 — Coasts by month */}
        <Slide name="Coasts by month" tone="light" id="coasts">
          <CoastsByMonth onPick={(place, month) => brief(place, month, "", `Seasonal coast: ${place}, ${month}.`)} />
        </Slide>

        {/* 03 — Featured holidays */}
        <Slide name="Featured holidays" tone="light" id="holidays">
          <div className="pc-s pc-holidays">
            <div className="pc-holidays-head">
              <Eyebrow n="03">Featured holidays</Eyebrow>
              <B as="h2" i={1} className="pc-h2">
                Three postcards <em>we send most.</em>
              </B>
              <B as="p" i={2} className="pc-sub">
                Turn a card over for what is included. These are example holidays; your consultant prices them for
                your dates.
              </B>
            </div>
            <div className="pc-fan">
              {HOLIDAYS.map((h, i) => (
                <B i={3 + i} key={h.title} className="pc-flip" style={{ ["--tilt" as string]: `${h.tilt}deg` } as CSSProperties}>
                  <div className="pc-flip-inner" tabIndex={0} aria-label={`${h.title}. ${h.lines.join(". ")}`}>
                    <div className="pc-flip-front">
                      <img src={h.img} alt="" loading="lazy" />
                      <div>
                        <small className="pc-mono">{h.where}</small>
                        <h3>{h.title}</h3>
                      </div>
                    </div>
                    <div className="pc-flip-back">
                      <small className="pc-mono">{h.where}</small>
                      <h3>{h.title}</h3>
                      <ul>
                        {h.lines.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                      <a href="#enquire" onClick={() => brief(h.title, "", "", `Featured holiday: ${h.title} (${h.where}). ${h.lines.join("; ")}.`)}>
                        Plan this holiday <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </B>
              ))}
            </div>
          </div>
        </Slide>

        {/* 04 — Live packages */}
        <Slide name="Live offers" tone="light" id="offers">
          <div className="pc-s pc-live">
            <B i={0} className="pc-live-pic">
              <img src={resortDeck} alt="" loading="lazy" />
            </B>
            <div className="pc-live-body">
              <Eyebrow n="04" i={1}>
                Live from the supplier
              </Eyebrow>
              <B i={2} className="pc-live-pkgs">
                <LivePackages
                  onChoose={(d) => {
                    brief(d, "", "", `Live package: ${d}.`);
                    goTo("enquire");
                  }}
                />
              </B>
            </div>
          </div>
        </Slide>

        {/* 05 — Letters home */}
        <Slide name="Letters home" tone="dark" id="letters">
          <div className="pc-s pc-letters">
            <div className="pc-letters-head">
              <Eyebrow n="05">Letters home</Eyebrow>
              <B as="h2" i={1} className="pc-h2">
                Small notes from <em>the coast.</em>
              </B>
            </div>
            <div className="pc-letter-row">
              {LETTERS.map((l, i) => (
                <B i={2 + i} key={l.title} className="pc-letter">
                  <figure>
                    <img src={l.img} alt="" loading="lazy" />
                  </figure>
                  <div className="pc-letter-meta pc-mono">
                    <span>From {l.from}</span>
                    <span>{l.date}</span>
                  </div>
                  <h3>{l.title}</h3>
                  <p>{l.body}</p>
                  <a href="#enquire" onClick={() => brief(l.from, "", "", `From the letters: “${l.title}”`)}>
                    Ask about {l.from} <ArrowUpRight size={13} />
                  </a>
                </B>
              ))}
            </div>
            <B as="p" i={5} className="pc-fine">
              Example notes for this sample site.
            </B>
          </div>
        </Slide>

        {/* 06 — Plan by postcard */}
        <Slide name="Plan by postcard" tone="light" id="write">
          <PostcardWriter onBrief={(d, w, t, n) => brief(d, w, t, n)} />
        </Slide>

        {/* 07 — The people */}
        <Slide name="Why book with us" tone="dark" id="people">
          <div className="pc-s pc-people">
            <div className="pc-people-film" aria-hidden="true">
              <CoastFilm />
            </div>
            <div className="pc-people-copy">
              <Eyebrow n="07">Why book with us</Eyebrow>
              <B as="h2" i={1} className="pc-h2">
                We have stood on <em>most of these beaches.</em>
              </B>
              <div className="pc-stats">
                <B i={2}>
                  <b>
                    <Count to={1} />
                  </b>
                  <span>consultant who plans your holiday and answers when you call from the airport.</span>
                </B>
                <B i={3}>
                  <b>
                    <Count to={8} />
                  </b>
                  <span>coastlines we know first-hand and recommend without a brochure.</span>
                </B>
                <B i={4}>
                  <b>
                    <Count to={0} />
                  </b>
                  <span>call centres. Your enquiry is read by a person, the same day.</span>
                </B>
              </div>
              <B as="p" i={5} className="pc-fine">
                Illustrative agency promise for this sample site.
              </B>
            </div>
          </div>
        </Slide>

        {/* 08 — Concierge */}
        <Slide name="AI concierge" tone="light" id="concierge">
          <div className="pc-s pc-concierge">
            <div>
              <Eyebrow n="08">The concierge</Eyebrow>
              <B as="h2" i={1} className="pc-h2">
                Ask anything. <em>Even at 2 a.m.</em>
              </B>
              <B as="p" i={2} className="pc-sub">
                The AI concierge answers questions about seasons, flights and what suits children, then passes your
                conversation to a consultant who checks it all.
              </B>
              <B i={3} className="pc-actions">
                <button type="button" className="pc-btn" onClick={() => setChat(true)}>
                  Start a conversation <ArrowRight size={16} />
                </button>
                <a href="#enquire" className="pc-link pc-link-dark">
                  Or write to us
                </a>
              </B>
            </div>
            <B i={2}>
              <ConciergePreview />
            </B>
          </div>
        </Slide>

        {/* 09 — Enquiry */}
        <Slide name="Enquire" tone="dark" id="enquire">
          <div className="pc-s pc-enquire">
            <div className="pc-enquire-copy">
              <Eyebrow n="09">Send us a note</Eyebrow>
              <B as="h2" i={1} className="pc-h2">
                Where would you like <em>to be writing from?</em>
              </B>
              <B as="p" i={2} className="pc-sub">
                A consultant replies within one working day. No payment, no obligation, and no automated sequence of
                follow-up emails.
              </B>
              <B i={3} className="pc-contact-mini">
                <a href={tel}>{contact.phoneDisplay}</a>
                <a href={mailto}>{contact.email}</a>
              </B>
            </div>
            <B i={2} className="pc-form-wrap">
              <form className="pc-form" onSubmit={onSubmit}>
                <BotTrap />
                {notes && (
                  <aside className="pc-brief" aria-live="polite">
                    <span className="pc-mono">Attached to your note</span>
                    <p>{notes}</p>
                    <button type="button" onClick={() => setNotes("")} aria-label="Remove planning notes">
                      <X size={14} />
                    </button>
                  </aside>
                )}
                <div className="pc-grid">
                  <label>
                    Name
                    <input name="name" autoComplete="name" required maxLength={120} />
                  </label>
                  <label>
                    Email
                    <input name="email" type="email" autoComplete="email" required maxLength={200} />
                  </label>
                  <label>
                    Where to
                    <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} required maxLength={200} placeholder="A coast, an island, an idea" />
                  </label>
                  <label>
                    When
                    <input name="travel_dates" value={dates} onChange={(e) => setDates(e.target.value)} required maxLength={120} placeholder="e.g. July 2027" />
                  </label>
                  <label>
                    Who’s travelling
                    <input name="travellers" value={travellers} onChange={(e) => setTravellers(e.target.value)} required maxLength={200} placeholder="2 adults, children aged 6 and 9" />
                  </label>
                  <label>
                    <span>
                      Phone <i>(optional)</i>
                    </span>
                    <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
                  </label>
                </div>
                <label>
                  Anything else
                  <textarea name="message" rows={2} maxLength={2500} placeholder="Budget, a celebration, a fear of small planes…" />
                </label>
                <label className="pc-consent">
                  <input type="checkbox" required />
                  <span>
                    I agree that these details are sent to the demo agency through TribeTravel so a consultant can
                    contact me about this trip. <a href="/designs/postcard/privacy">Privacy (POPIA)</a>
                  </span>
                </label>
                <div className="pc-form-foot">
                  <button className="pc-btn pc-btn-light" disabled={sending || status.kind === "sent"}>
                    {sending ? "Sending…" : status.kind === "sent" ? "Received, thank you" : "Send my note"}
                    {sending ? <Loader2 size={16} className="pc-spin" /> : <ArrowRight size={16} />}
                  </button>
                  <FormStatus status={status} />
                </div>
              </form>
            </B>
          </div>
        </Slide>

        {/* 10 — Newsletter & contact */}
        <Slide name="Stay in touch" tone="light" id="contact">
          <div className="pc-s pc-end">
            <B i={0} className="pc-end-pic">
              <img src={IMG.desk} alt="" loading="lazy" />
            </B>
            <div className="pc-end-body">
              <Eyebrow n="10" i={1}>
                Stay in touch
              </Eyebrow>
              <B i={2}>
                <Newsletter id="postcard" />
              </B>
              <B i={3} className="pc-end-contact">
                <div>
                  <small className="pc-mono">Call</small>
                  <a href={tel}>{contact.phoneDisplay}</a>
                </div>
                <div>
                  <small className="pc-mono">Write</small>
                  <a href={mailto}>{contact.email}</a>
                </div>
                <div>
                  <small className="pc-mono">WhatsApp</small>
                  <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                    Message us
                  </a>
                </div>
              </B>
              <B i={4} className="pc-foot">
                <span className="pc-foot-mark">Postcard</span>
                <SitePagesNav id="postcard" current="home" />
                <small>Illustrative agency identity · a webdev.aifundi.io sample site</small>
              </B>
            </div>
          </div>
        </Slide>
      </Deck>
      <ConsentNotice id="postcard" />
      {chat && <ChatPanel onClose={() => setChat(false)} formHref="#enquire" />}
    </div>
    <DemoBadge name="Postcard" />
    </>
  );
}
