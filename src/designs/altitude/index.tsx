// Altitude: business travel with the calm of a private departure lounge at dusk. Navy and brass, Cormorant headlines,
// departure-board type and glass, carried from the lounge film through every slide of the deck.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ChatFloat } from "@/site-kit/frame";
import { ConsentNotice } from "@/site-kit/consent";
import { LivePackages } from "@/site-kit/live-packages";
import { Newsletter } from "@/site-kit/newsletter";
import { contact } from "@/designs/shared";
import { Count, CorporateEnquiry, goToSlide, M, RouteMap, Still, type Hub, type TravelBrief } from "@/designs/vector/kit";
import { AltitudeDesk } from "./desk";

/** Unsplash photos stored locally in public/images/altitude/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/altitude/${id}.webp`;
const IMG = {
  lounge: "/images/studio/altitude-editorial.webp",
  film: "/videos/studio/altitude-lounge.mp4",
  city: "/images/studio/city-night.jpg",
  cityFilm: "/images/studio/city-film.jpg",
  gate: U("1542296332-2e4473faf563"),
  conference: U("1540575467063-178a50c2df87"),
  boardroom: U("1431540015161-0bf868a2d407"),
  pool: U("1551882547-ff40c63fe5fa"),
  evening: U("1515169067868-5387ec356754"),
  jet: U("1474302770737-173ee21bab63"),
  apron: U("1464037866556-6812c9d1c72e"),
};

const HOME: Hub = { name: "Johannesburg", code: "JNB", at: [28.2, -26.1] };
const ROUTES: (Hub & { tz: string; flight: string })[] = [
  { name: "London", code: "LHR", at: [-0.45, 51.5], tz: "Europe/London", flight: "11 h 05" },
  { name: "Dubai", code: "DXB", at: [55.3, 25.2], tz: "Asia/Dubai", flight: "8 h 10" },
  { name: "New York", code: "JFK", at: [-73.8, 40.6], tz: "America/New_York", flight: "16 h 00" },
  { name: "Singapore", code: "SIN", at: [103.9, 1.35], tz: "Asia/Singapore", flight: "10 h 50" },
  { name: "Paris", code: "CDG", at: [2.55, 49.0], tz: "Europe/Paris", flight: "10 h 50" },
  { name: "Nairobi", code: "NBO", at: [36.9, -1.3], tz: "Africa/Nairobi", flight: "4 h 05" },
  { name: "Mauritius", code: "MRU", at: [57.7, -20.4], tz: "Indian/Mauritius", flight: "4 h 10" },
  { name: "Perth", code: "PER", at: [115.9, -31.9], tz: "Australia/Perth", flight: "10 h 40" },
  { name: "Lagos", code: "LOS", at: [3.3, 6.5], tz: "Africa/Lagos", flight: "6 h 20" },
];

const BOARD: [string, string, string][] = [
  ["POLICY", "Inside every booking", "ON TIME"],
  ["DUTY OF CARE", "Every traveller, located", "ACTIVE"],
  ["APPROVALS", "One tap, cost attached", "READY"],
  ["VISAS", "Checked before you book", "CLEARED"],
  ["INVOICING", "One statement a month", "SCHEDULED"],
];

const MICE = [
  { key: "Meetings", img: IMG.boardroom, line: "Boardrooms and client days in any city, with your people arriving rested." },
  { key: "Incentives", img: IMG.pool, line: "A reward trip that feels earned: hosted, unhurried and remembered." },
  { key: "Conferences", img: IMG.conference, line: "Delegate air, rooming lists and transfers for hundreds, handled as one." },
  { key: "Hosted evenings", img: IMG.evening, line: "Client dinners, launches and year-end functions with the detail done." },
];

const MOMENTS: [string, string][] = [
  ["Before you fly", "Visas checked, seats chosen, policy applied, approver informed."],
  ["At the airport", "Fast track and lounge access where the fare and airport allow."],
  ["In the air", "We watch the flight. If a connection slips, we rebook before you land."],
  ["On arrival", "A driver at the barrier. The hotel already knows when you are coming."],
  ["Afterwards", "Receipts gathered, expenses reconciled, one line on the statement."],
];

// Example data for the reporting slide (a fictional company): quarterly spend against budget, R millions.
const SPEND = [1.12, 1.38, 1.05, 1.46, 1.21, 1.29, 0.98, 1.34];
const BUDGET = [1.3, 1.3, 1.3, 1.4, 1.4, 1.4, 1.4, 1.4];

/** Letters that roll like a departure board when the slide arrives. */
function Flap({ text, delay = 0 }: { text: string; delay?: number }) {
  const { active } = useSlide();
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(text);
    const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let frame = 0;
    const start = performance.now() + delay;
    let raf = 0;
    const tick = (now: number) => {
      const t = now - start;
      if (t < 0) {
        setShown(text.replace(/[^ ,]/g, " "));
      } else {
        const settled = Math.floor(t / 38);
        setShown(
          text
            .split("")
            .map((ch, i) => (i < settled || ch === " " ? ch : abc[(i * 7 + frame) % abc.length]))
            .join(""),
        );
        frame++;
        if (settled >= text.length) return setShown(text);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, text, delay]);
  return (
    <span className="ax-flap">
      <span className="ax-sr">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

function Film() {
  const { active } = useSlide();
  const ref = useRef<HTMLVideoElement>(null);
  const [ok, setOk] = useState(false);
  useEffect(() => setOk(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (active && ok) void v.play().catch(() => {});
    else v.pause();
  }, [active, ok]);
  return (
    <div className="ax-film">
      <img src={IMG.lounge} alt="A private airport lounge at dusk, a traveller working by the window as aircraft wait on the apron" />
      {ok && <video ref={ref} src={IMG.film} poster={IMG.lounge} muted loop playsInline preload="auto" aria-hidden="true" />}
    </div>
  );
}

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Head({ onChat }: { onChat: () => void }) {
  return (
    <header className="ax-head" data-deck-ignore>
      <a href="#top" className="ax-mark" aria-label="Altitude, back to the first slide">
        Altitude
      </a>
      <nav aria-label="Sections">
        <a href="#desk">The desk</a>
        <a href="#events">Meetings &amp; events</a>
        <a href="#network">Network</a>
        <a href="#reporting">Reporting</a>
        <a href="#concierge">Concierge</a>
      </nav>
      <button type="button" className="ax-head-ai" onClick={onChat}>
        AI concierge
      </button>
      <a href="#enquire" className="ax-btn ax-btn-line">
        Request a proposal
      </a>
    </header>
  );
}

function Events() {
  const [open, setOpen] = useState(0);
  return (
    <div className="ax-mice">
      <div className="ax-mice-head">
        <B as="p" i={0} className="ax-eyebrow">
          IV · Meetings, incentives, conferences &amp; events
        </B>
        <h2>
          <M i={0}>Bring everyone together.</M>
          <M i={1}>
            <em>Every detail considered.</em>
          </M>
        </h2>
      </div>
      <div className="ax-cards">
        {MICE.map((m, i) => (
          <div key={m.key} className={`ax-card ${open === i ? "is-open" : ""}`}>
            <div data-b="" style={{ ["--i" as string]: 2 + i }} className="ax-card-in">
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)}>
              <img src={m.img} alt="" loading="lazy" />
              <span className="ax-card-n">0{i + 1}</span>
              <span className="ax-card-t">{m.key}</span>
              <span className="ax-card-l">{m.line}</span>
            </button>
            </div>
          </div>
        ))}
      </div>
      <B i={7} className="ax-mice-foot">
        <span>One planner, one timeline, one invoice.</span>
        <a href="#planner" className="ax-link">
          Brief the event desk
        </a>
      </B>
    </div>
  );
}

function Network() {
  const now = useClock();
  return (
    <div className="ax-net">
      <div className="ax-net-copy">
        <B as="p" i={0} className="ax-eyebrow">
          V · Global network
        </B>
        <h2>
          <M i={0}>Wherever the</M>
          <M i={1}>
            <em>meeting is.</em>
          </M>
        </h2>
        <B as="p" i={3} className="ax-body">
          From Johannesburg to the cities your business runs on. One desk watches every departure, in every time zone.
        </B>
      </div>
      <B i={1} className="ax-net-map">
        <RouteMap home={HOME} to={ROUTES} label="Map of routes from Johannesburg to nine cities" />
      </B>
      <B i={4} className="ax-net-board">
        <div className="ax-board-head">
          <span>Destination</span>
          <span>Local</span>
          <span>Flying</span>
        </div>
        {ROUTES.slice(0, 6).map((r) => (
          <div key={r.code} className="ax-board-row">
            <span>
              <b>{r.code}</b> {r.name}
            </span>
            <span>{now ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: r.tz }) : "--:--"}</span>
            <span>{r.flight}</span>
          </div>
        ))}
        <p className="ax-fine">Typical direct or one-stop flying times from Johannesburg. Example network.</p>
      </B>
    </div>
  );
}

function Reporting() {
  const { active } = useSlide();
  const w = 520,
    h = 220,
    max = 1.7;
  const x = (i: number) => 20 + (i * (w - 40)) / (SPEND.length - 1);
  const y = (v: number) => h - 20 - (v / max) * (h - 40);
  const line = SPEND.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(SPEND.length - 1)},${h - 20} L${x(0)},${h - 20} Z`;
  const budget = BUDGET.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <div className="ax-rep">
      <div className="ax-rep-copy">
        <B as="p" i={0} className="ax-eyebrow">
          VI · Reporting &amp; savings
        </B>
        <h2>
          <M i={0}>Numbers your</M>
          <M i={1}>
            <em>CFO will read.</em>
          </M>
        </h2>
        <B as="p" i={3} className="ax-body">
          Spend by cost centre, savings against published fares, carbon per trip and policy exceptions, on one quiet dashboard every month.
        </B>
      </div>
      <B i={2} className="ax-glass ax-rep-panel">
        <div className="ax-rep-kpis">
          <div>
            <b>
              <Count to={2.84} decimals={2} prefix="R" suffix="m" />
            </b>
            <span>Saved over two years</span>
          </div>
          <div>
            <b>
              <Count to={21} suffix="%" />
            </b>
            <span>Below published fares</span>
          </div>
          <div>
            <b>
              <Count to={96} suffix="%" />
            </b>
            <span>Trips in policy</span>
          </div>
        </div>
        <div className="ax-chart">
          <div className="ax-chart-head">
            <span>Quarterly travel spend, R millions</span>
            <span>
              <i /> Spend <i className="is-budget" /> Budget
            </span>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className={active ? "is-live" : ""} role="img" aria-label="Line chart of example quarterly spend staying mostly under budget">
            {[0.5, 1, 1.5].map((v) => (
              <g key={v}>
                <line x1={20} x2={w - 20} y1={y(v)} y2={y(v)} className="ax-grid" />
                <text x={w - 18} y={y(v) - 4} className="ax-tick">
                  {v.toFixed(1)}
                </text>
              </g>
            ))}
            <path d={area} className="ax-area" />
            <path d={budget} className="ax-budget" />
            <path d={line} className="ax-line" pathLength={1} />
            {SPEND.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={3} className="ax-dot" style={{ ["--i" as string]: i } as CSSProperties} />
            ))}
            {SPEND.map((_, i) => (
              <text key={i} x={x(i)} y={h - 4} className="ax-tick" textAnchor="middle">
                {`Q${(i % 4) + 1}`}
              </text>
            ))}
          </svg>
        </div>
        <p className="ax-fine">Illustrative dashboard with example data for a fictional company. Your reports use your own bookings.</p>
      </B>
    </div>
  );
}

export function AltitudeSite() {
  const [chat, setChat] = useState(false);
  const [brief, setBrief] = useState<TravelBrief | null>(null);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [travellers, setTravellers] = useState("");
  function takeBrief(b: TravelBrief) {
    setBrief(b);
    setDestination(b.destination);
    if (b.dates) setDates(b.dates);
    if (b.travellers) setTravellers(b.travellers);
    setTimeout(() => goToSlide("enquire"), 600);
  }
  return (
    <div className="ax">
      <Deck label="Altitude, business travel" theme={{ bg: "#08121c", fg: "#e9dfcb", accent: "#c8a46a", font: "Jost, 'Helvetica Neue', Arial, sans-serif" }} header={<Head onChat={() => setChat(true)} />}>
        <Slide name="Arrive ahead" id="top" tone="dark">
          <div className="ax-hero">
            <Film />
            <div className="ax-hero-shade" />
            <span className="ax-hero-word" aria-hidden="true">
              NEXT DEPARTURE
            </span>
            <div className="ax-hero-copy">
              <B as="p" i={0} className="ax-eyebrow">
                Altitude · The business travel desk
              </B>
              <h1>
                <M i={0}>Arrive</M>
                <M i={1}>ahead.</M>
              </h1>
              <B i={4} className="ax-hero-lede">
                <p>Good business travel starts long before the meeting. A private travel desk for companies whose people are always going somewhere.</p>
                <div className="ax-ctas">
                  <a href="#planner" className="ax-btn ax-btn-brass">
                    Brief the travel desk <ArrowUpRight size={17} />
                  </a>
                  <a href="#desk" className="ax-link">
                    How it works
                  </a>
                </div>
              </B>
            </div>
            <B i={6} className="ax-hero-board ax-glass">
              <p className="ax-board-title">Sample departures</p>
              {[
                ["21:05", "LHR", "London", "Boarding"],
                ["21:40", "DXB", "Dubai", "On time"],
                ["22:15", "SIN", "Singapore", "Lounge open"],
              ].map(([t, c, n, s], i) => (
                <div key={c} className="ax-board-row">
                  <span>{t}</span>
                  <span>
                    <b>{c}</b> {n}
                  </span>
                  <span className={i === 0 ? "is-brass" : ""}>
                    <Flap text={s!.toUpperCase()} delay={1400 + i * 300} />
                  </span>
                </div>
              ))}
            </B>
          </div>
        </Slide>

        <Slide name="The travel desk" id="desk" tone="dark">
          <div className="ax-tm">
            <Still src={IMG.city} alt="A city skyline at dusk" />
            <div className="ax-tm-shade" />
            <div className="ax-tm-copy">
              <B as="p" i={0} className="ax-eyebrow">
                II · Travel management
              </B>
              <h2>
                <M i={0}>The desk behind</M>
                <M i={1}>
                  <em>every departure.</em>
                </M>
              </h2>
              <B as="p" i={3} className="ax-body">
                Your travel policy, your approvers and your people’s preferences, held in one place. Every booking is checked against them before anyone pays.
              </B>
            </div>
            <B i={2} className="ax-glass ax-board">
              <div className="ax-board-head">
                <span>Service</span>
                <span>What it means</span>
                <span>Status</span>
              </div>
              {BOARD.map(([a, b, c], i) => (
                <div key={a} className="ax-board-row ax-board-big">
                  <span>
                    <Flap text={a} delay={600 + i * 220} />
                  </span>
                  <span>{b}</span>
                  <span className="is-brass">
                    <Flap text={c} delay={1100 + i * 220} />
                  </span>
                </div>
              ))}
            </B>
          </div>
        </Slide>

        <Slide name="Team event desk" id="planner" tone="dark">
          <div className="ax-plan">
            <Still src={IMG.gate} alt="An aircraft at the gate at sunset" className="ax-plan-bg" />
            <div className="ax-plan-shade" />
            <div className="ax-plan-head">
              <B as="p" i={0} className="ax-eyebrow">
                III · The event desk
              </B>
              <h2>
                <M i={0}>A shared destination.</M>
                <M i={1}>
                  <em>A coordinated arrival.</em>
                </M>
              </h2>
            </div>
            <B i={3} className="ax-plan-body">
              <AltitudeDesk onBrief={takeBrief} />
            </B>
          </div>
        </Slide>

        <Slide name="Meetings & events" id="events" tone="dark">
          <Events />
        </Slide>

        <Slide name="Global network" id="network" tone="dark">
          <Network />
        </Slide>

        <Slide name="Reporting" id="reporting" tone="dark">
          <Reporting />
        </Slide>

        <Slide name="Concierge" id="concierge" tone="dark">
          <div className="ax-con">
            <Still src={IMG.jet} alt="A private jet on the apron at sunset" />
            <div className="ax-con-shade" />
            <div className="ax-con-copy">
              <B as="p" i={0} className="ax-eyebrow">
                VII · 24/7 support &amp; AI concierge
              </B>
              <h2>
                <M i={0}>Day or night,</M>
                <M i={1}>
                  <em>one message away.</em>
                </M>
              </h2>
              <B as="p" i={3} className="ax-body">
                The AI concierge answers in seconds, in plain language, with your policy already in mind. Your consultant takes over whenever a person should.
              </B>
              <B i={4} className="ax-con-list">
                <div>
                  <b>Instantly</b>
                  <span>Bookings, changes, visas, policy questions</span>
                </div>
                <div>
                  <b>Within minutes</b>
                  <span>A consultant, any hour, any time zone</span>
                </div>
                <div>
                  <b>On the ground</b>
                  <span>Drivers, hotels and lounges told before you arrive</span>
                </div>
              </B>
              <B i={5} className="ax-ctas">
                <button type="button" className="ax-btn ax-btn-brass" onClick={() => setChat(true)}>
                  Open the AI concierge <ArrowUpRight size={17} />
                </button>
                <a className="ax-link" href={`tel:${contact.phoneE164}`}>
                  Call the desk
                </a>
              </B>
            </div>
            <div data-b="" style={{ ["--i" as string]: 3 }} className="ax-glass ax-chat" role="group" aria-label="Example conversation">
              <p className="ax-board-title">Example conversation · 23:48</p>
              <div className="is-them">Our client moved tomorrow’s meeting to Cape Town. Can four of us still make it by 10?</div>
              <div className="is-us">Yes. The 07:00 from Johannesburg lands 09:10; there are four seats in your approved fare. A car to the V&amp;A takes about 25 minutes.</div>
              <div className="is-them">Book it, and cancel Sandton.</div>
              <div className="is-us">Done. Approval sent to your manager, Sandton cancelled without a fee, car booked for 09:25.</div>
            </div>
          </div>
        </Slide>

        <Slide name="The Altitude standard" id="standard" tone="dark">
          <div className="ax-std">
            <Still src={IMG.apron} alt="Aircraft at the gate at dusk" />
            <div className="ax-std-shade" />
            <div className="ax-std-head">
              <B as="p" i={0} className="ax-eyebrow">
                VIII · The Altitude standard
              </B>
              <h2>
                <M i={0}>Five moments.</M>
                <M i={1}>
                  <em>All of them looked after.</em>
                </M>
              </h2>
            </div>
            <ol className="ax-moments">
              {MOMENTS.map(([t, c], i) => (
                <B as="li" key={t} i={3 + i}>
                  <span>0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{c}</p>
                </B>
              ))}
            </ol>
          </div>
        </Slide>

        <Slide name="Incentive escapes" id="packages" tone="dark">
          <div className="ax-live">
            <Still src={IMG.pool} alt="" className="ax-live-bg" />
            <div className="ax-live-shade" />
            <B as="p" i={0} className="ax-eyebrow">
              IX · Incentive escapes, priced today
            </B>
            <B i={1}>
              <LivePackages onChoose={(d) => (setDestination(d), goToSlide("enquire"))} />
            </B>
          </div>
        </Slide>

        <Slide name="Request a proposal" id="enquire" tone="dark">
          <div className="ax-enq">
            <div className="ax-enq-copy">
              <B as="p" i={0} className="ax-eyebrow">
                X · Request a proposal
              </B>
              <h2>
                <M i={0}>Your next move,</M>
                <M i={1}>
                  <em>perfectly timed.</em>
                </M>
              </h2>
              <B as="p" i={3} className="ax-body">
                One trip, one event or your whole travel programme. A consultant replies within one working day.
              </B>
              <B i={4} className="ax-enq-contact">
                <a href={`tel:${contact.phoneE164}`}>
                  <Phone size={15} /> {contact.phoneDisplay}
                </a>
                <a href={`mailto:${contact.email}`}>
                  <Mail size={15} /> {contact.email}
                </a>
              </B>
              <B as="p" i={5} className="ax-fine">
                Requests from this preview go to the Sun-Set Travel demo agency through TribeTravel. No payment, no obligation.
              </B>
            </div>
            <B i={2} className="ax-glass ax-enq-form">
              <CorporateEnquiry
                site="Altitude"
                brief={brief}
                onClear={() => setBrief(null)}
                destination={destination}
                setDestination={setDestination}
                dates={dates}
                setDates={setDates}
                travellers={travellers}
                setTravellers={setTravellers}
                editHref="#planner"
              />
            </B>
          </div>
        </Slide>

        <Slide name="Contact" id="contact" tone="dark">
          <div className="ax-foot">
            <Still src={IMG.cityFilm} alt="" />
            <div className="ax-foot-shade" />
            <div data-b="" className="ax-foot-word" aria-hidden="true">
              Altitude
            </div>
            <div className="ax-foot-grid">
              <B i={1} className="ax-foot-col">
                <p className="ax-board-title">The desk</p>
                <a href={`tel:${contact.phoneE164}`}>
                  <Phone size={15} /> {contact.phoneDisplay}
                </a>
                <a href={`mailto:${contact.email}`}>
                  <Mail size={15} /> {contact.email}
                </a>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle size={15} /> WhatsApp
                </a>
                <button type="button" onClick={() => setChat(true)}>
                  AI concierge <ArrowUpRight size={15} />
                </button>
              </B>
              <B i={2} className="ax-foot-news">
                <Newsletter id="altitude" />
              </B>
              <B i={3} className="ax-foot-col">
                <p className="ax-board-title">Altitude</p>
                <a href="#desk">Travel management</a>
                <a href="#events">Meetings &amp; events</a>
                <a href="#reporting">Reporting</a>
                <a href="/designs/altitude/privacy">Privacy (POPIA)</a>
              </B>
            </div>
            <B as="p" i={4} className="ax-fine ax-foot-fine">
              Altitude is an illustrative company identity, a sample design by AiFundi. Example figures and conversations are labelled as such.
            </B>
          </div>
        </Slide>
      </Deck>
      <DemoBadge name="Altitude" />
      {chat && <ChatPanel onClose={() => setChat(false)} formHref="#enquire" />}
      <ConsentNotice id="altitude" />
      <ChatFloat onOpen={() => setChat(true)} />
    </div>
  );
}
