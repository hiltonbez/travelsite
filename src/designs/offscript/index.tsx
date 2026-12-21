// Offscript — friends' trips and small-group travel for 18 to 30s, as a full-screen deck (src/site-kit/deck.tsx).
// Art direction: a festival poster done by a serious studio. Black and off-white, one signal-orange accent used
// for type and lines only, high-contrast black-and-white photography, Big Shoulders Display with Archivo and
// JetBrains Mono. Signatures: a kinetic marquee, a line-up poster of destinations, a route builder (planning.ts).
import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact } from "@/designs/shared";
import { moveStop, routeTotals, type RouteStop } from "@/designs/studio/planning";

/** Unsplash photos stored locally in public/images/offscript/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/offscript/${id}.webp`;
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

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = items.map((x, i) => (
    <span key={i}>
      {x}
      <i aria-hidden="true">/</i>
    </span>
  ));
  return (
    <div className={`os-marquee ${reverse ? "is-rev" : ""}`} aria-hidden="true">
      <div>
        {row}
        {row}
      </div>
    </div>
  );
}

const LINEUP = [
  { tier: 1, name: "Porto", img: U("1555881400-74d7acaacd8b", 1800), note: "Riverside, cheap wine, steep streets. 4 nights is right." },
  { tier: 1, name: "Amsterdam", img: U("1534351590666-13e3e96b5017", 1800), note: "Bikes, canals, a museum you’ll actually like." },
  { tier: 1, name: "Bali", img: U("1537996194471-e657df975ab4", 1800), note: "Surf lessons, temples, rice terraces, one scooter rule." },
  { tier: 2, name: "Greek Islands", img: U("1570077188670-e3a8d69ac5ff", 1800), note: "Ferries at dawn, beaches by noon." },
  { tier: 2, name: "Ha Long Bay", img: U("1528127269322-539801943592", 1800), note: "A night on the water, kayaks in the morning." },
  { tier: 2, name: "Venice", img: U("1523906834658-6e24ef2386f9", 1800), note: "Go early, get lost, leave before the day-trippers." },
  { tier: 2, name: "Milan", img: U("1513581166391-887a96ddeafd", 1800), note: "Aperitivo on the canals. Dress up a bit." },
  { tier: 3, name: "Cape Town", img: "", note: "" },
  { tier: 3, name: "Zanzibar", img: "", note: "" },
  { tier: 3, name: "Mozambique", img: "", note: "" },
  { tier: 3, name: "Garden Route", img: "", note: "" },
  { tier: 3, name: "Lisbon", img: "", note: "" },
  { tier: 3, name: "Berlin", img: "", note: "" },
];

const SETS = [
  {
    id: "iberia",
    name: "The Iberian one",
    nights: 12,
    stops: [
      ["Barcelona", 4, "Arrive Thursday. Beach, then late dinner, because that is when dinner happens."],
      ["Valencia", 2, "Fast train down. Paella where it was invented. Bikes through the old riverbed."],
      ["Lisbon", 4, "Trams, miradouros, a day in Sintra. Fado if someone insists."],
      ["Porto", 2, "Port cellars across the river, then a slow last night."],
    ] as const,
  },
  {
    id: "islands",
    name: "The islands one",
    nights: 12,
    stops: [
      ["Athens", 2, "Acropolis at opening time, rooftop bar at closing time."],
      ["Naxos", 4, "The big, easy island. Long beaches, cheap tavernas, one scooter day."],
      ["Ios", 3, "You know why. Sleep is for the ferry."],
      ["Santorini", 3, "The postcard, done right: sunset away from the crowds."],
    ] as const,
  },
  {
    id: "far",
    name: "The far one",
    nights: 11,
    stops: [
      ["Canggu, Bali", 4, "Surf school in the morning, nothing in the afternoon."],
      ["Ubud", 3, "Rice terraces, a sunrise hike, a cooking class."],
      ["Gili Islands", 4, "No cars. Snorkel with turtles. Phones optional."],
    ] as const,
  },
];

const DEPARTURES = [
  ["Jun 2027", "The Iberian one", "12 nights", "6 of 16 left"],
  ["Jul 2027", "The islands one", "12 nights", "Waitlist"],
  ["Sep 2027", "The far one", "11 nights", "11 of 16 left"],
  ["Dec 2027", "Cape Town to Garden Route", "9 nights", "Opens soon"],
];

let uid = 0;
const stop = (city: string, nights: number): RouteStop => ({ id: `s${++uid}`, city, nights });

function RouteBuilder({ onBrief }: { onBrief: (b: Brief) => void }) {
  const [stops, setStops] = useState<RouteStop[]>(() => [stop("Lisbon", 4), stop("Porto", 3), stop("Barcelona", 4)]);
  const [crew, setCrew] = useState(4);
  const [budget, setBudget] = useState("");
  const [city, setCity] = useState("");
  const { nights, days } = useMemo(() => routeTotals(stops), [stops]);
  const daily = /^\d+$/.test(budget) ? Number(budget) : 0;
  const nightsSet = (id: string, d: number) => setStops((s) => s.map((x) => (x.id === id ? { ...x, nights: Math.min(14, Math.max(1, x.nights + d)) } : x)));
  return (
    <div className="os-builder">
      <B i={1} className="os-stops">
        <ol>
          {stops.map((s, i) => (
            <li key={s.id}>
              <span className="os-num">{String(i + 1).padStart(2, "0")}</span>
              <b>{s.city}</b>
              <span className="os-nights">
                <button type="button" aria-label={`One night fewer in ${s.city}`} onClick={() => nightsSet(s.id, -1)}>
                  <Minus size={13} />
                </button>
                <em>{s.nights}N</em>
                <button type="button" aria-label={`One night more in ${s.city}`} onClick={() => nightsSet(s.id, 1)}>
                  <Plus size={13} />
                </button>
              </span>
              <span className="os-move">
                <button type="button" aria-label={`Move ${s.city} earlier`} disabled={i === 0} onClick={() => setStops((x) => moveStop(x, i, -1))}>
                  <ArrowUp size={14} />
                </button>
                <button type="button" aria-label={`Move ${s.city} later`} disabled={i === stops.length - 1} onClick={() => setStops((x) => moveStop(x, i, 1))}>
                  <ArrowDown size={14} />
                </button>
                <button type="button" aria-label={`Remove ${s.city}`} onClick={() => setStops((x) => x.filter((y) => y.id !== s.id))}>
                  <X size={14} />
                </button>
              </span>
            </li>
          ))}
        </ol>
        {stops.length < 6 && (
          <form
            className="os-add"
            onSubmit={(e) => {
              e.preventDefault();
              const c = city.trim().slice(0, 80);
              if (!c) return;
              setStops((s) => [...s, stop(c, 3)]);
              setCity("");
            }}
          >
            <label htmlFor="os-city" className="os-sr">
              Add a stop
            </label>
            <input id="os-city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Add a stop: Seville, Split, Hvar…" maxLength={80} />
            <button type="submit" aria-label="Add stop">
              <Plus size={16} />
            </button>
          </form>
        )}
      </B>
      <B i={2} className="os-ticket">
        <div className="os-ticket-top">
          <span className="os-mono">Admit {crew}</span>
          <span className="os-mono">Route draft</span>
        </div>
        <div className="os-ticket-big">
          <div>
            <b>{nights}</b>
            <span>Nights</span>
          </div>
          <div>
            <b>{stops.length}</b>
            <span>Stops</span>
          </div>
          <div>
            <b>{days}</b>
            <span>Days</span>
          </div>
        </div>
        <p className="os-ticket-route">{stops.map((s) => s.city).join(" → ") || "Add a stop"}</p>
        <div className="os-ticket-fields">
          <label>
            <span className="os-mono">Crew</span>
            <span className="os-crew">
              <button type="button" aria-label="Fewer people" onClick={() => setCrew((c) => Math.max(1, c - 1))}>
                <Minus size={13} />
              </button>
              <em>{crew}</em>
              <button type="button" aria-label="More people" onClick={() => setCrew((c) => Math.min(8, c + 1))}>
                <Plus size={13} />
              </button>
            </span>
          </label>
          <label>
            <span className="os-mono">Your daily budget pp (R)</span>
            <input inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="e.g. 1500" />
          </label>
        </div>
        <p className="os-ticket-sum">
          {daily ? (
            <>
              Your number: <b>R{(daily * days).toLocaleString("en-ZA")}</b> each on the ground, before flights. We’ll tell you honestly if it works.
            </>
          ) : (
            <>Add a daily budget and we’ll do the maths. Flights quoted separately; no invented prices here.</>
          )}
        </p>
        <button
          type="button"
          className="os-btn"
          disabled={!stops.length}
          onClick={() =>
            onBrief({
              destination: stops.map((s) => s.city).join(", "),
              travellers: `${crew} ${crew === 1 ? "person" : "friends"}`,
              notes: `Route draft: ${stops.map((s) => `${s.city} ${s.nights}N`).join(" → ")} (${nights} nights). Crew of ${crew}.${daily ? ` Daily budget about R${daily} pp.` : ""}`,
            })
          }
        >
          Send the route <ArrowRight size={16} />
        </button>
      </B>
    </div>
  );
}

function Lineup() {
  const [at, setAt] = useState(0);
  const pics = LINEUP.filter((l) => l.img);
  const cur = pics[at] ?? pics[0]!;
  return (
    <div className="os-lineup">
      <div className="os-lineup-bg" aria-hidden="true">
        {pics.map((p, i) => (
          <img key={p.name} src={p.img} alt="" className={i === at ? "is-on" : ""} loading="lazy" />
        ))}
      </div>
      <div className="os-lineup-in">
        <B i={0} as="p" className="os-mono os-kicker">
          The 2027 line-up · friends’ trips &amp; small groups
        </B>
        <B i={1} className="os-tier os-tier-1">
          {LINEUP.filter((l) => l.tier === 1).map((l) => (
            <button type="button" key={l.name} className={cur.name === l.name ? "is-on" : ""} onMouseEnter={() => setAt(pics.indexOf(l))} onFocus={() => setAt(pics.indexOf(l))} onClick={() => goTo("route")}>
              {l.name}
            </button>
          ))}
        </B>
        <B i={2} className="os-tier os-tier-2">
          {LINEUP.filter((l) => l.tier === 2).map((l) => (
            <button type="button" key={l.name} className={cur.name === l.name ? "is-on" : ""} onMouseEnter={() => setAt(pics.indexOf(l))} onFocus={() => setAt(pics.indexOf(l))} onClick={() => goTo("route")}>
              {l.name}
            </button>
          ))}
        </B>
        <B i={3} as="p" className="os-tier-3">
          <span className="os-mono">Plus</span> {LINEUP.filter((l) => l.tier === 3).map((l) => l.name).join(" · ")}
        </B>
        <B i={4} className="os-lineup-note">
          <span className="os-mono">Now showing</span>
          <p key={cur.name}>
            <b>{cur.name}.</b> {cur.note}
          </p>
        </B>
      </div>
    </div>
  );
}

function Sets() {
  const [at, setAt] = useState(0);
  const s = SETS[at]!;
  return (
    <div className="os-sets">
      <B i={2} className="os-sets-tabs">
        <div role="tablist" aria-label="Example routes">
          {SETS.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === at} onClick={() => setAt(i)}>
              <span className="os-mono">Set {i + 1}</span>
              {x.name}
            </button>
          ))}
        </div>
      </B>
      <B i={3} className="os-setlist">
        <ol key={s.id}>
          {s.stops.map(([c, n, t], i) => (
            <li key={c} style={{ ["--r" as string]: i }}>
              <span className="os-num">{String(i + 1).padStart(2, "0")}</span>
              <b>{c}</b>
              <em>{n}N</em>
              <p>{t}</p>
            </li>
          ))}
        </ol>
        <p className="os-fine">
          {s.nights} nights in total · example route; your planner confirms trains, ferries, beds and prices for your dates.
        </p>
      </B>
    </div>
  );
}

function Stat({ to, label }: { to: number; label: string }) {
  const n = useCount(to);
  return (
    <div className="os-stat">
      <b>{n}</b>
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
    message: `Design: Offscript (Youth).${brief ? ` ${brief.notes}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  return (
    <form className="os-form" onSubmit={onSubmit}>
      <BotTrap />
      {brief && (
        <B i={2} className="os-brief">
          <span className="os-mono">Route attached</span>
          <p>{brief.notes}</p>
          <button type="button" aria-label="Remove the route" onClick={() => setBrief(null)}>
            <X size={14} />
          </button>
        </B>
      )}
      <B i={3} className="os-grid">
        <label>
          <span className="os-mono">Name</span>
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span className="os-mono">Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          <span className="os-mono">Where</span>
          <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Europe, somewhere warm, you tell us" required maxLength={200} />
        </label>
        <label>
          <span className="os-mono">When</span>
          <input name="travel_dates" placeholder="After exams, mid-June" required maxLength={120} />
        </label>
        <label>
          <span className="os-mono">Who</span>
          <input name="travellers" value={travellers} onChange={(e) => setTravellers(e.target.value)} placeholder="Me and four mates, all 22" required maxLength={200} />
        </label>
        <label>
          <span className="os-mono">Phone (optional)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label className="os-wide">
          <span className="os-mono">Anything else</span>
          <textarea name="message" rows={2} placeholder="Budget, must-dos, the friend who can’t do overnight buses" maxLength={3000} />
        </label>
      </B>
      <B i={4} className="os-form-foot">
        <label className="os-consent">
          <input type="checkbox" required /> I agree that this request and my details go to the demo agency through TribeTravel so they can contact me
          about this trip. <a href="/designs/offscript/privacy">Privacy (POPIA)</a>
        </label>
        <button className="os-btn" disabled={sending || status.kind === "sent"}>
          {sending ? "Sending…" : status.kind === "sent" ? "Got it. Check your inbox." : "Send it"} <ArrowUpRight size={16} />
        </button>
        <FormStatus status={status} className="os-status" />
      </B>
    </form>
  );
}

const PLACES = ["Porto", "Amsterdam", "Bali", "Naxos", "Ha Long Bay", "Cape Town", "Barcelona", "Zanzibar", "Lisbon", "Ios", "Berlin", "Gili T"];

export function OffscriptSite() {
  const [chat, setChat] = useState(false);
  const [brief, setBrief] = useState<Brief | null>(null);
  const [destination, setDestination] = useState("");
  const chooseBrief = (b: Brief) => {
    setBrief(b);
    setDestination(b.destination);
    goTo("plan");
  };
  return (
    <div className="os">
      <header className="os-head" data-deck-ignore>
        <a href="/designs/offscript" className="os-logo" aria-label="Offscript, home">
          Offscript<sup>®</sup>
        </a>
        <nav aria-label="Sections">
          <a href="#lineup">Line-up</a>
          <a href="#route">Build a route</a>
          <a href="#crew">Group trips</a>
          <a href="#plan" className="os-head-cta">
            Enquire
          </a>
        </nav>
      </header>

      <Deck theme={{ bg: "#0B0B0A", fg: "#EFECE4", accent: "#FF6B1A", font: "'Archivo', sans-serif" }} autoplay label="Offscript">
        <Slide name="Offscript" tone="dark" id="home">
          <section className="os-hero">
            <div className="os-hero-bg">
              <img src={U("1533174072545-7a4b6ad7a6c3")} alt="A festival crowd under stage lights with confetti in the air" />
            </div>
            <div className="os-hero-in">
              <B i={0} as="p" className="os-mono os-kicker">
                Trips for 18–30s · friends &amp; small groups · est. 2026
              </B>
              <h1 className="os-display">
                {["Less group chat.", "More group trip."].map((l, i) => (
                  <span className="os-mask" key={l}>
                    <span style={{ ["--i" as string]: i }}>{i === 1 ? <em>{l}</em> : l}</span>
                  </span>
                ))}
              </h1>
              <B i={3} className="os-hero-row">
                <p className="os-lede">
                  Real routes, honest budgets and someone on call when the night bus doesn’t show. You bring the people; we turn forty voice notes into
                  a plan.
                </p>
                <div className="os-row">
                  <a className="os-btn" href="#route">
                    Build a route <ArrowRight size={16} />
                  </a>
                  <a className="os-link" href="#lineup">
                    See the line-up
                  </a>
                </div>
              </B>
            </div>
            <B i={4} className="os-hero-marquee">
              <Marquee items={PLACES} />
            </B>
          </section>
        </Slide>

        <Slide name="Line-up" tone="dark" id="lineup">
          <section className="os-lineup-slide">
            <Lineup />
          </section>
        </Slide>

        <Slide name="Build a route" tone="light" id="route">
          <section className="os-route">
            <div className="os-side">
              <B i={0} as="p" className="os-mono os-kicker">
                Route builder
              </B>
              <B i={0} as="h2" className="os-h2">
                Draft it <em>here.</em> Argue about it later.
              </B>
              <B i={1} as="p" className="os-lede">
                Add stops, change nights, reorder, set the crew and the budget you actually have. Send it over and a planner makes it work: trains,
                ferries, beds.
              </B>
            </div>
            <RouteBuilder onBrief={chooseBrief} />
          </section>
        </Slide>

        <Slide name="Set lists" tone="dark" id="sets">
          <section className="os-sets-slide">
            <div className="os-side">
              <B i={0} as="p" className="os-mono os-kicker">
                Set lists
              </B>
              <B i={1} as="h2" className="os-h2">
                Three routes that <em>never miss.</em>
              </B>
              <B i={1} as="p" className="os-lede">
                Our most-requested runs, in order. Steal one whole or remix it in the route builder.
              </B>
            </div>
            <Sets />
          </section>
        </Slide>

        <Slide name="How it works" tone="light" id="how">
          <section className="os-how">
            <B i={0} as="p" className="os-mono os-kicker">
              How it works
            </B>
            <B i={1} as="h2" className="os-h2">
              Four steps. <em>No admin for you.</em>
            </B>
            <ol className="os-steps">
              {[
                ["Send the voice note", "Or the form. Who’s in, rough dates, rough budget, the one place everyone agrees on."],
                ["Get a route", "One route with real times and real costs. One alternative if the group is split."],
                ["Quoted per person", "The maths is done per head, so nobody fronts the whole thing and spends a month chasing everyone."],
                ["Go", "Tickets in one place, a planner on WhatsApp, and a plan B when the ferry is cancelled."],
              ].map(([h, p], i) => (
                <B i={2 + i} as="li" key={h}>
                  <span className="os-num">0{i + 1}</span>
                  <b>{h}</b>
                  <p>{p}</p>
                </B>
              ))}
            </ol>
            <B i={6} className="os-how-pic">
              <img src={U("1528605248644-14dd04022da1", 2000)} alt="A long table of friends sharing dinner at a busy restaurant" loading="lazy" />
              <span className="os-mono">Night 3. Nobody has checked the group chat since lunch.</span>
            </B>
          </section>
        </Slide>

        <Slide name="Group trips" tone="dark" id="crew">
          <section className="os-crew-slide">
            <B i={0} className="os-crew-pic">
              <img src={U("1529156069898-49953e39b3ac", 1600)} alt="A row of friends sitting arm in arm, seen from behind, looking out over a city" />
            </B>
            <div>
              <B i={1} as="p" className="os-mono os-kicker">
                Small-group departures
              </B>
              <B i={2} as="h2" className="os-h2">
                Going solo? <em>Not for long.</em>
              </B>
              <B i={3} className="os-stats">
                <Stat to={16} label="People, max, per group" />
                <Stat to={18} label="Youngest age. 30 is the oldest." />
                <Stat to={1} label="Trip leader who has done it before" />
              </B>
              <B i={4} className="os-table" >
                <table>
                  <caption className="os-sr">Example departures</caption>
                  <thead>
                    <tr>
                      <th>When</th>
                      <th>Route</th>
                      <th>Length</th>
                      <th>Spots</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEPARTURES.map((d) => (
                      <tr key={d[0]}>
                        {d.map((c, i) => (
                          <td key={i}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="os-fine">Example departures for this design. Live dates come from the agency.</p>
              </B>
            </div>
          </section>
        </Slide>

        <Slide name="Ask anything" tone="light" id="ask">
          <section className="os-ask">
            <B i={0} as="p" className="os-mono os-kicker">
              AI concierge · awake at 03:00
            </B>
            <B i={1} as="h2" className="os-h2 os-ask-h">
              Ask the questions <em>you’d never ask a person.</em>
            </B>
            <B i={2} className="os-prompts">
              {["Is Ios actually that wild?", "Cheapest way from Porto to Lisbon?", "Do I need a visa for Bali?", "How much is a week in Amsterdam, really?"].map((q) => (
                <button key={q} type="button" onClick={() => setChat(true)}>
                  {q} <ArrowUpRight size={18} />
                </button>
              ))}
            </B>
            <B i={3} as="p" className="os-fine">
              AI answers, checked by a human planner before you book anything.
            </B>
          </section>
        </Slide>

        <Slide name="Enquire" tone="light" id="plan">
          <section className="os-enquire">
            <div className="os-side">
              <B i={0} as="p" className="os-mono os-kicker">
                Enquire
              </B>
              <B i={1} as="h2" className="os-h2">
                Make it <em>official.</em>
              </B>
              <B i={2} as="p" className="os-lede">
                Seven fields. A planner replies within one working day with a route and a real number. No payment, no obligation, no spam.
              </B>
            </div>
            <Enquiry brief={brief} setBrief={setBrief} destination={destination} setDestination={setDestination} />
          </section>
        </Slide>

        <Slide name="Contact" tone="dark" id="contact">
          <section className="os-end">
            <B i={0} className="os-end-word" aria-hidden="true">
              Offscript
            </B>
            <div className="os-end-grid">
              <B i={1}>
                <p className="os-mono os-kicker">Talk to a human</p>
                <div className="os-contact">
                  <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                  <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </B>
              <B i={2} className="os-news">
                <Newsletter id="offscript" />
              </B>
            </div>
            <B i={3} className="os-end-marquee">
              <Marquee items={["Good stories don’t follow scripts", "Est. 2026", "18–30", "Friends & small groups"]} reverse />
            </B>
            <B i={4} as="p" className="os-fine os-end-fine">
              Illustrative agency identity · a TribeTravel website design · <a href="/designs/offscript/about">About</a> ·{" "}
              <a href="/designs/offscript/contact">Contact</a> · <a href="/designs/offscript/privacy">Privacy</a>
            </B>
          </section>
        </Slide>
      </Deck>
      {chat && (
        <div className="os-chat">
          <ChatPanel onClose={() => setChat(false)} />
        </div>
      )}
      <ConsentNotice id="offscript" />
      <DemoBadge name="Offscript" />
    </div>
  );
}
