// Little / Big — a family travel studio's site, as a full-screen deck (src/site-kit/deck.tsx).
// Art direction: sun-bleached linen, sea-glass, ink and a little terracotta; Fraunces with Bricolage Grotesque;
// big candid photography. The signature: a "Grown-ups / Kids" switch that re-tells the whole site for whoever is
// holding the phone, an age-aware planner (planning.ts) and a hand-drawn line that draws itself.
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { LivePackages } from "@/site-kit/live-packages";
import { Newsletter } from "@/site-kit/newsletter";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact } from "@/designs/shared";
import { familyMatches } from "@/designs/studio/planning";

/** Unsplash photos stored locally in public/images/little-big/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/little-big/${id}.webp`;

type Voice = "big" | "little";
type Brief = { destination: string; dates?: string; travellers?: string; notes: string };

/** Moves the deck to a slide by its id (the deck follows in-page links). */
function goTo(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** A hand-drawn line that draws itself when its slide arrives. */
function Scribble({ d = "M4 16 C 60 4, 120 22, 180 10 S 290 4, 316 14", className = "" }: { d?: string; className?: string }) {
  return (
    <svg className={`lb-scribble ${className}`} viewBox="0 0 320 24" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} pathLength={1} />
    </svg>
  );
}

function Pic({ src, alt, className = "", pos }: { src: string; alt: string; className?: string; pos?: string }) {
  return (
    <figure className={`lb-pic ${className}`}>
      <img src={src} alt={alt} loading="lazy" style={pos ? { objectPosition: pos } : undefined} />
    </figure>
  );
}

const HERO = {
  big: {
    img: U("1475503572774-15a45e5d60b9"),
    alt: "A family of four walking along the waterline of a wide, empty beach",
    kicker: "Family holidays, planned by parents",
    h: ["A holiday that works", "for everyone.", "Including you."],
    p: "Connecting rooms confirmed in writing. Transfers short enough for a four-year-old. A kids’ club that actually takes four-year-olds. We read the small print so you can lie down.",
  },
  little: {
    img: U("1471286174890-9c112ffca5b4"),
    alt: "A small boy in a red T-shirt flexing his arms beside the water",
    kicker: "The kids’ version",
    h: ["There is a pool.", "It has a slide.", "Any questions?"],
    p: "Also: crabs, a boat with a glass floor, pancakes you choose yourself and a bedtime that is, frankly, negotiable. Show this page to a grown-up.",
  },
};

const STYLES = [
  {
    n: "01",
    name: "Island, at their pace",
    img: "/images/studio/coast.jpg",
    alt: "Turquoise water and a wide sandy beach",
    big: "One base, no repacking, a sundowner on the deck while someone else does bath time.",
    little: "Snorkel. Sandcastle. Ice cream. Repeat until told to stop.",
    meta: "Mauritius · Zanzibar · Seychelles",
  },
  {
    n: "02",
    name: "Safari, with room to play",
    img: U("1516426122078-c23e76319801", 1400),
    alt: "A safari vehicle in long grass at sunset",
    big: "Malaria-free reserves, family vehicles and a lodge pool for the long middle of the day.",
    little: "Real elephants. Really close. Bring your loudest whisper.",
    meta: "Madikwe · Eastern Cape · Kruger",
  },
  {
    n: "03",
    name: "Mountains through the window",
    img: "/images/studio/rail.jpg",
    alt: "A red train crossing green alpine countryside",
    big: "Scenic trains that do the driving, short walks with big views, hotels that like children.",
    little: "A train that goes up a mountain. Snow in summer. Cows with bells on.",
    meta: "Switzerland · Austria · Garden Route",
  },
  {
    n: "04",
    name: "Everyone under one roof",
    img: "/images/studio/family.jpg",
    alt: "Three generations of a family together on a beach at sunset",
    big: "Grandparents, cousins and one shared kitchen. Bedrooms far enough apart to stay friends.",
    little: "All the cousins. One house. Nobody goes to bed on time.",
    meta: "Villas · farm stays · lodges",
  },
];

const DAYS = [
  {
    id: "mru",
    tab: "Mauritius",
    title: "Eight nights in Mauritius, ages 3 and 7",
    sub: "One resort on the calm east coast, a 75-minute transfer, a family suite with a door that closes.",
    img: "/images/studio/coast.jpg",
    day: "Day 4, a typical one",
    rows: [
      ["06:50", "Everyone is up anyway. Breakfast before the buffet becomes a queue."],
      ["09:30", "Glass-bottom boat while the lagoon is flat. No snorkel needed for the three-year-old."],
      ["12:30", "Lunch in the shade, then the sacred nap. Yours too."],
      ["15:30", "Kids’ club for the seven-year-old. Sandcastle engineering for the three."],
      ["18:30", "Early supper. A hotel babysitter we have asked about, so you can have the second one."],
    ],
  },
  {
    id: "mdk",
    tab: "Madikwe",
    title: "Five nights in Madikwe, ages 6 and 10",
    sub: "A malaria-free reserve, a lodge that welcomes children on drives and a private vehicle so nobody shushes you.",
    img: U("1535941339077-2dd1c7963098", 1600),
    day: "Day 2, a typical one",
    rows: [
      ["05:45", "Hot chocolate by torchlight. The best wake-up call they will ever get."],
      ["06:15", "Morning drive, shorter for little legs. Ranger brings a tracking book."],
      ["11:00", "Pool, toasted sandwiches, a long and well-earned nothing."],
      ["15:30", "Bush walk around the lodge: dung beetles, spoor, a lesson in patience."],
      ["19:00", "Dinner under the stars, stories by the fire, asleep before the lions start."],
    ],
  },
  {
    id: "alp",
    tab: "Swiss Alps",
    title: "Nine nights by train, ages 9 and 12",
    sub: "Three bases, two scenic railways, one rule: never more than three hours on the move in a day.",
    img: "/images/studio/rail.jpg",
    day: "Day 6, a typical one",
    rows: [
      ["08:30", "Breakfast with a mountain in the window. Bags stay in the room today."],
      ["10:00", "Cogwheel train to the top. Snowball fight in July: compulsory."],
      ["13:00", "A short walk down to a farm restaurant. Rösti all round."],
      ["15:30", "Lake swim for the brave, cable car for the rest."],
      ["19:00", "Fondue. Someone drops their bread. Everyone remembers who."],
    ],
  },
];

const AGES_HINT = ["babe in arms", "toddler", "pre-schooler", "big kid", "tween", "teen"];
const ageWord = (a: number) => (a < 1 ? AGES_HINT[0] : a < 3 ? AGES_HINT[1] : a < 6 ? AGES_HINT[2] : a < 10 ? AGES_HINT[3] : a < 13 ? AGES_HINT[4] : AGES_HINT[5]);

function Planner({ voice, onBrief }: { voice: Voice; onBrief: (b: Brief) => void }) {
  const [ages, setAges] = useState<number[]>([4, 8]);
  const [interests, setInterests] = useState<string[]>(["Water play", "Wildlife"]);
  const [pace, setPace] = useState("Easy");
  const [rooms, setRooms] = useState("Family room");
  const matches = useMemo(() => familyMatches({ ages, interests, pace, rooms }), [ages, interests, pace, rooms]);
  const top = matches.slice(0, 2);
  const toggle = (x: string) => setInterests((s) => (s.includes(x) ? s.filter((y) => y !== x) : [...s, x]));
  const set = (i: number, d: number) => setAges((a) => a.map((v, j) => (j === i ? Math.min(17, Math.max(0, v + d)) : v)));
  return (
    <div className="lb-planner">
      <div className="lb-planner-in">
        <B i={1} className="lb-field">
          <span className="lb-label">Who’s coming (children’s ages)</span>
          <div className="lb-ages">
            {ages.map((a, i) => (
              <div className="lb-age" key={i}>
                <button type="button" aria-label={`Child ${i + 1} younger`} onClick={() => set(i, -1)}>
                  <Minus size={14} />
                </button>
                <span>
                  <b>{a}</b>
                  <small>{ageWord(a)}</small>
                </span>
                <button type="button" aria-label={`Child ${i + 1} older`} onClick={() => set(i, 1)}>
                  <Plus size={14} />
                </button>
                {ages.length > 1 && (
                  <button type="button" className="lb-age-x" aria-label={`Remove child ${i + 1}`} onClick={() => setAges((s) => s.filter((_, j) => j !== i))}>
                    <X size={12} />
                  </button>
                )}
              </div>
            ))}
            {ages.length < 6 && (
              <button type="button" className="lb-age-add" onClick={() => setAges((s) => [...s, 6])}>
                <Plus size={14} /> Add a child
              </button>
            )}
          </div>
        </B>
        <B i={2} className="lb-field">
          <span className="lb-label">{voice === "little" ? "Best bits" : "What they’re into"}</span>
          <div className="lb-chips" role="group" aria-label="Interests">
            {["Water play", "Wildlife", "Discovery", "Gentle walks", "Trains", "Slow days", "Together time"].map((x) => (
              <button type="button" key={x} aria-pressed={interests.includes(x)} onClick={() => toggle(x)}>
                {x}
              </button>
            ))}
          </div>
        </B>
        <B i={3} className="lb-field lb-two">
          <div>
            <span className="lb-label">Pace</span>
            <div className="lb-seg" role="group" aria-label="Pace">
              {["Easy", "Balanced"].map((x) => (
                <button type="button" key={x} aria-pressed={pace === x} onClick={() => setPace(x)}>
                  {x}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="lb-label">Sleeping</span>
            <div className="lb-seg" role="group" aria-label="Rooms">
              {["Family room", "Connecting rooms", "Shared villa"].map((x) => (
                <button type="button" key={x} aria-pressed={rooms === x} onClick={() => setRooms(x)}>
                  {x}
                </button>
              ))}
            </div>
          </div>
        </B>
      </div>
      <B i={4} className="lb-matches">
        <p className="lb-label" aria-live="polite">
          Best fits for {ages.length} {ages.length === 1 ? "child" : "children"} aged {ages.join(", ")}
        </p>
        {top.map((m, i) => (
          <article key={m.id} className={i === 0 ? "is-first" : ""}>
            <header>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{m.name}</h3>
            </header>
            <p className="lb-why">{m.reasons.length ? m.reasons.join(" · ") : "A sensible all-rounder"}</p>
            <ul>
              {m.checks.map((c) => (
                <li key={c}>We check: {c.toLowerCase()}</li>
              ))}
            </ul>
            {i === 0 && <p className="lb-note">{m.ageNote}</p>}
          </article>
        ))}
        <button
          type="button"
          className="lb-btn"
          onClick={() =>
            onBrief({
              destination: top[0]!.setting,
              travellers: `2 adults, children aged ${ages.join(", ")}`,
              notes: `Planner: ${top[0]!.name}. Children aged ${ages.join(", ")}. Interests: ${interests.join(", ") || "open"}. Pace: ${pace}. Sleeping: ${rooms}.`,
            })
          }
        >
          Send this to a planner <ArrowRight size={16} />
        </button>
      </B>
    </div>
  );
}

function Itineraries() {
  const [at, setAt] = useState(0);
  const d = DAYS[at]!;
  return (
    <div className="lb-itin">
      <B i={1} className="lb-itin-pic">
        {DAYS.map((x, i) => (
          <img key={x.id} src={x.img} alt="" className={i === at ? "is-on" : ""} loading="lazy" />
        ))}
        <span className="lb-tag">Example itinerary</span>
      </B>
      <div className="lb-itin-text">
        <B i={2} className="lb-tabs">
          <div role="tablist" aria-label="Example itineraries">
            {DAYS.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={i === at} onClick={() => setAt(i)}>
                {x.tab}
              </button>
            ))}
          </div>
        </B>
        <B i={3} className="lb-itin-head" >
          <h3 key={d.id}>{d.title}</h3>
          <p>{d.sub}</p>
        </B>
        <B i={4}>
          <p className="lb-label">{d.day}</p>
          <ol className="lb-day" key={d.id}>
            {d.rows.map(([t, s], i) => (
              <li key={t} style={{ ["--r" as string]: i }}>
                <time>{t}</time>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="lb-fine">Illustrative plan. Your consultant confirms properties, times and availability.</p>
        </B>
      </div>
    </div>
  );
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { active } = useSlide();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return setN(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let f = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) f = requestAnimationFrame(tick);
    };
    const s = setTimeout(() => (f = requestAnimationFrame(tick)), 500);
    return () => (clearTimeout(s), cancelAnimationFrame(f));
  }, [active, to]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

function Enquiry({ brief, setBrief, destination, setDestination }: { brief: Brief | null; setBrief: (b: Brief | null) => void; destination: string; setDestination: (s: string) => void }) {
  const [travellers, setTravellers] = useState("");
  const [dates, setDates] = useState("");
  useEffect(() => {
    if (brief?.travellers) setTravellers(brief.travellers);
    if (brief?.dates) setDates(brief.dates);
  }, [brief]);
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: `Design: Little / Big (Family).${brief ? ` Planner brief: ${brief.notes}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  return (
    <form className="lb-form" onSubmit={onSubmit}>
      <BotTrap />
      {brief && (
        <B i={2} className="lb-brief">
          <span className="lb-label">From the planner</span>
          <p>{brief.notes}</p>
          <button type="button" aria-label="Clear the planner brief" onClick={() => setBrief(null)}>
            <X size={14} />
          </button>
        </B>
      )}
      <B i={3} className="lb-grid">
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          Where, roughly
          <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="An island, a safari, no idea yet" required maxLength={200} />
        </label>
        <label>
          When
          <input name="travel_dates" value={dates} onChange={(e) => setDates(e.target.value)} placeholder="School holidays, July 2027" required maxLength={120} />
        </label>
        <label>
          Who (and the kids’ ages)
          <input name="travellers" value={travellers} onChange={(e) => setTravellers(e.target.value)} placeholder="2 adults, kids aged 4 and 8" required maxLength={200} />
        </label>
        <label>
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label className="lb-wide">
          The thing that would make or break it
          <textarea name="message" rows={2} placeholder="A cot. A pool fence. A grandmother who doesn’t do stairs." maxLength={3000} />
        </label>
      </B>
      <B i={4} className="lb-form-foot">
        <label className="lb-consent">
          <input type="checkbox" required /> I agree that this request and my details go to the demo agency through TribeTravel so they can
          contact me about this trip. <a href="/designs/little-big/privacy">Privacy (POPIA)</a>
        </label>
        <button className="lb-btn" disabled={sending || status.kind === "sent"}>
          {sending ? "Sending…" : status.kind === "sent" ? "Received. Talk soon." : "Ask for two good options"} <ArrowUpRight size={16} />
        </button>
        <FormStatus status={status} className="lb-status" />
      </B>
    </form>
  );
}

export function LittleBigSite() {
  const [voice, setVoice] = useState<Voice>("big");
  const [chat, setChat] = useState(false);
  const [brief, setBrief] = useState<Brief | null>(null);
  const [destination, setDestination] = useState("");
  const hero = HERO[voice];
  const chooseBrief = (b: Brief) => {
    setBrief(b);
    setDestination(b.destination);
    goTo("plan");
  };
  const Say = ({ big, little }: { big: ReactNode; little: ReactNode }) => <>{voice === "big" ? big : little}</>;

  return (
    <div className={`lb lb-voice-${voice}`}>
      <header className="lb-head" data-deck-ignore>
        <a href="/designs/little-big" className="lb-logo" aria-label="Little / Big, home">
          Little<i>/</i>Big
        </a>
        <div className="lb-voice" role="group" aria-label="Read this site as">
          <span>Read as</span>
          <button type="button" aria-pressed={voice === "big"} onClick={() => setVoice("big")}>
            Grown-ups
          </button>
          <button type="button" aria-pressed={voice === "little"} onClick={() => setVoice("little")}>
            Kids
          </button>
        </div>
        <nav className="lb-nav" aria-label="Sections">
          <a href="#ways">Trips</a>
          <a href="#planner">Planner</a>
          <a href="#plan">Enquire</a>
        </nav>
      </header>

      <Deck theme={{ bg: "#F2ECE2", fg: "#1D2422", accent: "#B4643F", font: "'Bricolage Grotesque', sans-serif" }} autoplay label="Little / Big">
        <Slide name="Hello" tone="light" id="home">
          <section className="lb-hero" key={voice}>
            <div className="lb-hero-text">
              <B i={0} as="p" className="lb-kicker">
                {hero.kicker}
              </B>
              <h1 className="lb-display">
                {hero.h.map((l, i) => (
                  <span className="lb-mask" key={l}>
                    <span style={{ ["--i" as string]: i }}>{i === 2 ? <em>{l}</em> : l}</span>
                  </span>
                ))}
              </h1>
              <Scribble className="lb-hero-line" />
              <B i={4} as="p" className="lb-lede">
                {hero.p}
              </B>
              <B i={5} className="lb-row">
                <a className="lb-btn" href="#planner">
                  Plan it around the kids <ArrowRight size={16} />
                </a>
                <a className="lb-link" href="#days">
                  See a real day
                </a>
              </B>
            </div>
            <B i={1} className="lb-hero-pic">
              <img src={hero.img} alt={hero.alt} />
              <span className="lb-caption">{voice === "big" ? "Fig. 1 — the bit where nobody asks for a screen." : "Fig. 1 — strongest boy on the beach (self-reported)."}</span>
            </B>
          </section>
        </Slide>

        <Slide name="Four kinds of trip" tone="light" id="ways">
          <section className="lb-ways">
            <div className="lb-ways-head">
              <B i={0} as="p" className="lb-kicker">
                Four kinds of trip
              </B>
              <B i={1} as="h2" className="lb-h2">
                <Say big={<>Choose the shape. <em>We fill in the rest.</em></>} little={<>Pick one. <em>Then pick it again next year.</em></>} />
              </B>
            </div>
            <div className="lb-cols">
              {STYLES.map((s, i) => (
                <B i={2 + i} key={s.n} className="lb-col">
                  <a href="#planner">
                    <img src={s.img} alt={s.alt} loading="lazy" />
                    <span className="lb-col-n">{s.n}</span>
                    <span className="lb-col-body">
                      <strong>{s.name}</strong>
                      <span>{voice === "big" ? s.big : s.little}</span>
                      <small>{s.meta}</small>
                    </span>
                  </a>
                </B>
              ))}
            </div>
          </section>
        </Slide>

        <Slide name="Planner" tone="light" id="planner">
          <section className="lb-plan-slide">
            <div className="lb-side">
              <B i={0} as="p" className="lb-kicker">
                The planner
              </B>
              <B i={0} as="h2" className="lb-h2">
                <Say big={<>Start with the kids, <em>not the hotel.</em></>} little={<>How old are you? <em>Be honest.</em></>} />
              </B>
              <B i={1} as="p" className="lb-lede">
                A three-year-old and a nine-year-old need different things from the same week. Tell us their ages and we will show what fits, and exactly
                what we would check before you book.
              </B>
            </div>
            <Planner voice={voice} onBrief={chooseBrief} />
          </section>
        </Slide>

        <Slide name="A real day" tone="light" id="days">
          <section className="lb-days">
            <div className="lb-days-head">
              <B i={0} as="p" className="lb-kicker">
                What a day actually looks like
              </B>
              <B i={1} as="h2" className="lb-h2">
                <Say big={<>Planned around naps, <em>not brochures.</em></>} little={<>Breakfast, boat, pool, <em>pancakes.</em></>} />
              </B>
            </div>
            <Itineraries />
          </section>
        </Slide>

        <Slide name="Live prices" tone="light" id="live">
          <section className="lb-live">
            <div className="lb-live-head">
              <B i={0} as="p" className="lb-kicker">
                Live from the supplier
              </B>
              <B i={1} as="h2" className="lb-h2">
                Real rooms. <em>Today’s prices.</em>
              </B>
              <B i={2} as="p" className="lb-lede">
                Beachcomber family packages straight from the agency’s feed. Check your dates for a live room quote; nothing here is a sample price.
              </B>
            </div>
            <B i={3} className="lb-live-feed">
              <LivePackages
                onChoose={(d) => {
                  setDestination(d);
                  goTo("plan");
                }}
              />
            </B>
          </section>
        </Slide>

        <Slide name="How it works" tone="dark" id="how">
          <section className="lb-how">
            <div>
              <B i={0} as="p" className="lb-kicker">
                How it works
              </B>
              <B i={1} as="h2" className="lb-h2">
                Two good options. <em>Not twenty.</em>
              </B>
              <ol className="lb-steps">
                {[
                  ["Tell us about the kids", "Ages, sleep, food, fears, the one who gets carsick. Ten minutes on the phone or the form."],
                  ["We shortlist", "Two options, sometimes three, with the reasons. No forty-tab spreadsheet."],
                  ["We check the small print", "Cots, connecting doors, kids’ club ages, transfer times. Confirmed with the property in writing."],
                  ["You go. We stay on call.", "Your consultant on WhatsApp for the whole trip, including the bit at the airport."],
                ].map(([h, p], i) => (
                  <B i={2 + i} as="li" key={h}>
                    <span>0{i + 1}</span>
                    <div>
                      <b>{h}</b>
                      <p>{p}</p>
                    </div>
                  </B>
                ))}
              </ol>
            </div>
            <B i={3} className="lb-box">
              <p className="lb-label">In every trip</p>
              <ul>
                <li>Flights timed around bedtimes where the schedule allows</li>
                <li>Transfers with the right car seats, booked and confirmed</li>
                <li>Room layouts checked: who sleeps where, and behind which door</li>
                <li>Kids’ club ages and hours, asked not assumed</li>
                <li>A printed day-by-day, and the same on your phone</li>
                <li>One person who knows your family’s name</li>
              </ul>
            </B>
          </section>
        </Slide>

        <Slide name="Peace of mind" tone="light" id="trust">
          <section className="lb-trust">
            <B i={0} className="lb-trust-pic">
              <Pic src={U("1484665754804-74b091211472", 1400)} alt="A parent lifting a laughing toddler into the air outdoors" />
            </B>
            <div>
              <B i={1} as="p" className="lb-kicker">
                Peace of mind
              </B>
              <B i={2} as="h2" className="lb-h2">
                The unglamorous bits, <em>done properly.</em>
              </B>
              <div className="lb-stats">
                <B i={3}>
                  <b>
                    <Count to={90} />
                    <small>min</small>
                  </b>
                  <span>Our ceiling for a transfer with under-fives. Longer only if you say so.</span>
                </B>
                <B i={4}>
                  <b>
                    <Count to={24} />
                    <small>h</small>
                  </b>
                  <span>A real person to call while you travel. Not a ticketing system.</span>
                </B>
                <B i={5}>
                  <b>
                    <Count to={2} />
                  </b>
                  <span>Options per brief. Enough to choose, not enough to agonise.</span>
                </B>
              </div>
              <B i={6} as="p" className="lb-fine">
                For vaccinations, malaria and medicines we point you to a travel clinic; we don’t give medical advice. We always recommend travel insurance
                that covers every child. Illustrative agency commitments for this design.
              </B>
            </div>
          </section>
        </Slide>

        <Slide name="Ask at midnight" tone="dark" id="ask">
          <section className="lb-ask">
            <Pic src={U("1609220136736-443140cffec6", 1600)} alt="A father carrying two young children, one on his shoulders" className="lb-ask-bg" />
            <div className="lb-ask-in">
              <B i={0} as="p" className="lb-kicker">
                AI concierge
              </B>
              <B i={1} as="h2" className="lb-h2">
                23:40. Kids asleep. <em>You have questions.</em>
              </B>
              <B i={2} as="p" className="lb-lede">
                Our assistant answers the late-night ones: flight times, seasons, which reserves take six-year-olds on drives. A person checks anything
                you decide to book.
              </B>
              <B i={3} className="lb-prompts">
                {["Which islands are calm for a toddler in July?", "Can a five-year-old go on a game drive?", "Is a 10-hour flight with a baby mad?"].map((q) => (
                  <button key={q} type="button" onClick={() => setChat(true)}>
                    “{q}” <ArrowUpRight size={14} />
                  </button>
                ))}
              </B>
              <B i={4}>
                <button type="button" className="lb-btn lb-btn-light" onClick={() => setChat(true)}>
                  Open the assistant <ArrowRight size={16} />
                </button>
              </B>
            </div>
          </section>
        </Slide>

        <Slide name="Enquire" tone="light" id="plan">
          <section className="lb-enquire">
            <div className="lb-side">
              <B i={0} as="p" className="lb-kicker">
                Enquire
              </B>
              <B i={1} as="h2" className="lb-h2">
                <Say big={<>Tell us who’s coming. <em>We’ll do the rest.</em></>} little={<>Go and get a grown-up. <em>We’ll wait.</em></>} />
              </B>
              <B i={2} as="p" className="lb-lede">
                No payment, no obligation. A consultant replies within one working day with two options that fit your family.
              </B>
              <Scribble className="lb-side-line" d="M4 12 C 50 22, 90 2, 140 12 S 240 22, 316 8" />
            </div>
            <Enquiry brief={brief} setBrief={setBrief} destination={destination} setDestination={setDestination} />
          </section>
        </Slide>

        <Slide name="Say hello" tone="light" id="contact">
          <section className="lb-end">
            <B i={0} className="lb-end-pic">
              <Pic src={U("1559734840-f9509ee5677f", 1600)} alt="A family hugging at the edge of the sea" />
            </B>
            <div className="lb-end-text">
              <B i={1} as="p" className="lb-logo lb-logo-big">
                Little<i>/</i>Big
              </B>
              <B i={2} as="p" className="lb-lede">
                Family holidays, planned by parents. Small people, big trips, and the details in between.
              </B>
              <B i={3} className="lb-contact">
                <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </B>
              <B i={4} className="lb-news">
                <Newsletter id="little-big" />
              </B>
              <B i={5} as="p" className="lb-fine">
                Illustrative agency identity · a TribeTravel website design ·{" "}
                <a href="/designs/little-big/about">About</a> · <a href="/designs/little-big/contact">Contact</a> ·{" "}
                <a href="/designs/little-big/privacy">Privacy</a>
              </B>
            </div>
          </section>
        </Slide>
      </Deck>
      {chat && (
        <div className="lb-chat">
          <ChatPanel onClose={() => setChat(false)} />
        </div>
      )}
      <ConsentNotice id="little-big" />
      <DemoBadge name="Little / Big" tone="light" />
    </div>
  );
}
