// Sidequest — first big trips for 18 to 30s, as a full-screen deck (src/site-kit/deck.tsx).
// Art direction: a printed travel zine. Paper white, ink black and one cobalt, risograph-blue photography,
// Familjen Grotesk with Instrument Serif italics and Fragment Mono. Signatures: a "main quest / side quests" quest
// log per city, a budget receipt you can edit (planning.ts), a fold-out route and a crew calculator.
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact } from "@/designs/shared";
import { routeTotals, type RouteStop } from "@/designs/studio/planning";

/** Unsplash photos stored locally in public/images/sidequest/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/sidequest/${id}.webp`;
type Brief = { destination: string; travellers?: string; notes: string };

function goTo(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function useCount(to: number) {
  const { active } = useSlide();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return setN(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let f = 0;
    const t0 = performance.now() + 450;
    const tick = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / 1200));
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, [active, to]);
  return n;
}

/** A photograph printed in one blue ink, like a riso zine. */
function Riso({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`sq-riso ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
    </figure>
  );
}

const CITIES = [
  {
    id: "porto",
    name: "Porto",
    img: U("1555881400-74d7acaacd8b", 1600),
    alt: "Colourful houses stacked above the river in Porto",
    coords: "41.15° N, 8.61° W",
    quests: ["Eat a francesinha. Regret nothing.", "Sunset from the gardens above the bridge.", "Cross to Gaia for a port cellar tour."],
  },
  {
    id: "amsterdam",
    name: "Amsterdam",
    img: U("1534351590666-13e3e96b5017", 1600),
    alt: "A tree-lined canal in Amsterdam with boats and gabled houses",
    coords: "52.37° N, 4.90° E",
    quests: ["Rent a bike. Survive the bike lanes.", "Take the free ferry across the IJ.", "A Saturday morning at a street market."],
  },
  {
    id: "islands",
    name: "Greek Islands",
    img: U("1570077188670-e3a8d69ac5ff", 1600),
    alt: "White houses on a Greek island cliff above a deep blue sea",
    coords: "36.39° N, 25.46° E",
    quests: ["Ferry deck at 7am, coffee in hand.", "Find a beach with no sunbeds.", "Watch sunset from anywhere but the famous spot."],
  },
  {
    id: "bali",
    name: "Bali",
    img: U("1537996194471-e657df975ab4", 1600),
    alt: "A Balinese temple on the edge of a lake",
    coords: "8.34° S, 115.09° E",
    quests: ["Surf lesson in Canggu. Mostly falling off.", "Sunrise hike up Mount Batur.", "Learn one dish properly at a cooking class."],
  },
  {
    id: "halong",
    name: "Ha Long Bay",
    img: U("1528127269322-539801943592", 1600),
    alt: "Limestone islands rising out of the water in Ha Long Bay",
    coords: "20.91° N, 107.18° E",
    quests: ["Sleep a night on the water.", "Kayak into a hidden lagoon.", "Street food in Hanoi on the way back."],
  },
  {
    id: "cpt",
    name: "Cape Town",
    img: U("1580060839134-75a5edca2e99", 1600),
    alt: "Table Mountain above Cape Town",
    coords: "33.92° S, 18.42° E",
    quests: ["Lion’s Head at full moon.", "A surf lesson at Muizenberg.", "Bo-Kaap early, before everyone else."],
  },
];

const FOLD = [
  { city: "Porto", n: 4, q: "Rooftop, river, a francesinha" },
  { city: "Lisbon", n: 4, q: "Tram 28 at 8am, before the queue" },
  { city: "Lagos", n: 4, q: "Kayak the grottoes, sleep on the beach (not literally)" },
];

let uid = 0;
const mk = (city: string, nights: number): RouteStop => ({ id: `q${++uid}`, city, nights });

function QuestLog() {
  const [at, setAt] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const c = CITIES[at]!;
  return (
    <div className="sq-log">
      <B i={2} className="sq-cities" >
        <div role="tablist" aria-label="Main quests">
          {CITIES.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === at} onClick={() => setAt(i)}>
              <span className="sq-mono">{String(i + 1).padStart(2, "0")}</span>
              {x.name}
            </button>
          ))}
        </div>
      </B>
      <B i={3} className="sq-log-pic">
        {CITIES.map((x, i) => (
          <Riso key={x.id} src={x.img} alt={i === at ? x.alt : ""} className={i === at ? "is-on" : ""} />
        ))}
        <span className="sq-mono sq-coords">{c.coords}</span>
      </B>
      <B i={4} className="sq-quests">
        <p className="sq-mono">Main quest</p>
        <h3 key={c.id}>{c.name}</h3>
        <p className="sq-mono">Side quests</p>
        <ul key={c.id + "q"}>
          {c.quests.map((q, i) => {
            const k = `${c.id}:${i}`;
            const on = done.includes(k);
            return (
              <li key={k} style={{ ["--r" as string]: i }}>
                <button type="button" aria-pressed={on} onClick={() => setDone((d) => (on ? d.filter((x) => x !== k) : [...d, k]))}>
                  <span className="sq-box" aria-hidden="true" />
                  {q}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="sq-xp">
          <span className="sq-mono">XP</span> {done.length * 150} <span className="sq-mono">· tick a quest to earn some</span>
        </p>
      </B>
    </div>
  );
}

function Receipt({ onBrief }: { onBrief: (b: Brief) => void }) {
  const [stops, setStops] = useState<RouteStop[]>(() => [mk("Porto", 4), mk("Lisbon", 4), mk("Lagos", 3)]);
  const [daily, setDaily] = useState(1200);
  const [flights, setFlights] = useState("");
  const [crew, setCrew] = useState(3);
  const [city, setCity] = useState("");
  const { nights, days } = useMemo(() => routeTotals(stops), [stops]);
  const air = /^\d+$/.test(flights) ? Number(flights) : 0;
  const ground = daily * days;
  const total = ground + air;
  const R = (n: number) => `R${n.toLocaleString("en-ZA")}`;
  return (
    <div className="sq-receipt-wrap">
      <B i={1} className="sq-controls">
        <p className="sq-mono">Edit the route</p>
        {stops.map((s) => (
          <div key={s.id} className="sq-ctl">
            <span>{s.city}</span>
            <span className="sq-step">
              <button type="button" aria-label={`One night fewer in ${s.city}`} onClick={() => setStops((x) => x.map((y) => (y.id === s.id ? { ...y, nights: Math.max(1, y.nights - 1) } : y)))}>
                <Minus size={13} />
              </button>
              <em>{s.nights}</em>
              <button type="button" aria-label={`One night more in ${s.city}`} onClick={() => setStops((x) => x.map((y) => (y.id === s.id ? { ...y, nights: Math.min(14, y.nights + 1) } : y)))}>
                <Plus size={13} />
              </button>
              <button type="button" aria-label={`Remove ${s.city}`} onClick={() => setStops((x) => x.filter((y) => y.id !== s.id))}>
                <X size={13} />
              </button>
            </span>
          </div>
        ))}
        {stops.length < 6 && (
          <form
            className="sq-add"
            onSubmit={(e) => {
              e.preventDefault();
              const c = city.trim().slice(0, 80);
              if (c) setStops((s) => [...s, mk(c, 3)]), setCity("");
            }}
          >
            <label htmlFor="sq-city" className="sq-sr">
              Add a city
            </label>
            <input id="sq-city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="+ add a city" maxLength={80} />
          </form>
        )}
        <label className="sq-range">
          <span className="sq-mono">Daily spend, per person</span>
          <input type="range" min={500} max={4000} step={100} value={daily} onChange={(e) => setDaily(Number(e.target.value))} />
          <b>{R(daily)}</b>
        </label>
        <label className="sq-flights">
          <span className="sq-mono">Flights, if you know them (R)</span>
          <input inputMode="numeric" value={flights} onChange={(e) => setFlights(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="Leave blank, we’ll quote" />
        </label>
        <div className="sq-ctl">
          <span>Crew size</span>
          <span className="sq-step">
            <button type="button" aria-label="Fewer people" onClick={() => setCrew((c) => Math.max(1, c - 1))}>
              <Minus size={13} />
            </button>
            <em>{crew}</em>
            <button type="button" aria-label="More people" onClick={() => setCrew((c) => Math.min(8, c + 1))}>
              <Plus size={13} />
            </button>
          </span>
        </div>
      </B>
      <B i={2} className="sq-receipt" >
        <p className="sq-receipt-head">
          SIDEQUEST TRAVEL CO.
          <br />
          <span>Budget receipt · not a quote</span>
        </p>
        <ul>
          {stops.map((s) => (
            <li key={s.id}>
              <span>
                {s.city} × {s.nights}N
              </span>
              <span>{R(s.nights * daily)}</span>
            </li>
          ))}
          <li>
            <span>Travel day{days - nights === 1 ? "" : "s"}</span>
            <span>{R((days - nights) * daily)}</span>
          </li>
          <li>
            <span>Flights</span>
            <span>{air ? R(air) : "TBC"}</span>
          </li>
        </ul>
        <p className="sq-total">
          <span>Per person</span>
          <b>{R(total)}</b>
        </p>
        <p className="sq-total sq-total-sm">
          <span>Crew of {crew}</span>
          <span>{R(total * crew)}</span>
        </p>
        <p className="sq-receipt-foot">
          {nights} nights · {stops.length} cities
          <br />
          Your numbers, our maths. Real prices come from your planner.
        </p>
        <button
          type="button"
          className="sq-btn"
          disabled={!stops.length}
          onClick={() =>
            onBrief({
              destination: stops.map((s) => s.city).join(", "),
              travellers: `${crew} ${crew === 1 ? "person" : "people"}`,
              notes: `Budget receipt: ${stops.map((s) => `${s.city} ${s.nights}N`).join(", ")} (${nights} nights). Daily spend about R${daily} pp${air ? `, flights about R${air} pp` : ""}. Crew of ${crew}.`,
            })
          }
        >
          Send my receipt <ArrowRight size={16} />
        </button>
      </B>
    </div>
  );
}

function Crew() {
  const [mode, setMode] = useState<"bring" | "join">("bring");
  const [n, setN] = useState(6);
  const rooms = Math.ceil(n / 2);
  return (
    <div className="sq-crew">
      <B i={2} className="sq-switch">
        <div role="tablist" aria-label="Group trips">
          <button role="tab" aria-selected={mode === "bring"} onClick={() => setMode("bring")}>
            Bring the group chat
          </button>
          <button role="tab" aria-selected={mode === "join"} onClick={() => setMode("join")}>
            Join a crew
          </button>
        </div>
      </B>
      {mode === "bring" ? (
        <B i={3} className="sq-crew-body" key="bring">
          <p className="sq-lede">
            Your people, your dates. One planner, one route, one shared itinerary everyone can open, and per-person quotes so nobody fronts the lot.
          </p>
          <div className="sq-calc">
            <span className="sq-mono">How many of you?</span>
            <div className="sq-calc-row">
              <button type="button" aria-label="Fewer" onClick={() => setN((x) => Math.max(2, x - 1))}>
                <Minus size={16} />
              </button>
              <b>{n}</b>
              <button type="button" aria-label="More" onClick={() => setN((x) => Math.min(20, x + 1))}>
                <Plus size={16} />
              </button>
            </div>
            <p>
              That’s about <b>{rooms}</b> twin rooms, or {n >= 6 ? "a whole apartment or a private dorm" : "a shared apartment"}. {n > 10 ? "Big group: we’ll hold space early." : "Easy to book together."}
            </p>
          </div>
        </B>
      ) : (
        <B i={3} className="sq-crew-body" key="join">
          <p className="sq-lede">
            Travelling solo? Join a small crew of 18 to 30s on a set route with a leader who has done it before. Most people arrive alone. Nobody leaves
            that way.
          </p>
          <ul className="sq-joins">
            <li>
              <span className="sq-mono">Jun</span> Porto → Lisbon → Lagos <em>12N</em>
            </li>
            <li>
              <span className="sq-mono">Aug</span> Athens → Naxos → Ios <em>10N</em>
            </li>
            <li>
              <span className="sq-mono">Dec</span> Cape Town → Garden Route <em>9N</em>
            </li>
          </ul>
          <p className="sq-fine">Example departures for this design.</p>
        </B>
      )}
    </div>
  );
}

function Big({ to, label }: { to: number; label: string }) {
  const v = useCount(to);
  return (
    <div className="sq-big">
      <b>{v}</b>
      <span>{label}</span>
    </div>
  );
}

function Enquiry({ brief, setBrief, destination, setDestination }: { brief: Brief | null; setBrief: (b: Brief | null) => void; destination: string; setDestination: (s: string) => void }) {
  const [travellers, setTravellers] = useState("");
  useEffect(() => {
    if (brief?.travellers) setTravellers(brief.travellers);
  }, [brief]);
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: `Design: Sidequest (Youth).${brief ? ` ${brief.notes}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  return (
    <form className="sq-form" onSubmit={onSubmit}>
      <BotTrap />
      {brief && (
        <B i={2} className="sq-brief">
          <span className="sq-mono">Receipt attached</span>
          <p>{brief.notes}</p>
          <button type="button" aria-label="Remove the receipt" onClick={() => setBrief(null)}>
            <X size={14} />
          </button>
        </B>
      )}
      <B i={3} className="sq-grid">
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          Main quest
          <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Portugal, Bali, surprise me" required maxLength={200} />
        </label>
        <label>
          When
          <input name="travel_dates" placeholder="Gap year, from March" required maxLength={120} />
        </label>
        <label>
          Party
          <input name="travellers" value={travellers} onChange={(e) => setTravellers(e.target.value)} placeholder="Just me, 19" required maxLength={200} />
        </label>
        <label>
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label className="sq-wide">
          Side quests (optional)
          <textarea name="message" rows={2} placeholder="Things you must do, things you refuse to do" maxLength={3000} />
        </label>
      </B>
      <B i={4} className="sq-form-foot">
        <label className="sq-consent">
          <input type="checkbox" required /> I agree that this request and my details go to the demo agency through TribeTravel so they can contact me
          about this trip. <a href="/designs/sidequest/privacy">Privacy (POPIA)</a>
        </label>
        <button className="sq-btn" disabled={sending || status.kind === "sent"}>
          {sending ? "Sending…" : status.kind === "sent" ? "Quest accepted." : "Accept quest"} <ArrowUpRight size={16} />
        </button>
        <FormStatus status={status} className="sq-status" />
      </B>
    </form>
  );
}

const TICKER = ["Hostel friends", "Last-minute trains", "One night in Lisbon", "Ferry decks", "Surf lessons", "Night markets", "Wrong turns", "Right people"];

export function SidequestSite() {
  const [chat, setChat] = useState(false);
  const [brief, setBrief] = useState<Brief | null>(null);
  const [destination, setDestination] = useState("");
  const chooseBrief = (b: Brief) => {
    setBrief(b);
    setDestination(b.destination);
    goTo("plan");
  };
  return (
    <div className="sq">
      <header className="sq-head" data-deck-ignore>
        <a href="/designs/sidequest" className="sq-logo" aria-label="Sidequest, home">
          Sidequest<i>.</i>
        </a>
        <span className="sq-mono sq-issue">Issue 04 · Winter 2026</span>
        <nav aria-label="Sections">
          <a href="#quests">Quests</a>
          <a href="#receipt">Budget</a>
          <a href="#crew">Crews</a>
          <a href="#plan" className="sq-head-cta">
            Start
          </a>
        </nav>
      </header>

      <Deck theme={{ bg: "#F4F1EA", fg: "#111113", accent: "#2B3CFF", font: "'Familjen Grotesk', sans-serif" }} autoplay label="Sidequest">
        <Slide name="Cover" tone="light" id="home">
          <section className="sq-hero">
            <div className="sq-hero-text">
              <B i={0} as="p" className="sq-mono sq-kicker">
                First big trips · ages 18–30
              </B>
              <h1 className="sq-display">
                <span className="sq-mask">
                  <span style={{ ["--i" as string]: 0 }}>Main quest:</span>
                </span>
                <span className="sq-mask">
                  <span style={{ ["--i" as string]: 1 }}>
                    <em>get there.</em>
                  </span>
                </span>
                <span className="sq-mask">
                  <span style={{ ["--i" as string]: 2 }}>Side quests:</span>
                </span>
                <span className="sq-mask">
                  <span style={{ ["--i" as string]: 3 }}>
                    <em>everything else.</em>
                  </span>
                </span>
              </h1>
              <B i={4} as="p" className="sq-lede">
                Routes for first big trips, gap years and the summer after exams. We sort the trains, the beds and the boring bits, and leave the good
                detours to you.
              </B>
              <B i={5} className="sq-row">
                <a className="sq-btn" href="#quests">
                  Pick a main quest <ArrowRight size={16} />
                </a>
                <a className="sq-link" href="#receipt">
                  Do the budget maths
                </a>
              </B>
            </div>
            <B i={2} className="sq-strip" aria-hidden="true">
              <div>
                {[...CITIES, ...CITIES].map((c, i) => (
                  <Riso key={i} src={c.img.replace("w=1600", "w=700")} alt="" />
                ))}
              </div>
            </B>
            <B i={6} className="sq-ticker">
              <div aria-hidden="true">
                {[...TICKER, ...TICKER].map((t, i) => (
                  <span key={i}>
                    {t} <i>/</i>
                  </span>
                ))}
              </div>
            </B>
          </section>
        </Slide>

        <Slide name="Quest log" tone="light" id="quests">
          <section className="sq-quests-slide">
            <div className="sq-head-row">
              <B i={0} as="p" className="sq-mono sq-kicker">
                p. 02 — The quest log
              </B>
              <B i={1} as="h2" className="sq-h2">
                Choose a main quest. <em>Collect the side ones.</em>
              </B>
            </div>
            <QuestLog />
          </section>
        </Slide>

        <Slide name="Budget receipt" tone="light" id="receipt">
          <section className="sq-receipt-slide">
            <div className="sq-side">
              <B i={0} as="p" className="sq-mono sq-kicker">
                p. 03 — Money
              </B>
              <B i={0} as="h2" className="sq-h2">
                The receipt <em>before the trip.</em>
              </B>
              <B i={1} as="p" className="sq-lede">
                Set the nights and what you can spend a day. The receipt does the maths for you and your crew. When it looks right, send it and a planner
                prices it properly.
              </B>
            </div>
            <Receipt onBrief={chooseBrief} />
          </section>
        </Slide>

        <Slide name="Fold-out route" tone="dark" id="route">
          <section className="sq-fold-slide">
            <div className="sq-head-row">
              <B i={0} as="p" className="sq-mono sq-kicker">
                p. 04 — Fold-out
              </B>
              <B i={1} as="h2" className="sq-h2">
                Twelve nights, three cities, <em>one coastline.</em>
              </B>
            </div>
            <div className="sq-fold">
              {FOLD.map((f, i) => (
                <B i={2 + i} key={f.city} className="sq-panel">
                  <span className="sq-mono">
                    Stop {i + 1} · {f.n} nights
                  </span>
                  <h3>{f.city}</h3>
                  <p>
                    <span className="sq-mono">Side quest</span> {f.q}
                  </p>
                  {i < FOLD.length - 1 && <span className="sq-train sq-mono">Train → {FOLD[i + 1]!.city}</span>}
                </B>
              ))}
            </div>
            <B i={6} as="p" className="sq-fine">
              Example route. Your planner books trains, beds and anything with a cancellation policy.
            </B>
          </section>
        </Slide>

        <Slide name="How it works" tone="light" id="how">
          <section className="sq-how">
            <div className="sq-head-row">
              <B i={0} as="p" className="sq-mono sq-kicker">
                p. 05 — How it works
              </B>
              <B i={1} as="h2" className="sq-h2">
                Four levels. <em>No boss fight.</em>
              </B>
            </div>
            <ol className="sq-levels">
              {[
                ["Level 1", "Tell us the dream", "Where, when, who and roughly how much. Half a sentence is fine."],
                ["Level 2", "Get a route", "Real trains and real beds, with the travel days built in so you don’t lose a day to a bus."],
                ["Level 3", "Lock it in", "Book what needs booking. Leave room for the detours that make the trip."],
                ["Level 4", "Go", "Everything in one place on your phone, and a planner on WhatsApp if a train gets cancelled."],
              ].map(([l, h, p], i) => (
                <B i={2 + i} as="li" key={l}>
                  <span className="sq-mono">{l}</span>
                  <b>{h}</b>
                  <p>{p}</p>
                </B>
              ))}
            </ol>
          </section>
        </Slide>

        <Slide name="Crews" tone="light" id="crew">
          <section className="sq-crew-slide">
            <div className="sq-crew-left">
              <B i={0} as="p" className="sq-mono sq-kicker">
                p. 06 — Crews
              </B>
              <B i={1} as="h2" className="sq-h2">
                Bring your people. <em>Or meet them there.</em>
              </B>
              <B i={4} className="sq-bigs">
                <Big to={14} label="Max crew size on our small-group routes" />
                <Big to={30} label="Upper age. Lower age: 18" />
              </B>
            </div>
            <Crew />
            <B i={5} className="sq-crew-pic">
              <Riso src={U("1539635278303-d4002c07eae3", 1200)} alt="Four friends with backpacks laughing together on a mountain trail" />
            </B>
          </section>
        </Slide>

        <Slide name="Ask the NPC" tone="dark" id="ask">
          <section className="sq-ask">
            <B i={0} as="p" className="sq-mono sq-kicker">
              p. 07 — AI concierge
            </B>
            <B i={1} as="h2" className="sq-h2">
              Ask the friendly NPC. <em>It knows train times.</em>
            </B>
            <B i={2} className="sq-ask-grid">
              {["How do I get from Porto to Lagos?", "Is a hostel dorm safe if I’m on my own?", "What’s a realistic daily budget in Bali?", "Best month for the Greek islands?"].map((q, i) => (
                <button key={q} type="button" onClick={() => setChat(true)}>
                  <span className="sq-mono">Q{i + 1}</span>
                  {q}
                  <ArrowUpRight size={16} />
                </button>
              ))}
            </B>
            <B i={3} as="p" className="sq-fine">
              AI answers instantly; a human planner checks anything before you book.
            </B>
          </section>
        </Slide>

        <Slide name="Start" tone="light" id="plan">
          <section className="sq-enquire">
            <div className="sq-side">
              <B i={0} as="p" className="sq-mono sq-kicker">
                p. 08 — Start
              </B>
              <B i={1} as="h2" className="sq-h2">
                New quest <em>available.</em>
              </B>
              <B i={2} as="p" className="sq-lede">
                Tell us the rough idea. A planner replies within one working day with a route and real prices. No payment, no obligation.
              </B>
            </div>
            <Enquiry brief={brief} setBrief={setBrief} destination={destination} setDestination={setDestination} />
          </section>
        </Slide>

        <Slide name="Back cover" tone="dark" id="contact">
          <section className="sq-end">
            <B i={0} className="sq-end-pic">
              <Riso src={U("1506869640319-fe1a24fd76dc", 1800)} alt="A group of friends silhouetted against a low sun, arms in the air" />
            </B>
            <div className="sq-end-text">
              <B i={1} as="p" className="sq-logo sq-logo-big">
                Sidequest<i>.</i>
              </B>
              <B i={2} as="p" className="sq-lede">
                Take the scenic detour. First big trips for people with more curiosity than budget.
              </B>
              <B i={3} className="sq-contact">
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
                <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </B>
              <B i={4} className="sq-news">
                <Newsletter id="sidequest" />
              </B>
              <B i={5} as="p" className="sq-fine">
                Illustrative agency identity · a TribeTravel website design · <a href="/designs/sidequest/about">About</a> ·{" "}
                <a href="/designs/sidequest/contact">Contact</a> · <a href="/designs/sidequest/privacy">Privacy</a>
              </B>
            </div>
          </section>
        </Slide>
      </Deck>
      {chat && (
        <div className="sq-chat">
          <ChatPanel onClose={() => setChat(false)} />
        </div>
      )}
      <ConsentNotice id="sidequest" />
      <DemoBadge name="Sidequest" tone="light" />
    </div>
  );
}
