// Meridian — a travel bureau's poster series (Classic). One of the webdev.aifundi.io sample sites.
// Art direction: mid-century railway and travel-bureau posters, made modern. Every picture is an original gouache /
// screenprint illustration (public/images/meridian/poster/, see MEDIA.md), shown framed like a print with a numbered
// caption band. Deep teal, mustard, coral and charcoal ink; Gloock for headlines, Barlow and Barlow Condensed for
// text, captions and timetable details.
// A full-screen deck (src/site-kit/deck.tsx): no page scroll, each chapter slides in from the right.
// Fictional agency identity; itineraries and stories are example content, live packages come from the real feed.
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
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

/** The poster series: original illustrations in public/images/meridian/poster/ (MEDIA.md). */
const POSTERS = {
  hero: { no: 1, title: "The evening train", place: "Swiss Alps" },
  kyoto: { no: 2, title: "Temple steps in maple season", place: "Kyoto" },
  rome: { no: 3, title: "Coffee above the domes", place: "Rome" },
  lisbon: { no: 4, title: "The yellow tram", place: "Lisbon" },
  greek: { no: 5, title: "Blue dome, quiet lane", place: "Cyclades" },
  rockies: { no: 6, title: "A red canoe at first light", place: "Canadian Rockies" },
  liguria: { no: 7, title: "Boats pulled up for the night", place: "Liguria" },
  zanzibar: { no: 8, title: "The dhow at sundown", place: "Zanzibar" },
  venice: { no: 9, title: "A back canal", place: "Venice" },
  capetown: { no: 10, title: "Bo-Kaap under the mountain", place: "Cape Town" },
  zermatt: { no: 11, title: "Up to the Matterhorn", place: "Zermatt" },
  thailand: { no: 12, title: "Longtails in the bay", place: "Andaman coast" },
  mauritius: { no: 13, title: "A pirogue in the lagoon", place: "Mauritius" },
  dolomites: { no: 14, title: "The hut below the spires", place: "Dolomites" },
  safari: { no: 15, title: "Elephants at golden hour", place: "Greater Kruger" },
  table: { no: 16, title: "A long table in the olive grove", place: "Puglia" },
  journal: { no: 17, title: "The bureau notebook", place: "Johannesburg" },
} as const;
type PosterId = keyof typeof POSTERS;
const img = (id: PosterId) => `/images/meridian/poster/${id}.webp`;
const no = (id: PosterId) => `Nº ${String(POSTERS[id].no).padStart(2, "0")}`;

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

/** A framed print: cream mat, ink keyline, and a printed caption band with the poster's number. */
function Poster({
  id,
  alt = "",
  className = "",
  priority = false,
  caption,
}: {
  id: PosterId;
  alt?: string;
  className?: string;
  priority?: boolean;
  caption?: ReactNode;
}) {
  const p = POSTERS[id];
  return (
    <figure className={`mer-poster ${className}`}>
      <div className="mer-poster-img">
        <img src={img(id)} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
      </div>
      <figcaption>
        <span className="mer-poster-no">{no(id)}</span>
        <b>{caption ?? p.title}</b>
        <span className="mer-poster-place">{p.place}</span>
      </figcaption>
    </figure>
  );
}

/** The bureau's roundel: a globe crossed by its meridian. */
function Roundel() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="mer-roundel">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <ellipse cx="20" cy="20" rx="7.5" ry="18.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M1.5 20h37M5 11h30M5 29h30" stroke="currentColor" strokeWidth="1.1" />
      <path d="M20 1.5v37" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

/* ——— Seasons ——— */
const SEASONS: { name: string; months: string; line: string; places: { name: string; note: string; poster: PosterId }[] }[] = [
  {
    name: "Spring",
    months: "March – May",
    line: "Long lunches outdoors, cities you can walk, and islands before the ferries fill.",
    places: [
      { name: "Rome", note: "Light until eight, and room to walk", poster: "rome" },
      { name: "Lisbon", note: "Jacarandas, trams and warm evenings", poster: "lisbon" },
      { name: "The Cyclades", note: "May, before the crowds arrive", poster: "greek" },
    ],
  },
  {
    name: "Summer",
    months: "June – August",
    line: "Mountain lakes, a warm sea, and our winter swapped for someone else's summer.",
    places: [
      { name: "Canadian Rockies", note: "Glacier water at its bluest", poster: "rockies" },
      { name: "Liguria", note: "Village to village on the coast path", poster: "liguria" },
      { name: "Zanzibar", note: "Dry season on the east coast", poster: "zanzibar" },
    ],
  },
  {
    name: "Autumn",
    months: "September – November",
    line: "Maples, mist on the lagoon, and spring arriving at home.",
    places: [
      { name: "Kyoto", note: "Temple gardens turn red in November", poster: "kyoto" },
      { name: "Venice", note: "Mist on the lagoon, tables to spare", poster: "venice" },
      { name: "Cape Town", note: "Spring at home, whales in the bay", poster: "capetown" },
    ],
  },
  {
    name: "Winter",
    months: "December – February",
    line: "Snow under the Matterhorn, or warm water on the other side of the world.",
    places: [
      { name: "Zermatt", note: "Car-free village, reliable snow", poster: "zermatt" },
      { name: "Southern Thailand", note: "The Andaman side, flat and clear", poster: "thailand" },
      { name: "Mauritius", note: "Calm lagoons on the west coast", poster: "mauritius" },
    ],
  },
];

function Seasons({ onPick }: { onPick: (place: string, when: string) => void }) {
  const [s, setS] = useState(0);
  const [p, setP] = useState(1);
  const season = SEASONS[s]!;
  const place = season.places[p]!;
  return (
    <div className="mer-s mer-seasons">
      <div className="mer-seasons-copy">
        <Eyebrow n="02">Where to be, and when</Eyebrow>
        <B as="h2" i={1} className="mer-h2">
          Right place, right month.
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
          <p className="mer-season-line">
            <span>{season.months}</span>
            {season.line}
          </p>
          <ol className="mer-board">
            {season.places.map((pl, i) => (
              <li key={pl.name}>
                <button aria-pressed={i === p} onMouseEnter={() => setP(i)} onFocus={() => setP(i)} onClick={() => setP(i)}>
                  <span className="n">{no(pl.poster)}</span>
                  <span>
                    <b>{pl.name}</b>
                    <small>{pl.note}</small>
                  </span>
                </button>
                <a href="#enquire" onClick={() => onPick(pl.name, season.months)} aria-label={`Plan ${pl.name} in ${season.name.toLowerCase()}`}>
                  Plan <ArrowUpRight size={14} />
                </a>
              </li>
            ))}
          </ol>
        </B>
      </div>
      <B i={2} className="mer-seasons-wall">
        <div className="mer-seasons-stack" aria-live="polite">
          {SEASONS.flatMap((se, si) =>
            se.places.map((pl, pi) => (
              <Poster
                key={pl.name}
                id={pl.poster}
                className={`mer-poster-tall ${si === s && pi === p ? "on" : ""}`}
                caption={`${se.name} · ${se.months}`}
              />
            )),
          )}
        </div>
        <span className="mer-sr">
          Showing {place.name}, {season.months}
        </span>
      </B>
    </div>
  );
}

/* ——— Journeys ——— */
const JOURNEYS: { nights: number; title: string; route: string; poster: PosterId; tone: string }[] = [
  {
    nights: 8,
    title: "Hut to hut in the Dolomites",
    route: "Bolzano · Val di Funes · Seceda · Cortina",
    poster: "dolomites",
    tone: "teal",
  },
  {
    nights: 9,
    title: "The Swiss Alps by window seat",
    route: "Zürich · Chur · Glacier Express · Zermatt · Lucerne",
    poster: "zermatt",
    tone: "coral",
  },
  {
    nights: 7,
    title: "Two camps, one slow safari",
    route: "Hoedspruit · Timbavati · Sabi Sand",
    poster: "safari",
    tone: "mustard",
  },
];

/* ——— Journal ——— */
const STORIES: { kicker: string; title: string; dek: string; mins: number; poster: PosterId }[] = [
  {
    kicker: "Liguria",
    title: "Lunch in Vernazza takes three hours. Plan for it.",
    dek: "Why we build one unhurried afternoon into every coastal itinerary, and where to sit.",
    mins: 4,
    poster: "liguria",
  },
  {
    kicker: "Greece",
    title: "Santorini in August, and why we often suggest Naxos instead.",
    dek: "Same light, longer beaches, and a ferry back to the caldera for one perfect evening.",
    mins: 6,
    poster: "greek",
  },
  {
    kicker: "Switzerland",
    title: "Which side of the train to sit on, and other small things that matter.",
    dek: "Notes from a consultant who has ridden the Bernina line more times than is reasonable.",
    mins: 3,
    poster: "hero",
  },
];

/* ——— Planner (the Meridian atlas logic) ——— */
const IDEA_IMG: Record<string, PosterId> = {
  mauritius: "mauritius",
  rail: "hero",
  safari: "safari",
  capetown: "capetown",
  alpine: "dolomites",
  beach: "thailand",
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
      <div className="mer-planner-side">
        <Eyebrow n="06">The planner</Eyebrow>
        <B as="h2" i={1} className="mer-h2">
          Plan by feel, not by map.
        </B>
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
      </div>
      <B i={3} className="mer-ideas">
        <p className="mer-ideas-count" aria-live="polite">
          {matches.length} starting {matches.length === 1 ? "idea" : "ideas"} · your pace first
        </p>
        <ul>
          {matches.map((i) => (
            <li key={i.id} className={picked.includes(i.id) ? "picked" : ""}>
              <img src={img(IDEA_IMG[i.image] ?? "hero")} alt="" loading="lazy" />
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
      <p className="mer-chat-label">
        <span>Bureau wire</span>
        <span>Example conversation</span>
      </p>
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
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: [notes && `Planning notes: ${notes}`, String(fd.get("message") || "")].filter(Boolean).join("\n\n"),
  }));
  function brief(dest: string, when = "", n = "") {
    setDestination(dest);
    if (when) setDates(when);
    setNotes(n);
  }

  const header = (
    <header className="mer-head">
      <a href="#top" className="mer-mark" aria-label="Meridian Travel Bureau, back to the start">
        <Roundel />
        <span>
          Meridian
          <small>Travel Bureau</small>
        </span>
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
        <Deck className="mer" header={header} label="Meridian" theme={{ accent: "#E5A92C", font: "'Barlow', system-ui, sans-serif" }} autoplay>
          {/* 01 — Hero */}
          <Slide name="Welcome" tone="dark" id="top" dwell={9000}>
            <div className="mer-s mer-hero">
              <div className="mer-hero-copy">
                <B as="p" i={0} className="mer-eyebrow">
                  <span>01</span>Meridian Travel Bureau · Poster series 2027
                </B>
                <h1 className="mer-h1">
                  <Line i={1}>Take the</Line>
                  <Line i={2}>long way</Line>
                  <Line i={3}>
                    <span className="mer-hl">round.</span>
                  </Line>
                </h1>
                <B as="p" i={4} className="mer-hero-lede">
                  Unhurried holidays by train, ferry and window seat, to the lakes, coasts and cities worth the long
                  flight. One consultant plans every detail, then stays on call until you are home.
                </B>
                <B i={5} className="mer-hero-actions">
                  <a href="#seasons" className="mer-btn">
                    Where to go this year <ArrowRight size={16} />
                  </a>
                  <a href="#enquire" className="mer-link">
                    Speak to a consultant
                  </a>
                </B>
              </div>
              <B i={2} className="mer-hero-art">
                <Poster id="hero" priority alt="Illustration: an evening train crossing a stone viaduct above an alpine valley and lake" />
                <div className="mer-ticket" aria-hidden="true">
                  <span className="mer-ticket-head">Admit two · Nº 0907</span>
                  <dl>
                    <div>
                      <dt>From</dt>
                      <dd>Johannesburg</dd>
                    </div>
                    <div>
                      <dt>To</dt>
                      <dd>Anywhere worth it</dd>
                    </div>
                    <div>
                      <dt>Class</dt>
                      <dd>Personally planned</dd>
                    </div>
                  </dl>
                </div>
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
                  Three routes we keep coming back to.
                </B>
                <B as="p" i={2} className="mer-sub">
                  Example routes. Your consultant reshapes each one around your dates and prices it in rand with live
                  supplier rates.
                </B>
              </div>
              <ol className="mer-journey-list">
                {JOURNEYS.map((j, i) => (
                  <B as="li" i={3 + i} key={j.title}>
                    <a
                      href="#enquire"
                      data-tone={j.tone}
                      onClick={() => brief(j.title, "", `Featured journey: ${j.title} (${j.nights} nights; ${j.route}).`)}
                    >
                      <figure>
                        <img src={img(j.poster)} alt="" loading="lazy" />
                        <span className="mer-stamp">
                          <b>{j.nights}</b>nights
                        </span>
                      </figure>
                      <div className="mer-journey-band">
                        <span className="mer-journey-n">
                          Route {String(i + 1).padStart(2, "0")} · {no(j.poster)}
                        </span>
                        <h3>{j.title}</h3>
                        <p>{j.route}</p>
                        <span className="mer-journey-go">
                          Shape this journey <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </a>
                  </B>
                ))}
              </ol>
            </div>
          </Slide>

          {/* 04 — Live packages */}
          <Slide name="This week’s offers" tone="dark" id="offers">
            <div className="mer-s mer-live">
              <B i={0} className="mer-live-art">
                <Poster id="mauritius" />
              </B>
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
          <Slide name="The journal" tone="dark" id="journal">
            <div className="mer-s mer-journal">
              <B i={0} className="mer-journal-cover">
                <Poster id="journal" alt="Illustration: an open travel journal, a map, a compass and coffee on a desk" />
                <p className="mer-journal-quote">“Good trips are built from small, correct decisions.”</p>
              </B>
              <div className="mer-journal-list">
                <Eyebrow n="05">The journal</Eyebrow>
                <B as="h2" i={1} className="mer-h2">
                  Notes from the road.
                </B>
                {STORIES.map((s, i) => (
                  <B i={2 + i} key={s.title} className="mer-story">
                    <img src={img(s.poster)} alt="" loading="lazy" />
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
          <Slide name="Why book with us" tone="light" id="people">
            <div className="mer-s mer-people">
              <B i={0} className="mer-people-art">
                <Poster id="table" />
              </B>
              <div className="mer-people-copy">
                <Eyebrow n="07">Why book with us</Eyebrow>
                <B as="h2" i={1} className="mer-h2">
                  Planned by a person. Looked after by the same one.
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
                    <span>for a written proposal with real prices in rand, not a brochure.</span>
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
              <div className="mer-concierge-copy">
                <Eyebrow n="08">The concierge</Eyebrow>
                <B as="h2" i={1} className="mer-h2">
                  Ask at midnight. A consultant follows up at nine.
                </B>
                <B as="p" i={2} className="mer-sub">
                  Our AI concierge knows the seasons, the ferries and the visa basics. It answers straight away, then
                  passes the conversation to a person who checks every detail.
                </B>
                <B i={3} className="mer-hero-actions">
                  <button type="button" className="mer-btn mer-btn-ink" onClick={() => setChat(true)}>
                    Start a conversation <ArrowRight size={16} />
                  </button>
                  <a href="#enquire" className="mer-link">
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
                  Tell us where your mind keeps wandering.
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
                  <p className="mer-form-head" aria-hidden="true">
                    <span>Booking form B-7</span>
                    <span>Meridian Travel Bureau</span>
                  </p>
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
                    <button className="mer-btn" disabled={sending || status.kind === "sent"}>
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
                <span className="mer-foot-mark">
                  <Roundel /> Meridian
                </span>
                <SitePagesNav id="meridian" current="home" />
                <small>Illustrative agency identity · original poster illustrations · a webdev.aifundi.io sample site</small>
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
