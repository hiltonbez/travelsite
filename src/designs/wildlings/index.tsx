// Wildlings — family safaris and wild places, as a full-screen deck (src/site-kit/deck.tsx).
// Art direction: an explorer's field guide at dusk. Bush green, bone paper, ochre; Young Serif with Schibsted
// Grotesk and IBM Plex Mono for field labels. Signatures: "What will they love?" by age band (the picture changes
// too), an expedition-card planner (planning.ts), a route that draws itself and a sightings log the kids tick off.
import { useEffect, useMemo, useState, type PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, Minus, Plus, X } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact } from "@/designs/shared";
import { familyMatches } from "@/designs/studio/planning";

/** Unsplash photos stored locally in public/images/wildlings/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/wildlings/${id}.webp`;
type Brief = { destination: string; travellers?: string; notes: string };

function goTo(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function useCount(to: number, delay = 500) {
  const { active } = useSlide();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return setN(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let f = 0;
    const t0 = performance.now() + delay;
    const tick = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / 1300));
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) f = requestAnimationFrame(tick);
    };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, [active, to, delay]);
  return n;
}

const BANDS = [
  {
    id: "small",
    tab: "Ages 4–7",
    img: U("1540479859555-17af45c78602", 1600),
    alt: "A row of children in colourful gumboots standing on a muddy path",
    title: "Small legs, enormous eyes.",
    list: ["Shorter drives, with a loo stop built into the route", "Junior ranger mornings: tracks, feathers and, yes, dung", "A pool, because the middle of a safari day is long"],
    note: "Many lodges set a minimum age for open-vehicle drives, often six. We find the ones that welcome younger children, or book you a private vehicle.",
  },
  {
    id: "middle",
    tab: "Ages 8–12",
    img: U("1501555088652-021faa106b9b", 1600),
    alt: "A child with a backpack walking up a green mountain valley",
    title: "The age of four hundred questions.",
    list: ["Tracking on foot around camp with a ranger and a notebook", "Night sounds from the deck: who is that, and is it hungry?", "A sleep-out under the stars, if nerves allow"],
    note: "The sweet spot. Old enough for long drives, young enough to be amazed by every single impala.",
  },
  {
    id: "teen",
    tab: "Ages 13–17",
    img: U("1504280390367-361c6d9f38f4", 1600),
    alt: "View from inside a canvas tent looking out at a forest",
    title: "Phones down. Voluntarily.",
    list: ["Walking safaris, where the lodge’s age rules allow", "A photographic guide who shoots, not just points", "Conservation days, where offered: counting, collaring, the real work"],
    note: "Teenagers get their own say in the plan. It is remarkable what that does for the mood in the vehicle.",
  },
];

const PLACES = [
  {
    no: "01",
    name: "Madikwe",
    where: "North West, South Africa",
    img: U("1564760055775-d63b17a55c44", 1200),
    alt: "Two elephants on open grassland under a pink evening sky",
    line: "Malaria-free and about four hours’ drive from Johannesburg. Big game, family-friendly lodges, no antimalarials to argue about.",
    best: "First safaris · ages 4+",
  },
  {
    no: "02",
    name: "Eastern Cape",
    where: "South Africa",
    img: U("1547471080-7cc2caa01a7e", 1200),
    alt: "An acacia tree silhouetted against an orange sunset over the plains",
    line: "Malaria-free reserves within reach of the Garden Route. Easy to fold into a longer family road trip.",
    best: "Road-trippers · ages 4+",
  },
  {
    no: "03",
    name: "Greater Kruger",
    where: "Mpumalanga & Limpopo",
    img: U("1523805009345-7448845a9e53", 1200),
    alt: "A giraffe beside an acacia tree at golden hour",
    line: "The classic. Private reserves on the Kruger’s open border, extraordinary guiding. A malaria area: see a travel clinic first.",
    best: "Second safaris · ages 6+",
  },
  {
    no: "04",
    name: "East Africa",
    where: "Tanzania & Kenya",
    img: U("1489392191049-fc10c97e64b6", 1200),
    alt: "A snow-capped mountain rising above flat-topped acacia trees",
    line: "Wide plains and the great herds, for families with older children and a little more time.",
    best: "Big adventures · ages 10+",
  },
];

const ROUTE = [
  { x: 120, y: 330, name: "Johannesburg", note: "Land, meet your driver, nap in the car." },
  { x: 330, y: 150, name: "Madikwe · 3 nights", note: "First drives, a pool, a lodge that likes children." },
  { x: 640, y: 250, name: "Johannesburg", note: "A short hop. Snacks pre-negotiated." },
  { x: 880, y: 110, name: "Sabi Sand · 3 nights", note: "Leopards, a private vehicle, a bush breakfast." },
  { x: 1040, y: 300, name: "Home", note: "With a notebook full of evidence." },
];

const SIGHTINGS = [
  ["Elephant", "Usually first. Always loud."],
  ["Giraffe", "Looks fake. Isn’t."],
  ["Zebra", "Ask the ranger why stripes."],
  ["Lion", "Mostly asleep. Still thrilling."],
  ["Leopard", "Earned, not given."],
  ["Rhino", "Speak quietly about this one."],
  ["Buffalo", "Grumpy. Keep your distance."],
  ["Hippo", "Heard before seen."],
  ["Warthog", "Tail up, running away."],
  ["Dung beetle", "Counts double. Non-negotiable."],
  ["Hornbill", "Like the cartoon, but real."],
  ["Lilac-breasted roller", "Every colour at once."],
] as const;

function Bands() {
  const [at, setAt] = useState(0);
  const b = BANDS[at]!;
  return (
    <div className="wl-bands">
      <B i={1} className="wl-bands-pic">
        {BANDS.map((x, i) => (
          <img key={x.id} src={x.img} alt={i === at ? x.alt : ""} className={i === at ? "is-on" : ""} loading="lazy" />
        ))}
      </B>
      <div className="wl-bands-text">
        <B i={2} className="wl-tabs" >
          <div role="tablist" aria-label="Children’s ages">
            {BANDS.map((x, i) => (
              <button key={x.id} role="tab" aria-selected={i === at} onClick={() => setAt(i)}>
                {x.tab}
              </button>
            ))}
          </div>
        </B>
        <B i={3} className="wl-band" >
          <h3 key={b.id}>{b.title}</h3>
          <ul key={b.id + "l"}>
            {b.list.map((l, i) => (
              <li key={l} style={{ ["--r" as string]: i }}>
                {l}
              </li>
            ))}
          </ul>
          <p className="wl-note">
            <span>Field note</span> {b.note}
          </p>
        </B>
      </div>
    </div>
  );
}

const ROOMS: [string, string][] = [
  ["Family room", "One family tent"],
  ["Connecting rooms", "Two tents, side by side"],
  ["Shared villa", "A private house in the bush"],
];

function Expedition({ onBrief }: { onBrief: (b: Brief) => void }) {
  const [ages, setAges] = useState<number[]>([7, 11]);
  const [interests, setInterests] = useState<string[]>(["Wildlife", "Discovery"]);
  const [pace, setPace] = useState("Balanced");
  const [rooms, setRooms] = useState("Family room");
  const ranked = useMemo(() => familyMatches({ ages, interests, pace, rooms }), [ages, interests, pace, rooms]);
  const best = ranked[0]!;
  const max = Math.max(1, ...ranked.map((r) => r.score));
  const toggle = (x: string) => setInterests((s) => (s.includes(x) ? s.filter((y) => y !== x) : [...s, x]));
  const youngest = Math.min(...ages);
  return (
    <div className="wl-card">
      <div className="wl-card-form">
        <B i={1} className="wl-card-row">
          <span className="wl-mono">A · Explorers</span>
          <div className="wl-ages">
            {ages.map((a, i) => (
              <span key={i} className="wl-age">
                <button type="button" aria-label={`Explorer ${i + 1} younger`} onClick={() => setAges((s) => s.map((v, j) => (j === i ? Math.max(0, v - 1) : v)))}>
                  <Minus size={13} />
                </button>
                <b>{a}</b>
                <button type="button" aria-label={`Explorer ${i + 1} older`} onClick={() => setAges((s) => s.map((v, j) => (j === i ? Math.min(17, v + 1) : v)))}>
                  <Plus size={13} />
                </button>
                {ages.length > 1 && (
                  <button type="button" className="wl-age-x" aria-label={`Remove explorer ${i + 1}`} onClick={() => setAges((s) => s.filter((_, j) => j !== i))}>
                    <X size={11} />
                  </button>
                )}
              </span>
            ))}
            {ages.length < 6 && (
              <button type="button" className="wl-add" onClick={() => setAges((s) => [...s, 8])}>
                + explorer
              </button>
            )}
          </div>
        </B>
        <B i={2} className="wl-card-row">
          <span className="wl-mono">B · Field of study</span>
          <div className="wl-checks">
            {["Wildlife", "Discovery", "Gentle walks", "Water play", "Slow days", "Together time"].map((x) => (
              <label key={x}>
                <input type="checkbox" checked={interests.includes(x)} onChange={() => toggle(x)} />
                <span>{x}</span>
              </label>
            ))}
          </div>
        </B>
        <B i={3} className="wl-card-row">
          <span className="wl-mono">C · Pace</span>
          <div className="wl-radios" role="radiogroup" aria-label="Pace">
            {["Easy", "Balanced"].map((x) => (
              <button type="button" role="radio" aria-checked={pace === x} key={x} onClick={() => setPace(x)}>
                {x === "Easy" ? "Easy: one camp, lots of pool" : "Balanced: two camps, more to see"}
              </button>
            ))}
          </div>
        </B>
        <B i={4} className="wl-card-row">
          <span className="wl-mono">D · Base camp</span>
          <div className="wl-radios" role="radiogroup" aria-label="Sleeping">
            {ROOMS.map(([v, l]) => (
              <button type="button" role="radio" aria-checked={rooms === v} key={v} onClick={() => setRooms(v)}>
                {l}
              </button>
            ))}
          </div>
        </B>
      </div>
      <B i={5} className="wl-card-out" >
        <p className="wl-mono">Recommended expedition</p>
        <h3>{best.name}</h3>
        <p className="wl-card-why">{best.reasons.join(" · ") || "A good all-round start"}</p>
        <ol className="wl-card-days">
          {best.days.map((d, i) => (
            <li key={d}>
              <span>Day {i + 1}</span> {d}
            </li>
          ))}
        </ol>
        <div className="wl-bars" aria-label="How each idea fits">
          {ranked.map((r) => (
            <div key={r.id}>
              <span>{r.name}</span>
              <i style={{ ["--w" as string]: `${(r.score / max) * 100}%` }} />
            </div>
          ))}
        </div>
        <p className="wl-note">
          <span>Youngest explorer: {youngest}</span> {best.ageNote}
        </p>
        <button
          type="button"
          className="wl-btn"
          onClick={() =>
            onBrief({
              destination: best.setting,
              travellers: `Adults, plus children aged ${ages.join(", ")}`,
              notes: `Expedition card: ${best.name}. Explorers aged ${ages.join(", ")}. Interests: ${interests.join(", ") || "open"}. Pace: ${pace}. Base camp: ${ROOMS.find((r) => r[0] === rooms)?.[1]}.`,
            })
          }
        >
          Send the expedition card <ArrowRight size={16} />
        </button>
      </B>
    </div>
  );
}

function Route() {
  const [at, setAt] = useState(1);
  const d = ROUTE.map((p, i) => (i ? `Q ${(ROUTE[i - 1]!.x + p.x) / 2} ${Math.min(ROUTE[i - 1]!.y, p.y) - 70} ${p.x} ${p.y}` : `M ${p.x} ${p.y}`)).join(" ");
  return (
    <div className="wl-route">
      <B i={2} className="wl-map">
        <svg viewBox="0 0 1160 420" role="img" aria-label="Example route: Johannesburg, Madikwe, Johannesburg, Sabi Sand, home">
          <g className="wl-contours" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <ellipse key={k} cx={560} cy={230} rx={160 + k * 90} ry={70 + k * 36} />
            ))}
          </g>
          <path className="wl-route-line" d={d} pathLength={1} />
          {ROUTE.map((p, i) => (
            <g
              key={i}
              className={`wl-stop ${i === at ? "is-on" : ""}`}
              style={{ ["--s" as string]: i }}
              transform={`translate(${p.x} ${p.y})`}
              tabIndex={0}
              role="button"
              aria-label={`${p.name}: ${p.note}`}
              onClick={() => setAt(i)}
              onFocus={() => setAt(i)}
              onMouseEnter={() => setAt(i)}
            >
              <circle r={i === at ? 11 : 7} />
              <text y={-22} textAnchor="middle">
                {p.name}
              </text>
            </g>
          ))}
        </svg>
      </B>
      <B i={3} className="wl-route-note" >
        <span className="wl-mono">Stop {String(at + 1).padStart(2, "0")} of {String(ROUTE.length).padStart(2, "0")}</span>
        <p key={at}>
          <b>{ROUTE[at]!.name}.</b> {ROUTE[at]!.note}
        </p>
      </B>
    </div>
  );
}

function Sightings() {
  const [seen, setSeen] = useState<string[]>(["Elephant", "Giraffe", "Dung beetle"]);
  const score = seen.reduce((n, s) => n + (s === "Dung beetle" ? 2 : 1), 0);
  return (
    <div className="wl-log">
      <B i={2} className="wl-log-grid">
        {SIGHTINGS.map(([name, note]) => {
          const on = seen.includes(name);
          return (
            <button key={name} type="button" aria-pressed={on} onClick={() => setSeen((s) => (on ? s.filter((x) => x !== name) : [...s, name]))}>
              <span className="wl-tick" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M3 11 L8 15 L17 4" pathLength={1} />
                </svg>
              </span>
              <b>{name}</b>
              <small>{note}</small>
            </button>
          );
        })}
      </B>
      <B i={3} className="wl-log-score">
        <span className="wl-mono">Score so far</span>
        <b aria-live="polite">{score}</b>
        <small>out of 13. Dung beetles count double; the ranger’s decision is final.</small>
      </B>
    </div>
  );
}

function Stat({ to, unit, text }: { to: number; unit?: string; text: string }) {
  const n = useCount(to);
  return (
    <div className="wl-stat">
      <b>
        {n}
        {unit && <small>{unit}</small>}
      </b>
      <span>{text}</span>
    </div>
  );
}

function Enquiry({ brief, setBrief, destination, setDestination }: { brief: Brief | null; setBrief: (b: Brief | null) => void; destination: string; setDestination: (s: string) => void }) {
  const [travellers, setTravellers] = useState("");
  useEffect(() => {
    if (brief?.travellers) setTravellers(brief.travellers);
  }, [brief]);
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: `Design: Wildlings (Family safari).${brief ? ` Expedition card: ${brief.notes}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  return (
    <form className="wl-form" onSubmit={onSubmit}>
      <BotTrap />
      {brief && (
        <B i={2} className="wl-brief">
          <span className="wl-mono">Expedition card attached</span>
          <p>{brief.notes}</p>
          <button type="button" aria-label="Remove the expedition card" onClick={() => setBrief(null)}>
            <X size={14} />
          </button>
        </B>
      )}
      <B i={3} className="wl-grid">
        <label>
          <span>01 · Name</span>
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span>02 · Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          <span>03 · Where to</span>
          <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Madikwe, Kruger, help us choose" required maxLength={200} />
        </label>
        <label>
          <span>04 · When</span>
          <input name="travel_dates" placeholder="September school holidays" required maxLength={120} />
        </label>
        <label>
          <span>05 · Expedition party</span>
          <input name="travellers" value={travellers} onChange={(e) => setTravellers(e.target.value)} placeholder="2 adults, children aged 6 and 9" required maxLength={200} />
        </label>
        <label>
          <span>06 · Phone (optional)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label className="wl-wide">
          <span>07 · Anything we should know</span>
          <textarea name="message" rows={2} placeholder="Allergies, a fear of spiders, a burning need to see a pangolin" maxLength={3000} />
        </label>
      </B>
      <B i={4} className="wl-form-foot">
        <label className="wl-consent">
          <input type="checkbox" required /> I agree that this request and my details go to the demo agency through TribeTravel so they can contact me
          about this trip. <a href="/designs/wildlings/privacy">Privacy (POPIA)</a>
        </label>
        <button className="wl-btn" disabled={sending || status.kind === "sent"}>
          {sending ? "Sending…" : status.kind === "sent" ? "Received. A ranger’s on it." : "Send to a safari planner"} <ArrowUpRight size={16} />
        </button>
        <FormStatus status={status} className="wl-status" />
      </B>
    </form>
  );
}

export function WildlingsSite() {
  const [chat, setChat] = useState(false);
  const [brief, setBrief] = useState<Brief | null>(null);
  const [destination, setDestination] = useState("");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = (e: PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setTilt({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  const chooseBrief = (b: Brief) => {
    setBrief(b);
    setDestination(b.destination);
    goTo("plan");
  };
  return (
    <div className="wl">
      <header className="wl-head" data-deck-ignore>
        <a href="/designs/wildlings" className="wl-logo" aria-label="Wildlings, home">
          Wildlings
          <small>Family safaris · est. in the bush</small>
        </a>
        <nav aria-label="Sections">
          <a href="#ages">By age</a>
          <a href="#where">Where</a>
          <a href="#card">Plan</a>
          <a href="#plan" className="wl-head-cta">
            Enquire
          </a>
        </nav>
      </header>

      <Deck theme={{ bg: "#141C17", fg: "#EDE7DA", accent: "#C08A3E", font: "'Schibsted Grotesk', sans-serif" }} autoplay label="Wildlings">
        <Slide name="Into the wild" tone="dark" id="home">
          <section className="wl-hero" onPointerMove={onMove} style={{ ["--tx" as string]: tilt.x, ["--ty" as string]: tilt.y }}>
            <div className="wl-hero-bg">
              <img src={U("1516426122078-c23e76319801")} alt="A safari vehicle parked in long grass as the sun sets behind acacia trees" />
            </div>
            <div className="wl-hero-in">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate I · Family safaris &amp; wild places
              </B>
              <h1 className="wl-display">
                {["The best classroom", "has no walls and one", "very large elephant."].map((l, i) => (
                  <span className="wl-mask" key={l}>
                    <span style={{ ["--i" as string]: i }}>{i === 2 ? <em>{l}</em> : l}</span>
                  </span>
                ))}
              </h1>
              <B i={4} as="p" className="wl-lede">
                Family safaris in malaria-free reserves and lodges that genuinely like children, with rangers who answer the four-hundredth question as
                kindly as the first.
              </B>
              <B i={5} className="wl-row">
                <a className="wl-btn" href="#ages">
                  What will they love? <ArrowRight size={16} />
                </a>
                <a className="wl-link" href="#card">
                  Fill in an expedition card
                </a>
              </B>
            </div>
            <B i={6} className="wl-hero-foot wl-mono">
              <span>Lat. 24° S</span>
              <span>Golden hour, roughly 17:40</span>
              <span>Screens: 0</span>
            </B>
          </section>
        </Slide>

        <Slide name="What will they love?" tone="light" id="ages">
          <section className="wl-paper wl-ages-slide">
            <div className="wl-head-row">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate II · By age
              </B>
              <B i={1} as="h2" className="wl-h2">
                What will they love? <em>Depends who’s asking.</em>
              </B>
            </div>
            <Bands />
          </section>
        </Slide>

        <Slide name="Where we go" tone="dark" id="where">
          <section className="wl-where">
            <div className="wl-head-row">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate III · Habitats
              </B>
              <B i={1} as="h2" className="wl-h2">
                Four places we send families <em>first.</em>
              </B>
            </div>
            <div className="wl-plates">
              {PLACES.map((p, i) => (
                <B i={2 + i} key={p.no} className="wl-plate">
                  <figure>
                    <img src={p.img} alt={p.alt} loading="lazy" />
                  </figure>
                  <div>
                    <span className="wl-mono">
                      No. {p.no} · {p.where}
                    </span>
                    <h3>{p.name}</h3>
                    <p>{p.line}</p>
                    <small className="wl-mono">{p.best}</small>
                  </div>
                </B>
              ))}
            </div>
          </section>
        </Slide>

        <Slide name="Expedition card" tone="light" id="card">
          <section className="wl-paper wl-card-slide">
            <div className="wl-side">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate IV · Planner
              </B>
              <B i={0} as="h2" className="wl-h2">
                Fill in the <em>expedition card.</em>
              </B>
              <B i={1} as="p" className="wl-lede">
                Ages, interests, pace and where everyone sleeps. We rank the trip shapes that fit and show the first three days, then a planner checks
                every lodge against your children’s actual ages.
              </B>
            </div>
            <Expedition onBrief={chooseBrief} />
          </section>
        </Slide>

        <Slide name="An example route" tone="dark" id="route">
          <section className="wl-route-slide">
            <div className="wl-head-row">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate V · Example route
              </B>
              <B i={1} as="h2" className="wl-h2">
                Eight days, two camps, <em>no long drives.</em>
              </B>
            </div>
            <Route />
            <B i={4} as="p" className="wl-fine">
              Illustrative route. Your planner confirms lodges, flights and transfer times for your dates.
            </B>
          </section>
        </Slide>

        <Slide name="Sightings log" tone="light" id="log">
          <section className="wl-paper wl-log-slide">
            <div className="wl-side">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate VI · For the explorers
              </B>
              <B i={1} as="h2" className="wl-h2">
                The sightings log. <em>Tick as you go.</em>
              </B>
              <B i={1} as="p" className="wl-lede">
                Every Wildlings family gets a printed field log and a pencil. This is the practice version. Go on, tick something.
              </B>
            </div>
            <Sightings />
          </section>
        </Slide>

        <Slide name="Before you pack" tone="dark" id="trust">
          <section className="wl-trust">
            <div>
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate VII · Safety
              </B>
              <B i={1} as="h2" className="wl-h2">
                The questions we ask <em>so you don’t have to.</em>
              </B>
              <B i={2} className="wl-stats">
                <Stat to={6} unit="yrs" text="A common minimum age for open-vehicle drives. We confirm each lodge’s rule in writing." />
                <Stat to={4} unit="hrs" text="Roughly Johannesburg to Madikwe by road. Malaria-free, which keeps things simple." />
              </B>
            </div>
            <ul className="wl-list">
              {[
                ["Malaria", "Malaria-free reserves first. Anywhere else, we send you to a travel clinic for advice; we don’t give medical advice."],
                ["Ages", "Minimum ages for drives, walks and pools, checked with each lodge for each child."],
                ["Camp", "Fenced or unfenced, and what that means after dark. Escorts to your tent where it matters."],
                ["Vehicles", "Private vehicle options, so a tired five-year-old never spoils anyone else’s leopard."],
                ["Cover", "Travel insurance with medical evacuation, for every traveller. We’ll tell you what to look for."],
                ["Contact", "Your planner on WhatsApp throughout, plus each lodge’s own team on the ground."],
              ].map(([h, t], i) => (
                <B i={3 + i} as="li" key={h}>
                  <span className="wl-mono">{h}</span>
                  <p>{t}</p>
                </B>
              ))}
            </ul>
          </section>
        </Slide>

        <Slide name="Ask the guide" tone="dark" id="ask">
          <section className="wl-ask">
            <div className="wl-ask-bg">
              <img src={U("1504173010664-32509aeebb62", 1800)} alt="Lionesses resting in deep green grass" />
            </div>
            <div className="wl-ask-in">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate VIII · AI concierge
              </B>
              <B i={1} as="h2" className="wl-h2">
                Ask the field guide. <em>Any hour.</em>
              </B>
              <B i={2} as="p" className="wl-lede">
                Our AI assistant knows seasons, ages, distances and the difference between a lodge and a camp. A human planner confirms anything you book.
              </B>
              <B i={3} className="wl-prompts">
                {["When is the best month for a first safari with kids?", "Malaria-free or Kruger for a six-year-old?", "Do we need a private vehicle?"].map((q) => (
                  <button key={q} type="button" onClick={() => setChat(true)}>
                    <span className="wl-mono">Q.</span> {q}
                  </button>
                ))}
              </B>
              <B i={4}>
                <button type="button" className="wl-btn" onClick={() => setChat(true)}>
                  Ask a question <ArrowRight size={16} />
                </button>
              </B>
            </div>
          </section>
        </Slide>

        <Slide name="Enquire" tone="light" id="plan">
          <section className="wl-paper wl-enquire">
            <div className="wl-side">
              <B i={0} as="p" className="wl-mono wl-kicker">
                Plate IX · Enquiry
              </B>
              <B i={1} as="h2" className="wl-h2">
                Start the expedition <em>paperwork.</em>
              </B>
              <B i={2} as="p" className="wl-lede">
                Seven short fields. A safari planner replies within one working day with a route, two lodge options and every age rule checked. No payment,
                no obligation.
              </B>
            </div>
            <Enquiry brief={brief} setBrief={setBrief} destination={destination} setDestination={setDestination} />
          </section>
        </Slide>

        <Slide name="Contact" tone="dark" id="contact">
          <section className="wl-end">
            <div className="wl-end-bg">
              <img src={U("1535941339077-2dd1c7963098", 1800)} alt="A lone elephant walking across golden grassland with hills behind" />
            </div>
            <div className="wl-end-in">
              <B i={0} as="p" className="wl-logo wl-logo-big">
                Wildlings
              </B>
              <B i={1} as="p" className="wl-lede">
                Family safaris and wild places. For curious children and the grown-ups who have to answer them.
              </B>
              <B i={2} className="wl-contact">
                <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp
                </a>
              </B>
              <B i={3} className="wl-news">
                <Newsletter id="wildlings" />
              </B>
              <B i={4} as="p" className="wl-fine">
                Illustrative agency identity · a TribeTravel website design · <a href="/designs/wildlings/about">About</a> ·{" "}
                <a href="/designs/wildlings/contact">Contact</a> · <a href="/designs/wildlings/privacy">Privacy</a>
              </B>
            </div>
          </section>
        </Slide>
      </Deck>
      {chat && (
        <div className="wl-chat">
          <ChatPanel onClose={() => setChat(false)} />
        </div>
      )}
      <ConsentNotice id="wildlings" />
      <DemoBadge name="Wildlings" />
    </div>
  );
}
