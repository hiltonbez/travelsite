// Solazo — group party trips for 18 to 30s, as a full-screen deck (src/site-kit/deck.tsx). Spanish slang for a
// blazing sun. Art direction: a summer that runs from sunset to sunrise. Hot pink, tangerine and sun yellow by day, a
// deep night violet after dark, electric lime and turquoise pops. Shrikhand for the big words, Unbounded for stickers,
// prices and labels, Figtree for reading. Signatures: a trip accordion, a day-to-night itinerary, a squad cost
// splitter, and a parents' FAQ. Every photo is an original made for this design (MEDIA.md).
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Minus, Moon, Plus, Sun, Sunset, X } from "lucide-react";
import { Deck, Slide, B } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { SitePagesNav } from "@/site-kit/frame";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact } from "@/designs/shared";

/** Original images in public/images/solazo/ (see MEDIA.md). */
const P = (id: string) => `/images/solazo/${id}.webp`;
type Brief = { destination: string; travellers?: string; notes: string };

function goTo(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const R = (n: number) => `R${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

type Trip = {
  id: string;
  name: string;
  place: string;
  nights: number;
  img: string;
  alt: string;
  land: number;
  flights: number;
  vibe: string;
  next: string;
  spots: string;
  sticker: string;
  c: string;
};

const TRIPS: Trip[] = [
  {
    id: "ibiza", name: "Ibiza Sunset Week", place: "Ibiza, Spain", nights: 7, img: "ibiza",
    alt: "Friends dancing on a cliff top as the sun sets over the sea", land: 19400, flights: 15500,
    vibe: "A villa with a pool, a catamaran day to Formentera, sunsets on the cliffs and three club nights.",
    next: "14 Jun 2027", spots: "9 spots left", sticker: "Boat party included", c: "#ff2e88",
  },
  {
    id: "barcelona", name: "Barcelona Rooftops", place: "Barcelona, Spain", nights: 5, img: "barcelona",
    alt: "A rooftop party under festoon lights with the city's cathedral spires behind", land: 13900, flights: 14500,
    vibe: "Rooftop parties, a tapas crawl, beach volleyball at Barceloneta and late, late dinners.",
    next: "28 Jun 2027", spots: "12 spots left", sticker: "Tapas crawl on us", c: "#ff7a1a",
  },
  {
    id: "hvar", name: "Hvar Boat Week", place: "Split to Hvar, Croatia", nights: 7, img: "hvar",
    alt: "Friends on the deck of a sailing boat as one does a backflip into the sea, a flamingo float nearby", land: 21400, flights: 15500,
    vibe: "Sleep on a sailing yacht, wake up on a different island every day, swim before breakfast.",
    next: "5 Jul 2027", spots: "Waitlist", sticker: "Sleep on the boat", c: "#19c9d6",
  },
  {
    id: "algarve", name: "Algarve Road Trip", place: "Lagos to Sagres, Portugal", nights: 8, img: "algarve",
    alt: "Friends sitting on the roof of a turquoise camper van parked on golden cliffs above the sea", land: 17000, flights: 14500,
    vibe: "Camper vans in convoy, cliff beaches, a surf lesson and a sea-cave kayak.",
    next: "19 Jul 2027", spots: "6 spots left", sticker: "Vans included", c: "#9be22d",
  },
  {
    id: "lisbon", name: "Lisbon Nights", place: "Lisbon, Portugal", nights: 5, img: "lisbon",
    alt: "A packed, narrow night street lit by neon bar signs", land: 12900, flights: 14000,
    vibe: "Bairro Alto street parties, sunset viewpoints, a beach day at Costa da Caparica.",
    next: "2 Aug 2027", spots: "14 spots left", sticker: "Cheapest week", c: "#7b3fe4",
  },
  {
    id: "greek", name: "Greek Island Hop", place: "Ios, Naxos & Mykonos", nights: 10, img: "beachclub",
    alt: "Friends laughing at a pool day party, one holding a slice of watermelon", land: 23300, flights: 16500,
    vibe: "Three islands by ferry, pool parties, a quad-bike day and the best gyros of your life.",
    next: "9 Aug 2027", spots: "4 spots left", sticker: "3 islands", c: "#ffb000",
  },
  {
    id: "fiesta", name: "Fiesta Summer", place: "Valencia & Andalucía, Spain", nights: 6, img: "festival",
    alt: "A street festival with clouds of pink and yellow colour powder", land: 16400, flights: 14500,
    vibe: "Town festivals, a colour party, paella in Valencia and a night train south.",
    next: "23 Aug 2027", spots: "10 spots left", sticker: "Festival tickets in", c: "#ff4f3a",
  },
];

type Slot = [string, string, string];
const IBIZA: { day: string; slots: [Slot, Slot, Slot] }[] = [
  { day: "Touch down", slots: [["14:00", "Land, villa, pool", "Your leader meets the flight. Keys, a swim, a nap if you need it."], ["20:30", "Welcome on the roof", "Sangria and introductions while the sky goes orange."], ["22:30", "Group dinner", "Long table in Sant Antoni. Early-ish night. Big week."]] },
  { day: "Find your feet", slots: [["11:00", "Kayak and snorkel", "Paddle the coves of Cala Comte, then lunch on the sand."], ["20:45", "The sunset strip", "Everyone on the rocks, music on, phones out for one minute."], ["23:30", "West End bar crawl", "Four bars, one wristband, your leader at the back of the line."]] },
  { day: "Formentera", slots: [["10:00", "Catamaran to Formentera", "Swim stops in water that looks edited. Lunch on board."], ["20:30", "Sunset at the cliffs", "Back on Ibiza in time for the sun to drop behind Es Vedrà."], ["00:30", "Club night", "Entry included. Taxi home included. Sunglasses not included."]] },
  { day: "Recover", slots: [["12:00", "Pool. Nothing else.", "Today is officially a day off. Lilos are provided."], ["20:15", "Es Vedrà hike", "A short walk to the best view on the island."], ["22:00", "Free night", "Go out, stay in, play cards. Your call."]] },
  { day: "Old town", slots: [["10:30", "Dalt Vila and the market", "Walk the old walls, then the hippy market for a hat you'll never wear again."], ["20:00", "Beach bonfire", "Guitar, a fire on the sand, and the first proper heart-to-hearts."], ["23:00", "The boat party", "Three hours at sea with a DJ. The one everyone talks about."]] },
  { day: "Last big one", slots: [["11:00", "Jet skis or a long lunch", "Choose speed or patatas bravas. Both are correct."], ["20:30", "Golden hour photos", "Your leader knows the spot. Bring the outfit."], ["00:00", "Closing party", "Entry included. Leave nothing on the dance floor."]] },
  { day: "Adiós", slots: [["10:00", "Brunch and hugs", "Pancakes, a group photo and a group chat that never dies."], ["13:00", "Airport transfer", "Back to the airport together, in good time."], ["—", "Home", "Plan the next one on the flight."]] },
];

const SQUAD_START = ["You", "Thandi", "Liam", "Aisha"];
const CHIP = ["#ff2e88", "#ff7a1a", "#19c9d6", "#9be22d", "#7b3fe4", "#ffb000"];

const FAQ: [string, string][] = [
  ["Is it safe?", "Every group has a trip leader who has done the route at least twice, is first-aid trained and is on call 24/7, plus a local host. Nights out run on a buddy system, and the leader counts everyone home."],
  ["Do I have to party?", "No. Every night out is optional and there is always a quieter plan: a sunset walk, a film on the roof, a proper night's sleep."],
  ["Who else goes?", "Only 18 to 30 year olds, in groups of up to 24. Most travel with one or two friends; about a third come alone and leave with twenty."],
  ["What about visas?", "South African passports need a Schengen visa for Spain, Portugal, Greece and Croatia. We send the checklist, the letters and the booking proof. Apply about three months before."],
  ["Can parents reach the leader?", "Yes. Before departure you get the leader's name and number and our 24-hour emergency line in Johannesburg."],
  ["What if I have to cancel?", "Your deposit comes back in full within 14 days of booking. After that, hand your spot to a friend at no cost, or claim on the travel insurance we ask everyone to have."],
];

const PLACES = ["Ibiza", "Barcelona", "Hvar", "Algarve", "Lisbon", "Ios", "Naxos", "Mykonos", "Valencia", "Formentera"];

/** A little sun, used as the ticker's separator. */
function SunMark({ size = 22 }: { size?: number }) {
  return (
    <svg className="sz-sunmark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="5" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x="11" y="0.5" width="2" height="5" rx="1" transform={`rotate(${i * 45} 12 12)`} />
      ))}
    </svg>
  );
}

function Ticker({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = items.map((x, i) => (
    <span key={i}>
      {x}
      <SunMark />
    </span>
  ));
  return (
    <div className={`sz-ticker ${reverse ? "is-rev" : ""}`} aria-hidden="true">
      <div>
        {row}
        {row}
      </div>
    </div>
  );
}

/** The spinning round sticker on the hero. */
function SpinSticker() {
  return (
    <div className="sz-spin" aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <defs>
          <path id="sz-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="98" className="sz-spin-bg" />
        <text>
          <textPath href="#sz-circle">18–30 only • boat party included • sun’s out •</textPath>
        </text>
      </svg>
      <span className="sz-spin-sun">
        <SunMark size={54} />
      </span>
    </div>
  );
}

function Trips({ at, setAt, onSplit, onSave }: { at: number; setAt: (i: number) => void; onSplit: (i: number) => void; onSave: (t: Trip) => void }) {
  return (
    <div className="sz-acc">
      {TRIPS.map((t, i) => {
        const on = i === at;
        return (
          <article key={t.id} className={`sz-panel ${on ? "is-on" : ""}`} style={{ ["--c" as string]: t.c }}>
            <img src={P(t.img)} alt={on ? t.alt : ""} loading={i < 2 ? "eager" : "lazy"} />
            <button type="button" className="sz-panel-tab" aria-expanded={on} aria-controls={`sz-trip-${t.id}`} onClick={() => setAt(i)} onMouseEnter={() => setAt(i)}>
              <span className="sz-panel-name">{t.name}</span>
              <span className="sz-panel-from">{R(t.land + t.flights)}</span>
            </button>
            <div className="sz-panel-body" id={`sz-trip-${t.id}`} hidden={!on}>
              <span className="sz-sticker sz-panel-sticker">{t.sticker}</span>
              <p className="sz-label">
                {t.place} · {t.nights} nights
              </p>
              <h3>{t.name}</h3>
              <p className="sz-panel-vibe">{t.vibe}</p>
              <div className="sz-panel-price">
                <b>{R(t.land + t.flights)}</b>
                <span>
                  each, all-in from Joburg
                  <br />
                  Next: {t.next} · {t.spots}
                </span>
              </div>
              <div className="sz-row">
                <button type="button" className="sz-btn sz-btn-sun" onClick={() => onSplit(i)}>
                  Split the cost <ArrowRight size={16} />
                </button>
                <button type="button" className="sz-btn sz-btn-ghost" onClick={() => onSave(t)}>
                  Save my spot
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function DayToNight() {
  const [d, setD] = useState(2);
  const day = IBIZA[d]!;
  const icons = [Sun, Sunset, Moon];
  const names = ["Day", "Sunset", "Night"];
  return (
    <div className="sz-dtn">
      <B i={2} className="sz-days">
        <div role="tablist" aria-label="Days of the Ibiza week">
          {IBIZA.map((x, i) => (
            <button key={i} role="tab" aria-selected={i === d} aria-controls="sz-day" onClick={() => setD(i)}>
              <small>Day</small>
              {i + 1}
            </button>
          ))}
        </div>
      </B>
      <B i={3} className="sz-day">
        <div id="sz-day" role="tabpanel" aria-label={`Day ${d + 1}: ${day.day}`} key={d}>
          <p className="sz-day-title">
            <span className="sz-label">Day {d + 1}</span> {day.day}
          </p>
          <ol>
            {day.slots.map(([time, what, line], i) => {
              const Icon = icons[i]!;
              return (
                <li key={i} className={`sz-slot sz-slot-${i}`} style={{ ["--r" as string]: i }}>
                  <span className="sz-slot-when">
                    <Icon size={18} aria-hidden="true" />
                    <span className="sz-label">{names[i]}</span>
                    <em>{time}</em>
                  </span>
                  <b>{what}</b>
                  <p>{line}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </B>
    </div>
  );
}

function Splitter({ trip, setTrip, onBrief }: { trip: number; setTrip: (i: number) => void; onBrief: (b: Brief) => void }) {
  const [squad, setSquad] = useState<string[]>(SQUAD_START);
  const [name, setName] = useState("");
  const [twin, setTwin] = useState(false);
  const [flights, setFlights] = useState(true);
  const [cover, setCover] = useState(false);
  const t = TRIPS[trip]!;
  const n = squad.length;
  const deal = n >= 8 ? 1000 : 0;
  const each = useMemo(() => t.land + (flights ? t.flights : 0) + (twin ? 3200 : 0) + (cover ? 1450 : 0) - deal, [t, flights, twin, cover, deal]);
  const add = () => {
    const v = name.trim().slice(0, 24);
    if (!v || n >= 16) return;
    setSquad((s) => [...s, v]);
    setName("");
  };
  return (
    <div className="sz-calc">
      <B i={1} className="sz-calc-in">
        <label className="sz-field">
          <span className="sz-label">The trip</span>
          <select value={trip} onChange={(e) => setTrip(Number(e.target.value))}>
            {TRIPS.map((x, i) => (
              <option key={x.id} value={i}>
                {x.name} · {x.nights} nights
              </option>
            ))}
          </select>
        </label>
        <div className="sz-field">
          <span className="sz-label" id="sz-squad-l">
            The squad · {n}
          </span>
          <ul className="sz-squad" aria-labelledby="sz-squad-l">
            {squad.map((s, i) => (
              <li key={`${s}-${i}`} style={{ ["--c" as string]: CHIP[i % CHIP.length] }}>
                <i aria-hidden="true">{s.slice(0, 1).toUpperCase()}</i>
                {s}
                {i > 0 && (
                  <button type="button" aria-label={`Remove ${s}`} onClick={() => setSquad((x) => x.filter((_, j) => j !== i))}>
                    <X size={12} />
                  </button>
                )}
              </li>
            ))}
            {n < 16 && (
              <li className="sz-squad-add">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") (e.preventDefault(), add());
                  }}
                  placeholder="Add a mate"
                  aria-label="Add a friend's name"
                  maxLength={24}
                />
                <button type="button" aria-label="Add to the squad" onClick={add}>
                  <Plus size={14} />
                </button>
              </li>
            )}
          </ul>
        </div>
        <div className="sz-toggles">
          <button type="button" aria-pressed={flights} onClick={() => setFlights((v) => !v)}>
            {flights ? <Check size={14} /> : <Minus size={14} />} Flights from Joburg
          </button>
          <button type="button" aria-pressed={twin} onClick={() => setTwin((v) => !v)}>
            {twin ? <Check size={14} /> : <Plus size={14} />} Twin rooms <small>+{R(3200)}</small>
          </button>
          <button type="button" aria-pressed={cover} onClick={() => setCover((v) => !v)}>
            {cover ? <Check size={14} /> : <Plus size={14} />} Travel insurance <small>+{R(1450)}</small>
          </button>
        </div>
      </B>
      <B i={2} className="sz-receipt">
        <p className="sz-label">Each of you pays</p>
        <p className="sz-each" aria-live="polite">
          {R(each)}
        </p>
        <dl>
          <div>
            <dt>Squad total</dt>
            <dd>{R(each * n)}</dd>
          </div>
          <div>
            <dt>Deposit to hold {n === 1 ? "your spot" : `${n} spots`}</dt>
            <dd>{R(3000)} each</dd>
          </div>
          <div>
            <dt>Squad deal</dt>
            <dd>{deal ? `${R(deal)} off each` : `${8 - n} more for ${R(1000)} off each`}</dd>
          </div>
        </dl>
        <p className="sz-fine">
          {flights ? "Includes return flights from Joburg." : "Land only: you book your own flights."} Rest due 60 days before you fly. Sample prices for this design.
        </p>
        <button
          type="button"
          className="sz-btn sz-btn-pink"
          onClick={() =>
            onBrief({
              destination: t.name,
              travellers: `${n} ${n === 1 ? "person" : "friends"}: ${squad.join(", ")}`,
              notes: `${t.name} (${t.nights} nights) for a squad of ${n}. ${R(each)} each${flights ? " with flights from Joburg" : ", land only"}${twin ? ", twin rooms" : ""}${cover ? ", with travel insurance" : ""}.`,
            })
          }
        >
          Send this to the squad <ArrowRight size={16} />
        </button>
      </B>
    </div>
  );
}

function Faq({ onAsk }: { onAsk: () => void }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="sz-faq">
      <B i={2} as="div" className="sz-faq-list">
        {FAQ.map(([q, a], i) => (
          <div key={q} className={`sz-q ${open === i ? "is-open" : ""}`}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`sz-a-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}
                <Plus size={18} aria-hidden="true" />
              </button>
            </h3>
            <div id={`sz-a-${i}`} role="region" hidden={open !== i}>
              <p>{a}</p>
            </div>
          </div>
        ))}
      </B>
      <B i={3} className="sz-ask">
        <p>
          <b>Still asking?</b> The AI concierge answers at 3am. A human checks before you book.
        </p>
        <div>
          {["Is Hvar OK for a first trip?", "What do I pack for Ibiza?", "How long does the Schengen visa take?"].map((q) => (
            <button key={q} type="button" onClick={onAsk}>
              {q} <ArrowUpRight size={15} />
            </button>
          ))}
        </div>
      </B>
    </div>
  );
}

function Enquiry({ brief, setBrief, destination, setDestination, travellers, setTravellers }: { brief: Brief | null; setBrief: (b: Brief | null) => void; destination: string; setDestination: (s: string) => void; travellers: string; setTravellers: (s: string) => void }) {
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: `Design: Solazo (Youth).${brief ? ` ${brief.notes}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  return (
    <form className="sz-form" onSubmit={onSubmit}>
      <BotTrap />
      {brief && (
        <B i={2} className="sz-brief">
          <span className="sz-label">Attached</span>
          <p>{brief.notes}</p>
          <button type="button" aria-label="Remove the attached plan" onClick={() => setBrief(null)}>
            <X size={14} />
          </button>
        </B>
      )}
      <B i={3} className="sz-grid">
        <label>
          <span className="sz-label">Name</span>
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          <span className="sz-label">Email</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          <span className="sz-label">Which trip</span>
          <input name="destination" list="sz-trips" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Ibiza Sunset Week" required maxLength={200} />
          <datalist id="sz-trips">
            {TRIPS.map((t) => (
              <option key={t.id} value={t.name} />
            ))}
          </datalist>
        </label>
        <label>
          <span className="sz-label">When</span>
          <input name="travel_dates" placeholder="The June departure" required maxLength={120} />
        </label>
        <label>
          <span className="sz-label">Who's coming</span>
          <input name="travellers" value={travellers} onChange={(e) => setTravellers(e.target.value)} placeholder="Me and three friends, all 21" required maxLength={200} />
        </label>
        <label>
          <span className="sz-label">Phone (optional)</span>
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label className="sz-wide">
          <span className="sz-label">Anything else</span>
          <textarea name="message" rows={1} placeholder="Dietary needs, the friend who gets seasick, questions from your mom" maxLength={3000} />
        </label>
      </B>
      <B i={4} className="sz-form-foot">
        <label className="sz-consent">
          <input type="checkbox" required /> I agree that this request and my details go to the demo agency through TribeTravel so they can contact me about this trip.{" "}
          <a href="/designs/solazo/privacy">Privacy (POPIA)</a>
        </label>
        <button className="sz-btn sz-btn-pink" disabled={sending || status.kind === "sent"}>
          {sending ? "Sending…" : status.kind === "sent" ? "Got it. Check your inbox." : "Hold my spot"} <ArrowUpRight size={16} />
        </button>
        <FormStatus status={status} className="sz-status" />
      </B>
    </form>
  );
}

export function SolazoSite() {
  const [chat, setChat] = useState(false);
  const [trip, setTrip] = useState(0);
  const [calcTrip, setCalcTrip] = useState(0);
  const [brief, setBrief] = useState<Brief | null>(null);
  const [destination, setDestination] = useState("");
  const [travellers, setTravellers] = useState("");
  useEffect(() => {
    if (brief?.travellers) setTravellers(brief.travellers);
  }, [brief]);
  const chooseBrief = (b: Brief) => {
    setBrief(b);
    setDestination(b.destination);
    goTo("save");
  };
  const header = (
    <header className="sz-head" data-deck-ignore>
      <a href="/designs/solazo" className="sz-logo" aria-label="Solazo, home">
        Solazo
      </a>
      <nav aria-label="Sections">
        <a href="#trips">Trips</a>
        <a href="#days">Day to night</a>
        <a href="#split">Split it</a>
        <a href="#parents">Parents</a>
        <a href="#save" className="sz-head-cta">
          Save my spot
        </a>
      </nav>
    </header>
  );
  return (
    <div className="sz">
      <Deck theme={{ bg: "#1e0b3a", fg: "#fff4e6", accent: "#ff2e88", font: "'Figtree', sans-serif" }} autoplay label="Solazo" header={header}>
        <Slide name="Solazo" tone="dark" id="home">
          <section className="sz-hero">
            <div className="sz-hero-bg">
              <img src={P("hero")} alt="Friends jumping off a catamaran into a turquoise sea at golden hour" />
            </div>
            <SpinSticker />
            <div className="sz-hero-in">
              <B i={0} className="sz-stickers">
                <span className="sz-sticker">18–30 only</span>
                <span className="sz-sticker sz-sticker-lime">Groups of up to 24</span>
                <span className="sz-sticker sz-sticker-sun">All-in prices in rand</span>
              </B>
              <h1 className="sz-display">
                <B i={1} as="span">Chase the sun.</B>
                <B i={2} as="span" className="sz-display-2">
                  Bring the squad.
                </B>
              </h1>
              <B i={3} className="sz-hero-row">
                <p className="sz-lede">
                  Group trips to the Med for 18 to 30s. Beach by day, sunset on the cliffs, a party after dark, and one price in rand that already includes
                  the flights.
                </p>
                <div className="sz-row">
                  <a className="sz-btn sz-btn-pink" href="#trips">
                    Pick your summer <ArrowRight size={16} />
                  </a>
                  <a className="sz-btn sz-btn-ghost" href="#split">
                    Split the cost
                  </a>
                </div>
              </B>
            </div>
            <B i={4} className="sz-hero-ticker">
              <Ticker items={PLACES} />
            </B>
          </section>
        </Slide>

        <Slide name="Seven summers" tone="light" id="trips">
          <section className="sz-trips">
            <div className="sz-trips-head">
              <B i={0} as="p" className="sz-label sz-kicker">
                Summer 2027 · 7 trips
              </B>
              <B i={1} as="h2" className="sz-h2">
                Seven summers. <em>Pick one.</em>
              </B>
            </div>
            <B i={2} className="sz-trips-acc">
              <Trips
                at={trip}
                setAt={setTrip}
                onSplit={(i) => {
                  setCalcTrip(i);
                  goTo("split");
                }}
                onSave={(t) => chooseBrief({ destination: t.name, notes: `${t.name}, ${t.nights} nights, next departure ${t.next}.` })}
              />
            </B>
          </section>
        </Slide>

        <Slide name="Day to night" tone="dark" id="days">
          <section className="sz-days-slide">
            <div className="sz-side">
              <B i={0} as="p" className="sz-label sz-kicker">
                Ibiza Sunset Week · day by day
              </B>
              <B i={1} as="h2" className="sz-h2">
                Day to <em>night.</em>
              </B>
              <B i={1} as="p" className="sz-lede">
                Every day has a beach plan, a sunset spot and a night out. Skip any of them. Nobody takes attendance at the pool.
              </B>
            </div>
            <DayToNight />
            <B i={4} className="sz-polaroid" aria-hidden="true">
              <img src={P("ibiza")} alt="" loading="lazy" />
              <span>Day 3, 20:41</span>
            </B>
          </section>
        </Slide>

        <Slide name="Split the cost" tone="light" id="split">
          <section className="sz-split">
            <div className="sz-side">
              <B i={0} as="p" className="sz-label sz-kicker">
                Squad splitter
              </B>
              <B i={0} as="h2" className="sz-h2">
                Split it. <em>Fairly.</em>
              </B>
              <B i={1} as="p" className="sz-lede">
                Add your friends, pick the extras, see what each person pays. Send it to the group chat before anyone changes their mind.
              </B>
            </div>
            <Splitter trip={calcTrip} setTrip={setCalcTrip} onBrief={chooseBrief} />
          </section>
        </Slide>

        <Slide name="What's in" tone="dark" id="deal">
          <section className="sz-deal">
            <B i={0} className="sz-arch">
              <img src={P("beachclub")} alt="Friends laughing at a pool day party, one holding a slice of watermelon" loading="lazy" />
              <span className="sz-sticker sz-sticker-lime">No hidden fees</span>
            </B>
            <div className="sz-deal-copy">
              <B i={1} as="p" className="sz-label sz-kicker">
                What all-in means
              </B>
              <B i={2} as="h2" className="sz-h2">
                One price. <em>Then just go.</em>
              </B>
              <B i={3} className="sz-lists">
                <div>
                  <p className="sz-label">In the price</p>
                  <ul className="sz-in">
                    {["Return flights from Joburg, 23 kg bag", "Beds: villas, boats or hostels, 4 to a room at most", "Breakfast daily and three group dinners", "Every transfer, ferry and the boat party", "Club entry on the nights listed", "A trip leader and a local host, 24/7"].map((x) => (
                      <li key={x}>
                        <Check size={15} aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="sz-label">Not in the price</p>
                  <ul className="sz-out">
                    {["Lunches and your bar tab", "Your Schengen visa (we help)", "Travel insurance (required)"].map((x) => (
                      <li key={x}>
                        <X size={15} aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </B>
              <B i={4} className="sz-stats">
                {[
                  ["18–30", "Ages, and we check"],
                  ["24", "People per group, max"],
                  ["2×", "Times the leader has done the route"],
                ].map(([b, s]) => (
                  <div key={s}>
                    <b>{b}</b>
                    <span>{s}</span>
                  </div>
                ))}
              </B>
            </div>
          </section>
        </Slide>

        <Slide name="For parents" tone="light" id="parents">
          <section className="sz-parents">
            <div className="sz-side">
              <B i={0} as="p" className="sz-label sz-kicker">
                Parents &amp; safety
              </B>
              <B i={1} as="h2" className="sz-h2">
                Send this one <em>to your mom.</em>
              </B>
              <B i={1} className="sz-bonfire">
                <img src={P("bonfire")} alt="Friends around a beach bonfire at night, one playing guitar" loading="lazy" />
              </B>
            </div>
            <Faq onAsk={() => setChat(true)} />
          </section>
        </Slide>

        <Slide name="Save my spot" tone="light" id="save">
          <section className="sz-save">
            <div className="sz-side">
              <B i={0} as="p" className="sz-label sz-kicker">
                No payment yet
              </B>
              <B i={1} as="h2" className="sz-h2">
                Save <em>your spot.</em>
              </B>
              <B i={2} as="p" className="sz-lede">
                Tell us the trip and who's in. A planner replies within one working day with dates, rooms and the deposit link. No spam, ever.
              </B>
            </div>
            <Enquiry brief={brief} setBrief={setBrief} destination={destination} setDestination={setDestination} travellers={travellers} setTravellers={setTravellers} />
          </section>
        </Slide>

        <Slide name="Hasta luego" tone="dark" id="contact">
          <section className="sz-end">
            <B i={0} className="sz-end-word" aria-hidden="true">
              Solazo
            </B>
            <div className="sz-end-grid">
              <B i={1}>
                <p className="sz-label sz-kicker">Talk to a human</p>
                <div className="sz-contact">
                  <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp us
                  </a>
                  <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
                <div className="sz-pages">
                  <SitePagesNav id="solazo" current="home" />
                </div>
              </B>
              <B i={2} className="sz-news">
                <Newsletter id="solazo" />
              </B>
            </div>
            <B i={3} className="sz-end-ticker">
              <Ticker items={["Sunset to sunrise", "18–30 only", "Hasta luego", "See you on the boat"]} reverse />
            </B>
            <B i={4} as="p" className="sz-fine sz-end-fine">
              Illustrative agency identity · a TribeTravel website design · <a href="/designs/solazo/about">About</a> · <a href="/designs/solazo/contact">Contact</a> ·{" "}
              <a href="/designs/solazo/privacy">Privacy</a>
            </B>
          </section>
        </Slide>
      </Deck>
      {chat && (
        <div className="sz-chat">
          <ChatPanel onClose={() => setChat(false)} />
        </div>
      )}
      <ConsentNotice id="solazo" />
      <DemoBadge name="Solazo" />
    </div>
  );
}
