// Booking a call with a consultant, with live times from TribeTravel, beside a clock that keeps Johannesburg time.
import { useEffect, useState, type FormEvent } from "react";
import { CalendarClock, Check, Loader2 } from "lucide-react";
import { bookCall, callIcs, listSlots, type CallBooked, type Slots } from "@/lib/agency-extras";
import { BRAND, BotTrap, contact, tel } from "@/designs/shared";
import { Consent, Eyebrow, Mask } from "@/designs/enterprise/parts";
import { brass, btn, h2, input, label, serif, soft } from "@/designs/enterprise/theme";

/** An instrument-style clock on Johannesburg time (the office's hours), ticking once a second. */
function OfficeClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const parts = now ? new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Johannesburg", hour: "numeric", minute: "numeric", second: "numeric", hour12: false }).formatToParts(now) : [];
  const get = (k: string) => Number(parts.find((p) => p.type === k)?.value ?? 0);
  const h = get("hour"), m = get("minute"), s = get("second");
  const open = h >= 8 && h < 17;
  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="h-[clamp(110px,16vh,150px)] w-auto max-[860px]:h-[76px]">
        <circle cx="100" cy="100" r="96" fill="none" stroke="#ECE6DA" strokeOpacity=".16" />
        <circle cx="100" cy="100" r="84" fill="none" stroke="#B8996A" strokeOpacity=".35" strokeDasharray="1 5.2" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="100" y1="10" x2="100" y2={i % 3 ? 18 : 26} stroke={i % 3 ? "#A39F95" : "#D6C09A"} strokeWidth={i % 3 ? 1 : 2} transform={`rotate(${i * 30} 100 100)`} />
        ))}
        {now && <>
          <line x1="100" y1="108" x2="100" y2="56" stroke="#ECE6DA" strokeWidth="3" transform={`rotate(${(h % 12) * 30 + m / 2} 100 100)`} />
          <line x1="100" y1="112" x2="100" y2="32" stroke="#ECE6DA" strokeWidth="1.6" transform={`rotate(${m * 6 + s / 10} 100 100)`} />
          <line x1="100" y1="118" x2="100" y2="24" stroke="#D6C09A" strokeWidth=".8" transform={`rotate(${s * 6} 100 100)`} style={{ transition: "transform .3s" }} />
        </>}
        <circle cx="100" cy="100" r="3" fill="#D6C09A" />
      </svg>
      <div className="flex flex-col gap-1">
        <span className={`${label} ${soft}`}>Johannesburg</span>
        <span className={`${serif} text-4xl tabular-nums max-[860px]:text-[28px]`}>{now ? `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` : "--:--"}</span>
        <span className={`text-[12.5px] ${open ? brass : soft}`}>{now ? (open ? "The office is open" : "Closed now · book a time for tomorrow") : ""}</span>
      </div>
    </div>
  );
}

export function BookCall({ n = "04" }: { n?: string }) {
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
      setBooked(await bookCall({ start: pick, name: text("name"), email: text("email"), phone: text("phone"),
        topic: text("topic"), website: fd.get("botcheck") ? "bot" : "" }));
    } catch (err) {
      setError((err as Error).message);
      setPick(null);
      load();                                 // someone else may have just taken that time
    } finally {
      setBusy(false);
    }
  }

  function calendarLink(c: CallBooked) {
    const blob = new Blob([callIcs(c, `Call with ${BRAND.name}`)], { type: "text/calendar" });
    return URL.createObjectURL(blob);
  }

  const on = "border-[#ECE6DA] bg-[#ECE6DA] text-[#0C1016]";
  const off = "border-[#ECE6DA]/16 hover:border-[#D6C09A]";
  return (
    <div className="grid grid-cols-1 min-h-full items-center gap-[clamp(28px,5vw,96px)] lg:grid-cols-[.85fr_1.15fr] max-[860px]:gap-5">
      <div className="flex flex-col gap-6 max-[860px]:gap-4">
        <Eyebrow n={n}>A call with a consultant</Eyebrow>
        <Mask className={h2} lines={["Your time,", <em key="e" className="text-[#D6C09A]">not ours.</em>]} />
        <p data-b="" style={{ ["--i" as string]: 2 }} className={`max-w-[46ch] text-[15.5px] leading-relaxed max-[860px]:hidden ${soft}`}>
          Choose a time and a consultant calls you to plan the trip. Times are live: when one is taken, the next free one is offered.
        </p>
        <div data-b="" style={{ ["--i" as string]: 3 }} className="pt-2 max-[860px]:pt-0"><OfficeClock /></div>
      </div>
      <div data-b="" style={{ ["--i" as string]: 3 }} className="min-w-0 border border-[#ECE6DA]/12 bg-[#0E131B]/85 p-[clamp(20px,3vw,36px)] backdrop-blur">
        {booked ? (
          <div className="d-slide flex flex-col items-start gap-4">
            <span className="flex h-12 w-12 items-center justify-center border border-[#B8996A]"><Check className={`h-6 w-6 ${brass}`} strokeWidth={1.5} /></span>
            <h3 className={`${serif} text-4xl leading-tight`}>You're booked for {booked.label}.</h3>
            <p className={soft}>A {booked.minutes}-minute call. Your consultant has been told and will call you then.</p>
            <a href={calendarLink(booked)} download="call.ics" className={btn}><CalendarClock className="h-4 w-4" /> Add to my calendar</a>
          </div>
        ) : slots === null ? (
          <div className={`flex items-center gap-3 ${soft}`}><Loader2 className="h-5 w-5 animate-spin" /> Loading times…</div>
        ) : typeof slots === "string" || days.length === 0 ? (
          <p className={soft}>
            {typeof slots === "string" ? slots : "There are no times open in the next two weeks."} Our number is{" "}
            <a href={tel} className={`font-semibold ${brass}`}>{contact.phoneDisplay}</a>.
          </p>
        ) : (
          <div className="flex flex-col gap-5 max-[860px]:gap-3">
            <span className={`${label} ${soft}`}>Choose a day</span>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-7" role="tablist" aria-label="Day">
              {days.slice(0, 14).map((d, i) => {
                const full = d.slots.every((s) => s.left === 0);
                return (
                  <button key={d.date} type="button" role="tab" aria-selected={i === day} onClick={() => { setDay(i); setPick(null); }}
                    className={`flex min-h-14 flex-col items-center justify-center border text-[13px] transition-colors duration-300 ${i === day ? on : off} ${full && i !== day ? "opacity-40" : ""} max-[860px]:[&:nth-child(n+9)]:hidden`}>
                    <b className="font-semibold">{d.label.split(" ")[0]}</b>
                    <span className="text-[11px] tabular-nums opacity-75">{d.label.split(" ").slice(1).join(" ")}</span>
                  </button>
                );
              })}
            </div>
            {dayFull && nextFree && (
              <p className="flex flex-wrap items-center gap-2 border border-[#B8996A]/40 px-4 py-3 text-[13.5px]">
                This day is fully booked. Next free time: <b>{nextFree.slice(11)} on {days.find((d) => d.date === nextFree.slice(0, 10))?.label}</b>
                <button type="button" onClick={() => goTo(nextFree)} className={`font-semibold underline underline-offset-4 ${brass}`}>Choose it</button>
              </p>
            )}
            <span className={`${label} ${soft}`}>Choose a time</span>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6" role="radiogroup" aria-label="Time">
              {today?.slots.map((s) => (
                <button key={s.start} type="button" role="radio" aria-checked={pick === s.start} disabled={s.left === 0} onClick={() => setPick(s.start)}
                  className={`flex min-h-11 flex-col items-center justify-center border text-[13.5px] tabular-nums transition-colors duration-300 disabled:cursor-not-allowed disabled:line-through disabled:opacity-35 ${pick === s.start ? on : off}`}>
                  {s.time}
                </button>
              ))}
            </div>
            {error && <p role="alert" className="text-sm font-semibold text-[#E8D9B8]">{error}</p>}
            {pick && (
              <form onSubmit={onSubmit} className="d-slide grid gap-3 border-t border-[#ECE6DA]/10 pt-5">
                <p className={`text-[13.5px] ${soft}`}>Your call: <b className="text-[#ECE6DA]">{today?.label} at {pick.slice(11)}</b> ({typeof slots === "object" ? slots.minutes : 30} minutes)</p>
                <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 max-[860px]:grid-cols-2 max-[860px]:gap-x-3">
                  <input name="name" required autoComplete="name" placeholder="Your name" aria-label="Your name" className={input} />
                  <input name="phone" type="tel" required autoComplete="tel" placeholder="Mobile number" aria-label="Mobile number" className={input} />
                  <input name="email" type="email" required autoComplete="email" placeholder="Email" aria-label="Email" className={input} />
                  <input name="topic" placeholder="What would you like to discuss?" aria-label="What would you like to discuss?" className={input} />
                </div>
                <BotTrap />
                <Consent />
                <button type="submit" disabled={busy} className={`${btn} mt-1 self-start`}>{busy ? "Booking…" : "Book my call"}</button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
