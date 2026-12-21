// What Tribe Site Pro does, dressed for Tamboti: the safari enquiry (into TribeTravel's Enquiries inbox), small-group
// departures with seat limits and a seat plan of the vehicle or bush plane, today's Beachcomber rates with online
// booking, the AI concierge, the WhatsApp and email updates guests receive, the lead reminders the operator sees,
// booking a call, and the newsletter. Forms, chat, rates and call times are real; departures, messages and
// reminders are example content and say so.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BookingDialog } from "@/components/packages";
import { bookCall, listSlots, type CallBooked, type Slots } from "@/lib/agency-extras";
import { sendChat, startChat } from "@/lib/chat";
import { useEnquiry } from "@/lib/enquiry";
import { listPackages, rand, type Package } from "@/lib/packages";
import { useSlide } from "@/site-kit/deck";
import { BotTrap, FormStatus, WhatsAppIcon, contact, monthWords, tel } from "@/designs/shared";
import {
  DEPARTURES, EXAMPLE_RATES, LETTERS, MESSAGES, PHOTO, REGIONS, REMINDERS, region, seatsIn, seatsLeft, type Departure,
} from "@/designs/living-map/content";
import { BASE, FULL_NAME, NAME, img } from "@/designs/living-map/theme";

/** POPIA: consent before details are saved. */
export function Consent() {
  return (
    <label className="tb-consent">
      <input type="checkbox" required />
      <span>I agree that {FULL_NAME} may use my details to plan and quote my safari (POPIA). <a href={`${BASE}/privacy`}>Privacy notice</a></span>
    </label>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tb-example">{children}</span>;
}

/** A hint under a row of cards that scrolls sideways on phones (hidden on wider screens). */
export function Swipe() {
  return <p className="tb-swipe" aria-hidden="true">Swipe for more →</p>;
}

// ------------------------------------------------------------------------------------------------ enquiry

/** The safari enquiry: where, when, who, and a line about what matters. */
export function PlanForm({ place = "" }: { place?: string }) {
  const [where, setWhere] = useState(place);
  const { status, onSubmit, sending } = useEnquiry((fd) => ({
    travel_dates: monthWords(String(fd.get("travel_dates") ?? "")),
    message: [String(fd.get("budget") ?? "") && `Budget: ${fd.get("budget")} per person.`, String(fd.get("message") ?? "")].filter(Boolean).join("\n"),
  }));
  // A link from a rate card (?about=Hotel) fills in where.
  useEffect(() => {
    const about = new URLSearchParams(location.search).get("about");
    if (about && !place) setWhere(about.slice(0, 120));
  }, [place]);

  if (status.kind === "sent") {
    return (
      <div className="tb-sent" role="status">
        <p className="tb-eyebrow">Received</p>
        <p className="tb-serif-lg">Thank you. A specialist will reply within one working day with ideas and honest prices.</p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="tb-form">
      <div className="tb-form-grid">
        <label className="tb-field tb-span2">
          <span>Where would you like to go?</span>
          <input name="destination" list="tb-regions" value={where} onChange={(e) => setWhere(e.target.value)} placeholder="Okavango and Zanzibar, or not sure yet" />
          <datalist id="tb-regions">{REGIONS.map((r) => <option key={r.slug} value={`${r.name}, ${r.country}`} />)}</datalist>
        </label>
        <label className="tb-field"><span>Around when?</span><input type="month" name="travel_dates" /></label>
        <label className="tb-field">
          <span>Who's travelling?</span>
          <select name="travellers" defaultValue="2 adults">
            <option>2 adults</option><option>A family with children</option><option>Just me</option><option>A group of 6 or more</option>
          </select>
        </label>
        <label className="tb-field">
          <span>Budget per person</span>
          <select name="budget" defaultValue="">
            <option value="">Prefer to discuss</option><option>Under R60 000</option><option>R60 000 – R120 000</option><option>R120 000 +</option>
          </select>
        </label>
        <label className="tb-field"><span>Name</span><input name="name" required autoComplete="name" /></label>
        <label className="tb-field"><span>Email</span><input type="email" name="email" required autoComplete="email" /></label>
        <label className="tb-field"><span>Mobile (for WhatsApp)</span><input type="tel" name="phone" autoComplete="tel" /></label>
        <label className="tb-field tb-span2">
          <span>Anything we should know?</span>
          <input name="message" placeholder="A celebration, a first safari, a walking guide, a cot…" />
        </label>
      </div>
      <Consent />
      <BotTrap />
      <div className="tb-form-end">
        <button type="submit" disabled={sending} className="tb-btn">{sending ? "Sending…" : "Send my enquiry"}</button>
        <span className="tb-quiet">A specialist replies, not a robot. Usually the same day.</span>
      </div>
      <FormStatus status={status} />
    </form>
  );
}

/** The newsletter: a sign-up that arrives in TribeTravel as an enquiry. */
export function Newsletter() {
  const { status, onSubmit, sending } = useEnquiry(() => ({ name: "Newsletter sign-up", message: "Newsletter sign-up: the Tamboti field notes." }));
  if (status.kind === "sent") return <p role="status" className="tb-quiet">You're on the list. The next field notes go out at the end of the month.</p>;
  return (
    <form onSubmit={onSubmit} className="tb-news">
      <label htmlFor="tb-news-email" className="tb-eyebrow">Field notes, once a month</label>
      <div>
        <input id="tb-news-email" name="email" type="email" required autoComplete="email" placeholder="Your email" />
        <button type="submit" disabled={sending}>{sending ? "…" : "Subscribe"}</button>
      </div>
      <label className="tb-consent tb-consent-sm"><input type="checkbox" required /><span>Send me the newsletter (POPIA). Unsubscribe any time.</span></label>
      <BotTrap />
      {status.kind === "error" && <p role="alert" className="tb-quiet">{status.message}</p>}
    </form>
  );
}

// ------------------------------------------------------------------------------------------------ departures

/** Seats left as a slim bar of ticks. */
export function SeatBar({ d }: { d: Departure }) {
  const total = seatsIn(d), left = seatsLeft(d);
  return (
    <span className="tb-seatbar" aria-label={`${left} of ${total} seats left`}>
      <span aria-hidden="true">{Array.from({ length: total }, (_, i) => <i key={i} className={i < total - left ? "is-taken" : ""} />)}</span>
      <small>{left === 0 ? "Full" : left <= 2 ? `Last ${left}` : `${left} of ${total} left`}</small>
    </span>
  );
}

/** The vehicle or bush plane from above, with its seats. Taken seats are filled; with `onToggle` free ones can be picked. */
export function SeatPlan({ d, picked = [], onToggle }: { d: Departure; picked?: string[]; onToggle?: (seat: string) => void }) {
  const { active } = useSlide();
  const [shown, setShown] = useState(d.taken.length);
  // The taken seats fill in one by one when the slide arrives.
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(d.taken.length);
    setShown(0);
    let n = 0;
    const t = setInterval(() => { n += 1; setShown(n); if (n >= d.taken.length) clearInterval(t); }, 130);
    return () => clearInterval(t);
  }, [active, d]);
  const taken = new Set(d.taken.slice(0, shown));
  const plane = d.vehicle === "caravan";
  return (
    <div className={`tb-plan ${plane ? "is-plane" : "is-cruiser"}`}>
      <div className="tb-plan-body" role="group" aria-label={`Seat plan, ${d.name}: ${seatsLeft(d)} of ${seatsIn(d)} seats free`}>
        <div className="tb-plan-front" aria-hidden="true">{plane ? "Pilot" : <><span>Guide</span><span>Tracker ▲</span></>}</div>
        {Array.from({ length: d.rows }, (_, r) => (
          <div key={r} className="tb-plan-row">
            {LETTERS.map((l, i) => {
              const seat = `${r + 1}${l}`;
              const isTaken = d.taken.includes(seat);
              const mine = picked.includes(seat);
              const cls = `tb-seat ${mine ? "is-mine" : taken.has(seat) ? "is-taken" : ""}`;
              const el = onToggle ? (
                <button key={l} type="button" className={cls} disabled={isTaken} aria-pressed={mine} onClick={() => onToggle(seat)}
                  aria-label={`Seat ${seat}, ${isTaken ? "taken" : mine ? "yours" : "free"}`}>{seat}</button>
              ) : <span key={l} className={cls} aria-hidden="true">{seat}</span>;
              return i === 1 ? [<span key="aisle" className="tb-aisle" aria-hidden="true" />, el] : el;
            })}
          </div>
        ))}
      </div>
      <p className="tb-plan-key" aria-hidden="true"><span><i /> Free</span><span><i className="is-taken" /> Taken</span>{onToggle && <span><i className="is-mine" /> Yours</span>}</p>
    </div>
  );
}

/** Departures as a quiet table: dates, the trip, the region, the price, seats left. */
export function DepartureTable({ limit, current, onPick, only }: { limit?: number; current?: string; onPick?: (slug: string) => void; only?: string }) {
  const list = DEPARTURES.filter((d) => !only || d.region === only).slice(0, limit);
  return (
    <>
    <ol className="tb-deps">
      {list.map((d, i) => {
        const r = region(d.region);
        return (
          <li key={d.slug} className={current === d.slug ? "is-on" : ""} data-b="" style={{ "--i": i + 2 } as React.CSSProperties}
            onMouseEnter={() => onPick?.(d.slug)}>
            <span className="tb-deps-date">{d.dates}</span>
            <span className="tb-deps-name"><b>{d.name}</b><small>{r?.name}, {r?.country} · {d.nights} nights · with {d.guide.split(" ")[0]}</small></span>
            <span className="tb-deps-price">from {d.price}<small>pp sharing</small></span>
            <SeatBar d={d} />
            <a href={`${BASE}/book?trip=${d.slug}`} className="tb-arrow" aria-label={`Reserve seats: ${d.name}`}>Reserve</a>
          </li>
        );
      })}
    </ol>
    {list.length > 1 && <Swipe />}
    </>
  );
}

/** Pick a departure, pick seats, send the request (a real enquiry with the seats in the message). */
export function SeatBooking() {
  const [slug, setSlug] = useState(DEPARTURES[1]!.slug);
  const [picked, setPicked] = useState<string[]>([]);
  const d = DEPARTURES.find((x) => x.slug === slug) ?? DEPARTURES[0]!;
  const r = region(d.region);
  const { status, onSubmit, sending } = useEnquiry((fd) => ({
    destination: `${d.name}, ${r?.name} (small-group departure)`,
    travel_dates: d.dates,
    travellers: `${picked.length} ${picked.length === 1 ? "seat" : "seats"}`,
    message: `Seat request: ${d.name}, ${d.dates}. Seats ${picked.join(", ")} (${picked.length} of the ${seatsLeft(d)} left). From ${d.price} pp sharing.\n${String(fd.get("extra") ?? "").trim()}`.trim(),
  }));
  useEffect(() => {
    const trip = new URLSearchParams(location.search).get("trip");
    if (trip && DEPARTURES.some((x) => x.slug === trip)) setSlug(trip);
  }, []);
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : p.length >= 6 ? p : [...p, s]));

  return (
    <div className="tb-booking">
      <div className="tb-booking-list" role="radiogroup" aria-label="Departure">
        <p className="tb-eyebrow">1 · Choose a departure</p>
        <div className="tb-booking-row">
          {DEPARTURES.map((x) => (
            <button key={x.slug} type="button" role="radio" aria-checked={x.slug === slug} onClick={() => (setSlug(x.slug), setPicked([]))}>
              <span><b>{x.name}</b><small>{x.dates} · from {x.price}</small></span>
              <SeatBar d={x} />
            </button>
          ))}
        </div>
        <Swipe />
        <p className="tb-quiet"><Tag>Example departures</Tag> Requests are real and go to the operator.</p>
      </div>
      <div className="tb-booking-plan">
        <p className="tb-eyebrow">2 · Choose your seats</p>
        <SeatPlan key={d.slug} d={d} picked={picked} onToggle={toggle} />
      </div>
      <div className="tb-booking-form">
        {status.kind === "sent" ? (
          <div role="status" className="tb-sent">
            <p className="tb-eyebrow">Seats requested</p>
            <p className="tb-serif-lg">{picked.join(", ")} on {d.name}, {d.dates}.</p>
            <p className="tb-quiet">Your specialist has been told by WhatsApp and email and will confirm within 48 hours.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="tb-form tb-form-tight">
            <p className="tb-eyebrow">3 · Send the request</p>
            <p aria-live="polite" className="tb-picked">{picked.length ? <>Seats <b>{picked.join(", ")}</b>, {d.dates}</> : "Tap a free seat to choose it (up to six)."}</p>
            <label className="tb-field"><span>Name</span><input name="name" required autoComplete="name" /></label>
            <label className="tb-field"><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
            <label className="tb-field"><span>Mobile (WhatsApp updates)</span><input name="phone" type="tel" autoComplete="tel" /></label>
            <label className="tb-field"><span>Names, ages, dietary needs (optional)</span><input name="extra" /></label>
            <Consent />
            <BotTrap />
            <button type="submit" className="tb-btn" disabled={sending || !picked.length}>
              {sending ? "Sending…" : picked.length ? `Request ${picked.length} ${picked.length === 1 ? "seat" : "seats"}` : "Choose a seat first"}
            </button>
            <FormStatus status={status} />
          </form>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ live rates

/** Today's Beachcomber rates (the supplier feed), as quiet cards that open the booking dialog. */
export function RateCards({ limit = 4 }: { limit?: number }) {
  const [packages, setPackages] = useState<Package[] | "error" | null>(null);
  const [minDays, setMinDays] = useState(10);
  const [book, setBook] = useState<Package | null>(null);
  useEffect(() => {
    listPackages().then((r) => (setPackages(r.packages), setMinDays(r.min_days_ahead || 10))).catch(() => setPackages("error"));
  }, []);
  const fallback = [PHOTO.beach, PHOTO.coastAerial, PHOTO.beach, PHOTO.coastAerial];

  if (packages === null) return <p className="tb-quiet tb-loading">Fetching today's rates from Beachcomber…</p>;
  if (packages === "error" || packages.length === 0) {
    return (
      <div className="tb-rates-wrap">
        <p className="tb-quiet"><Tag>Example rates</Tag> {packages === "error" ? "Today's live rates couldn't be loaded just now." : "Live Beachcomber rates aren't switched on for this site yet."} Ask us for today's price.</p>
        <div className="tb-rates">
          {EXAMPLE_RATES.slice(0, limit).map((r, i) => (
            <a key={r.hotel} href={`${BASE}/contact?about=${encodeURIComponent(r.hotel)}`} className="tb-rate" data-b="" style={{ "--i": i + 3 } as React.CSSProperties}>
              <span className="tb-rate-img"><img src={img(fallback[i % 4]!, 700)} alt="" /></span>
              <small>{r.star} · Mauritius</small><b>{r.hotel}</b><span>{r.nights} nights · {r.board}</span>
              <em>Example, from {r.from} pp</em>
            </a>
          ))}
        </div>
        <Swipe />
      </div>
    );
  }
  return (
    <>
      <div className="tb-rates">
        {packages.slice(0, limit).map((p, i) => (
          <button key={p.id} type="button" className="tb-rate" onClick={() => setBook(p)} data-b="" style={{ "--i": i + 3 } as React.CSSProperties}>
            <span className="tb-rate-img"><img src={p.image || img(fallback[i % 4]!, 700)} alt="" /></span>
            <small>{p.star} · {p.location}</small><b>{p.hotel}</b><span>{p.nights} nights · {p.board}</span>
            <em>Today, from {rand(p.from_pp, p.currency)} pp <i aria-hidden="true">→</i></em>
          </button>
        ))}
      </div>
      <Swipe />
      <BookingDialog pkg={book} minDays={minDays} onClose={() => setBook(null)} className="tb-dialog" />
    </>
  );
}

// ------------------------------------------------------------------------------------------------ AI concierge

type Line = { from: "ai" | "me"; text: string };
const STARTERS = ["A first safari with two children in July", "Is the leopard week still open?", "Okavango or Sabi Sand?"];

function useConcierge() {
  const [lines, setLines] = useState<Line[]>([]);
  const [token, setToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  async function begin() {
    if (token || busy) return;
    setBusy(true);
    setError("");
    try {
      const r = await startChat();
      setToken(r.token);
      setLines([{ from: "ai", text: r.reply }]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function say(text: string) {
    const t = text.trim();
    if (!t || busy || done || !token) return;
    setLines((l) => [...l, { from: "me", text: t }]);
    setBusy(true);
    setError("");
    try {
      const r = await sendChat(token, t);
      setLines((l) => [...l, { from: "ai", text: r.reply }]);
      setDone(r.done);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return { lines, busy, done, error, ready: !!token, begin, say };
}

/** The conversation itself; it starts only when the visitor asks (each start counts against the AI allowance). */
export function Concierge({ onClose, autoStart = false }: { onClose?: () => void; autoStart?: boolean }) {
  const c = useConcierge();
  const [text, setText] = useState("");
  const [started, setStarted] = useState(autoStart);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => { if (started) c.begin(); }, [started]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { const el = list.current; if (el) el.scrollTop = el.scrollHeight; }, [c.lines, c.busy]);
  const submit = (e: FormEvent) => (e.preventDefault(), c.say(text), setText(""));

  return (
    <div className="tb-chat" data-deck-ignore>
      <div className="tb-chat-head">
        <span className="tb-chat-dot" aria-hidden="true" />
        <span><b>{NAME} concierge</b><small>AI assistant · a specialist prices every safari</small></span>
        {onClose && <button type="button" onClick={onClose} aria-label="Close the concierge" className="tb-chat-x">Close</button>}
      </div>
      <div className="tb-chat-list" ref={list} aria-live="polite">
        {!started ? (
          <div className="tb-chat-start">
            <p className="tb-serif-lg">Ask anything about a safari: when to go, which region, what it costs, whether a seat is still open.</p>
            <button type="button" className="tb-btn" onClick={() => setStarted(true)}>Start a conversation</button>
            <p className="tb-quiet">It says it's an AI, and asks before saving your details.</p>
          </div>
        ) : (
          <>
            {c.lines.map((l, i) => <p key={i} className={`tb-msg is-${l.from}`}>{l.text}</p>)}
            {c.busy && <p className="tb-msg is-ai is-typing" aria-label="Writing"><i /><i /><i /></p>}
            {c.done && <p className="tb-msg is-note">Your brief is with a specialist, who will be in touch with a proposal.</p>}
            {c.error && <p role="alert" className="tb-msg is-note">{c.error}</p>}
            {c.ready && c.lines.length === 1 && !c.busy && (
              <div className="tb-chat-starters">{STARTERS.map((s) => <button key={s} type="button" onClick={() => c.say(s)}>{s}</button>)}</div>
            )}
          </>
        )}
      </div>
      <form onSubmit={submit} className="tb-chat-form">
        <label htmlFor={onClose ? "tb-chat-pop" : "tb-chat"} className="sr-only">Your message</label>
        <input id={onClose ? "tb-chat-pop" : "tb-chat"} value={text} onChange={(e) => setText(e.target.value)} maxLength={1000}
          disabled={!c.ready || c.done} placeholder={c.done ? "Sent to a specialist" : "Write a message"} />
        <button type="submit" disabled={!c.ready || c.busy || c.done || !text.trim()}>Send</button>
      </form>
    </div>
  );
}

/** The concierge as a panel from the side of the screen (header button on every page). */
export function ConciergePanel({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    document.documentElement.classList.add("chat-open");
    return () => (removeEventListener("keydown", esc), document.documentElement.classList.remove("chat-open"));
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={`${NAME} concierge`} className="tb-panel" data-deck-ignore>
      <button type="button" className="tb-panel-scrim" aria-label="Close the concierge" onClick={onClose} tabIndex={-1} />
      <div className="tb-panel-box"><Concierge onClose={onClose} autoStart /></div>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ updates & reminders

/** A phone with the guest's WhatsApp and email updates arriving one after another when the slide arrives. */
export function PhoneUpdates() {
  const { active } = useSlide();
  const [n, setN] = useState(MESSAGES.length);
  useEffect(() => {
    if (!active || matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(MESSAGES.length);
    setN(0);
    let i = 0;
    const t = setInterval(() => { i += 1; setN(i); if (i >= MESSAGES.length) clearInterval(t); }, 1100);
    return () => clearInterval(t);
  }, [active]);
  return (
    <div className="tb-phone" aria-label="Example messages a guest receives">
      <div className="tb-phone-top"><span className="tb-phone-av">T</span><span><b>{FULL_NAME}</b><small>WhatsApp & email</small></span></div>
      <div className="tb-phone-list">
        {MESSAGES.slice(0, n).map((m, i) => (
          <p key={i} className={`tb-bubble is-${m.channel}`}>
            <small>{m.channel === "whatsapp" ? <><WhatsAppIcon className="tb-ico" /> WhatsApp</> : "Email"} · {m.time}</small>
            {m.title && <b>{m.title}</b>}
            {m.text}
          </p>
        ))}
      </div>
    </div>
  );
}

/** The operator's side: TribeTravel taps a specialist on the shoulder when a lead goes quiet. */
export function Reminders() {
  return (
    <ul className="tb-reminders" aria-label="Example lead reminders">
      {REMINDERS.map((r, i) => (
        <li key={i} data-b="" style={{ "--i": i + 4 } as React.CSSProperties}>
          <span className="tb-rem-who">{r.who}</span>
          <span>{r.what}<small>quiet for {r.quiet}</small></span>
          <em>{r.action}</em>
        </li>
      ))}
    </ul>
  );
}

// ------------------------------------------------------------------------------------------------ book a call

/** Book a call with a specialist at a real time from TribeTravel. */
export function BookCall() {
  const [slots, setSlots] = useState<Slots | string | null>(null);
  const [day, setDay] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [booked, setBooked] = useState<CallBooked | null>(null);
  const load = () => listSlots().then(setSlots).catch((e: Error) => setSlots(e.message));
  useEffect(() => { load(); }, []);
  const days = typeof slots === "object" && slots ? slots.days : [];
  const today = days[day];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pick) return;
    const fd = new FormData(e.currentTarget);
    const t = (k: string) => String(fd.get(k) || "").trim();
    setBusy(true);
    setError("");
    try {
      setBooked(await bookCall({ start: pick, name: t("name"), email: t("email"), phone: t("phone"), topic: t("topic"), website: fd.get("botcheck") ? "bot" : "" }));
    } catch (err) {
      setError((err as Error).message);
      setPick(null);
      load();
    } finally {
      setBusy(false);
    }
  }

  if (booked) return <div className="tb-sent" role="status"><p className="tb-eyebrow">Booked</p><p className="tb-serif-lg">We'll call you {booked.label}.</p><p className="tb-quiet">A {booked.minutes}-minute call with a specialist.</p></div>;
  if (slots === null) return <p className="tb-quiet tb-loading">Loading call times…</p>;
  if (typeof slots === "string" || !days.length) {
    return <p className="tb-quiet">{typeof slots === "string" ? slots : "No call times are open in the next two weeks."} Phone us on <a href={tel}>{contact.phoneDisplay}</a> instead.</p>;
  }
  return (
    <div className="tb-call">
      <div className="tb-call-days" role="tablist" aria-label="Day">
        {days.map((d, i) => (
          <button key={d.date} type="button" role="tab" aria-selected={i === day} onClick={() => (setDay(i), setPick(null))}>
            <b>{d.label.split(" ")[0]}</b><small>{d.label.split(" ").slice(1).join(" ")}</small>
          </button>
        ))}
      </div>
      <div className="tb-call-times" role="radiogroup" aria-label="Time">
        {today?.slots.map((s) => (
          <button key={s.start} type="button" role="radio" aria-checked={pick === s.start} disabled={s.left === 0} onClick={() => setPick(s.start)}>
            {s.time}<small>{s.left === 0 ? "full" : `${s.left} left`}</small>
          </button>
        ))}
      </div>
      {error && <p role="alert" className="tb-quiet">{error}</p>}
      {pick && (
        <form onSubmit={onSubmit} className="tb-form tb-form-tight">
          <div className="tb-form-grid">
            <label className="tb-field"><span>Name</span><input name="name" required autoComplete="name" /></label>
            <label className="tb-field"><span>Mobile</span><input name="phone" type="tel" required autoComplete="tel" /></label>
            <label className="tb-field"><span>Email</span><input name="email" type="email" required autoComplete="email" /></label>
            <label className="tb-field"><span>Topic (optional)</span><input name="topic" /></label>
          </div>
          <BotTrap />
          <Consent />
          <button type="submit" disabled={busy} className="tb-btn">{busy ? "Booking…" : `Book ${today?.label} at ${pick.slice(11)}`}</button>
        </form>
      )}
    </div>
  );
}
