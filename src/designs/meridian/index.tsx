// Meridian — a warm, contemporary travel journal (Classic). One of the webdev.aifundi.io sample sites.
// A full-screen deck (src/site-kit/deck.tsx): no page scroll, each chapter slides in from the right.
// Fictional agency identity; itineraries and stories are example content, live packages come from the real feed.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Loader2, Plus, X } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { LivePackages } from "@/site-kit/live-packages";
import { ConsentNotice } from "@/site-kit/consent";
import { Newsletter } from "@/site-kit/newsletter";
import { SitePagesNav } from "@/site-kit/frame";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus, contact, tel, mailto } from "@/designs/shared";
import { ATLAS_IDEAS, atlasMatches } from "@/designs/studio/planning";
import safari from "@/assets/safari.jpg";
import mauritius from "@/assets/places/mauritius-2.jpg";
import capetown from "@/assets/places/capetown-1.jpg";
import capetownBay from "@/assets/places/capetown-3.jpg";
import santoriniDusk from "@/assets/places/santorini-1.jpg";
import santoriniTown from "@/assets/places/santorini-2.jpg";
import zanzibar from "@/assets/places/zanzibar-1.jpg";

/** Unsplash photos stored locally in public/images/meridian/ (credits in MEDIA.md). */
const u = (id: string, _w?: number) => `/images/meridian/${id}.webp`;

const IMG = {
  hero: "/images/studio/meridian-editorial.webp",
  alpine: "/images/studio/alpine.jpg",
  rail: "/images/studio/rail.jpg",
  beach: "/images/studio/coast.jpg",
  kyoto: u("1493976040374-85c8e12f0c0e"),
  rome: u("1529260830199-42c24126f198"),
  manarola: u("1516483638261-f4dbaf036963"),
  moraine: u("1502003148287-a82ef80a6abc"),
  venice: u("1523906834658-6e24ef2386f9"),
  vernazza: u("1499678329028-101435549a4e"),
  zermatt: u("1491555103944-7c647fd857e6"),
  phiphi: u("1534008897995-27a23e859048"),
  lakes: u("1501785888041-af3ef285b470"),
  journal: u("1452421822248-d4c2b47f0c81"),
  table: u("1414235077428-338989a2e8c0", 1400),
};

/** Open a slide by its id (the deck listens for in-page links). */
function goTo(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  a.hidden = true;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** A headline line that rises out of a mask when its slide builds. */
function Line({ children, i = 0 }: { children: ReactNode; i?: number }) {
  return (
    <span className="mer-line" style={{ ["--i" as string]: i } as CSSProperties}>
      <span>{children}</span>
    </span>
  );
}

/** Counts up from zero when its slide arrives. */
function Count({ to, pad = 0 }: { to: number; pad?: number }) {
  const { active } = useSlide();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!active) return setN(0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let raf = 0;
    const t0 = performance.now() + 450;
    const step = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1400));
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, to]);
  return <>{String(n).padStart(pad, "0")}</>;
}

function Eyebrow({ n, children }: { n: string; children: ReactNode }) {
  return (
    <B as="p" i={0} className="mer-eyebrow">
      <span>{n}</span>
      {children}
    </B>
  );
}

/* ——— Seasons ——— */
const SEASONS = [
  {
    name: "Spring",
    months: "March – May",
    line: "Blossom, quiet piazzas and the first long lunches outdoors.",
    places: [
      { name: "Kyoto", note: "Temple lanes before the summer heat", img: IMG.kyoto },
      { name: "Rome", note: "Light until eight, and room to walk", img: IMG.rome },
      { name: "Cinque Terre", note: "The coastal paths reopen", img: IMG.manarola },
    ],
  },
  {
    name: "Summer",
    months: "June – August",
    line: "Mountain lakes, high meadows and islands that stay light until ten.",
    places: [
      { name: "The Dolomites", note: "Hut to hut, with a lake at the end", img: IMG.alpine },
      { name: "Santorini", note: "Go early, stay on the quieter north side", img: santoriniDusk },
      { name: "Canadian Rockies", note: "Glacier water at its bluest", img: IMG.moraine },
    ],
  },
  {
    name: "Autumn",
    months: "September – November",
    line: "Harvest tables, a warm sea and cities that have their streets back.",
    places: [
      { name: "Venice", note: "Mist on the lagoon, tables to spare", img: IMG.venice },
      { name: "Liguria", note: "The sea holds its summer warmth", img: IMG.vernazza },
      { name: "Cape Town", note: "Spring at home, whales in the bay", img: capetownBay },
    ],
  },
  {
    name: "Winter",
    months: "December – February",
    line: "Snow under the Matterhorn, or the Indian Ocean at its calmest.",
    places: [
      { name: "Zermatt", note: "Car-free village, reliable snow", img: IMG.zermatt },
      { name: "Zanzibar", note: "Dry season on the east coast", img: zanzibar },
      { name: "Southern Thailand", note: "The Andaman side, flat and clear", img: IMG.phiphi },
    ],
  },
];

function Seasons({ onPick }: { onPick: (place: string, when: string) => void }) {
  const [s, setS] = useState(1);
  const [p, setP] = useState(0);
  const season = SEASONS[s]!;
  return (
    <div className="mer-s mer-seasons">
      <div className="mer-seasons-pics" aria-hidden="true">
        {SEASONS.flatMap((se, si) =>
          se.places.map((pl, pi) => (
            <img key={pl.name} src={pl.img} alt="" loading="lazy" className={si === s && pi === p ? "on" : ""} />
          )),
        )}
        <span className="mer-seasons-cap">
          {season.places[p]!.name} · {season.months}
        </span>
      </div>
      <div className="mer-seasons-copy">
        <Eyebrow n="02">Where to be, and when</Eyebrow>
        <B as="h2" i={1} className="mer-h2">
          Every place has <em>its month.</em>
        </B>
        <B i={2}>
          <div className="mer-tabs" role="tablist" aria-label="Seasons">
            {SEASONS.map((se, i) => (
              <button
                key={se.name}
                role="tab"
                aria-selected={i === s}
                onClick={() => {
                  setS(i);
                  setP(0);
                }}
              >
                {se.name}
              </button>
            ))}
          </div>
        </B>
        <B i={3} className="mer-season-body" key={s}>
          <p className="mer-season-months">{season.months}</p>
          <p className="mer-season-line">{season.line}</p>
          <ol className="mer-places">
            {season.places.map((pl, i) => (
              <li key={pl.name}>
                <button aria-pressed={i === p} onMouseEnter={() => setP(i)} onFocus={() => setP(i)} onClick={() => setP(i)}>
                  <span className="n">0{i + 1}</span>
                  <span>
                    <b>{pl.name}</b>
                    <small>{pl.note}</small>
                  </span>
                </button>
                <a
                  href="#enquire"
                  onClick={() => onPick(pl.name, season.months)}
                  aria-label={`Plan ${pl.name} in ${season.name.toLowerCase()}`}
                >
                  Plan <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ol>
        </B>
      </div>
    </div>
  );
}

/* ——— Journeys ——— */
const JOURNEYS = [
  {
    nights: 8,
    title: "Lakes and huts of the Dolomites",
    route: "Bolzano · Val di Funes · Lago di Braies · Cortina",
    img: IMG.lakes,
  },
  {
    nights: 9,
    title: "The Swiss Alps by window seat",
    route: "Zürich · Chur · Glacier Express · Zermatt · Lucerne",
    img: IMG.rail,
  },
  {
    nights: 11,
    title: "Three Cyclades, one ferry at a time",
    route: "Athens · Naxos · Paros · Santorini",
    img: santoriniTown,
  },
];

/* ——— Journal ——— */
const STORIES = [
  {
    kicker: "Liguria",
    title: "Lunch in Vernazza takes three hours. Plan for it.",
    dek: "Why we build one unhurried afternoon into every coastal itinerary, and where to sit.",
    mins: 4,
    img: IMG.vernazza,
  },
  {
    kicker: "Greece",
    title: "Santorini in August, and why we often suggest Naxos instead.",
    dek: "Same light, longer beaches, and a ferry back to the caldera for one perfect evening.",
    mins: 6,
    img: santoriniDusk,
  },
  {
    kicker: "Switzerland",
    title: "Which side of the train to sit on, and other small things that matter.",
    dek: "Notes from a consultant who has ridden the Bernina line more times than is reasonable.",
    mins: 3,
    img: IMG.rail,
  },
];

/* ——— Planner (the Meridian atlas logic) ——— */
const IDEA_IMG: Record<string, string> = {
  mauritius,
  rail: IMG.rail,
  safari,
  capetown,
  alpine: IMG.alpine,
  beach: IMG.beach,
};

function Planner({ onBrief }: { onBrief: (destination: string, when: string, notes: string) => void }) {
  const [theme, setTheme] = useState("All");
  const [pace, setPace] = useState("Balanced");
  const [maximum, setMaximum] = useState(10);
  const [when, setWhen] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const matches = atlasMatches(theme, pace, maximum);
  function toggle(id: string) {
    setNotice("");
    if (picked.includes(id)) setPicked(picked.filter((x) => x !== id));
    else if (picked.length < 3) setPicked([...picked, id]);
    else setNotice("Three is plenty to compare. Remove one to add another.");
  }
  function send() {
    const ideas = picked.map((id) => ATLAS_IDEAS.find((i) => i.id === id)!);
    onBrief(
      ideas.map((i) => i.name).join(" / "),
      when,
      `Meridian planner: ${ideas.map((i) => `${i.name} (${i.theme.toLowerCase()}, ${i.pace.toLowerCase()} pace; ${i.nights}-night starting idea)`).join(" versus ")}. Preferred pace ${pace.toLowerCase()}, up to ${maximum} nights away. Please advise on the right destination for our dates, with confirmed inclusions and conditions.`,
    );
    goTo("enquire");
  }
  return (
    <div className="mer-s mer-planner">
      <div className="mer-planner-head">
        <Eyebrow n="06">The planner</Eyebrow>
        <B as="h2" i={1} className="mer-h2">
          Start with how you <em>want to feel.</em>
        </B>
      </div>
      <B i={2} className="mer-planner-controls">
        <fieldset>
          <legend>Kind of trip</legend>
          <div className="mer-chips">
            {["All", "Islands", "Rail", "Wildlife", "Cities", "Mountains"].map((t) => (
              <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>
                {t}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Pace</legend>
          <div className="mer-seg">
            {["Easy", "Balanced", "Active"].map((p) => (
              <button key={p} type="button" aria-pressed={pace === p} onClick={() => setPace(p)}>
                {p}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="mer-range">
          <span>
            Up to <b>{maximum}</b> nights
          </span>
          <input type="range" min={5} max={21} step={1} value={maximum} onChange={(e) => setMaximum(Number(e.target.value))} />
        </label>
        <label className="mer-field">
          <span>When could you go?</span>
          <input value={when} onChange={(e) => setWhen(e.target.value)} placeholder="A month, dates, or flexible" maxLength={120} />
        </label>
      </B>
      <B i={3} className="mer-ideas">
        <p className="mer-ideas-count" aria-live="polite">
          {matches.length} starting {matches.length === 1 ? "idea" : "ideas"} · your pace first
        </p>
        <ul>
          {matches.map((i) => (
            <li key={i.id} className={picked.includes(i.id) ? "picked" : ""}>
              <img src={IDEA_IMG[i.image]} alt="" loading="lazy" />
              <div>
                <small>
                  {i.theme} · {i.pace} · {i.nights} nights
                </small>
                <b>{i.name}</b>
                <span>{i.line}</span>
              </div>
              <button type="button" aria-pressed={picked.includes(i.id)} onClick={() => toggle(i.id)} aria-label={`${picked.includes(i.id) ? "Remove" : "Compare"} ${i.name}`}>
                {picked.includes(i.id) ? <Check size={16} /> : <Plus size={16} />}
              </button>
            </li>
          ))}
          {!matches.length && (
            <li className="mer-empty">
              Nothing that short for this kind of trip.{" "}
              <button type="button" onClick={() => (setTheme("All"), setMaximum(14))}>
                Show more ideas
              </button>
            </li>
          )}
        </ul>
        <div className="mer-ideas-foot">
          <p role="status">{notice || (picked.length ? `${picked.length} of 3 chosen to compare` : "Choose up to three to compare")}</p>
          <button type="button" className="mer-btn" disabled={!picked.length} onClick={send}>
            Send to a consultant <ArrowRight size={16} />
          </button>
        </div>
      </B>
    </div>
  );
}

/* ——— Concierge preview ——— */
const SAMPLE = [
  { who: "You", text: "Two of us, ten days in late September. Somewhere warm, not too many flights." },
  {
    who: "Concierge",
    text: "Late September suits Liguria or the Cyclades well: the sea is still warm and the ferries run a full timetable. Would you rather walk between villages, or stay put by the water?",
  },
  { who: "You", text: "Walk, but with a good lunch at the end." },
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
    <div className="mer-chat" aria-label="Example conversation">
      <p className="mer-chat-label">Example conversation</p>
      {SAMPLE.slice(0, shown).map((m, i) => (
        <div key={i} data-who={m.who}>
          <small>{m.who}</small>
          <p>{m.text}</p>
        </div>
      ))}
      {shown < SAMPLE.length && active && (
        <div className="mer-typing" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
}

/* ——— Page ——— */
export function MeridianSite() {
  const [chat, setChat] = useState(false);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [notes, setNotes] = useState("");
  const hero = useRef<HTMLDivElement>(null);
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: [notes && `Planning notes: ${notes}`, String(fd.get("message") || "")].filter(Boolean).join("\n\n"),
  }));
  function brief(dest: string, when = "", n = "") {
    setDestination(dest);
    if (when) setDates(when);
    setNotes(n);
  }
  function parallax(e: PointerEvent<HTMLDivElement>) {
    const el = hero.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
    el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
  }

  const header = (
    <header className="mer-head">
      <a href="#top" className="mer-mark" aria-label="Meridian, back to the start">
        Meridian
        <small>Travel journal &amp; bureau</small>
      </a>
      <nav aria-label="Chapters">
        <a href="#seasons">Seasons</a>
        <a href="#journeys">Journeys</a>
        <a href="#journal">Journal</a>
        <a href="#planner">Planner</a>
      </nav>
      <div className="mer-head-cta">
        <button type="button" onClick={() => setChat(true)}>
          Concierge
        </button>
        <a href="#enquire" className="mer-btn mer-btn-sm">
          Enquire
        </a>
      </div>
    </header>
  );

  return (
    <>
    <div className="mer-wrap">
      <Deck
        className="mer"
        header={header}
        label="Meridian"
        theme={{ accent: "#A8643F", font: "'Manrope', system-ui, sans-serif" }}
        autoplay
      >
        {/* 01 — Hero */}
        <Slide name="Welcome" tone="dark" id="top" dwell={9000}>
          <div className="mer-s mer-hero" ref={hero} onPointerMove={parallax}>
            <div className="mer-hero-img">
              <img src={IMG.hero} alt="A flowering terrace above a lake, with mountains beyond" fetchPriority="high" />
            </div>
            <div className="mer-hero-copy">
              <B as="p" i={0} className="mer-eyebrow mer-eyebrow-light">
                <span>Est. for slow travellers</span>Personal journeys, planned by people
              </B>
              <h1 className="mer-h1">
                <Line i={1}>The world can wait.</Line>
                <Line i={2}>
                  <em>You shouldn’t.</em>
                </Line>
              </h1>
              <B as="p" i={4} className="mer-hero-lede">
                Unhurried holidays to the lakes, coasts and cities worth the long flight. One consultant plans every
                detail, then stays on call until you are home.
              </B>
              <B i={5} className="mer-hero-actions">
                <a href="#seasons" className="mer-btn mer-btn-light">
                  Where to go this year <ArrowRight size={16} />
                </a>
                <a href="#enquire" className="mer-link">
                  Speak to a consultant
                </a>
              </B>
            </div>
            <B i={6} className="mer-hero-meta">
              <span>No. 09</span>
              <span>Lakes · Coasts · Cities · Rail</span>
              <span>Since you asked: yes, we answer the phone.</span>
            </B>
          </div>
        </Slide>

        {/* 02 — Seasons */}
        <Slide name="Where to be, and when" tone="light" id="seasons">
          <Seasons onPick={(place, when) => brief(place, when, `Seasonal pick: ${place}, ${when}.`)} />
        </Slide>

        {/* 03 — Journeys */}
        <Slide name="Journeys" tone="light" id="journeys">
          <div className="mer-s mer-journeys">
            <div className="mer-journeys-head">
              <Eyebrow n="03">Featured journeys</Eyebrow>
              <B as="h2" i={1} className="mer-h2">
                Three we keep <em>coming back to.</em>
              </B>
              <B as="p" i={2} className="mer-sub">
                Example routes. Your consultant reshapes each one around your dates and prices it with live supplier
                rates.
              </B>
            </div>
            <ol className="mer-journey-list">
              {JOURNEYS.map((j, i) => (
                <B as="li" i={3 + i} key={j.title}>
                  <a href="#enquire" onClick={() => brief(j.title, "", `Featured journey: ${j.title} (${j.nights} nights; ${j.route}).`)}>
                    <figure>
                      <img src={j.img} alt="" loading="lazy" />
                    </figure>
                    <span className="mer-journey-n">
                      {String(i + 1).padStart(2, "0")} — {j.nights} nights
                    </span>
                    <h3>{j.title}</h3>
                    <p>{j.route}</p>
                    <span className="mer-journey-go">
                      Shape this journey <ArrowUpRight size={14} />
                    </span>
                  </a>
                </B>
              ))}
            </ol>
          </div>
        </Slide>

        {/* 04 — Live packages */}
        <Slide name="This week’s offers" tone="dark" id="offers">
          <div className="mer-s mer-live">
            <div className="mer-live-bg" aria-hidden="true">
              <img src={mauritius} alt="" loading="lazy" />
            </div>
            <div className="mer-live-inner">
              <Eyebrow n="04">Live from the supplier</Eyebrow>
              <B i={1} className="mer-live-pkgs">
                <LivePackages
                  onChoose={(d) => {
                    brief(d, "", `Live package: ${d}.`);
                    goTo("enquire");
                  }}
                />
              </B>
            </div>
          </div>
        </Slide>

        {/* 05 — Journal */}
        <Slide name="The journal" tone="light" id="journal">
          <div className="mer-s mer-journal">
            <B i={0} className="mer-journal-cover">
              <img src={IMG.journal} alt="An open notebook, a map and a camera on a wooden table" loading="lazy" />
              <div>
                <p className="mer-eyebrow mer-eyebrow-light">
                  <span>05</span>The journal
                </p>
                <p className="mer-journal-quote">“Good trips are built from small, correct decisions.”</p>
              </div>
            </B>
            <div className="mer-journal-list">
              <B as="h2" i={1} className="mer-h2">
                Notes from <em>the road.</em>
              </B>
              {STORIES.map((s, i) => (
                <B i={2 + i} key={s.title} className="mer-story">
                  <img src={s.img} alt="" loading="lazy" />
                  <div>
                    <small>
                      {s.kicker} · {s.mins} min read
                    </small>
                    <h3>{s.title}</h3>
                    <p>{s.dek}</p>
                    <a href="#enquire" onClick={() => brief(s.kicker, "", `From the journal: “${s.title}”`)}>
                      Ask us about {s.kicker} <ArrowUpRight size={13} />
                    </a>
                  </div>
                </B>
              ))}
            </div>
          </div>
        </Slide>

        {/* 06 — Planner */}
        <Slide name="Planner" tone="light" id="planner">
          <Planner onBrief={(d, w, n) => brief(d, w, n)} />
        </Slide>

        {/* 07 — The people */}
        <Slide name="Why book with us" tone="dark" id="people">
          <div className="mer-s mer-people">
            <div className="mer-people-img" aria-hidden="true">
              <img src={IMG.table} alt="" loading="lazy" />
            </div>
            <div className="mer-people-copy">
              <Eyebrow n="07">Why book with us</Eyebrow>
              <B as="h2" i={1} className="mer-h2">
                Planned by a person. <em>Looked after by the same one.</em>
              </B>
              <div className="mer-stats">
                <B i={2}>
                  <b>
                    <Count to={1} pad={2} />
                  </b>
                  <span>consultant from the first call to the flight home. No hand-offs, no ticket numbers.</span>
                </B>
                <B i={3}>
                  <b>
                    <Count to={48} />
                    <sup>h</sup>
                  </b>
                  <span>for a written proposal with real prices, not a brochure.</span>
                </B>
                <B i={4}>
                  <b>
                    <Count to={24} />
                    <sup>/7</sup>
                  </b>
                  <span>a phone that is answered while you are away, by someone who knows your trip.</span>
                </B>
              </div>
              <B as="p" i={5} className="mer-fine">
                Illustrative agency promise for this sample site.
              </B>
            </div>
          </div>
        </Slide>

        {/* 08 — Concierge */}
        <Slide name="AI concierge" tone="light" id="concierge">
          <div className="mer-s mer-concierge">
            <div>
              <Eyebrow n="08">The concierge</Eyebrow>
              <B as="h2" i={1} className="mer-h2">
                Ask at midnight. <em>A consultant follows up at nine.</em>
              </B>
              <B as="p" i={2} className="mer-sub">
                Our AI concierge knows the seasons, the ferries and the visa basics. It answers straight away, then
                passes the conversation to a person who checks every detail.
              </B>
              <B i={3} className="mer-hero-actions">
                <button type="button" className="mer-btn" onClick={() => setChat(true)}>
                  Start a conversation <ArrowRight size={16} />
                </button>
                <a href="#enquire" className="mer-link mer-link-dark">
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
          <div className="mer-s mer-enquire">
            <div className="mer-enquire-copy">
              <Eyebrow n="09">Begin here</Eyebrow>
              <B as="h2" i={1} className="mer-h2">
                Tell us where your mind <em>keeps wandering.</em>
              </B>
              <B as="p" i={2} className="mer-sub">
                A consultant replies within one working day with questions, not a sales pitch. No payment, no
                obligation.
              </B>
              <B i={3} className="mer-contact-mini">
                <a href={tel}>{contact.phoneDisplay}</a>
                <a href={mailto}>{contact.email}</a>
              </B>
            </div>
            <B i={2} className="mer-form-wrap">
              <form className="mer-form" onSubmit={onSubmit}>
                <BotTrap />
                {notes && (
                  <aside className="mer-brief" aria-live="polite">
                    <span>Added to your enquiry</span>
                    <p>{notes}</p>
                    <button type="button" onClick={() => setNotes("")} aria-label="Remove planning notes">
                      <X size={14} />
                    </button>
                  </aside>
                )}
                <div className="mer-grid">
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
                    <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} required maxLength={200} placeholder="A place, or a feeling" />
                  </label>
                  <label>
                    When
                    <input name="travel_dates" value={dates} onChange={(e) => setDates(e.target.value)} required maxLength={120} placeholder="e.g. September 2027" />
                  </label>
                  <label>
                    Who’s travelling
                    <input name="travellers" required maxLength={200} placeholder="e.g. 2 adults" />
                  </label>
                  <label>
                    <span>
                      Phone <i>(optional)</i>
                    </span>
                    <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
                  </label>
                </div>
                <label>
                  Anything we should know
                  <textarea name="message" rows={2} maxLength={2500} placeholder="A budget, a birthday, a dislike of early starts…" />
                </label>
                <label className="mer-consent">
                  <input type="checkbox" required />
                  <span>
                    I agree that these details are sent to the demo agency through TribeTravel so a consultant can
                    contact me about this trip. <a href="/designs/meridian/privacy">Privacy (POPIA)</a>
                  </span>
                </label>
                <div className="mer-form-foot">
                  <button className="mer-btn mer-btn-light" disabled={sending || status.kind === "sent"}>
                    {sending ? "Sending…" : status.kind === "sent" ? "Received, thank you" : "Send my enquiry"}
                    {sending ? <Loader2 size={16} className="mer-spin" /> : <ArrowRight size={16} />}
                  </button>
                  <FormStatus status={status} />
                </div>
              </form>
            </B>
          </div>
        </Slide>

        {/* 10 — Newsletter & contact */}
        <Slide name="Keep in touch" tone="light" id="contact">
          <div className="mer-s mer-end">
            <div className="mer-end-news">
              <Eyebrow n="10">Keep in touch</Eyebrow>
              <B i={1}>
                <Newsletter id="meridian" />
              </B>
            </div>
            <B i={2} className="mer-end-contact">
              <dl>
                <div>
                  <dt>Call</dt>
                  <dd>
                    <a href={tel}>{contact.phoneDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt>Write</dt>
                  <dd>
                    <a href={mailto}>{contact.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                      Message a consultant
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Hours</dt>
                  <dd>Weekdays 8:30–17:00 · on-trip line always open</dd>
                </div>
              </dl>
            </B>
            <B i={3} className="mer-foot">
              <span className="mer-foot-mark">Meridian</span>
              <SitePagesNav id="meridian" current="home" />
              <small>Illustrative agency identity · a webdev.aifundi.io sample site</small>
            </B>
          </div>
        </Slide>
      </Deck>
      <ConsentNotice id="meridian" />
      {chat && <ChatPanel onClose={() => setChat(false)} formHref="#enquire" />}
    </div>
    <DemoBadge name="Meridian" />
    </>
  );
}
