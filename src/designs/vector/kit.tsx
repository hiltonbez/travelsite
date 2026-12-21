// Shared parts for the two Corporate designs (Vector and Altitude): slide navigation from code, counters that tick up
// when their slide arrives, masked headline reveals, the animated route map, and the corporate enquiry form.
// Each design gives these its own look through CSS variables and its root class (.vx / .ax).
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Loader2, X } from "lucide-react";
import { useSlide } from "@/site-kit/deck";
import { useEnquiry } from "@/lib/enquiry";
import { BotTrap, FormStatus } from "@/designs/shared";
import type { TravelBrief } from "@/designs/studio/journeys";
import { flatDots, MAP, project } from "./world";

export type { TravelBrief };

/** Open the slide with this id (the deck follows in-page links). */
export function goToSlide(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A number that counts up from zero each time its slide arrives. */
export function Count({ to, decimals = 0, prefix = "", suffix = "", ms = 1800, delay = 350 }: { to: number; decimals?: number; prefix?: string; suffix?: string; ms?: number; delay?: number }) {
  const { active } = useSlide();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return setV(0);
    if (reduced()) return setV(to);
    let raf = 0;
    const t0 = performance.now() + delay;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / ms));
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, to, ms, delay]);
  return (
    <span className="k-count">
      {prefix}
      {v.toLocaleString("en-ZA", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

/** A headline line that rises out of a mask when the slide arrives. */
export function M({ i = 0, children }: { i?: number; children: ReactNode }) {
  return (
    <span className="k-mask" style={{ ["--i" as string]: i }}>
      <span>{children}</span>
    </span>
  );
}

/** A photograph that drifts slowly (Ken Burns) while its slide is on screen. */
export function Still({ src, alt = "", className = "", position }: { src: string; alt?: string; className?: string; position?: string }) {
  return (
    <div className={`k-still ${className}`}>
      <img src={src} alt={alt} loading="lazy" decoding="async" style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}

export type Hub = { name: string; code: string; at: [number, number] };

/** A dark world of dots with routes that draw out from a home hub when the slide arrives. */
export function RouteMap({ home, to, label }: { home: Hub; to: Hub[]; label: string }) {
  const { active } = useSlide();
  const dots = useMemo(() => flatDots(2.3), []);
  const [hx, hy] = project(...home.at);
  return (
    <svg className={`k-map ${active ? "is-live" : ""}`} viewBox={`0 0 ${MAP.w} ${MAP.h}`} role="img" aria-label={label}>
      <g className="k-land">
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={1.25} />
        ))}
      </g>
      {to.map((d, i) => {
        const [x, y] = project(...d.at);
        const mx = (hx + x) / 2;
        const dist = Math.hypot(x - hx, y - hy);
        const my = (hy + y) / 2 - Math.min(150, dist * 0.38);
        return (
          <g key={d.code} style={{ ["--i" as string]: i }}>
            <path className="k-arc" d={`M${hx},${hy} Q${mx},${my} ${x},${y}`} pathLength={1} />
            <circle className="k-pin" cx={x} cy={y} r={3} />
            <text className="k-pin-label" x={x + 6} y={y - 6}>
              {d.code}
            </text>
          </g>
        );
      })}
      <circle className="k-home-ring" cx={hx} cy={hy} r={12} />
      <circle className="k-home" cx={hx} cy={hy} r={4.5} />
      <text className="k-pin-label k-home-label" x={hx + 10} y={hy + 16}>
        {home.code}
      </text>
    </svg>
  );
}

/** The corporate enquiry: a real request to the demo agency (useEnquiry), with the saved desk brief on top. */
export function CorporateEnquiry({
  site,
  brief,
  onClear,
  destination,
  setDestination,
  dates,
  setDates,
  travellers,
  setTravellers,
  editHref,
  cta = "Request a proposal",
}: {
  site: string;
  brief: TravelBrief | null;
  onClear: () => void;
  destination: string;
  setDestination: (v: string) => void;
  dates: string;
  setDates: (v: string) => void;
  travellers: string;
  setTravellers: (v: string) => void;
  editHref: string;
  cta?: string;
}) {
  const { status, sending, onSubmit } = useEnquiry((fd) => ({
    message: `Corporate travel enquiry from the ${site} design. Company: ${String(fd.get("company") || "not given")}. Interest: ${String(fd.get("interest") || "Travel management")}.${brief ? `\nSaved desk brief (fields above take priority): ${brief.notes}` : ""}\n${String(fd.get("message") || "")}`,
  }));
  function download() {
    if (!brief) return;
    const text = `${site} — corporate travel brief\n\nRoute: ${destination}\nDates: ${dates || "To discuss"}\nTravellers: ${travellers || "To discuss"}\n\n${brief.notes}\n\nPlanning brief only. Supplier options and pricing are confirmed by the travel desk.`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${site.toLowerCase()}-travel-brief.txt`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <form className="k-form" onSubmit={onSubmit}>
      <BotTrap />
      {brief && (
        <aside className="k-brief" aria-live="polite">
          <span>Your desk brief is attached</span>
          <p>{brief.notes}</p>
          <div>
            <a href={editHref}>
              Edit brief <ArrowUpRight size={13} />
            </a>
            <button type="button" onClick={download}>
              Download <ArrowDown size={13} />
            </button>
            <button type="button" onClick={onClear} aria-label="Remove the saved brief">
              <X size={14} />
            </button>
          </div>
        </aside>
      )}
      <div className="k-fields">
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={120} />
        </label>
        <label>
          Work email
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          Company
          <input name="company" autoComplete="organization" maxLength={120} />
        </label>
        <label>
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" maxLength={50} />
        </label>
        <label>
          Route or destination
          <input name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} required maxLength={200} placeholder="e.g. Johannesburg → London" />
        </label>
        <label>
          Dates
          <input name="travel_dates" value={dates} onChange={(e) => setDates(e.target.value)} required maxLength={120} placeholder="e.g. March 2027, flexible" />
        </label>
        <label>
          Travellers
          <input name="travellers" value={travellers} onChange={(e) => setTravellers(e.target.value)} required maxLength={200} placeholder="e.g. 3 executives" />
        </label>
        <label>
          Interested in
          <select name="interest" defaultValue="Travel management">
            <option>Travel management</option>
            <option>A single business trip</option>
            <option>Meetings or an offsite</option>
            <option>Conference or event</option>
            <option>Incentive travel</option>
          </select>
        </label>
      </div>
      <label className="k-wide">
        Anything we should know?
        <textarea name="message" rows={2} maxLength={3000} placeholder="Travel policy, approvals, preferred suppliers, invoicing…" />
      </label>
      <label className="k-consent">
        <input type="checkbox" required /> I agree that this request and my details are sent to the demo agency through
        TribeTravel so they can contact me about it. <a href={`/designs/${site.toLowerCase()}/privacy`}>Privacy (POPIA)</a>
      </label>
      <button className="k-submit" disabled={sending || status.kind === "sent"}>
        {sending ? "Sending…" : status.kind === "sent" ? "Request received" : cta}
        {sending ? <Loader2 size={17} className="k-spin" /> : <ArrowUpRight size={17} />}
      </button>
      <FormStatus status={status} className="k-status" />
    </form>
  );
}
