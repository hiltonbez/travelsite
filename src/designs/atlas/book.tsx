// Bookings with seat limits: group departures with live seat counters (example trips; a request reaches the agency as
// a real enquiry), and calls with a consultant whose times and seats come live from TribeTravel.
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, CalendarClock, Check, Loader2, Users } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { bookCall, callIcs, listSlots, type CallBooked, type Slots } from "@/lib/agency-extras";
import { useEnquiry } from "@/lib/enquiry";
import { rand } from "@/lib/packages";
import { BRAND, BotTrap, FormStatus, contact, tel } from "@/designs/shared";
import { DEPARTURES, type Departure } from "@/designs/atlas/content";
import { Consent, SwipeHint } from "@/designs/atlas/parts";
import { reducedMotion, useOnStage } from "@/designs/atlas/hooks";
import { btn, card, display, input, label, mono, muted } from "@/designs/atlas/theme";

/** A row of seats: taken ones filled, free ones open. */
function SeatMeter({ d, left }: { d: Departure; left: number }) {
  const taken = d.seats - left;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-[3px]" aria-hidden="true">
        {Array.from({ length: d.seats }, (_, i) => (
          <span key={i} className={`h-2 w-2 transition-colors duration-700 ${i < taken ? (left <= 3 ? "bg-[#C29A55]" : "bg-[#0C1B2A]") : "border border-[#0C1B2A]/25"}`} />
        ))}
      </div>
      <span className={`text-[13px] font-semibold ${left === 0 ? "text-[#566676]" : left <= 3 ? "text-[#7A5620]" : "text-[#0C1B2A]"}`}>
        {left === 0 ? "Full · waiting list open" : `${left} of ${d.seats} seats left${left <= 3 ? " · almost full" : ""}`}
      </span>
    </div>
  );
}

/** Seats taken elsewhere while you look (example activity): now and then one goes on a departure with several left. */
function useSeats() {
  const [left, setLeft] = useState(() => Object.fromEntries(DEPARTURES.map((d) => [d.id, d.left])) as Record<string, number>);
  const [just, setJust] = useState("");
  const on = useOnStage(1500);
  useEffect(() => {
    if (!on || reducedMotion()) return;
    let n = 0;
    const id = window.setInterval(() => {
      if (document.hidden || n >= 3) return;
      const d = DEPARTURES.filter((x) => x.left > 6)[n % 2];
      if (!d) return;
      n++;
      setLeft((l) => ({ ...l, [d.id]: Math.max(4, l[d.id]! - 1) }));
      setJust(d.id);
      window.setTimeout(() => setJust(""), 3000);
    }, 9000);
    return () => clearInterval(id);
  }, [on]);
  return { left, just };
}

/** The group departures: `count` of them (all by default), each opening a short seat request in a dialog. */
export function Departures({ count = DEPARTURES.length }: { count?: number }) {
  const { left, just } = useSeats();
  const [pick, setPick] = useState<Departure | null>(null);
  const list = DEPARTURES.slice(0, count);

  return (
    <>
      <div className={`atl-swipe grid gap-4 sm:grid-cols-2 ${count > 3 ? "xl:grid-cols-3" : "lg:grid-cols-3"}`}>
        {list.map((d, i) => {
          const l = left[d.id]!;
          return (
            <article key={d.id} data-b="" style={{ ["--i" as string]: 3 + i }} className={`flex min-w-0 overflow-hidden ${card} ${count > 3 ? "flex-row" : "flex-col"}`}>
              <div className={`atlas-zoom relative flex-none ${count > 3 ? "w-[34%]" : "atl-dep-img h-[clamp(110px,22svh,230px)]"}`}>
                <img src={d.image} alt={d.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                {just === d.id && <span className="atlas-pop absolute inset-x-0 bottom-0 bg-[#0C1B2A]/85 px-3 py-1.5 text-[11px] font-semibold text-white">A seat was just booked</span>}
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
                <div className="flex flex-col gap-1">
                  <span className={`${label} ${muted}`}>{d.when}</span>
                  <h3 className={`${display} text-[21px] leading-tight`}>{d.title}</h3>
                  <span className={`text-[13px] ${muted}`}>{d.nights} nights · {d.host}</span>
                </div>
                <SeatMeter d={d} left={l} />
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className={`${mono} text-[13px]`}>from <b className="font-medium">{rand(d.from_pp)}</b> pp</span>
                  <button type="button" onClick={() => setPick(d)} className="flex min-h-10 items-center gap-1.5 text-[13px] font-semibold text-[#1F4E79] hover:text-[#0C1B2A]">
                    {l === 0 ? "Join waiting list" : "Request seats"} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <SwipeHint />
      <Dialog open={!!pick} onOpenChange={(o) => !o && setPick(null)}>
        <DialogContent className="atlas-dialog max-h-[100svh] max-w-xl overflow-y-auto p-0 sm:max-h-[90vh]">
          {pick && <SeatRequest key={pick.id} d={pick} left={left[pick.id]!} onClose={() => setPick(null)} />}
        </DialogContent>
      </Dialog>
    </>
  );
}

/** Asking for seats on a departure: a real enquiry into TribeTravel, held for 24 hours by the consultant. */
function SeatRequest({ d, left, onClose }: { d: Departure; left: number; onClose: () => void }) {
  const [seats, setSeats] = useState(2);
  const { status, onSubmit, sending } = useEnquiry(() => ({
    destination: `${d.title} (group departure, ${d.when}, ${d.nights} nights)${left === 0 ? " — waiting list" : ""}`,
    travel_dates: d.when,
    travellers: `${seats} ${seats === 1 ? "seat" : "seats"}`,
  }));
  if (status.kind === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 p-7">
        <span className="flex h-12 w-12 items-center justify-center bg-[#0C1B2A] text-white"><Check className="h-5 w-5" /></span>
        <DialogTitle className={`${display} text-[28px] leading-tight`}>{left === 0 ? "You're on the waiting list." : `We're holding ${seats} ${seats === 1 ? "seat" : "seats"} for you.`}</DialogTitle>
        <DialogDescription className={muted}>Your consultant confirms on WhatsApp and email within a day, with the full itinerary and price.</DialogDescription>
        <button type="button" onClick={onClose} className={btn}>Back to the departures</button>
      </div>
    );
  }
  const most = Math.max(1, Math.min(left || 6, 8));
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 p-6 sm:p-7">
      <div className="flex flex-col gap-1 pr-8">
        <span className={`${label} text-[#8A6428]`}>{left === 0 ? "Waiting list" : "Request seats"} · {d.when}</span>
        <DialogTitle className={`${display} text-[28px] leading-tight`}>{d.title}</DialogTitle>
        <DialogDescription className={`text-sm ${muted}`}>{d.nights} nights · {d.host} · from {rand(d.from_pp)} pp</DialogDescription>
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className={`${label} mb-2 ${muted}`}>How many seats?</legend>
        <div className="flex flex-wrap gap-1.5">
          {Array.from({ length: most }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" aria-pressed={seats === n} onClick={() => setSeats(n)}
              className={`flex h-11 w-11 items-center justify-center border text-sm font-semibold transition-colors ${seats === n ? "border-[#0C1B2A] bg-[#0C1B2A] text-white" : "border-[#0C1B2A]/15 hover:border-[#0C1B2A]/50"}`}>{n}</button>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1"><span className={`${label} ${muted}`}>Name</span><input name="name" required autoComplete="name" className={input} /></label>
        <label className="flex flex-col gap-1"><span className={`${label} ${muted}`}>Email</span><input name="email" type="email" required autoComplete="email" className={input} /></label>
        <label className="flex flex-col gap-1 sm:col-span-2"><span className={`${label} ${muted}`}>Mobile (optional)</span><input name="phone" type="tel" autoComplete="tel" className={input} /></label>
      </div>
      <Consent />
      <BotTrap />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={sending} className={btn}><Users className="h-4 w-4" /> {sending ? "Sending…" : left === 0 ? "Join the waiting list" : `Hold ${seats} ${seats === 1 ? "seat" : "seats"}`}</button>
        <span className={`text-[13px] ${muted}`}>{rand(d.from_pp * seats)} for {seats}, from. No payment now.</span>
      </div>
      <FormStatus status={status} className="font-semibold text-[#9B2C2C]" />
    </form>
  );
}

/** Calls with a consultant, with live times and seats from TribeTravel. */
export function CallSlots() {
  // null while loading; a string when TribeTravel couldn't give times (switched off, or unreachable)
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
  const dayFull = !!today && today.slots.every((s) => s.left === 0);
  const nextFree = typeof slots === "object" && slots ? slots.next_free : null;

  function goTo(start: string) {
    const i = days.findIndex((d) => d.date === start.slice(0, 10));
    if (i >= 0) setDay(i);
    setPick(start);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!pick) return;
    const fd = new FormData(e.currentTarget);
    const text = (k: string) => String(fd.get(k) || "").trim();
    setBusy(true);
    setError("");
    try {
      setBooked(await bookCall({ start: pick, name: text("name"), email: text("email"), phone: text("phone"), topic: text("topic"), website: fd.get("botcheck") ? "bot" : "" }));
    } catch (err) {
      setError((err as Error).message);
      setPick(null);
      load();                                 // someone else may have just taken that time
    } finally {
      setBusy(false);
    }
  }

  function calendarLink(c: CallBooked) {
    return URL.createObjectURL(new Blob([callIcs(c, `Call with ${BRAND.name}`)], { type: "text/calendar" }));
  }

  const on = "border-[#0C1B2A] bg-[#0C1B2A] text-white";
  const off = "border-[#0C1B2A]/15 bg-white hover:border-[#0C1B2A]/50";
  return (
    <div className={`min-w-0 p-5 sm:p-7 ${card}`}>
      {booked ? (
        <div className="atlas-pop flex flex-col items-start gap-4">
          <span className="flex h-12 w-12 items-center justify-center bg-[#0C1B2A] text-white"><Check className="h-5 w-5" /></span>
          <h3 className={`${display} text-3xl leading-tight`}>You're booked for {booked.label}.</h3>
          <p className={muted}>A {booked.minutes}-minute call. Your consultant has been told and will call you then.</p>
          <a href={calendarLink(booked)} download="call.ics" className={btn}><CalendarClock className="h-4 w-4" /> Add to my calendar</a>
        </div>
      ) : slots === null ? (
        <div className={`flex items-center gap-3 ${muted}`}><Loader2 className="h-5 w-5 animate-spin" /> Loading times…</div>
      ) : typeof slots === "string" || days.length === 0 ? (
        <p className={muted}>
          {typeof slots === "string" ? slots : "There are no times open in the next two weeks."} Our number is{" "}
          <a href={tel} className="font-semibold text-[#1F4E79]">{contact.phoneDisplay}</a>.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]" role="tablist" aria-label="Day">
            {days.map((d, i) => {
              const full = d.slots.every((s) => s.left === 0);
              return (
                <button key={d.date} type="button" role="tab" aria-selected={i === day} onClick={() => { setDay(i); setPick(null); }}
                  className={`flex min-h-14 flex-none flex-col items-center justify-center border px-4 text-sm transition ${i === day ? on : off} ${full && i !== day ? "opacity-50" : ""}`}>
                  <b>{d.label.split(" ")[0]}</b>
                  <span className={`${mono} text-xs`}>{d.label.split(" ").slice(1).join(" ")}</span>
                </button>
              );
            })}
          </div>
          {dayFull && nextFree && (
            <p className="flex flex-wrap items-center gap-2 border-l-2 border-[#C29A55] bg-[#F4F1EA] px-4 py-3 text-sm">
              This day is fully booked. Next free time: <b>{nextFree.slice(11)} on {days.find((d) => d.date === nextFree.slice(0, 10))?.label}</b>
              <button type="button" onClick={() => goTo(nextFree)} className="min-h-11 font-semibold text-[#1F4E79] underline underline-offset-4">Pick it</button>
            </p>
          )}
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Time">
            {today?.slots.map((s) => (
              <button key={s.start} type="button" role="radio" aria-checked={pick === s.start} disabled={s.left === 0} onClick={() => setPick(s.start)}
                className={`flex min-h-12 flex-col items-center justify-center border ${mono} text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${pick === s.start ? on : off}`}>
                {s.time}
                <span className="text-[10px] font-normal tracking-wide">{s.left === 0 ? "Full" : `${s.left} ${s.left === 1 ? "seat" : "seats"}`}</span>
              </button>
            ))}
          </div>
          {error && <p role="alert" className="text-sm font-semibold text-[#9B2C2C]">{error}</p>}
          {pick && (
            <form onSubmit={onSubmit} className="atlas-pop grid gap-3 border-t border-[#0C1B2A]/8 pt-5">
              <p className={`text-sm ${muted}`}>Your call: <b className="text-[#0C1B2A]">{today?.label} at {pick.slice(11)}</b> ({typeof slots === "object" ? slots.minutes : 30} minutes)</p>
              <div className="atl-two grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className={input} />
                <input name="phone" type="tel" required autoComplete="tel" placeholder="Mobile number" aria-label="Mobile number" className={input} />
              </div>
              <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={input} />
              <input name="topic" placeholder="What would you like to talk about? (optional)" aria-label="What would you like to talk about?" className={input} />
              <BotTrap />
              <Consent />
              <button type="submit" disabled={busy} className={`${btn} min-h-14`}>{busy ? "Booking…" : "Book my call"}</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
