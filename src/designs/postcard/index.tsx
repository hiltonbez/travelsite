// Postcard — classic holidays to real, quiet coasts (Classic). One of the webdev.aifundi.io sample sites.
// A full-screen deck (src/site-kit/deck.tsx) dressed as a stack of film prints and postcards from a well-travelled
// friend: white-bordered prints, stamps, postmarks, a rack to browse and cards that turn over. Sun-faded plaster pink,
// pale sea green, ink blue-black and a postbox red. Hepta Slab (display), Albert Sans (text), Courier Prime (typed
// labels) and Nanum Pen Script (handwriting, used sparingly).
// Fictional agency identity; holidays and letters are example content, live packages come from the real feed.
import { useEffect, useId, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Loader2, RotateCcw, X } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { LivePackages } from "@/site-kit/live-packages";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { SitePagesNav } from "@/site-kit/frame";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact, tel, mailto } from "@/designs/shared";

/** Original film-look photographs made for this design (see MEDIA.md). */
const f = (name: string) => `/images/postcard/film/${name}.webp`;
const IMG = {
  sicily: f("hero"),
  zanzibar: f("zanzibar"),
  rack: f("rack"),
  paternoster: f("paternoster"),
  azores: f("azores"),
  mozambique: f("mozambique"),
  hydra: f("hydra"),
  lofoten: f("lofoten"),
  tidalpool: f("tidalpool"),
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

/** A typed label, like the reference number on the back of a card. */
function Label({ n, children, i = 0 }: { n: string; children: ReactNode; i?: number }) {
  return (
    <B as="p" i={i} className="pc-label">
      <span>No. {n}</span>
      {children}
    </B>
  );
}

/** The round postmark with its wavy cancel lines; it inks itself in when the slide arrives. */
function Postmark({ top = "POSTCARD TRAVEL CO · KALK BAY", date, className = "" }: { top?: string; date: string; className?: string }) {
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

/** A perforated stamp with a crop of one of the photographs. */
function Stamp({ img, value = "R12", pos = "50% 50%", className = "" }: { img: string; value?: string; pos?: string; className?: string }) {
  return (
    <span className={`pc-stamp ${className}`} aria-hidden="true">
      <span>
        <img src={img} alt="" style={{ objectPosition: pos }} loading="lazy" />
        <b>{value}</b>
        <i>South Africa</i>
      </span>
    </span>
  );
}

/* ——— The rack: every card we sell, by month ——— */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PLACES = [
  { name: "Paternoster", region: "West Coast, South Africa", at: "32.81° S · 17.89° E", months: [1, 2, 3, 4, 8, 9, 10, 11, 12], img: IMG.paternoster, pos: "50% 60%", note: "Flowers in August and September; long, windless evenings from November." },
  { name: "Kalk Bay", region: "False Bay, Cape Town", at: "34.13° S · 18.45° E", months: [1, 2, 3, 4, 11, 12], img: IMG.tidalpool, pos: "50% 55%", note: "Warmer water on the False Bay side. The tidal pools are free." },
  { name: "São Miguel", region: "Azores, Portugal", at: "37.78° N · 25.50° W", months: [5, 6, 7, 8, 9, 10], img: IMG.azores, pos: "50% 50%", note: "Hydrangeas in June and July; the crater lakes clear after the spring mist." },
  { name: "Bazaruto", region: "Inhambane, Mozambique", at: "21.67° S · 35.47° E", months: [5, 6, 7, 8, 9, 10, 11], img: IMG.mozambique, pos: "50% 50%", note: "Dry winter months, flat water for dhows, whales from July." },
  { name: "Hydra", region: "Saronic Gulf, Greece", at: "37.35° N · 23.47° E", months: [4, 5, 6, 9, 10], img: IMG.hydra, pos: "60% 50%", note: "No cars at all. Warm sea in June and September, and fewer day boats." },
  { name: "Marzamemi", region: "South-east Sicily", at: "36.74° N · 15.12° E", months: [5, 6, 9, 10], img: IMG.sicily, pos: "28% 50%", note: "A fishing village with one square. Late spring, or after the August crowds." },
  { name: "Lofoten", region: "Nordland, Norway", at: "68.23° N · 14.56° E", months: [1, 2, 3, 6, 7], img: IMG.lofoten, pos: "60% 50%", note: "Snow and low pink light in February; the midnight sun in June." },
  { name: "Zanzibar", region: "East coast, Tanzania", at: "6.16° S · 39.19° E", months: [1, 2, 6, 7, 8, 9, 10, 12], img: IMG.zanzibar, pos: "30% 50%", note: "Between the rains: long low tides and Stone Town at dusk." },
];
const TILTS = [-2.5, 1.5, -1, 2.5, 1, -2, 2, -1.5];

function TheRack({ onPick }: { onPick: (place: string, month: string) => void }) {
  const [m, setM] = useState(10);
  const [pick, setPick] = useState(0);
  const card = PLACES[pick]!;
  const good = card.months.includes(m);
  return (
    <div className="pc-s pc-rack">
      <div className="pc-rack-copy">
        <Label n="02">The rack</Label>
        <B as="h2" i={1} className="pc-h2">
          Pick a month. We’ll pull the cards.
        </B>
        <B i={2}>
          <div className="pc-months" role="tablist" aria-label="Month of travel">
            {MONTHS.map((name, i) => {
              const n = PLACES.filter((c) => c.months.includes(i + 1)).length;
              return (
                <button key={name} role="tab" aria-selected={m === i + 1} onClick={() => setM(i + 1)} aria-label={`${name}: ${n} places in season`}>
                  {name}
                </button>
              );
            })}
          </div>
        </B>
        <B i={3} className="pc-rack-back" key={`${card.name}-${m}`}>
          <div>
            <p className="pc-type">{card.region}</p>
            <h3>{card.name}</h3>
            <p className="pc-hand">{card.note}</p>
          </div>
          <div className="pc-rack-back-foot">
            <span className="pc-type">{card.at}</span>
            <a href="#enquire" onClick={() => onPick(card.name, MONTHS[m - 1]!)}>
              {good ? `Plan ${card.name} in ${MONTHS[m - 1]}` : `Ask about ${card.name}`} <ArrowUpRight size={15} />
            </a>
          </div>
        </B>
      </div>
      <B i={2} className="pc-rack-wire">
        <ul aria-label={`Places in season in ${MONTHS[m - 1]}`}>
          {PLACES.map((c, i) => {
            const on = c.months.includes(m);
            return (
              <li key={c.name} style={{ ["--t" as string]: `${TILTS[i]}deg` } as CSSProperties}>
                <button
                  className={`pc-rack-card ${on ? "" : "off"} ${i === pick ? "picked" : ""}`}
                  aria-pressed={i === pick}
                  aria-label={`${c.name}, ${c.region}${on ? `: in season in ${MONTHS[m - 1]}` : `: not in season in ${MONTHS[m - 1]}`}`}
                  onClick={() => setPick(i)}
                  onMouseEnter={() => setPick(i)}
                >
                  <img src={c.img} alt="" loading="lazy" style={{ objectPosition: c.pos }} />
                  <span>{c.name}</span>
                  {!on && <em>Not in {MONTHS[m - 1]}</em>}
                </button>
              </li>
            );
          })}
        </ul>
      </B>
    </div>
  );
}

/* ——— Featured holidays: three cards that turn over ——— */
const HOLIDAYS = [
  {
    title: "The West Coast, slowly",
    where: "Paternoster · five nights",
    img: IMG.paternoster,
    price: "from R14 800 pp",
    lines: ["A whitewashed cottage two doors from the beach", "Crayfish on the coals at a long beach lunch", "A day in the Cederberg for the rock art"],
    hand: "The dog comes with the cottage.",
  },
  {
    title: "São Miguel, green on green",
    where: "Azores · eight nights",
    img: IMG.azores,
    price: "from R38 500 pp",
    lines: ["Flights via Lisbon from Johannesburg", "A quinta above Furnas, breakfast from the farm", "The crater lakes walk, then a hot spring at dusk"],
    hand: "Cows have right of way.",
  },
  {
    title: "Bazaruto by dhow",
    where: "Mozambique · seven nights",
    img: IMG.mozambique,
    price: "from R42 900 pp",
    lines: ["Flights to Vilankulo and the boat across", "A lodge on Benguerra island, full board", "A day under sail with a local dhow crew"],
    hand: "The sail is patched. It works.",
  },
];

function FlipCard({ h, i, onPlan }: { h: (typeof HOLIDAYS)[number]; i: number; onPlan: () => void }) {
  const [over, setOver] = useState(false);
  return (
    <B i={3 + i} className={`pc-flip ${over ? "over" : ""}`} style={{ ["--t" as string]: `${[-2.5, 1, 3][i]}deg` } as CSSProperties}>
      <div className="pc-flip-inner">
        <div className="pc-flip-front">
          <img src={h.img} alt="" loading="lazy" />
          <p className="pc-hand">{h.hand}</p>
        </div>
        <div className="pc-flip-back">
          <div className="pc-flip-top">
            <small className="pc-type">{h.where}</small>
            <Stamp img={h.img} value="R9" className="pc-stamp-sm" />
          </div>
          <h3>{h.title}</h3>
          <ul>
            {h.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <p className="pc-flip-price">{h.price}</p>
          <a href="#enquire" onClick={onPlan}>
            Plan this holiday <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <button type="button" className="pc-turn" onClick={() => setOver((o) => !o)} aria-pressed={over} aria-label={`Turn over: ${h.title}`}>
        <RotateCcw size={13} /> {over ? "Front" : "Turn over"}
      </button>
    </B>
  );
}

/* ——— Letters home ——— */
const LETTERS = [
  {
    from: "Hydra",
    date: "12 SEP",
    title: "No cars. The donkeys have right of way.",
    body: "We took the 9:30 Flying Cat from Piraeus and were swimming off the rocks by twelve. Ask for a room up the steps; the view is worth the climb.",
    img: IMG.hydra,
    pos: "50% 62%",
  },
  {
    from: "Lofoten",
    date: "18 FEB",
    title: "Minus four, and the sky goes pink at two.",
    body: "The cabin had a wood stove and a window onto the fjord. The cod hang drying outside like washing. Bring better gloves than you think you need.",
    img: IMG.lofoten,
    pos: "50% 55%",
  },
  {
    from: "Kalk Bay",
    date: "09 JAN",
    title: "The Atlantic is cold. Get in anyway.",
    body: "Dalebrook pool at seven, before the wind. Then fish and chips on the harbour wall and a nap. Our office is up the road if you want a coffee.",
    img: IMG.tidalpool,
    pos: "50% 45%",
  },
];

/* ——— Write us a postcard ——— */
const FRONTS = [
  { name: "Islands and dhows", img: IMG.mozambique, pos: "50% 45%" },
  { name: "A Greek harbour", img: IMG.hydra, pos: "50% 40%" },
  { name: "Somewhere cold and clear", img: IMG.lofoten, pos: "50% 45%" },
];

function PostcardWriter({ onBrief }: { onBrief: (destination: string, dates: string, travellers: string, notes: string) => void }) {
  const [front, setFront] = useState(FRONTS[0]!.name);
  const [pace, setPace] = useState("Slow mornings, open afternoons");
  const [people, setPeople] = useState(2);
  const [when, setWhen] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const selected = FRONTS.find((p) => p.name === front)!;
  function submit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    onBrief(
      front,
      when,
      `${people} travellers`,
      `Our postcard: ${front}. The days should feel like: ${pace.toLowerCase()}. ${message || "Please help us choose the right place and arrangements."} Please confirm the actual destination, stays, transport and inclusions.`,
    );
    setTimeout(() => goTo("enquire"), 1100);
  }
  return (
    <div className="pc-s pc-writer">
      <div className="pc-writer-head">
        <Label n="06">Plan by postcard</Label>
        <B as="h2" i={1} className="pc-h2">
          Write to us from the holiday you want.
        </B>
        <B as="p" i={2} className="pc-sub">
          Choose a front, fill in the back. We read it like a brief.
        </B>
        <B i={3}>
          <div className="pc-fronts" role="radiogroup" aria-label="Choose the front of your postcard">
            {FRONTS.map((p) => (
              <button key={p.name} role="radio" aria-checked={front === p.name} onClick={() => setFront(p.name)}>
                <img src={p.img} alt="" loading="lazy" style={{ objectPosition: p.pos }} />
                <span>{p.name}</span>
              </button>
            ))}
          </div>
        </B>
      </div>
      <B i={4} className="pc-card-wrap">
        <form className={`pc-card ${sent ? "sent" : ""}`} onSubmit={submit}>
          <div className="pc-card-msg">
            <p className="pc-hand pc-dear">Dear Postcard,</p>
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
              <textarea rows={2} maxLength={900} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="a room over the water, one very good dinner…" />
            </label>
          </div>
          <div className="pc-card-addr">
            <Stamp img={selected.img} pos={selected.pos} value="R12" key={front} />
            {sent && <Postmark className="pc-card-mark" date="TODAY" top="RECEIVED · POSTCARD TRAVEL CO" />}
            <div className="pc-addr-lines pc-hand" aria-hidden="true">
              <span>Postcard Travel Co.</span>
              <span>Main Road, Kalk Bay</span>
              <span>Cape Town 7975</span>
            </div>
            <button className="pc-btn">
              Post it to a consultant <ArrowRight size={16} />
            </button>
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
    text: "July is dry on Bazaruto and in Zanzibar, and both are a short flight from Johannesburg. Would calm, shallow water for the children matter more, or a town to wander in the evenings?",
  },
  { who: "You", text: "Calm water, please. And somewhere with a pool." },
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
      <p className="pc-type">Par avion · example conversation with the AI concierge</p>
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

/* ——— Page ——— */
export function PostcardSite() {
  const [chat, setChat] = useState(false);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [travellers, setTravellers] = useState("");
  const [notes, setNotes] = useState("");
  const [heroOver, setHeroOver] = useState(false);
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: [notes && `Planning notes: ${notes}`, String(fd.get("message") || "")].filter(Boolean).join("\n\n"),
  }));
  function brief(dest: string, when = "", who = "", n = "") {
    setDestination(dest);
    if (when) setDates(when);
    if (who) setTravellers(who);
    setNotes(n);
  }
  const [today, setToday] = useState("KALK BAY");
  useEffect(() => setToday(new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase()), []);

  const header = (
    <header className="pc-head">
      <a href="#top" className="pc-mark" aria-label="Postcard Travel Co., back to the start">
        Postcard
        <small>Travel Co. · Kalk Bay</small>
      </a>
      <nav aria-label="Chapters">
        <a href="#rack">The rack</a>
        <a href="#holidays">Holidays</a>
        <a href="#letters">Letters</a>
        <a href="#write">Write to us</a>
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
        <Deck className="pc" header={header} label="Postcard" theme={{ accent: "#C8372D", font: "'Albert Sans', system-ui, sans-serif" }} autoplay>
          {/* 01 — Hero */}
          <Slide name="Greetings" tone="light" id="top" dwell={9000}>
            <div className="pc-s pc-hero">
              <div className="pc-hero-copy">
                <B as="p" i={0} className="pc-type pc-hero-kicker">
                  Classic holidays · planned in Kalk Bay since 1994
                </B>
                <h1 className="pc-h1">
                  <Line i={1}>Greetings</Line>
                  <Line i={2}>from somewhere</Line>
                  <Line i={3}>
                    <span className="pc-h1-red">real.</span>
                  </Line>
                </h1>
                <B as="p" i={4} className="pc-hero-lede">
                  Fishing villages, small islands and harbour towns we have been to ourselves. One consultant plans
                  your holiday from start to finish and picks up when you call.
                </B>
                <B i={5} className="pc-actions">
                  <a href="#rack" className="pc-btn">
                    Browse the rack <ArrowRight size={16} />
                  </a>
                  <a href="#enquire" className="pc-link">
                    Talk to a consultant
                  </a>
                </B>
              </div>
              <B i={2} className="pc-hero-stack">
                <div className="pc-hero-under" aria-hidden="true">
                  <img src={IMG.paternoster} alt="" />
                </div>
                <div className={`pc-hero-card ${heroOver ? "over" : ""}`}>
                  <div className="pc-hero-front">
                    <img src={IMG.sicily} alt="A pale blue scooter against a faded pink wall while two fishermen mend yellow nets on a Sicilian quay" fetchPriority="high" />
                  </div>
                  <div className="pc-hero-back">
                    <div className="pc-hand pc-hero-note">
                      <p>Marzamemi, 7 a.m.</p>
                      <p>These two have been mending the same net since we got here. Coffee is a euro. Nobody is in a hurry, least of all us.</p>
                      <p>Come in May, before the heat. — S.</p>
                    </div>
                    <div className="pc-hero-addr">
                      <Stamp img={IMG.sicily} pos="22% 60%" value="R12" />
                      <div className="pc-addr-lines pc-hand">
                        <span>To you,</span>
                        <span>somewhere less sunny</span>
                        <span>South Africa</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pc-hero-mark">
                  <Postmark date={today} />
                </div>
                <div className="pc-hero-cap">
                  <span className="pc-type">No. 27 · Marzamemi, Sicily</span>
                  <button type="button" className="pc-turn" onClick={() => setHeroOver((o) => !o)} aria-pressed={heroOver}>
                    <RotateCcw size={13} /> {heroOver ? "Turn back" : "Read the back"}
                  </button>
                </div>
              </B>
            </div>
          </Slide>

          {/* 02 — The rack */}
          <Slide name="The rack" tone="light" id="rack">
            <TheRack onPick={(place, month) => brief(place, month, "", `From the rack: ${place}, ${month}.`)} />
          </Slide>

          {/* 03 — Featured holidays */}
          <Slide name="Featured holidays" tone="light" id="holidays">
            <div className="pc-s pc-holidays">
              <div className="pc-holidays-head">
                <Label n="03">Featured holidays</Label>
                <B as="h2" i={1} className="pc-h2">
                  Three cards we send most often.
                </B>
                <B as="p" i={2} className="pc-sub">
                  Turn a card over for what is included. Example prices per person sharing; your consultant prices
                  them for your dates.
                </B>
              </div>
              <div className="pc-fan">
                {HOLIDAYS.map((h, i) => (
                  <FlipCard key={h.title} h={h} i={i} onPlan={() => brief(h.title, "", "", `Featured holiday: ${h.title} (${h.where}). ${h.lines.join("; ")}.`)} />
                ))}
              </div>
            </div>
          </Slide>

          {/* 04 — Live packages */}
          <Slide name="Live offers" tone="light" id="offers">
            <div className="pc-s pc-live">
              <B i={0} className="pc-live-pic">
                <figure className="pc-print">
                  <img src={IMG.rack} alt="" loading="lazy" />
                  <figcaption className="pc-hand">The rack outside the office. These cards change daily.</figcaption>
                </figure>
              </B>
              <div className="pc-live-body">
                <Label n="04" i={1}>
                  Live from the supplier
                </Label>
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
                <Label n="05">Letters home</Label>
                <B as="h2" i={1} className="pc-h2">
                  What our clients write on the back.
                </B>
              </div>
              <div className="pc-letter-row">
                {LETTERS.map((l, i) => (
                  <B i={2 + i} key={l.title} className="pc-letter" style={{ ["--t" as string]: `${[-1.5, 1, -0.5][i]}deg` } as CSSProperties}>
                    <figure>
                      <img src={l.img} alt="" loading="lazy" style={{ objectPosition: l.pos }} />
                      <span className="pc-type">
                        {l.from} · {l.date}
                      </span>
                    </figure>
                    <h3 className="pc-hand">{l.title}</h3>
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
              <B i={0} className="pc-sheet" aria-hidden="true">
                {PLACES.map((p, i) => (
                  <figure key={p.name}>
                    <img src={p.img} alt="" loading="lazy" style={{ objectPosition: p.pos }} />
                    <figcaption>
                      <span>{`${i * 2 + 12}A`}</span>
                      <span>{p.name}</span>
                    </figcaption>
                  </figure>
                ))}
              </B>
              <div className="pc-people-copy">
                <Label n="07" i={1}>
                  Why book with us
                </Label>
                <B as="h2" i={2} className="pc-h2">
                  We took these pictures. We’ll tell you which room has the view.
                </B>
                <div className="pc-stats">
                  <B i={3}>
                    <b>
                      <Count to={1} />
                    </b>
                    <span>consultant who plans your holiday and answers when you call from the airport.</span>
                  </B>
                  <B i={4}>
                    <b>
                      <Count to={8} />
                    </b>
                    <span>coastlines on our rack, each one visited by someone in the office.</span>
                  </B>
                  <B i={5}>
                    <b>
                      <Count to={0} />
                    </b>
                    <span>call centres. Your enquiry is read by a person, the same day.</span>
                  </B>
                </div>
                <B as="p" i={6} className="pc-fine">
                  Illustrative agency promise for this sample site.
                </B>
              </div>
            </div>
          </Slide>

          {/* 08 — Concierge */}
          <Slide name="AI concierge" tone="light" id="concierge">
            <div className="pc-s pc-concierge">
              <div>
                <Label n="08">The concierge</Label>
                <B as="h2" i={1} className="pc-h2">
                  Ask anything, even at 2 a.m.
                </B>
                <B as="p" i={2} className="pc-sub">
                  The AI concierge answers questions about seasons, flights and what suits children, then passes your
                  conversation to a consultant who checks it all.
                </B>
                <B i={3} className="pc-actions">
                  <button type="button" className="pc-btn" onClick={() => setChat(true)}>
                    Start a conversation <ArrowRight size={16} />
                  </button>
                  <a href="#enquire" className="pc-link">
                    Or write to us
                  </a>
                </B>
              </div>
              <B i={2} className="pc-envelope">
                <ConciergePreview />
              </B>
            </div>
          </Slide>

          {/* 09 — Enquiry */}
          <Slide name="Enquire" tone="light" id="enquire">
            <div className="pc-s pc-enquire">
              <div className="pc-enquire-copy">
                <Label n="09">Send us a postcard</Label>
                <B as="h2" i={1} className="pc-h2">
                  Where would you like to be writing from?
                </B>
                <B as="p" i={2} className="pc-sub">
                  A consultant replies within one working day. No payment, no obligation, no automated follow-ups.
                </B>
                <B i={3} className="pc-contact-mini">
                  <a href={tel}>{contact.phoneDisplay}</a>
                  <a href={mailto}>{contact.email}</a>
                </B>
              </div>
              <B i={2} className="pc-form-wrap">
                <form className="pc-form" onSubmit={onSubmit}>
                  <BotTrap />
                  <div className="pc-form-msg">
                    {notes && (
                      <aside className="pc-brief" aria-live="polite">
                        <span className="pc-type">Attached to your card</span>
                        <p>{notes}</p>
                        <button type="button" onClick={() => setNotes("")} aria-label="Remove planning notes">
                          <X size={14} />
                        </button>
                      </aside>
                    )}
                    <label>
                      Anything else
                      <textarea name="message" rows={3} maxLength={2500} placeholder="Budget, a celebration, a fear of small planes…" />
                    </label>
                    <label className="pc-consent">
                      <input type="checkbox" required />
                      <span>
                        I agree that these details are sent to the demo agency through TribeTravel so a consultant can
                        contact me about this trip. <a href="/designs/postcard/privacy">Privacy (POPIA)</a>
                      </span>
                    </label>
                  </div>
                  <div className="pc-form-addr">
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
                    <div className="pc-form-foot">
                      <button className="pc-btn" disabled={sending || status.kind === "sent"}>
                        {sending ? "Sending…" : status.kind === "sent" ? "Received, thank you" : "Send my card"}
                        {sending ? <Loader2 size={16} className="pc-spin" /> : <ArrowRight size={16} />}
                      </button>
                      <FormStatus status={status} />
                    </div>
                  </div>
                </form>
              </B>
            </div>
          </Slide>

          {/* 10 — Newsletter & contact */}
          <Slide name="Stay in touch" tone="light" id="contact">
            <div className="pc-s pc-end">
              <B i={0} className="pc-end-pic">
                <figure className="pc-print">
                  <img src={IMG.zanzibar} alt="" loading="lazy" />
                  <figcaption className="pc-hand">Stone Town, 6.40 p.m. Everyone jumps.</figcaption>
                </figure>
              </B>
              <div className="pc-end-body">
                <Label n="10" i={1}>
                  Stay in touch
                </Label>
                <B i={2}>
                  <Newsletter id="postcard" />
                </B>
                <B i={3} className="pc-end-contact">
                  <div>
                    <small className="pc-type">Call</small>
                    <a href={tel}>{contact.phoneDisplay}</a>
                  </div>
                  <div>
                    <small className="pc-type">Write</small>
                    <a href={mailto}>{contact.email}</a>
                  </div>
                  <div>
                    <small className="pc-type">WhatsApp</small>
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
