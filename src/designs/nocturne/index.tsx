// Nocturne: a cinematic private collection (Luxury). A ten-slide deck lit like a film at night: deep green and black,
// parchment type, candle-gold detail, Cormorant Garamond over Manrope. The opening keeps the olive-tree terrace
// still; the rest holds the same low light. Imagery is illustrative (see MEDIA.md); nothing here claims a property,
// a price or an award.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { SITE_PAGES } from "@/site-kit/skins";
import { useEnquiry } from "@/lib/enquiry";
import { contact } from "@/lib/contact";
import { BotTrap, FormStatus } from "@/designs/shared";
import safari from "@/assets/safari.jpg";

/** Unsplash photos stored locally in public/images/nocturne/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/nocturne/${id}.webp`;
const still = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const SCENES = [
  { word: "Nocturne", place: "Private journeys · a quieter perspective", image: "/images/studio/nocturne-editorial.webp" },
  { word: "Sanctuary", place: "Private journeys · the quieter hours", image: safari },
  { word: "Passage", place: "Private journeys · a different pace", image: "/images/studio/private-pool.jpg" },
];

type House = { id: string; title: string; kind: string; line: string; image: string };
const HOUSES: House[] = [
  { id: "savannah", title: "The bush, at last light", kind: "Savannah · private camp", line: "A camp of a few tents, a guide of your own, and no other vehicle at the sighting.", image: U("1523805009345-7448845a9e53") },
  { id: "jetty", title: "An island with one jetty", kind: "Ocean · island house", line: "A single landing stage, a boat on call, and evenings that end when you say so.", image: U("1495616811223-4d98c6e9c869") },
  { id: "desert", title: "The desert, after the heat", kind: "Desert · hidden lodge", line: "Red rock at dusk, dinner outside, and a sky that takes a while to get used to.", image: U("1509316785289-025f5b846b35") },
  { id: "peaks", title: "Peaks under the Milky Way", kind: "Mountain · high retreat", line: "An alpine house above the tree line, with a telescope on the terrace.", image: U("1519681393784-d120267933ba") },
  { id: "courtyard", title: "A courtyard, lit for dinner", kind: "City · private house", line: "The pool lit after dark, the city kept politely outside the walls.", image: U("1542314831-068cd1dbfeeb") },
];

const NIGHTS = [
  { n: "I", title: "Last light", time: "Arrival · 17:40", copy: "Land on the camp’s own airstrip as the heat leaves the day. Your guide meets the plane; there is no briefing, only a drink.", image: U("1516026672322-bc52d61a55d5") },
  { n: "II", title: "The tracker’s hour", time: "Dawn · 05:50", copy: "Out before the light, on foot or by vehicle, at the pace the animals set. Breakfast happens wherever you stop.", image: U("1564760055775-d63b17a55c44") },
  { n: "III", title: "A fire and a glass", time: "Evening · 19:30", copy: "Dinner by lantern, a table for two or the whole party, the night sounds closer than you expect.", image: U("1470337458703-46ad1756a187") },
  { n: "IV", title: "Beneath the stars", time: "Night · 22:00", copy: "A star bed on the deck for your last night. The camp keeps watch; you keep the sky.", image: U("1517824806704-9040b037703b") },
];

const WAYS = [
  { k: "By air", title: "Fly in, quietly", copy: "Light aircraft and private charter onto the airstrips the scheduled flights never reach, arranged through licensed operators.", image: U("1436491865332-7a61a109cc05") },
  { k: "By land", title: "A vehicle of your own", copy: "A private vehicle and guide for the length of the stay, so the day runs on your clock and nobody else’s.", image: U("1516426122078-c23e76319801") },
  { k: "By water", title: "A boat on call", copy: "Island houses reached by boat, with a skipper for the reef, the sandbank lunch, the crossing home at dusk.", image: U("1573843981267-be1999ff37cd") },
];

const KEEPERS = [
  { role: "Your private travel designer", copy: "Has slept in the rooms they suggest, and will tell you honestly which one faces the wrong way.", image: U("1611892440504-42a792e24d32", 1200) },
  { role: "The guide in the field", copy: "Chosen for you, not rostered. Briefed on your pace, your interests and what you would rather not do.", image: U("1456926631375-92c8ce872def", 1200) },
  { role: "The night desk", copy: "A person, not a ticket. When a connection moves at midnight, someone who knows your trip picks up.", image: U("1514933651103-005eec06c04b", 1200) },
];

const ASKS: { key: "pace" | "privacy" | "cabin"; q: string; options: string[] }[] = [
  { key: "pace", q: "How would you like the days to feel?", options: ["One remarkable base", "A journey in several chapters", "Leave some days unplanned"] },
  { key: "privacy", q: "And the place you stay?", options: ["Small, discreet properties", "Villa or exclusive use, to discuss", "Landmark hotels and exceptional suites"] },
  { key: "cabin", q: "How shall we fly you?", options: ["First class where available", "Business class", "Private charter, to discuss", "Discuss the best arrangements"] },
];

function Mask({ lines, from = 0, as: Tag = "h2", className = "" }: { lines: ReactNode[]; from?: number; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag className={`nx-masked ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="nx-mask" style={{ "--i": from + i } as CSSProperties}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Advances 0..n-1 every `ms` while the slide is on screen, until the visitor picks one. */
function useBeats(n: number, ms: number) {
  const { active } = useSlide();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!active) {
      setAt(0);
      setHeld(false);
      return;
    }
    if (held || still()) return;
    const t = setInterval(() => setAt((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [active, held, n, ms]);
  return { at, pick: (i: number) => (setHeld(true), setAt(i)), running: active && !held };
}

function Hero({ onChat }: { onChat: () => void }) {
  const { at } = useBeats(SCENES.length, 7000);
  const s = SCENES[at]!;
  return (
    <div
      className="nx-hero"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * -18}px`);
        e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5) * -12}px`);
        e.currentTarget.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
        e.currentTarget.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
    >
      <div className="nx-hero-media">
        {SCENES.map((sc, i) => (
          <img key={sc.word} src={sc.image} alt="" className={i === at ? "is-on" : ""} fetchPriority={i === 0 ? "high" : "low"} />
        ))}
      </div>
      <div className="nx-hero-shade" />
      <div className="nx-glow" />
      <div className="nx-grain" />
      <div className="nx-hero-copy">
        <B as="p" i={0} className="nx-eyebrow">
          <span key={s.place} className="nx-fade">{s.place}</span>
        </B>
        <Mask as="h1" from={1} lines={["The world,", <em key="q">quietly yours.</em>]} />
        <B i={4} className="nx-hero-foot">
          <p>Go beyond the familiar. Private journeys with a rare sense of place, planned by people who keep your confidence.</p>
          <div className="nx-hero-links">
            <a href="#collection" className="nx-link">Enter the collection</a>
            <button type="button" className="nx-link nx-quiet" onClick={onChat}>Speak to the concierge</button>
          </div>
        </B>
      </div>
      <B i={5} className="nx-hero-index">
        {SCENES.map((sc, i) => (
          <span key={sc.word} className={i === at ? "is-on" : ""}>
            <small>0{i + 1}</small> {sc.word}
          </span>
        ))}
      </B>
    </div>
  );
}

function Manifesto() {
  return (
    <div className="nx-pad nx-manifesto">
      <div className="nx-manifesto-copy">
        <B as="p" i={0} className="nx-eyebrow">A private collection</B>
        <Mask from={1} lines={["Some places are found.", <em key="k">The rarest are kept.</em>]} />
        <B i={3} className="nx-rule">{null}</B>
        <div className="nx-principles">
          {[
            ["Discretion", "We never publish where our travellers stay, or with whom."],
            ["Patience", "No hurried itineraries. Fewer places, given the time they deserve."],
            ["Particularity", "One traveller’s idea of luxury is another’s inconvenience. We ask first."],
          ].map(([t, c], i) => (
            <B key={t} i={4 + i}>
              <h3>{t}</h3>
              <p>{c}</p>
            </B>
          ))}
        </div>
      </div>
      <B i={3} className="nx-manifesto-img">
        <img src={U("1504173010664-32509aeebb62", 1200)} alt="Two lionesses resting in deep green grass" loading="lazy" />
      </B>
    </div>
  );
}

function Collection({ kept, keep }: { kept: string[]; keep: (id: string) => void }) {
  const { at, pick, running } = useBeats(HOUSES.length, 6500);
  const h = HOUSES[at]!;
  return (
    <div className="nx-reel">
      <div className="nx-reel-media">
        {HOUSES.map((x, i) => (
          <img key={x.id} src={x.image} alt="" className={i === at ? "is-on" : ""} loading="lazy" />
        ))}
        <div className="nx-reel-shade" />
      </div>
      <div className="nx-reel-copy">
        <B as="p" i={0} className="nx-eyebrow">The private collection · {String(at + 1).padStart(2, "0")} of {String(HOUSES.length).padStart(2, "0")}</B>
        <div className="nx-reel-text" key={h.id}>
          <small>{h.kind}</small>
          <h2>{h.title}</h2>
          <p>{h.line}</p>
          <button type="button" className="nx-link" aria-pressed={kept.includes(h.id)} onClick={() => keep(h.id)}>
            {kept.includes(h.id) ? "Kept for you ✓" : "Keep this for me"}
          </button>
        </div>
      </div>
      <B i={2} className="nx-frames">
        {HOUSES.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === at} aria-label={x.title} onClick={() => pick(i)}>
            <img src={x.image.replace("w=2000", "w=360")} alt="" loading="lazy" />
            <span>{x.kind.split(" · ")[0]}</span>
            <i style={{ animationPlayState: i === at && running ? "running" : "paused" }} />
            {kept.includes(x.id) ? <b aria-hidden="true">✓</b> : null}
          </button>
        ))}
      </B>
      <B as="p" i={3} className="nx-fine nx-reel-fine">Illustrative settings. Specific houses, camps and availability are confirmed privately.</B>
    </div>
  );
}

function Nights() {
  const { at, pick, running } = useBeats(NIGHTS.length, 6000);
  const n = NIGHTS[at]!;
  return (
    <div className="nx-nights">
      {NIGHTS.map((x, i) => (
        <img key={x.n} src={x.image} alt="" className={i === at ? "is-on" : ""} loading="lazy" />
      ))}
      <div className="nx-nights-shade" />
      <div className="nx-nights-copy">
        <B as="p" i={0} className="nx-eyebrow">A signature journey · four nights · illustrative</B>
        <Mask from={1} lines={["After dark,", <em key="w">in the wild.</em>]} />
        <div className="nx-night" key={n.n}>
          <span className="nx-night-n">{n.n}</span>
          <div>
            <small>{n.time}</small>
            <h3>{n.title}</h3>
            <p>{n.copy}</p>
          </div>
        </div>
      </div>
      <B i={3} className="nx-timeline">
        {NIGHTS.map((x, i) => (
          <button key={x.n} type="button" aria-pressed={i === at} onClick={() => pick(i)}>
            <span>{x.n}</span>
            <b>{x.title}</b>
            <i style={{ animationPlayState: i === at && running ? "running" : "paused" }} />
          </button>
        ))}
      </B>
    </div>
  );
}

function Compass({
  kept,
  onBrief,
}: {
  kept: string[];
  onBrief: (b: { destination: string; dates: string; notes: string }) => void;
}) {
  const [step, setStep] = useState(0);
  const [place, setPlace] = useState("");
  const [ans, setAns] = useState({ pace: "", privacy: "", cabin: "" });
  const [when, setWhen] = useState("");
  const [details, setDetails] = useState("");
  const keptHouses = HOUSES.filter((h) => kept.includes(h.id));
  const placeOptions = [...new Set([...keptHouses.map((h) => h.title), "Somewhere wild", "Somewhere by the sea", "Surprise me, privately"])].slice(0, 5);
  const total = ASKS.length + 2;
  const transcript: [string, string][] = [
    ["Where do you imagine yourself?", place],
    ...ASKS.map((a) => [a.q, ans[a.key]] as [string, string]),
    ["When the time is right?", when],
  ].filter(([, a]) => a) as [string, string][];
  const body = useRef<HTMLDivElement>(null);
  const done = step >= total - 1;
  return (
    <div className="nx-pad nx-compass">
      <div className="nx-compass-head">
        <B as="p" i={0} className="nx-eyebrow">The private compass</B>
        <Mask from={1} lines={["The rarest luxury?", <em key="u">Feeling understood.</em>]} />
        <B as="p" i={3} className="nx-lede">A few quiet questions. Your designer reads the answers before the first call, so you never repeat yourself.</B>
      </div>
      <B i={3} className="nx-convo">
        <div className="nx-transcript" aria-live="polite">
          {transcript.length ? (
            transcript.map(([q, a]) => (
              <p key={q}>
                <span>{q}</span>
                <b>{a}</b>
              </p>
            ))
          ) : (
            <p className="nx-empty">Your answers gather here.</p>
          )}
        </div>
        <div className="nx-ask" ref={body} key={step}>
          <small>
            {String(Math.min(step + 1, total)).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </small>
          {step === 0 && (
            <>
              <h3>Where do you imagine yourself?</h3>
              <div className="nx-options">
                {placeOptions.map((o) => (
                  <button key={o} type="button" aria-pressed={place === o} onClick={() => (setPlace(o), setTimeout(() => setStep(1), 260))}>
                    {o}
                  </button>
                ))}
              </div>
            </>
          )}
          {step >= 1 && step <= ASKS.length && (() => {
            const a = ASKS[step - 1]!;
            return (
              <>
                <h3>{a.q}</h3>
                <div className="nx-options">
                  {a.options.map((o) => (
                    <button key={o} type="button" aria-pressed={ans[a.key] === o} onClick={() => (setAns({ ...ans, [a.key]: o }), setTimeout(() => setStep(step + 1), 260))}>
                      {o}
                    </button>
                  ))}
                </div>
              </>
            );
          })()}
          {done && (
            <>
              <h3>When the time is right, and anything else?</h3>
              <label className="nx-field">
                A month, dates, or wonderfully flexible
                <input value={when} onChange={(e) => setWhen(e.target.value)} maxLength={120} />
              </label>
              <label className="nx-field">
                The details that make it yours
                <textarea rows={2} value={details} onChange={(e) => setDetails(e.target.value)} maxLength={1000} placeholder="An occasion, private guiding, dining, a place you have always wondered about…" />
              </label>
            </>
          )}
          <div className="nx-ask-nav">
            <button type="button" className="nx-link nx-quiet" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Back
            </button>
            {!done ? (
              <button type="button" className="nx-link nx-quiet" onClick={() => setStep(step + 1)}>
                Skip
              </button>
            ) : (
              <a
                href="#enquire"
                className="nx-btn"
                onClick={() =>
                  onBrief({
                    destination: place || keptHouses.map((h) => h.title).join(" + ") || "To discuss",
                    dates: when,
                    notes: `Private travel preferences: ${ans.pace || "pace to discuss"}. ${ans.privacy || "Stay to discuss"}. Flights: ${ans.cabin || "to discuss"}. Kept from the collection: ${keptHouses.map((h) => h.title).join(", ") || "none"}. Personal details to consider: ${details || "Discuss privately with the consultant"}. Please confirm specific properties, services and availability.`,
                  })
                }
              >
                Begin a private conversation
              </a>
            )}
          </div>
        </div>
      </B>
    </div>
  );
}

function Keepers() {
  return (
    <div className="nx-pad nx-keepers">
      <div className="nx-keepers-head">
        <B as="p" i={0} className="nx-eyebrow">The people</B>
        <Mask from={1} lines={["Keepers of", <em key="d">the detail.</em>]} />
        <B as="p" i={3} className="nx-fine">Illustrative roles. The agency’s own designers and partners are introduced here.</B>
      </div>
      <div className="nx-keepers-row">
        {KEEPERS.map((k, i) => (
          <B key={k.role} i={3 + i} className="nx-keeper">
            <div className="nx-keeper-img">
              <img src={k.image} alt="" loading="lazy" />
            </div>
            <div className="nx-keeper-copy">
              <small>0{i + 1}</small>
              <h3>{k.role}</h3>
              <p>{k.copy}</p>
            </div>
          </B>
        ))}
      </div>
    </div>
  );
}

function Ways() {
  const [at, setAt] = useState(0);
  return (
    <div className="nx-ways">
      <div className="nx-ways-media">
        {WAYS.map((w, i) => (
          <img key={w.k} src={w.image} alt="" className={i === at ? "is-on" : ""} loading="lazy" />
        ))}
        <div className="nx-ways-shade" />
      </div>
      <div className="nx-ways-copy">
        <B as="p" i={0} className="nx-eyebrow">Arrive unseen</B>
        <ul>
          {WAYS.map((w, i) => (
            <B as="li" key={w.k} i={1 + i}>
              <button type="button" aria-pressed={i === at} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} onClick={() => setAt(i)}>
                <small>{w.k}</small>
                <span>{w.title}</span>
              </button>
              <p className={i === at ? "is-on" : ""}>{w.copy}</p>
            </B>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Butler({ onChat }: { onChat: () => void }) {
  const asks = [
    "A private camp for six in the dry season — what should we know?",
    "Somewhere by the sea in June where we will not see another guest.",
    "Can a surprise anniversary dinner be arranged under the stars?",
  ];
  return (
    <div className="nx-pad nx-butler">
      <B i={0} className="nx-bell">
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="58" stroke="currentColor" strokeOpacity=".35" />
          <path d="M30 80h60M36 80c0-17 10-30 24-30s24 13 24 30M60 50v-6M55 44h10M26 86h68" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </B>
      <B as="p" i={1} className="nx-eyebrow">The concierge · day and night</B>
      <Mask from={2} lines={["Ring, and it", <em key="h">is handled.</em>]} />
      <B as="p" i={4} className="nx-lede">
        A discreet AI assistant answers first questions at any hour, then passes the conversation to your travel designer. It never books or pays on your behalf.
      </B>
      <B i={5} className="nx-asks">
        {asks.map((a) => (
          <button key={a} type="button" onClick={onChat}>
            “{a}”
          </button>
        ))}
      </B>
      <B i={6}>
        <button type="button" className="nx-btn" onClick={onChat}>
          Ring for the concierge
        </button>
      </B>
    </div>
  );
}

function Enquiry({ brief, clearBrief, destination, setDestination, dates, setDates }: { brief: string; clearBrief: () => void; destination: string; setDestination: (v: string) => void; dates: string; setDates: (v: string) => void }) {
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: `Design concept: Nocturne (Luxury).${brief ? ` Planning preferences (the trip fields take priority): ${brief}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  return (
    <div className="nx-pad nx-enquiry">
      <div>
        <B as="p" i={0} className="nx-eyebrow">A private conversation</B>
        <Mask from={1} lines={["Tell us a little.", <em key="r">We’ll do the rest.</em>]} />
        <B as="p" i={3} className="nx-lede">No payment, no obligation. Your request goes to the Sun-Set Travel demo agency through TribeTravel; a designer replies in person, in writing.</B>
        {brief ? (
          <B i={4} className="nx-brief">
            <small>Your compass is attached</small>
            <p>{brief.length > 200 ? brief.slice(0, 200) + "…" : brief}</p>
            <button type="button" className="nx-link nx-quiet" onClick={clearBrief}>Remove</button>
          </B>
        ) : null}
      </div>
      <B i={3}>
        <form onSubmit={onSubmit} className="nx-form">
          <BotTrap />
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required maxLength={200} />
          </label>
          <label>
            Where are you dreaming of?
            <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} required maxLength={200} />
          </label>
          <label>
            Preferred dates
            <input name="travel_dates" value={dates} onChange={(e) => setDates(e.target.value)} placeholder="e.g. July 2027, flexible" required maxLength={120} />
          </label>
          <label>
            Who is travelling?
            <input name="travellers" placeholder="e.g. 2 adults" required maxLength={200} />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
          </label>
          <label className="nx-wide">
            Anything we should know?
            <textarea name="message" rows={2} maxLength={3000} placeholder="An occasion, a budget, a must-have moment…" />
          </label>
          <label className="nx-consent nx-wide">
            <input type="checkbox" required /> I agree that this request and my details will be sent to the demo agency through TribeTravel so they can contact me about this trip.
          </label>
          <div className="nx-wide nx-form-foot">
            <button className="nx-btn" disabled={sending || status.kind === "sent"}>
              {sending ? "Sending…" : status.kind === "sent" ? "Request received" : "Request a private proposal"}
            </button>
            <FormStatus status={status} className="nx-status" />
          </div>
        </form>
      </B>
    </div>
  );
}

function Contact({ onChat }: { onChat: () => void }) {
  return (
    <div className="nx-pad nx-contact">
      <div className="nx-glow nx-glow-still" />
      <B i={0} className="nx-contact-mark">
        Nocturne
      </B>
      <B as="p" i={1} className="nx-contact-line">For the beautifully elsewhere.</B>
      <div className="nx-contact-grid">
        <B i={2}>
          <small>The house</small>
          <p>
            Sun-Set Travel (demo agency)
            <br />
            Private appointments only
          </p>
        </B>
        <B i={3}>
          <small>In confidence</small>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
            <br />
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a> ·{" "}
            <button type="button" onClick={onChat}>AI concierge</button>
          </p>
        </B>
        <B i={4}>
          <small>Pages</small>
          <p className="nx-contact-pages">
            {SITE_PAGES.map((p) => (
              <a key={p.page} href={`/designs/nocturne/${p.page}`}>{p.label}</a>
            ))}
          </p>
        </B>
        <B i={5} className="nx-news">
          <Newsletter id="nocturne" />
        </B>
      </div>
      <B as="p" i={6} className="nx-fine">Illustrative agency identity · AiFundi web design sample · Photography: Unsplash and local studio media, illustrative only.</B>
    </div>
  );
}

export function NocturneSite() {
  const [chat, setChat] = useState(false);
  const [kept, setKept] = useState<string[]>([]);
  const [brief, setBrief] = useState("");
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const keep = (id: string) => setKept((k) => (k.includes(id) ? k.filter((x) => x !== id) : [...k, id]));
  useEffect(() => {
    document.documentElement.classList.toggle("chat-open", chat);
  }, [chat]);
  const header = (
    <header className="nx-head" data-deck-ignore>
      <a href="#top" className="nx-mark">Nocturne</a>
      <nav aria-label="Nocturne">
        <a href="#collection">The collection</a>
        <a href="#nights">Journeys</a>
        <a href="#people">People</a>
        <a href="#compass">Private compass</a>
      </nav>
      <a href="#enquire" className="nx-head-cta">Enquire</a>
    </header>
  );
  return (
    <div className="nx-site">
      <Deck className="nx" theme={{ bg: "#0c110e", fg: "#e7ddc8", accent: "#c9a66b", font: "'Manrope', Arial, sans-serif" }} header={header} label="Nocturne" autoplay>
        <Slide name="The world, quietly yours" id="top">
          <Hero onChat={() => setChat(true)} />
        </Slide>
        <Slide name="The rarest are kept" id="kept">
          <Manifesto />
        </Slide>
        <Slide name="The private collection" id="collection">
          <Collection kept={kept} keep={keep} />
        </Slide>
        <Slide name="After dark, in the wild" id="nights">
          <Nights />
        </Slide>
        <Slide name="The private compass" id="compass" className="nx-s-forest">
          <Compass
            kept={kept}
            onBrief={(b) => {
              setBrief(b.notes);
              setDestination(b.destination);
              if (b.dates) setDates(b.dates);
            }}
          />
        </Slide>
        <Slide name="Keepers of the detail" id="people">
          <Keepers />
        </Slide>
        <Slide name="Arrive unseen" id="ways">
          <Ways />
        </Slide>
        <Slide name="The concierge" id="concierge" className="nx-s-forest">
          <Butler onChat={() => setChat(true)} />
        </Slide>
        <Slide name="A private conversation" id="enquire">
          <Enquiry brief={brief} clearBrief={() => setBrief("")} destination={destination} setDestination={setDestination} dates={dates} setDates={setDates} />
        </Slide>
        <Slide name="In confidence" id="contact">
          <Contact onChat={() => setChat(true)} />
        </Slide>
      </Deck>
      <DemoBadge name="Nocturne" />
      <ConsentNotice id="nocturne" />
      {chat && <ChatPanel onClose={() => setChat(false)} formHref="#enquire" />}
    </div>
  );
}
