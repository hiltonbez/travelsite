// Vector: a corporate travel management company, architectural and daylit. Sage and stone, a Swiss grid, Bodoni
// headlines, and the airport window at sunset carried from the hero through every slide of the deck.
import { useEffect, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Deck, Slide, B, useSlide } from "@/site-kit/deck";
import { DemoBadge } from "@/site-kit/demo-badge";
import { ChatPanel } from "@/site-kit/chat-panel";
import { ChatFloat } from "@/site-kit/frame";
import { ConsentNotice } from "@/site-kit/consent";
import { LivePackages } from "@/site-kit/live-packages";
import { Newsletter } from "@/site-kit/newsletter";
import { contact } from "@/designs/shared";
import { Count, CorporateEnquiry, goToSlide, M, RouteMap, Still, type Hub, type TravelBrief } from "./kit";
import { VectorDesk } from "./desk";

/** Unsplash photos stored locally in public/images/vector/ (credits in MEDIA.md). */
const U = (id: string, _w?: number) => `/images/vector/${id}.webp`;
const IMG = {
  hero: "/images/studio/vector-editorial.webp",
  towers: U("1486406146926-c627a92ad1ab"),
  boardroom: U("1431540015161-0bf868a2d407"),
  hall: U("1511578314322-379afb476865"),
  dinner: U("1414235077428-338989a2e8c0"),
  offsite: "/images/studio/alpine.jpg",
  wing: U("1436491865332-7a61a109cc05"),
  table: U("1517502884422-41eaead166d4"),
  architecture: "/images/studio/architecture.jpg",
};

const HOME: Hub = { name: "Johannesburg", code: "JNB", at: [28.2, -26.1] };
const CITIES: (Hub & { tz: string })[] = [
  { name: "Cape Town", code: "CPT", at: [18.6, -33.9], tz: "Africa/Johannesburg" },
  { name: "Nairobi", code: "NBO", at: [36.9, -1.3], tz: "Africa/Nairobi" },
  { name: "Lagos", code: "LOS", at: [3.3, 6.5], tz: "Africa/Lagos" },
  { name: "Dubai", code: "DXB", at: [55.3, 25.2], tz: "Asia/Dubai" },
  { name: "London", code: "LHR", at: [-0.45, 51.5], tz: "Europe/London" },
  { name: "Frankfurt", code: "FRA", at: [8.6, 50.0], tz: "Europe/Berlin" },
  { name: "New York", code: "JFK", at: [-73.8, 40.6], tz: "America/New_York" },
  { name: "São Paulo", code: "GRU", at: [-46.5, -23.4], tz: "America/Sao_Paulo" },
  { name: "Singapore", code: "SIN", at: [103.9, 1.35], tz: "Asia/Singapore" },
  { name: "Sydney", code: "SYD", at: [151.2, -33.9], tz: "Australia/Sydney" },
];

const MICE = [
  { key: "Meetings", img: IMG.boardroom, line: "Boardrooms, roadshows and client visits, planned around the agenda.", items: ["Venue shortlist with floor plans", "Flights timed to the first session", "Rooms within walking distance"] },
  { key: "Incentives", img: IMG.offsite, line: "Reward the people who carried the year, somewhere they will talk about.", items: ["Destination proposals by budget", "Partners and guests included", "Hosted activities, not a brochure"] },
  { key: "Conferences", img: IMG.hall, line: "Delegates from twelve cities, one arrival window, nobody lost.", items: ["Group air and block bookings", "Registration and rooming lists", "Transfers on every arrival"] },
  { key: "Events", img: IMG.dinner, line: "Year-end dinners, launches and leadership retreats with the detail done.", items: ["Venue, menu and run of show", "Guest travel and accommodation", "One invoice afterwards"] },
];

// Example data for the reporting slide: monthly managed spend for a fictional 120-person company, R thousands.
const SPEND = [310, 342, 298, 405, 388, 351, 290, 377, 420, 365, 330, 304];
const BUDGET = 380;
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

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
    <header className="vx-head" data-deck-ignore>
      <a href="#top" className="vx-mark" aria-label="Vector, back to the first slide">
        Vector<span>Corporate travel</span>
      </a>
      <nav aria-label="Sections">
        <a href="#travel">Travel management</a>
        <a href="#desk">The desk</a>
        <a href="#events">Meetings &amp; events</a>
        <a href="#reporting">Reporting</a>
        <a href="#support">Support</a>
      </nav>
      <button type="button" className="vx-head-ai" onClick={onChat}>
        AI concierge
      </button>
      <a href="#enquire" className="vx-btn vx-btn-line">
        Request a proposal
      </a>
    </header>
  );
}

function Hero() {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * -16}px`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5) * -10}px`);
  };
  return (
    <div className="vx-hero" onPointerMove={move}>
      <div className="vx-hero-media">
        <Still src={IMG.hero} alt="A business traveller with a suitcase walks through a sunlit airport terminal" position="60% 50%" />
      </div>
      <div className="vx-hero-shade" />
      <span className="vx-hero-word" aria-hidden="true">
        AMBITION
      </span>
      <div className="vx-hero-copy">
        <B as="p" i={0} className="vx-eyebrow">
          Vector / Corporate travel management
        </B>
        <h1>
          <M i={0}>Beyond</M>
          <M i={1}>borders.</M>
        </h1>
        <B i={4} className="vx-hero-lede">
          <p>Business travel for companies that move. Policy, people and every itinerary on one desk, from the first meeting to the flight home.</p>
          <div className="vx-hero-ctas">
            <a href="#desk" className="vx-btn vx-btn-solid">
              Plan a business trip <ArrowUpRight size={17} />
            </a>
            <a href="#enquire" className="vx-link">
              Talk to the travel desk
            </a>
          </div>
        </B>
      </div>
      <B i={6} className="vx-hero-index">
        {["Travel management", "Meetings & events", "Reporting", "24/7 support"].map((t, i) => (
          <a key={t} href={["#travel", "#events", "#reporting", "#support"][i]}>
            <span className="vx-mono">0{i + 1}</span>
            {t}
          </a>
        ))}
      </B>
    </div>
  );
}

function Events() {
  const [open, setOpen] = useState(0);
  const { active } = useSlide();
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!active || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOpen((n) => (n + 1) % MICE.length), 5200);
    return () => clearInterval(t);
  }, [active, held]);
  return (
    <div className="vx-mice">
      <div className="vx-mice-intro">
        <B as="p" i={0} className="vx-eyebrow">
          04 — Meetings, incentives, conferences &amp; events
        </B>
        <h2>
          <M i={0}>Twelve people</M>
          <M i={1}>or twelve hundred.</M>
        </h2>
        <B as="p" i={3} className="vx-body">
          One planner owns the event end to end: venue, flights, rooms, transfers and the run of show. You get one timeline and one invoice.
        </B>
        <B i={4}>
          <a href="#enquire" className="vx-link">
            Brief us on an event
          </a>
        </B>
      </div>
      <B i={2} className="vx-mice-panels">
        <div role="tablist" aria-label="Event types" onPointerEnter={() => setHeld(true)}>
          {MICE.map((m, i) => (
            <button key={m.key} role="tab" aria-selected={open === i} className={`vx-panel ${open === i ? "is-open" : ""}`} onClick={() => (setHeld(true), setOpen(i))} onMouseEnter={() => setOpen(i)}>
              <span className="vx-panel-img">
                <img src={m.img} alt="" loading="lazy" />
              </span>
              <span className="vx-panel-num vx-mono">0{i + 1}</span>
              <span className="vx-panel-title">{m.key}</span>
              <span className="vx-panel-body">
                <span>{m.line}</span>
                <span className="vx-panel-list">
                  {m.items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </span>
              </span>
            </button>
          ))}
        </div>
      </B>
    </div>
  );
}

function Network() {
  const now = useClock();
  return (
    <div className="vx-net">
      <div className="vx-net-copy">
        <B as="p" i={0} className="vx-eyebrow">
          05 — Global coverage
        </B>
        <h2>
          <M i={0}>Johannesburg is home.</M>
          <M i={1}>The world is the brief.</M>
        </h2>
        <B as="p" i={3} className="vx-body">
          Africa’s busiest corridors and the long-haul routes your business runs on, managed from one desk that keeps your hours, and theirs.
        </B>
      </div>
      <B i={1} className="vx-net-map">
        <RouteMap home={HOME} to={CITIES} label="Map of routes from Johannesburg to ten business cities" />
        <p className="vx-mono vx-net-note">Example route network for a Johannesburg-based client</p>
      </B>
      <B i={5} className="vx-net-times">
        {[HOME as Hub & { tz?: string }, ...CITIES.slice(3, 9)].map((c) => (
          <div key={c.code}>
            <span className="vx-mono">{c.code}</span>
            <b>{now ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: c.tz ?? "Africa/Johannesburg" }) : "--:--"}</b>
            <small>{c.name}</small>
          </div>
        ))}
      </B>
    </div>
  );
}

function Reporting() {
  const { active } = useSlide();
  const max = 460;
  return (
    <div className="vx-rep">
      <div className="vx-rep-copy">
        <B as="p" i={0} className="vx-eyebrow">
          06 — Reporting &amp; savings
        </B>
        <h2>
          <M i={0}>Every rand,</M>
          <M i={1}>accounted for.</M>
        </h2>
        <B as="p" i={3} className="vx-body">
          Monthly statements by cost centre, carbon per trip and the savings we negotiated, in a dashboard your finance team will actually open.
        </B>
      </div>
      <B i={2} className="vx-kpis">
        <div>
          <b>
            <Count to={4.2} decimals={1} prefix="R" suffix="m" />
          </b>
          <span>Managed spend, year to date</span>
        </div>
        <div>
          <b>
            <Count to={17.6} decimals={1} suffix="%" />
          </b>
          <span>Saved against published fares</span>
        </div>
        <div>
          <b>
            <Count to={94} suffix="%" />
          </b>
          <span>Trips booked in policy</span>
        </div>
        <div>
          <b>
            <Count to={11} suffix=" days" />
          </b>
          <span>Average booking lead time</span>
        </div>
      </B>
      <B i={4} className="vx-chart">
        <div className="vx-chart-head">
          <span>Managed spend by month, R’000</span>
          <span className="vx-chart-key">
            <i /> Spend <i className="is-line" /> Budget
          </span>
        </div>
        <div className={`vx-bars ${active ? "is-live" : ""}`} role="img" aria-label="Bar chart of example monthly spend against a budget of R380 000">
          <span className="vx-budget" style={{ bottom: `${(BUDGET / max) * 100}%` }} />
          {SPEND.map((v, i) => (
            <div key={i} className={v > BUDGET ? "is-over" : ""} style={{ ["--h" as string]: `${(v / max) * 100}%`, ["--i" as string]: i } as CSSProperties}>
              <i />
              <small>{MONTHS[i]}</small>
            </div>
          ))}
        </div>
        <p className="vx-mono vx-fine">Illustrative dashboard. Example data for a 120-person company; your reports use your own bookings.</p>
      </B>
    </div>
  );
}

export function VectorSite() {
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
    setTimeout(() => goToSlide("enquire"), 450);
  }
  return (
    <div className="vx">
      <Deck label="Vector, corporate travel" theme={{ bg: "#0e2420", fg: "#e9e7df", accent: "#d39a62", font: "'Inter Tight', Arial, sans-serif" }} header={<Head onChat={() => setChat(true)} />}>
        <Slide name="Beyond borders" id="top" tone="dark">
          <Hero />
        </Slide>

        <Slide name="Travel management" id="travel" tone="light">
          <div className="vx-tm">
            <div className="vx-tm-photo">
              <Still src={IMG.towers} alt="Glass office towers seen from street level" />
              <B i={6} className="vx-tm-caption vx-mono">
                Policy · Duty of care · Approvals
              </B>
            </div>
            <div className="vx-tm-body">
              <B as="p" i={0} className="vx-eyebrow">
                02 — Travel management
              </B>
              <h2>
                <M i={0}>One policy. Every traveller.</M>
                <M i={1}>
                  <em>No surprises.</em>
                </M>
              </h2>
              <div className="vx-grid3">
                {[
                  ["Policy", "Your rules sit inside every booking: cabin by flight length, hotel caps by city, preferred airlines and fare flexibility."],
                  ["Duty of care", "We know where your people are. Live itineraries, destination risk alerts and a call from us when plans change."],
                  ["Approvals", "Out-of-policy trips go to the right manager with the reason and the cost attached. Approve in one tap."],
                ].map(([t, c], i) => (
                  <B key={t} i={3 + i} className="vx-col">
                    <span className="vx-mono">0{i + 1}</span>
                    <h3>{t}</h3>
                    <p>{c}</p>
                  </B>
                ))}
              </div>
              <B i={7} className="vx-policy-card">
                <p className="vx-mono">Example policy · configured per company</p>
                <dl>
                  <div>
                    <dt>Flights under 4 h</dt>
                    <dd>Economy, flexible fare</dd>
                  </div>
                  <div>
                    <dt>Flights over 4 h</dt>
                    <dd>Business class</dd>
                  </div>
                  <div>
                    <dt>Hotels</dt>
                    <dd>Within 2 km of the meeting</dd>
                  </div>
                  <div>
                    <dt>Approval</dt>
                    <dd>Line manager above R25 000</dd>
                  </div>
                </dl>
              </B>
            </div>
          </div>
        </Slide>

        <Slide name="The travel desk" id="desk" tone="light">
          <div className="vx-deskslide">
            <div className="vx-deskslide-head">
              <B as="p" i={0} className="vx-eyebrow">
                03 — The corporate desk
              </B>
              <h2>
                <M i={0}>The meeting comes first.</M>
                <M i={1}>
                  <em>We build the journey around it.</em>
                </M>
              </h2>
            </div>
            <B i={3} className="vx-deskslide-body">
              <VectorDesk onBrief={takeBrief} />
            </B>
          </div>
        </Slide>

        <Slide name="Meetings & events" id="events" tone="dark">
          <Events />
        </Slide>

        <Slide name="Global coverage" id="network" tone="dark">
          <Network />
        </Slide>

        <Slide name="Reporting & savings" id="reporting" tone="light">
          <Reporting />
        </Slide>

        <Slide name="24/7 support" id="support" tone="dark">
          <div className="vx-sup">
            <Still src={IMG.wing} alt="An aircraft wing above the clouds at sunset" />
            <div className="vx-sup-shade" />
            <div className="vx-sup-copy">
              <B as="p" i={0} className="vx-eyebrow">
                07 — Traveller support &amp; AI concierge
              </B>
              <h2>
                <M i={0}>Somebody is</M>
                <M i={1}>always awake.</M>
              </h2>
              <B as="p" i={3} className="vx-body">
                A cancelled connection in Frankfurt at 02:00. Your traveller sends one message. The AI concierge lists the options in seconds; a consultant confirms the rebooking and updates the approver.
              </B>
              <B i={4} className="vx-sup-lines">
                {[
                  ["AI concierge", "Instant answers on bookings, visas and policy"],
                  ["Consultant on call", "Day and night, every day of the year"],
                  ["One number abroad", "For travellers, assistants and approvers"],
                ].map(([a, b]) => (
                  <div key={a}>
                    <b>{a}</b>
                    <span>{b}</span>
                  </div>
                ))}
              </B>
              <B i={5} className="vx-hero-ctas">
                <button type="button" className="vx-btn vx-btn-solid" onClick={() => setChat(true)}>
                  Ask the AI concierge <ArrowUpRight size={17} />
                </button>
                <a className="vx-link" href={`tel:${contact.phoneE164}`}>
                  Call the desk
                </a>
              </B>
            </div>
            <div data-b="" style={{ ["--i" as string]: 3 }} className="vx-chatmock" role="group" aria-label="Example conversation">
              <p className="vx-mono">Example conversation · 02:14 CET</p>
              <div className="is-them">LH 572 to Johannesburg is cancelled. I have a board meeting at 10:00 tomorrow.</div>
              <div className="is-us">Two options keep the meeting: Emirates via Dubai, landing 09:05, or Qatar via Doha, landing 08:40. Both are in policy. Shall I hold the Doha seat?</div>
              <div className="is-them">Hold Doha, please.</div>
              <div className="is-us">Held. Your consultant is confirming now and has let your approver know. A driver will meet you at arrivals.</div>
            </div>
          </div>
        </Slide>

        <Slide name="How we work" id="process" tone="light">
          <div className="vx-proc">
            <div className="vx-proc-photo">
              <Still src={IMG.table} alt="An empty boardroom with a long timber table and city views" />
            </div>
            <div className="vx-proc-body">
              <B as="p" i={0} className="vx-eyebrow">
                08 — Working with us
              </B>
              <h2>
                <M i={0}>Four steps to a calmer</M>
                <M i={1}>travel programme.</M>
              </h2>
              <ol className="vx-steps">
                {[
                  ["Audit", "We read last year’s travel: routes, suppliers, spend and the trips that went wrong."],
                  ["Policy", "We write the policy with you, set approvals and load your preferred suppliers."],
                  ["Go live", "Travellers book through the desk, by email or with the AI concierge. Nothing new to learn."],
                  ["Review", "A quarterly review of spend, savings and traveller feedback, with changes we recommend."],
                ].map(([t, c], i) => (
                  <B as="li" key={t} i={3 + i}>
                    <span className="vx-mono">0{i + 1}</span>
                    <h3>{t}</h3>
                    <p>{c}</p>
                  </B>
                ))}
              </ol>
            </div>
          </div>
        </Slide>

        <Slide name="Retreat packages" id="packages" tone="dark">
          <div className="vx-live">
            <Still src="/images/studio/private-pool.jpg" alt="" className="vx-live-bg" />
            <div className="vx-live-shade" />
            <B as="p" i={0} className="vx-eyebrow">
              09 — Team retreats &amp; incentive packages
            </B>
            <B i={1}>
              <LivePackages onChoose={(d) => (setDestination(d), goToSlide("enquire"))} />
            </B>
          </div>
        </Slide>

        <Slide name="Request a proposal" id="enquire" tone="light">
          <div className="vx-enq">
            <div className="vx-enq-copy">
              <B as="p" i={0} className="vx-eyebrow">
                10 — Request a proposal
              </B>
              <h2>
                <M i={0}>Where does business</M>
                <M i={1}>
                  <em>take you next?</em>
                </M>
              </h2>
              <B as="p" i={3} className="vx-body">
                Tell us about one trip or your whole programme. A consultant replies within one working day with options, or a proposal for managing your travel.
              </B>
              <B i={4} className="vx-enq-next">
                {["We read your brief and policy", "A consultant calls to confirm the details", "You receive a written proposal to review"].map((s, i) => (
                  <div key={s}>
                    <span className="vx-mono">0{i + 1}</span>
                    {s}
                  </div>
                ))}
              </B>
              <B as="p" i={5} className="vx-fine">
                Requests from this preview go to the Sun-Set Travel demo agency through TribeTravel. No payment, no obligation.
              </B>
            </div>
            <B i={2} className="vx-enq-form">
              <CorporateEnquiry
                site="Vector"
                brief={brief}
                onClear={() => setBrief(null)}
                destination={destination}
                setDestination={setDestination}
                dates={dates}
                setDates={setDates}
                travellers={travellers}
                setTravellers={setTravellers}
                editHref="#desk"
              />
            </B>
          </div>
        </Slide>

        <Slide name="Contact" id="contact" tone="dark">
          <div className="vx-foot">
            <Still src={IMG.architecture} alt="" className="vx-foot-bg" />
            <div className="vx-foot-shade" />
            <div data-b="" className="vx-foot-word" aria-hidden="true">
              Vector
            </div>
            <div className="vx-foot-grid">
              <B i={1} className="vx-foot-col">
                <p className="vx-mono">The travel desk</p>
                <a href={`tel:${contact.phoneE164}`}>
                  <Phone size={15} /> {contact.phoneDisplay}
                </a>
                <a href={`mailto:${contact.email}`}>
                  <Mail size={15} /> {contact.email}
                </a>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  <MessageCircle size={15} /> WhatsApp the desk
                </a>
                <button type="button" onClick={() => setChat(true)}>
                  Ask the AI concierge <ArrowUpRight size={15} />
                </button>
              </B>
              <B i={2} className="vx-foot-news">
                <Newsletter id="vector" />
              </B>
              <B i={3} className="vx-foot-col">
                <p className="vx-mono">Vector</p>
                <a href="#travel">Travel management</a>
                <a href="#events">Meetings &amp; events</a>
                <a href="#reporting">Reporting</a>
                <a href="/designs/vector/privacy">Privacy (POPIA)</a>
              </B>
            </div>
            <B as="p" i={4} className="vx-foot-fine">
              Vector is an illustrative company identity, a sample design by AiFundi. Example figures are labelled as such.
            </B>
          </div>
        </Slide>
      </Deck>
      <DemoBadge name="Vector" />
      {chat && <ChatPanel onClose={() => setChat(false)} formHref="#enquire" />}
      <ConsentNotice id="vector" />
      <ChatFloat onOpen={() => setChat(true)} />
    </div>
  );
}
