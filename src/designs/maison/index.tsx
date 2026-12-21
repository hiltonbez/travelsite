// Maison: a private travel atelier (Luxury). A ten-slide deck in the manner of a fashion editorial: ivory and stone,
// Bodoni Moda over Jost, fine rules and gallery photography. The opening keeps the rail film; every slide after it
// holds the same restraint. Imagery is illustrative (see MEDIA.md); no property, price or award is claimed.
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { SITE_PAGES } from "@/site-kit/skins";
import { useEnquiry } from "@/lib/enquiry";
import { contact } from "@/lib/contact";
import { BotTrap, FormStatus } from "@/designs/shared";

/** Unsplash photos stored locally in public/images/maison/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/maison/${id}.webp`;

type Piece = { id: string; title: string; place: string; type: "Stay" | "Experience"; line: string; image: string };
const COLLECTION: Piece[] = [
  { id: "overwater", title: "The house on the water", place: "Indian Ocean", type: "Stay", line: "A villa reached by boardwalk, the reef under the floor.", image: U("1514282401047-d79a71a590e8") },
  { id: "vernazza", title: "A terrace above the harbour", place: "Liguria", type: "Stay", line: "Evening light on the cliffs, and nowhere to be until dinner.", image: U("1499678329028-101435549a4e") },
  { id: "cyclades", title: "White on white", place: "The Cyclades", type: "Stay", line: "Lime-washed stairs, a cave suite, the Aegean at the door.", image: U("1533104816931-20fa691ff6ca") },
  { id: "kyoto", title: "Kyoto, after the crowds", place: "Japan", type: "Experience", line: "Temple lanes at dusk with a guide who knows which gates stay open.", image: U("1493976040374-85c8e12f0c0e") },
  { id: "lake", title: "The lake at first light", place: "The Dolomites", type: "Experience", line: "A rowing boat before breakfast. The water is entirely yours.", image: U("1501785888041-af3ef285b470") },
  { id: "alps", title: "Lunch with a long view", place: "The Alps", type: "Experience", line: "A table on the terrace, held for as long as you like.", image: U("1544986581-efac024faf62") },
];

const CHAPTERS = [
  { n: "I", title: "Board slowly", where: "Day 1 – 3 · Alpine rail", copy: "First-class seats on a scenic line. Your luggage goes ahead by road, so you travel with a book and nothing else.", image: "/images/studio/rail.jpg" },
  { n: "II", title: "Above the weather", where: "Day 4 – 6 · The high valleys", copy: "A small hotel above the cloud line. A guide for the morning walks, the afternoons left open.", image: U("1506905925346-21bda4d32df4") },
  { n: "III", title: "A long lunch", where: "Day 7 – 9 · The lakes", copy: "A table booked for the view, not the name. A boat to take you home across the water.", image: U("1414235077428-338989a2e8c0") },
  { n: "IV", title: "Nothing scheduled", where: "Day 10 – 11 · The spa", copy: "Two nights with no plan at all, which is the hardest thing to book and the easiest to love.", image: U("1529290130-4ca3753253ae") },
];

const WAYS = [
  { k: "By air", title: "Private aviation", copy: "Charter for one leg or the whole journey, through licensed operators, with your own terminal where the airport has one.", image: U("1540962351504-03099e0a754b") },
  { k: "By rail", title: "The grand trains", copy: "Sleeper cabins and observation cars on the classic routes, with the dining car reserved for the evening you choose.", image: "/images/studio/maison-rail-editorial.png" },
  { k: "By water", title: "Yacht & island charter", copy: "A crewed yacht for a week or a day, planned around the anchorages you would rather keep quiet.", image: U("1567899378494-47b22a2ae96a") },
];

const PEOPLE = [
  { role: "The travel designer", copy: "One person from the first call to the welcome home. They have stayed where they recommend, or know exactly who has.", image: U("1455390582262-044cdead277a", 1200) },
  { role: "The partners on the ground", copy: "Guides, drivers and hosts we have worked with for years, briefed on you before you land.", image: U("1488646953014-85cb44e25828", 1200) },
  { role: "The night desk", copy: "If a flight moves at three in the morning, a person re-routes you. Not a queue, not a form.", image: U("1517400508447-f8dd518b86db", 1200) },
];

const QUESTIONS = [
  { key: "pace", q: "At what pace?", options: ["Unhurried and restorative", "Culturally immersive", "Adventure, beautifully considered"] },
  { key: "stay", q: "How should the stay feel?", options: ["Quiet, small-scale houses", "A private villa or suite", "Landmark hotels with a sense of occasion", "Please advise"] },
  { key: "flight", q: "And the flights?", options: ["Business class", "First class", "Private charter, to discuss", "Discuss privately"] },
  { key: "length", q: "How long away?", options: ["Four to six nights", "Seven to ten nights", "Two weeks or more", "Let’s discuss"] },
] as const;
const PRIORITIES = ["Privacy", "Exceptional dining", "Private guiding", "Rail journeys", "Time to do less"];

type Answers = Record<(typeof QUESTIONS)[number]["key"], string>;

function Mask({ lines, from = 0, as: Tag = "h2", className = "" }: { lines: ReactNode[]; from?: number; as?: "h1" | "h2" | "p"; className?: string }) {
  return (
    <Tag className={`mz-masked ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="mz-mask" style={{ "--i": from + i } as CSSProperties}>
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

function Film({ src, poster }: { src: string; poster: string }) {
  const { active } = useSlide();
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (active && !still) void v.play().catch(() => {});
    else v.pause();
  }, [active]);
  return <video ref={ref} className="mz-film" src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />;
}

function Hero({ onChat }: { onChat: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      className="mz-hero"
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * -16}px`);
        e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5) * -10}px`);
      }}
    >
      <div className="mz-hero-media">
        <Film src="/videos/studio/maison-rail.mp4" poster="/images/studio/maison-rail-editorial.png" />
      </div>
      <div className="mz-hero-shade" />
      <div className="mz-hero-copy">
        <B as="p" i={0} className="mz-eyebrow">The Maison journal · No. 05 · The art of the journey</B>
        <Mask as="h1" from={1} lines={["Elsewhere,", <em key="e">entirely.</em>]} />
        <B i={4} className="mz-hero-foot">
          <p>A window onto somewhere remarkable. A journey composed around one traveller, and never twice the same.</p>
          <div className="mz-hero-links">
            <a href="#collections" className="mz-link">View the collection</a>
            <button type="button" className="mz-link mz-link-quiet" onClick={onChat}>Ask the concierge</button>
          </div>
        </B>
      </div>
      <B i={6} className="mz-hero-caption">
        <span>Plate I</span>
        <span>Alpine rail, first light. Illustrative.</span>
      </B>
    </div>
  );
}

function Manifesto() {
  return (
    <div className="mz-pad mz-manifesto">
      <B as="p" i={0} className="mz-eyebrow">The house view</B>
      <Mask
        from={1}
        className="mz-manifesto-h"
        lines={["We do not sell holidays.", <>We compose <em>time away</em>,</>, "for one traveller at a time,", <em key="n">and never twice the same.</em>]}
      />
      <div className="mz-manifesto-side">
        <B i={6} className="mz-manifesto-img">
          <img src={U("1590490360182-c33d57733427", 1100)} alt="A quiet, classically furnished hotel suite in soft daylight" loading="lazy" />
        </B>
        <B i={7} className="mz-manifesto-notes">
          <p><b>By appointment.</b> Every journey starts with a conversation, not a brochure.</p>
          <p><b>Fewer, better.</b> A short list of houses we would send our own families to.</p>
          <p><b>Quietly handled.</b> Your preferences are remembered, and never shared.</p>
        </B>
      </div>
    </div>
  );
}

function Collections({ picked, toggle }: { picked: string[]; toggle: (id: string) => void }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mz-pad mz-coll">
      <div className="mz-coll-head">
        <div>
          <B as="p" i={0} className="mz-eyebrow">The private collection · 2027</B>
          <Mask from={1} lines={[<>Collect what <em>moves you.</em></>]} />
        </div>
        <B i={2} className="mz-coll-count">
          <span>Your collection</span>
          <b>{String(picked.length).padStart(2, "0")}</b>
          <a href="#planner" className="mz-link">Compose it</a>
        </B>
      </div>
      <B i={3} className="mz-strip">
        {COLLECTION.map((p, i) => {
          const on = picked.includes(p.id);
          return (
            <article
              key={p.id}
              className={`mz-panel ${open === i ? "is-open" : ""}`}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onClick={() => setOpen(i)}
            >
              <img src={p.image} alt={`${p.title}, ${p.place}`} loading="lazy" />
              <div className="mz-panel-shade" />
              <span className="mz-panel-n">0{i + 1}</span>
              <span className="mz-panel-v">{p.place}</span>
              <div className="mz-panel-body">
                <small>{p.place} · {p.type}</small>
                <h3>{p.title}</h3>
                <p>{p.line}</p>
                <button type="button" aria-pressed={on} onClick={(e) => (e.stopPropagation(), toggle(p.id))}>
                  {on ? "In your collection ✓" : "Add to your collection +"}
                </button>
              </div>
            </article>
          );
        })}
      </B>
      <B as="p" i={4} className="mz-fine">Illustrative inspiration. Specific houses, availability and rates are confirmed by your travel designer.</B>
    </div>
  );
}

function Journey() {
  const { active } = useSlide();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!active) {
      setAt(0);
      setHeld(false);
      return;
    }
    if (held || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAt((n) => (n + 1) % CHAPTERS.length), 5200);
    return () => clearInterval(t);
  }, [active, held]);
  const c = CHAPTERS[at]!;
  return (
    <div className="mz-journey">
      <div className="mz-journey-media">
        {CHAPTERS.map((ch, i) => (
          <img key={ch.n} src={ch.image} alt="" className={i === at ? "is-on" : ""} loading="lazy" />
        ))}
        <span className="mz-journey-roman" key={c.n}>{c.n}</span>
      </div>
      <div className="mz-journey-copy">
        <B as="p" i={0} className="mz-eyebrow">A signature journey · eleven nights · illustrative</B>
        <Mask from={1} lines={["Rail, lake", <em key="t">& table.</em>]} />
        <B i={3} className="mz-chapter" key={at}>
          <small>Chapter {c.n} · {c.where}</small>
          <h3>{c.title}</h3>
          <p>{c.copy}</p>
        </B>
        <B as="div" i={4} className="mz-chapters">
          {CHAPTERS.map((ch, i) => (
            <button key={ch.n} type="button" aria-pressed={i === at} onClick={() => (setHeld(true), setAt(i))}>
              <span>{ch.n}</span>
              <b>{ch.title}</b>
              <i style={{ animationPlayState: i === at && !held && active ? "running" : "paused" }} />
            </button>
          ))}
        </B>
      </div>
    </div>
  );
}

function Planner({
  picked,
  toggle,
  onBrief,
}: {
  picked: string[];
  toggle: (id: string) => void;
  onBrief: (b: { destination: string; dates: string; notes: string }) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ pace: "", stay: "", flight: "", length: "" });
  const [when, setWhen] = useState("");
  const [priorities, setPriorities] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const total = QUESTIONS.length + 2;
  const chosen = COLLECTION.filter((p) => picked.includes(p.id));
  const summary = useMemo(
    () =>
      `Personal collection: ${chosen.map((p) => `${p.title} (${p.place})`).join("; ") || "to discuss"}. Pace: ${answers.pace || "to discuss"}. Stay: ${answers.stay || "please advise"}. Flights: ${answers.flight || "to discuss"}. Duration: ${answers.length || "to discuss"}. Priorities: ${priorities.join(", ") || "discuss privately"}. Personal details: ${notes || "discuss privately"}. Please advise on a coherent route and confirmed options.`,
    [chosen, answers, priorities, notes],
  );
  const q = step >= 1 && step <= QUESTIONS.length ? QUESTIONS[step - 1]! : null;
  return (
    <div className="mz-pad mz-planner">
      <div className="mz-planner-side">
        <B as="p" i={0} className="mz-eyebrow">The private planner</B>
        <Mask from={1} lines={["A few quiet", <em key="q">questions.</em>]} />
        <B as="p" i={3} className="mz-lede">Answer as much or as little as you like. Your travel designer reads every word, then calls with a written proposal.</B>
        <B i={4} className="mz-dossier">
          <small>Your dossier</small>
          <ol>
            {chosen.length ? chosen.map((p) => <li key={p.id}>{p.title}</li>) : <li className="is-empty">Nothing collected yet</li>}
            {QUESTIONS.map((qq) => (answers[qq.key] ? <li key={qq.key}>{answers[qq.key]}</li> : null))}
            {when ? <li>{when}</li> : null}
          </ol>
        </B>
      </div>
      <B i={3} className="mz-q">
        <div className="mz-q-top">
          <span>{String(step + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          <i style={{ "--p": (step + 1) / total } as CSSProperties} />
        </div>
        <div className="mz-q-body" key={step}>
          {step === 0 && (
            <>
              <h3>Which of these moves you?</h3>
              <div className="mz-q-grid">
                {COLLECTION.map((p) => (
                  <button key={p.id} type="button" aria-pressed={picked.includes(p.id)} onClick={() => toggle(p.id)}>
                    <img src={p.image.replace("w=1800", "w=400")} alt="" loading="lazy" />
                    <span>{p.title}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          {q && (
            <>
              <h3>{q.q}</h3>
              <div className="mz-q-list" role="radiogroup" aria-label={q.q}>
                {q.options.map((o) => (
                  <button
                    key={o}
                    type="button"
                    role="radio"
                    aria-checked={answers[q.key] === o}
                    onClick={() => {
                      setAnswers({ ...answers, [q.key]: o });
                      setTimeout(() => setStep((s) => Math.min(s + 1, total - 1)), 260);
                    }}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </>
          )}
          {step === QUESTIONS.length + 1 && (
            <>
              <h3>When, and what matters most?</h3>
              <label className="mz-field">
                Your travel window
                <input value={when} onChange={(e) => setWhen(e.target.value)} maxLength={120} placeholder="A month, dates, or wonderfully flexible" />
              </label>
              <div className="mz-chips" role="group" aria-label="Private travel priorities">
                {PRIORITIES.map((p) => (
                  <button key={p} type="button" aria-pressed={priorities.includes(p)} onClick={() => setPriorities(priorities.includes(p) ? priorities.filter((x) => x !== p) : [...priorities, p])}>
                    {p}
                  </button>
                ))}
              </div>
              <label className="mz-field">
                Anything only you would think to ask?
                <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} placeholder="An occasion, a dietary need, a room that faces the sea…" />
              </label>
            </>
          )}
        </div>
        <div className="mz-q-nav">
          <button type="button" className="mz-link mz-link-quiet" disabled={step === 0} onClick={() => setStep(step - 1)}>
            Back
          </button>
          {step < total - 1 ? (
            <button type="button" className="mz-btn" onClick={() => setStep(step + 1)}>
              Continue
            </button>
          ) : (
            <a
              href="#enquire"
              className="mz-btn"
              onClick={() =>
                onBrief({
                  destination: chosen.map((p) => p.place).join(" + ") || "To discuss",
                  dates: when,
                  notes: summary,
                })
              }
            >
              Take this to the enquiry
            </a>
          )}
        </div>
      </B>
    </div>
  );
}

function People() {
  return (
    <div className="mz-pad mz-people">
      <div className="mz-people-head">
        <B as="p" i={0} className="mz-eyebrow">The atelier</B>
        <Mask from={1} lines={["Three kinds of people", <em key="p">look after you.</em>]} />
      </div>
      <div className="mz-people-row">
        {PEOPLE.map((p, i) => (
          <B key={p.role} i={3 + i} className="mz-person">
            <div className="mz-person-img">
              <img src={p.image} alt="" loading="lazy" />
            </div>
            <small>0{i + 1}</small>
            <h3>{p.role}</h3>
            <p>{p.copy}</p>
          </B>
        ))}
      </div>
      <B as="p" i={7} className="mz-fine">Illustrative roles. The agency’s own team and partners are introduced here.</B>
    </div>
  );
}

function Ways() {
  return (
    <div className="mz-ways">
      {WAYS.map((w, i) => (
        <B key={w.k} i={i} className="mz-way">
          <img src={w.image} alt="" loading="lazy" />
          <div className="mz-way-shade" />
          <div className="mz-way-copy">
            <small>{w.k}</small>
            <h3>{w.title}</h3>
            <p>{w.copy}</p>
          </div>
        </B>
      ))}
      <B i={4} className="mz-ways-title">
        <p className="mz-eyebrow">Private ways of travelling</p>
        <h2>
          The getting there,
          <br />
          <em>made part of it.</em>
        </h2>
      </B>
    </div>
  );
}

function Butler({ onChat }: { onChat: () => void }) {
  const asks = [
    "Somewhere warm in late April, two of us, no long transfers.",
    "A quiet anniversary dinner in Florence, with a view.",
    "Which overwater villas suit a child of seven?",
  ];
  return (
    <div className="mz-pad mz-butler">
      <div className="mz-butler-copy">
        <B as="p" i={0} className="mz-eyebrow">The concierge · at any hour</B>
        <Mask from={1} lines={["Ask, as you would", <em key="b">a good concierge.</em>]} />
        <B as="p" i={3} className="mz-lede">
          A discreet AI assistant answers first questions day and night, then hands the conversation to your travel designer. It never books or pays on your behalf.
        </B>
        <B i={4}>
          <button type="button" className="mz-btn" onClick={onChat}>
            Ring for the concierge
          </button>
        </B>
      </div>
      <B i={4} className="mz-card">
        <div className="mz-card-mark">M</div>
        <p className="mz-card-label">Things guests ask</p>
        <ul>
          {asks.map((a) => (
            <li key={a}>
              <button type="button" onClick={onChat}>
                “{a}”
              </button>
            </li>
          ))}
        </ul>
        <p className="mz-card-foot">AI assistant · Sun-Set Travel demo agency</p>
      </B>
    </div>
  );
}

function Enquiry({
  brief,
  clearBrief,
  destination,
  setDestination,
  dates,
  setDates,
}: {
  brief: string;
  clearBrief: () => void;
  destination: string;
  setDestination: (v: string) => void;
  dates: string;
  setDates: (v: string) => void;
}) {
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: `Design concept: Maison (Luxury).${brief ? ` Planning preferences (the trip fields take priority): ${brief}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  return (
    <div className="mz-pad mz-enquiry">
      <div className="mz-enquiry-side">
        <B as="p" i={0} className="mz-eyebrow">Enquire</B>
        <Mask from={1} lines={["It begins with", <em key="c">a conversation.</em>]} />
        <B as="p" i={3} className="mz-lede">No payment and no obligation. Your request goes to the Sun-Set Travel demo agency through TribeTravel, and a travel designer replies personally.</B>
        {brief ? (
          <B i={4} className="mz-brief">
            <small>Your planning preferences are attached</small>
            <p>{brief.length > 220 ? brief.slice(0, 220) + "…" : brief}</p>
            <button type="button" className="mz-link mz-link-quiet" onClick={clearBrief}>
              Remove
            </button>
          </B>
        ) : (
          <B as="p" i={4} className="mz-fine">
            Tip: the <a href="#planner">private planner</a> attaches your answers to this request.
          </B>
        )}
      </div>
      <B i={3} className="mz-form-wrap">
        <form onSubmit={onSubmit} className="mz-form">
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
            <input name="travel_dates" value={dates} onChange={(e) => setDates(e.target.value)} placeholder="e.g. April 2027, flexible" required maxLength={120} />
          </label>
          <label>
            Who is travelling?
            <input name="travellers" placeholder="e.g. 2 adults" required maxLength={200} />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
          </label>
          <label className="mz-wide">
            Anything that would make it yours?
            <textarea name="message" rows={2} maxLength={3000} placeholder="An occasion, a budget, a must-have moment…" />
          </label>
          <label className="mz-consent mz-wide">
            <input type="checkbox" required /> I agree that this request and my details will be sent to the demo agency through TribeTravel so they can contact me about this trip.
          </label>
          <div className="mz-wide mz-form-foot">
            <button className="mz-btn" disabled={sending || status.kind === "sent"}>
              {sending ? "Sending…" : status.kind === "sent" ? "Request received" : "Request a private proposal"}
            </button>
            <FormStatus status={status} className="mz-status" />
          </div>
        </form>
      </B>
    </div>
  );
}

function Contact({ onChat }: { onChat: () => void }) {
  return (
    <div className="mz-pad mz-contact">
      <B i={0} className="mz-contact-mark">
        Maison<em>.</em>
      </B>
      <div className="mz-contact-grid">
        <B i={1}>
          <small>The atelier</small>
          <p>
            Sun-Set Travel (demo agency)
            <br />
            By appointment
          </p>
        </B>
        <B i={2}>
          <small>Speak to us</small>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <br />
            <a href={`tel:${contact.phoneE164}`}>{contact.phoneDisplay}</a>
            <br />
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp
            </a>{" "}
            ·{" "}
            <button type="button" onClick={onChat}>
              AI concierge
            </button>
          </p>
        </B>
        <B i={3}>
          <small>The house</small>
          <p className="mz-contact-pages">
            {SITE_PAGES.map((p) => (
              <a key={p.page} href={`/designs/maison/${p.page}`}>
                {p.label}
              </a>
            ))}
          </p>
        </B>
        <B i={4} className="mz-news">
          <Newsletter id="maison" />
        </B>
      </div>
      <B as="p" i={5} className="mz-fine">
        Illustrative agency identity · AiFundi web design sample · Photography: Mixkit and Unsplash, illustrative only.
      </B>
    </div>
  );
}

export function MaisonSite() {
  const [chat, setChat] = useState(false);
  const [picked, setPicked] = useState<string[]>(["overwater"]);
  const [brief, setBrief] = useState("");
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  useEffect(() => {
    document.documentElement.classList.toggle("chat-open", chat);
  }, [chat]);
  const header = (
    <header className="mz-head" data-deck-ignore>
      <a href="#top" className="mz-mark">
        Maison<small>Private travel atelier</small>
      </a>
      <nav aria-label="Maison">
        <a href="#collections">Collection</a>
        <a href="#journey">Journeys</a>
        <a href="#atelier">Atelier</a>
        <a href="#planner">Planner</a>
      </nav>
      <a href="#enquire" className="mz-head-cta">
        Enquire
      </a>
    </header>
  );
  return (
    <div className="mz-site">
      <Deck className="mz" theme={{ accent: "#A59371", font: "'Jost', Arial, sans-serif" }} header={header} label="Maison" autoplay>
        <Slide name="Elsewhere, entirely" tone="dark" id="top" className="mz-s-hero">
          <Hero onChat={() => setChat(true)} />
        </Slide>
        <Slide name="The house view" tone="light" id="house">
          <Manifesto />
        </Slide>
        <Slide name="The collection" tone="light" id="collections">
          <Collections picked={picked} toggle={toggle} />
        </Slide>
        <Slide name="A signature journey" tone="dark" id="journey" className="mz-s-dark">
          <Journey />
        </Slide>
        <Slide name="The private planner" tone="light" id="planner">
          <Planner
            picked={picked}
            toggle={toggle}
            onBrief={(b) => {
              setBrief(b.notes);
              setDestination(b.destination);
              if (b.dates) setDates(b.dates);
            }}
          />
        </Slide>
        <Slide name="The atelier" tone="light" id="atelier" className="mz-s-stone">
          <People />
        </Slide>
        <Slide name="Private ways of travelling" tone="dark" id="ways" className="mz-s-dark">
          <Ways />
        </Slide>
        <Slide name="The concierge" tone="light" id="concierge">
          <Butler onChat={() => setChat(true)} />
        </Slide>
        <Slide name="Enquire" tone="light" id="enquire" className="mz-s-stone">
          <Enquiry brief={brief} clearBrief={() => setBrief("")} destination={destination} setDestination={setDestination} dates={dates} setDates={setDates} />
        </Slide>
        <Slide name="Contact" tone="dark" id="contact" className="mz-s-hero">
          <Contact onChat={() => setChat(true)} />
        </Slide>
      </Deck>
      <DemoBadge name="Maison" />
      <ConsentNotice id="maison" />
      {chat && <ChatPanel onClose={() => setChat(false)} formHref="#enquire" />}
    </div>
  );
}
