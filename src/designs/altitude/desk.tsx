// Altitude's team event desk (was EventDesk in studio/signature-planners.tsx), re-presented as a boarding card that
// fills in as the form is completed. The brief is attached to the enquiry slide.
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { TravelBrief } from "@/designs/vector/kit";

const bounded = (value: string, min: number, max: number) => Math.max(min, Math.min(max, Math.trunc(Number(value) || min)));
const PURPOSES = ["A working trip", "A team offsite", "A conference or event", "An incentive trip"];
const CODES: Record<string, string> = { johannesburg: "JNB", "cape town": "CPT", durban: "DUR", london: "LHR", dubai: "DXB", "new york": "JFK", paris: "CDG", frankfurt: "FRA", singapore: "SIN", nairobi: "NBO", lagos: "LOS", mauritius: "MRU", amsterdam: "AMS", zurich: "ZRH", doha: "DOH", "sao paulo": "GRU", "são paulo": "GRU", sydney: "SYD", perth: "PER" };
const code = (city: string) => {
  const c = city.trim().toLowerCase();
  return c ? CODES[c] ?? c.replace(/[^a-z]/g, "").slice(0, 3).toUpperCase() : "———";
};

export function AltitudeDesk({ onBrief }: { onBrief: (b: TravelBrief) => void }) {
  const [purpose, setPurpose] = useState(PURPOSES[1]!);
  const [from, setFrom] = useState("Johannesburg");
  const [city, setCity] = useState("");
  const [people, setPeople] = useState(12);
  const [rooms, setRooms] = useState(12);
  const [dates, setDates] = useState("");
  const [base, setBase] = useState("Close to the meeting");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);
  function submit(e: FormEvent) {
    e.preventDefault();
    setDone(true);
    onBrief({
      destination: `${from} → ${city}`,
      dates,
      travellers: `${people} business travellers`,
      notes: `${purpose}. ${rooms} rooms to discuss, subject to rooming arrangements. Base: ${base}. Team requirements: ${notes || "please discuss meeting space, transfers and the approval process"}.`,
    });
  }
  return (
    <div className="ax-desk">
      <div className="ax-pass" aria-label="Your team brief, as a boarding card">
        <div className="ax-pass-top">
          <span>Altitude</span>
          <span>Team brief · {purpose}</span>
        </div>
        <div className="ax-pass-route">
          <div>
            <b>{code(from)}</b>
            <small>{from || "Origin"}</small>
          </div>
          <svg viewBox="0 0 120 20" aria-hidden="true">
            <path d="M2 10 H118" />
            <path d="M104 4 L116 10 L104 16" />
          </svg>
          <div>
            <b>{code(city)}</b>
            <small>{city || "Destination"}</small>
          </div>
        </div>
        <dl className="ax-pass-grid">
          <div>
            <dt>Travellers</dt>
            <dd>{String(people).padStart(2, "0")}</dd>
          </div>
          <div>
            <dt>Rooms</dt>
            <dd>{String(rooms).padStart(2, "0")}</dd>
          </div>
          <div>
            <dt>Dates</dt>
            <dd>{dates || "To agree"}</dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>{base}</dd>
          </div>
        </dl>
        <div className="ax-pass-foot">
          <span className="ax-barcode" aria-hidden="true" />
          <small>{done ? "Brief attached to your enquiry" : "A planning brief. Flights, rooms and transfers are confirmed by your consultant."}</small>
        </div>
      </div>
      <form className="ax-desk-form" onSubmit={submit}>
        <div className="ax-seg" role="group" aria-label="Purpose of the trip">
          {PURPOSES.map((p) => (
            <button type="button" key={p} aria-pressed={purpose === p} onClick={() => setPurpose(p)}>
              {p}
            </button>
          ))}
        </div>
        <div className="ax-fields">
          <label>
            Team departs from
            <input required maxLength={100} value={from} onChange={(e) => setFrom(e.target.value)} />
          </label>
          <label>
            Destination
            <input required maxLength={100} value={city} placeholder="City or venue" onChange={(e) => setCity(e.target.value)} />
          </label>
          <label>
            Travellers
            <input type="number" min={1} max={500} value={people} onChange={(e) => setPeople(bounded(e.target.value, 1, 500))} />
          </label>
          <label>
            Rooms
            <input type="number" min={1} max={500} value={rooms} onChange={(e) => setRooms(bounded(e.target.value, 1, 500))} />
          </label>
          <label>
            Dates
            <input maxLength={120} value={dates} placeholder="Travel or event dates" onChange={(e) => setDates(e.target.value)} />
          </label>
          <label>
            The right base
            <select value={base} onChange={(e) => setBase(e.target.value)}>
              <option>Close to the meeting</option>
              <option>Space for the team to work</option>
              <option>Away from the office</option>
            </select>
          </label>
        </div>
        <label className="ax-wide">
          What needs coordinating?
          <textarea rows={2} maxLength={800} value={notes} placeholder="Several departure cities, a plenary room, group transfers, dietary needs, approvals…" onChange={(e) => setNotes(e.target.value)} />
        </label>
        <button className="ax-btn ax-btn-brass" type="submit">
          Attach the team brief <ArrowUpRight size={17} />
        </button>
      </form>
    </div>
  );
}
