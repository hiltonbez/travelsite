// Vector's corporate desk: the meeting-led itinerary planner (was BusinessJourney in studio/flagship.tsx), re-presented
// as one slide. Legs on the right, the journey drawn as a timeline on the left; the brief goes to the enquiry slide.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import type { TravelBrief } from "./kit";

type Leg = { id: number; from: string; to: string; departure: string; meeting: string; venue: string };
type Draft = { legs: Leg[]; cabin: string; buffer: number; people: number; priorities: string[]; policy: string };
const KEY = "vector-desk-draft-v2";
const PRIORITIES = ["Flexible fares", "Direct flights", "Stay near the meeting", "Lounge access", "Add a weekend"];

const fmtDate = (d: string) => (d ? new Date(d + "T00:00").toLocaleDateString("en-ZA", { day: "numeric", month: "short" }) : "Date open");
const fmtMeeting = (d: string) => (d ? d.replace("T", " · ") : "");

export function VectorDesk({ onBrief }: { onBrief: (b: TravelBrief) => void }) {
  const [legs, setLegs] = useState<Leg[]>([{ id: 1, from: "Johannesburg", to: "London", departure: "", meeting: "", venue: "" }]);
  const next = useRef(2);
  const [cabin, setCabin] = useState("Business");
  const [buffer, setBuffer] = useState(12);
  const [people, setPeople] = useState(1);
  const [priorities, setPriorities] = useState<string[]>(["Flexible fares"]);
  const [policy, setPolicy] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  // A planning draft (never contact details) stays in this browser.
  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || "null") as Draft | null;
      if (d && Array.isArray(d.legs) && d.legs.length > 0 && d.legs.length <= 4) {
        setLegs(d.legs.map((l, i) => ({ id: i + 1, from: String(l.from || "").slice(0, 80), to: String(l.to || "").slice(0, 80), departure: String(l.departure || "").slice(0, 20), meeting: String(l.meeting || "").slice(0, 30), venue: String(l.venue || "").slice(0, 120) })));
        next.current = d.legs.length + 1;
        if (typeof d.cabin === "string") setCabin(d.cabin);
        if (Number.isInteger(d.buffer)) setBuffer(d.buffer);
        if (Number.isInteger(d.people)) setPeople(Math.min(20, Math.max(1, d.people)));
        if (Array.isArray(d.priorities)) setPriorities(d.priorities.filter((p) => PRIORITIES.includes(p)));
        if (typeof d.policy === "string") setPolicy(d.policy.slice(0, 300));
      }
    } catch {
      /* storage is optional */
    }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ legs, cabin, buffer, people, priorities, policy }));
    } catch {
      /* storage is optional */
    }
  }, [legs, cabin, buffer, people, priorities, policy]);

  const update = (id: number, key: Exclude<keyof Leg, "id">, value: string) => {
    setLegs((all) => all.map((l) => (l.id === id ? { ...l, [key]: value } : l)));
    setError("");
  };
  function submit(e: FormEvent) {
    e.preventDefault();
    if (legs.some((l) => !l.from.trim() || !l.to.trim() || l.from.trim().toLowerCase() === l.to.trim().toLowerCase())) {
      setError("Each leg needs a different departure and destination city.");
      return;
    }
    setSaved("Brief attached to your enquiry.");
    onBrief({
      destination: legs.map((l) => `${l.from.trim()} → ${l.to.trim()}`).join("; "),
      dates: legs.map((l) => l.departure || "flexible").join("; "),
      travellers: `${people} business ${people === 1 ? "traveller" : "travellers"}`,
      notes: `Meeting-led journey · ${cabin}. Arrive at least ${buffer} hours before each meeting.\n${legs
        .map((l, i) => `Leg ${i + 1}: ${l.from} → ${l.to}. Depart ${l.departure || "flexible"}. Meeting ${l.meeting ? `${l.meeting.replace("T", " ")} local time` : "to be confirmed"}. Stay near ${l.venue || "please advise"}.`)
        .join("\n")}\nPriorities: ${priorities.join(", ") || "please advise"}. Policy / approval: ${policy || "discuss with traveller"}.`,
    });
  }

  return (
    <div className="vx-desk">
      <aside className="vx-desk-pass" aria-label="Your journey so far">
        <p className="vx-mono">Itinerary preview · {people} {people === 1 ? "traveller" : "travellers"} · {cabin}</p>
        <ol>
          {legs.map((l, i) => (
            <li key={l.id}>
              <span className="vx-mono">{String(i + 1).padStart(2, "0")} — {fmtDate(l.departure)}</span>
              <b>
                {l.from || "From"} <ArrowRight size={18} /> {l.to || "To"}
              </b>
              <small>{l.meeting ? `Meeting ${fmtMeeting(l.meeting)} local` : "Meeting time to follow"}{l.venue ? ` · near ${l.venue}` : ""}</small>
            </li>
          ))}
        </ol>
        <div className="vx-desk-buffer">
          <b>{buffer}</b>
          <span>hours of breathing room before every meeting</span>
        </div>
        <p className="vx-desk-fine">Your consultant checks schedules, time zones and connections against this brief before quoting.</p>
      </aside>
      <form className="vx-desk-form" onSubmit={submit}>
        <div className="vx-legs" role="table" aria-label="Legs of the journey">
          <div className="vx-legs-head vx-mono" role="row" aria-hidden="true">
            <span>From</span>
            <span>To</span>
            <span>Depart</span>
            <span>Meeting (local)</span>
            <span>Stay near</span>
            <span />
          </div>
          {legs.map((l, i) => (
            <div className="vx-leg" role="row" key={l.id}>
              <label>
                <span className="vx-sr">Leg {i + 1} from</span>
                <input value={l.from} onChange={(e) => update(l.id, "from", e.target.value)} required maxLength={80} placeholder="From" />
              </label>
              <label>
                <span className="vx-sr">Leg {i + 1} to</span>
                <input value={l.to} onChange={(e) => update(l.id, "to", e.target.value)} required maxLength={80} placeholder="To" />
              </label>
              <label>
                <span className="vx-sr">Leg {i + 1} departure date</span>
                <input type="date" value={l.departure} onChange={(e) => update(l.id, "departure", e.target.value)} />
              </label>
              <label>
                <span className="vx-sr">Leg {i + 1} meeting, local time</span>
                <input type="datetime-local" value={l.meeting} onChange={(e) => update(l.id, "meeting", e.target.value)} />
              </label>
              <label>
                <span className="vx-sr">Leg {i + 1} venue or hotel area</span>
                <input value={l.venue} onChange={(e) => update(l.id, "venue", e.target.value)} maxLength={120} placeholder="Office or area" />
              </label>
              {legs.length > 1 ? (
                <button type="button" className="vx-leg-x" aria-label={`Remove leg ${i + 1}`} onClick={() => setLegs(legs.filter((x) => x.id !== l.id))}>
                  <X size={15} />
                </button>
              ) : (
                <span />
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          className="vx-add"
          disabled={legs.length >= 4}
          onClick={() => setLegs([...legs, { id: next.current++, from: legs.at(-1)!.to, to: "", departure: "", meeting: "", venue: "" }])}
        >
          <Plus size={14} /> Add a city <span className="vx-mono">{legs.length}/4</span>
        </button>
        <div className="vx-settings">
          <label>
            Cabin
            <select value={cabin} onChange={(e) => setCabin(e.target.value)}>
              <option>Business</option>
              <option>Premium economy</option>
              <option>Economy</option>
              <option>First class</option>
            </select>
          </label>
          <label>
            Travellers
            <input type="number" min={1} max={20} value={people} onChange={(e) => setPeople(Math.max(1, Math.min(20, Math.trunc(Number(e.target.value) || 1))))} />
          </label>
          <label>
            Arrive before meetings
            <select value={buffer} onChange={(e) => setBuffer(Number(e.target.value))}>
              {[2, 4, 8, 12, 24, 48].map((n) => (
                <option key={n} value={n}>
                  {n} hours
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="vx-chips" role="group" aria-label="What matters most">
          {PRIORITIES.map((p) => (
            <button type="button" key={p} aria-pressed={priorities.includes(p)} onClick={() => setPriorities(priorities.includes(p) ? priorities.filter((x) => x !== p) : [...priorities, p])}>
              {p}
            </button>
          ))}
        </div>
        <label className="vx-policy">
          Company policy or approval needs
          <input value={policy} onChange={(e) => setPolicy(e.target.value)} maxLength={300} placeholder="Preferred airlines, approver, cost centre, invoicing…" />
        </label>
        {error && (
          <p role="alert" className="vx-error">
            {error}
          </p>
        )}
        <div className="vx-desk-actions">
          <button className="vx-btn vx-btn-solid" type="submit">
            Attach to my enquiry <ArrowUpRight size={17} />
          </button>
          <span role="status">{saved || "Drafts stay in this browser. Contact details are never saved."}</span>
        </div>
      </form>
    </div>
  );
}
