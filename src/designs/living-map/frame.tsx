// The frame every Tamboti page shares: the deck (one screen per slide, the next slides in from the right), the
// header that turns light or dark with the slide under it, the full-screen menu with the three looks, the AI
// concierge panel, and the small pieces the slides are built from: photographs with a slow Ken Burns drift,
// headlines that rise out of a mask, counters that tick up, and the map of Africa whose route draws itself.
import { Fragment, isValidElement, useEffect, useRef, useState, type CSSProperties, type ReactElement, type ReactNode } from "react";
import { DemoBadge } from "@/site-kit/demo-badge";
import { Deck, useSlide } from "@/site-kit/deck";
import { contact, mailto, tel } from "@/designs/shared";
import { ConciergePanel } from "@/designs/living-map/features";
import { REGIONS } from "@/designs/living-map/content";
import { BASE, FULL_NAME, LOOKS, LOOK_KEY, MENU, NAME, img, type Look } from "@/designs/living-map/theme";

export type Tone = "light" | "dark";

/** A Tamboti page: pass its slides as a function of the look's paper tone (light, or dark in the Dusk look). */
export function SafariSite({ current, children }: { current: string; children: (paper: Tone) => ReactNode }) {
  const [look, setLook] = useState<Look>("bone");
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(LOOK_KEY) as Look | null;
    if (saved && LOOKS.some((l) => l.key === saved)) setLook(saved);
    const open = () => setChat(true);
    document.addEventListener("tb:concierge", open);
    return () => document.removeEventListener("tb:concierge", open);
  }, []);
  const choose = (l: Look) => {
    setLook(l);
    localStorage.setItem(LOOK_KEY, l);
  };

  let slides = children(look === "dusk" ? "dark" : "light");
  if (isValidElement(slides) && slides.type === Fragment) slides = (slides as ReactElement<{ children: ReactNode }>).props.children;

  return (
    <div className={`tb tb-look-${look}`}>
      <Deck
        className="tb-root"
        label={`${FULL_NAME}: ${current === BASE ? "home" : current.replace(`${BASE}/`, "")}`}
        theme={{ font: "'Hanken Grotesk', Arial, sans-serif" }}
        header={<Header current={current} onMenu={() => setMenu(true)} onChat={() => setChat(true)} />}
      >
        {slides}
      </Deck>
      {menu && <Menu current={current} look={look} onLook={choose} onClose={() => setMenu(false)} />}
      {chat && <ConciergePanel onClose={() => setChat(false)} />}
      <DemoBadge name={NAME} />
    </div>
  );
}

/** Opens the concierge panel from anywhere on the page. */
export const openConcierge = () => document.dispatchEvent(new Event("tb:concierge"));

function Wordmark() {
  return (
    <a href={BASE} className="tb-mark" aria-label={`${FULL_NAME}, home`}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        {/* A tamboti leaf: the house's mark */}
        <path d="M20 4c8 7 10 17 0 32C10 21 12 11 20 4z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M20 8v26M20 15l-4-3M20 20l5-4M20 25l-5-3M20 29l4-2" stroke="currentColor" strokeWidth="1" />
      </svg>
      <span>
        <b>{NAME.toUpperCase()}</b>
        <small>Safaris · since 1998</small>
      </span>
    </a>
  );
}

function Header({ current, onMenu, onChat }: { current: string; onMenu: () => void; onChat: () => void }) {
  return (
    <header className="tb-head">
      <Wordmark />
      <nav aria-label="Main" className="tb-nav">
        {MENU.map(([href, text]) => (
          <a key={href} href={href} aria-current={current === href || current.startsWith(`${href}/`) ? "page" : undefined}>{text}</a>
        ))}
      </nav>
      <div className="tb-head-end">
        <button type="button" className="tb-link-btn tb-hide-sm" onClick={onChat}>Concierge</button>
        <a href={`${BASE}/book`} className="tb-btn tb-btn-sm tb-hide-sm">Plan your safari</a>
        <button type="button" className="tb-burger" onClick={onMenu} aria-label="Open the menu">
          <span /><span />
        </button>
      </div>
    </header>
  );
}

function Menu({ current, look, onLook, onClose }: { current: string; look: Look; onLook: (l: Look) => void; onClose: () => void }) {
  const first = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    first.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [onClose]);
  const items: [string, string][] = [[BASE, "Home"], ...MENU, [`${BASE}/book`, "Plan your safari"]];
  return (
    <div role="dialog" aria-modal="true" aria-label="Menu" className="tb-menu" data-deck-ignore>
      <div className="tb-menu-photo" aria-hidden="true"><img src={img(REGIONS[0]!.hero, 1400)} alt="" /></div>
      <div className="tb-menu-body">
        <button type="button" className="tb-menu-close" onClick={onClose} aria-label="Close the menu">Close</button>
        <nav aria-label="Main">
          {items.map(([href, text], i) => (
            <a key={href} ref={i === 0 ? first : undefined} href={href} aria-current={href === current ? "page" : undefined} style={{ "--i": i } as CSSProperties}>
              <small>{String(i + 1).padStart(2, "0")}</small>{text}
            </a>
          ))}
        </nav>
        <div className="tb-menu-foot">
          <div>
            <p className="tb-eyebrow">Choose a look</p>
            <div className="tb-looks" role="radiogroup" aria-label="Site look">
              {LOOKS.map((l) => (
                <button key={l.key} type="button" role="radio" aria-checked={look === l.key} onClick={() => onLook(l.key)}>
                  <span className="tb-swatch" aria-hidden="true">{l.swatch.map((c) => <i key={c} style={{ background: c }} />)}</span>
                  <b>{l.name}</b>
                  <small>{l.line}</small>
                </button>
              ))}
            </div>
          </div>
          <p className="tb-menu-contact">
            <a href={tel}>{contact.phoneDisplay}</a>
            <a href={mailto}>{contact.email}</a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------ building blocks

/** A full-bleed photograph that drifts slowly while its slide is on screen. */
export function Photo({ id, alt = "", className = "", position, shade = true }: { id: string; alt?: string; className?: string; position?: string; shade?: boolean }) {
  return (
    <figure className={`tb-photo ${shade ? "tb-shade" : ""} ${className}`}>
      <img
        src={img(id, 1600)}
        srcSet={`${img(id, 900)} 900w, ${img(id, 1600)} 1600w, ${img(id, 2400)} 2400w`}
        sizes="100vw"
        alt={alt}
        decoding="async"
        style={position ? { objectPosition: position } : undefined}
      />
    </figure>
  );
}

/** A headline whose lines rise out of a mask, one after another, when the slide arrives. */
export function Reveal({ as: Tag = "h2", lines, className = "", start = 0 }: { as?: "h1" | "h2" | "h3"; lines: ReactNode[]; className?: string; start?: number }) {
  return (
    <Tag className={`tb-reveal ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="tb-line"><span style={{ "--i": i + start } as CSSProperties}>{l}</span></span>
      ))}
    </Tag>
  );
}

/** A number that ticks up from zero when its slide arrives. */
export function Counter({ to, suffix = "", prefix = "", format = true }: { to: number; suffix?: string; prefix?: string; format?: boolean }) {
  const { active } = useSlide();
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!active) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(to);
    let frame = 0;
    const t0 = performance.now() + 350;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1800));
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    setN(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, to]);
  return <span className="tb-num">{prefix}{format ? n.toLocaleString("en-ZA").replace(/,/g, " ") : n}{suffix}</span>;
}

/** Says plainly that something is example content. */
export function Example({ children = "Example" }: { children?: ReactNode }) {
  return <span className="tb-example">{children}</span>;
}

// ------------------------------------------------------------------------------------------------ the map

// Africa's coast as [longitude, latitude], projected x = (lon + 20) × 5.5, y = (38 − lat) × 5.
const COAST: [number, number][] = [
  [-6, 36], [10, 37], [11, 33.5], [19, 30.5], [25, 32], [30, 31.5], [32.5, 30], [35, 24], [37.5, 18], [39.5, 15], [43, 12], [51, 11.8],
  [49, 7], [45.3, 2], [42, -1], [39.7, -4], [39.3, -6.8], [40.5, -10.5], [40.5, -15], [35, -20], [35.5, -24], [32.6, -26], [31, -29.8],
  [28, -33], [25.6, -34], [20, -34.8], [18.4, -34], [17.5, -30], [15, -27], [14.5, -23], [12, -18], [13, -9], [12, -5], [9.5, 1],
  [9.5, 4], [6, 4.3], [2, 6.3], [-1, 5.5], [-5, 5.2], [-9, 5], [-13, 8], [-15, 11], [-17.5, 14.7], [-16.5, 19], [-17, 21], [-13, 27],
  [-10, 29.5], [-9.5, 32],
];
const MADAGASCAR: [number, number][] = [[49.3, -12], [50.4, -15.5], [47.5, -25], [45, -25.5], [43.5, -22], [44, -17], [47, -15]];
const project = ([lon, lat]: [number, number]): [number, number] => [(lon + 20) * 5.5, (38 - lat) * 5];

/** A closed, smoothed outline through the points (Catmull-Rom as cubic Béziers). */
function smooth(points: [number, number][]) {
  const p = points.map(project);
  const n = p.length;
  let d = `M${p[0]![0].toFixed(1)} ${p[0]![1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const a = p[(i - 1 + n) % n]!, b = p[i]!, c = p[(i + 1) % n]!, e = p[(i + 2) % n]!;
    const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${c1[0]!.toFixed(1)} ${c1[1]!.toFixed(1)} ${c2[0]!.toFixed(1)} ${c2[1]!.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d + "Z";
}
const AFRICA = smooth(COAST);
const MADA = smooth(MADAGASCAR);

/** A route through the regions, each leg a gentle arc like a pencil line. */
function route(slugs: string[]) {
  const pts = slugs.map((s) => REGIONS.find((r) => r.slug === s)?.at).filter(Boolean) as [number, number][];
  if (pts.length < 2) return "";
  let d = `M${pts[0]![0]} ${pts[0]![1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]!, [x1, y1] = pts[i]!;
    if (x0 === x1 && y0 === y1) continue;
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, len = Math.hypot(x1 - x0, y1 - y0);
    const bend = (i % 2 ? 1 : -1) * Math.min(26, len * 0.28);
    d += ` Q${(mx - ((y1 - y0) / len) * bend).toFixed(1)} ${(my + ((x1 - x0) / len) * bend).toFixed(1)} ${x1} ${y1}`;
  }
  return d;
}
const LABEL: Record<string, [number, number, "start" | "end"]> = {
  okavango: [-9, 4, "end"], "sabi-sand": [9, 4, "start"], serengeti: [-9, -2, "end"], amboseli: [9, -6, "start"],
  namib: [-9, 4, "end"], zanzibar: [9, 9, "start"],
};

export const TOUR = ["namib", "okavango", "sabi-sand", "serengeti", "amboseli", "zanzibar"];

/** A quiet map of Africa: the coast in a fine line, a dot for each region and a route that draws itself in. */
export function AfricaMap({ active, path = TOUR, onPick, className = "", view = "0 -6 400 380", label = "Map of Africa with Tamboti's six safari regions" }: {
  active?: string; path?: string[]; onPick?: (slug: string) => void; className?: string; view?: string; label?: string;
}) {
  const [vx, vy, vw, vh] = view.split(" ").map(Number) as [number, number, number, number];
  return (
    <svg viewBox={view} className={`tb-map ${className}`} role="img" aria-label={label}>
      <defs>
        <pattern id="tb-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="5" className="tb-map-hatch" />
        </pattern>
      </defs>
      <path d={AFRICA} className="tb-map-land" />
      <path d={AFRICA} fill="url(#tb-hatch)" className="tb-map-tint" />
      <path d={MADA} className="tb-map-land" />
      {/* lines of latitude: the equator and the Tropic of Capricorn */}
      <line x1="-20" x2="420" y1="190" y2="190" className="tb-map-grid" />
      <line x1="-20" x2="420" y1="307" y2="307" className="tb-map-grid" />
      {/* a note is drawn only where most of it is inside the view (a zoomed-in map would otherwise clip it) */}
      {([["Equator", 186], ["Capricorn", 303]] as const).filter(([, y]) => 396 - 30 < vx + vw && 396 > vx && y > vy && y - 8 < vy + vh).map(([t, y]) => <text key={t} x="396" y={y} textAnchor="end" className="tb-map-note">{t}</text>)}
      <path d={route(path)} pathLength={1} className="tb-route" />
      {REGIONS.map((r) => {
        const [dx, dy, anchor] = LABEL[r.slug] ?? [9, 4, "start"];
        const on = active === r.slug;
        const dot = (
          <g className={`tb-dot ${on ? "is-on" : ""}`}>
            <circle cx={r.at[0]} cy={r.at[1]} r={on ? 9 : 0} className="tb-dot-halo" />
            <circle cx={r.at[0]} cy={r.at[1]} r="3.2" className="tb-dot-core" />
            {/* likewise a name only where most of it is inside the view */}
            {(anchor === "end" ? r.at[0] + dx - 20 > vx : r.at[0] + dx + 20 < vx + vw) &&
              <text x={r.at[0] + dx} y={r.at[1] + dy} textAnchor={anchor} className="tb-map-label">{r.name}</text>}
          </g>
        );
        return onPick ? (
          <a key={r.slug} href={`${BASE}/destinations/${r.slug}`} onMouseEnter={() => onPick(r.slug)} onFocus={() => onPick(r.slug)} aria-label={`${r.name}, ${r.country}`}>{dot}</a>
        ) : <Fragment key={r.slug}>{dot}</Fragment>;
      })}
    </svg>
  );
}
