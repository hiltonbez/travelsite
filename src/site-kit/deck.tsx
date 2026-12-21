// The slide deck every page of webdev.aifundi.io uses: the same "no scroll" behaviour as aifundi.io (deck.js there).
// Each <Slide> fills one screen; the next slides in from the right. Arrows, keys (←/→, PageUp/PageDown, Home/End), the
// wheel, swipes and the progress track all move along. A slide whose words don't fit one screen scrolls inside itself
// first, then moves on. With autoplay the deck advances after a reading time (longer for more words) until the visitor
// takes over or presses Pause. Words and pictures marked data-b build in, in order, when a slide arrives.
//
// Use:
//   <Deck theme={{ bg: "#04222F", fg: "#fff", accent: "#00728F" }} autoplay>
//     <Slide name="Welcome" tone="dark">…</Slide>
//     <Slide name="Our work">…</Slide>
//   </Deck>
// Inside a slide, add data-b to anything that should build in (or use <B>…</B>), and --i via style for its order.
// Listen for "deck:slide" (detail: { index, slide }) on document to react when a slide arrives.
// Without JavaScript (the prerendered HTML) the slides simply stack and the page scrolls.
import {
  Children,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import "./deck.css";

export type DeckTheme = {
  /** Colour of the bar under the slides, and the page behind them. */
  bg?: string;
  /** Colour of the bar's words, track and arrows. */
  fg?: string;
  /** The next-arrow's hover colour and the active track. */
  accent?: string;
  /** Font of the bar. */
  font?: string;
};

type SlideProps = {
  /** Shown in the bar ("3 / 8 Our work") and read by screen readers. */
  name: string;
  /** "light" or "dark": the bar follows the slide it sits under, unless the deck's theme fixes it. */
  tone?: "light" | "dark";
  id?: string;
  className?: string;
  style?: CSSProperties;
  /** Fixed reading time in ms (autoplay), instead of one worked out from the words. */
  dwell?: number;
  children: ReactNode;
};

const SlideCtx = createContext<{ index: number; active: boolean }>({ index: 0, active: false });
/** Inside a slide: which slide it is and whether it is the one on screen (to start a film, a counter or a chart). */
export const useSlide = () => useContext(SlideCtx);

/** One screen of the deck. Only meaningful as a direct child of <Deck>. */
export function Slide(props: SlideProps) {
  return <>{props.children}</>;
}

/** Builds in when its slide arrives; `i` sets the order (0 first). */
export function B({ i = 0, as: Tag = "div", className, style, children }: { i?: number; as?: "div" | "p" | "span" | "li" | "h1" | "h2" | "h3"; className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <Tag data-b="" className={className} style={{ ...style, ["--i" as string]: i }}>
      {children}
    </Tag>
  );
}

const MOVE = 1000;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function Deck({
  children,
  theme,
  autoplay = false,
  className = "",
  header,
  footer,
  label = "Slides",
}: {
  children: ReactNode;
  theme?: DeckTheme;
  autoplay?: boolean;
  className?: string;
  /** Rendered above the slides, fixed (the site's header). */
  header?: ReactNode;
  /** Rendered inside the last slide's scroll area is awkward, so the footer sits as a final overlay link row instead. */
  footer?: ReactNode;
  label?: string;
}) {
  const slides = useMemo(
    () => Children.toArray(children).filter((c): c is React.ReactElement<SlideProps> => isValidElement(c)),
    [children],
  );
  const N = slides.length;
  const [at, setAt] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [built, setBuilt] = useState(-1);
  const [ready, setReady] = useState(false);
  const [held, setHeld] = useState(!autoplay);
  const [progress, setProgress] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const moving = useRef(false);
  const atRef = useRef(0);
  atRef.current = at;
  const elapsed = useRef(0);

  // Before hydration the slides stack (no JS = scrolling page); after it the deck takes over.
  useEffect(() => {
    setReady(true);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setHeld(true);
    const fromHash = location.hash && slides.findIndex((s) => s.props.id && "#" + s.props.id === location.hash);
    if (fromHash && fromHash > 0) setAt(fromHash);
    document.documentElement.classList.add("deck-lock");
    return () => document.documentElement.classList.remove("deck-lock");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const go = useCallback(
    (i: number) => {
      i = clamp(i, 0, N - 1);
      const cur = atRef.current;
      if (i === cur || moving.current) return;
      moving.current = true;
      setDir(i > cur ? 1 : -1);
      setPrev(cur);
      setAt(i);
      setBuilt(-1);
      elapsed.current = 0;
      setTimeout(() => {
        moving.current = false;
        setPrev(null);
      }, MOVE);
    },
    [N],
  );

  // Arrival: build the slide, tell listeners, keep the address in step.
  useEffect(() => {
    if (!ready) return;
    const el = refs.current[at];
    if (el) el.scrollTop = 0;
    const t = setTimeout(() => setBuilt(at), 60);
    const id = slides[at]?.props.id;
    history.replaceState(null, "", id && at ? "#" + id : location.pathname + location.search);
    document.dispatchEvent(new CustomEvent("deck:slide", { detail: { index: at, slide: el } }));
    return () => clearTimeout(t);
  }, [at, ready, slides]);

  const next = useCallback(() => (atRef.current < N - 1 ? go(atRef.current + 1) : go(0)), [N, go]);
  const back = useCallback(() => go(atRef.current - 1), [go]);
  const takeOver = useCallback(() => setHeld(true), []);

  // Autoplay clock: reading time grows with the words on the slide.
  useEffect(() => {
    if (!ready) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      const el = refs.current[atRef.current];
      const a = document.activeElement;
      const quiet = held || document.hidden || moving.current || (a && a.matches("input, textarea, select")) || document.documentElement.classList.contains("chat-open");
      const words = el ? (el.textContent || "").trim().split(/\s+/).length : 50;
      const fixed = slides[atRef.current]?.props.dwell;
      const dwell = fixed || clamp(2600 + words * 230, 6000, 17000);
      if (!quiet) {
        elapsed.current += dt;
        if (elapsed.current >= dwell && atRef.current < N - 1) next();
      }
      setProgress(held ? 0 : clamp(elapsed.current / dwell, 0, 1));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [ready, held, N, next, slides]);

  // Keys, wheel, swipe. A slide with more to read scrolls first.
  useEffect(() => {
    if (!ready) return;
    const canScroll = (s: HTMLElement, down: boolean) =>
      down ? s.scrollTop + s.clientHeight < s.scrollHeight - 2 : s.scrollTop > 2;
    const inField = (t: EventTarget | null) =>
      t instanceof Element && !!t.closest("input, textarea, select, [contenteditable], [data-deck-ignore], [role=dialog]");
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || inField(e.target)) return;
      const fwd = ["ArrowRight", "PageDown"].includes(e.key);
      const bwd = ["ArrowLeft", "PageUp"].includes(e.key);
      if (fwd) (e.preventDefault(), takeOver(), atRef.current < N - 1 && go(atRef.current + 1));
      else if (bwd) (e.preventDefault(), takeOver(), back());
      else if (e.key === "Home") (e.preventDefault(), takeOver(), go(0));
      else if (e.key === "End") (e.preventDefault(), takeOver(), go(N - 1));
    };
    let wheelAt = 0;
    let sum = 0;
    let spent = false;
    const onWheel = (e: WheelEvent) => {
      if (inField(e.target)) return;
      const s = refs.current[atRef.current];
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const down = (sideways ? e.deltaX : e.deltaY) > 0;
      if (!sideways && s && s.contains(e.target as Node) && canScroll(s, down)) return;
      // an inner scroller (a list, a chat) keeps its own wheel
      let n = e.target as HTMLElement | null;
      while (n && n !== s) {
        if (n.scrollHeight > n.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(n).overflowY) && !sideways) {
          if (down ? n.scrollTop + n.clientHeight < n.scrollHeight - 2 : n.scrollTop > 2) return;
        }
        n = n.parentElement;
      }
      e.preventDefault();
      const now = performance.now();
      if (now - wheelAt > 260) (sum = 0), (spent = false);
      wheelAt = now;
      sum += sideways ? e.deltaX : e.deltaY;
      if (!spent && !moving.current && Math.abs(sum) > 40) {
        spent = true;
        takeOver();
        if (sum > 0) atRef.current < N - 1 && go(atRef.current + 1);
        else back();
      }
    };
    let touch: { x: number; y: number; top: number; left: boolean; right: boolean } | null = null;
    // A row that scrolls sideways inside a slide (cards on a phone) keeps sideways swipes until it reaches its end.
    const sideRow = (t: EventTarget | null) => {
      for (let n = t instanceof Element ? (t as HTMLElement) : null; n && !n.classList.contains("deck-slide"); n = n.parentElement)
        if (n.scrollWidth > n.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(n).overflowX)) return n;
      return null;
    };
    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      const row = sideRow(e.target);
      touch = {
        x: t.clientX, y: t.clientY, top: refs.current[atRef.current]?.scrollTop ?? 0,
        left: !!row && row.scrollLeft > 2,
        right: !!row && row.scrollLeft + row.clientWidth < row.scrollWidth - 2,
      };
    };
    const onEnd = (e: TouchEvent) => {
      if (!touch || inField(e.target)) return;
      const t = e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - touch.x;
      const dy = t.clientY - touch.y;
      const s = refs.current[atRef.current];
      const rowMoves = dx < 0 ? touch.right : touch.left;
      const side = Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && !rowMoves;
      const up = s && Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.3 && Math.abs(s.scrollTop - touch.top) < 2 && !canScroll(s, dy < 0);
      if (side || up) takeOver();
      if (side) dx < 0 ? atRef.current < N - 1 && go(atRef.current + 1) : back();
      else if (up) dy < 0 ? atRef.current < N - 1 && go(atRef.current + 1) : back();
      touch = null;
    };
    // In-page links to a slide's id open that slide.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href^='#']");
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const i = slides.findIndex((s) => s.props.id === id);
      if (i >= 0) (e.preventDefault(), takeOver(), go(i));
    };
    addEventListener("keydown", onKey);
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("touchstart", onStart, { passive: true });
    addEventListener("touchend", onEnd, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("wheel", onWheel);
      removeEventListener("touchstart", onStart);
      removeEventListener("touchend", onEnd);
      document.removeEventListener("click", onClick);
    };
  }, [ready, N, go, back, takeOver, slides]);

  const tone = slides[at]?.props.tone ?? "dark";
  const vars = {
    "--deck-bg": theme?.bg ?? (tone === "light" ? "#FFFFFF" : "#04222F"),
    "--deck-fg": theme?.fg ?? (tone === "light" ? "#04222F" : "#FFFFFF"),
    "--deck-accent": theme?.accent ?? "#00728F",
    "--deck-font": theme?.font ?? "inherit",
  } as CSSProperties;

  return (
    <div className={`deck-root ${ready ? "is-deck" : "is-flow"} ${className}`} style={vars} data-tone={tone}>
      {header}
      <main className="deck-main" aria-roledescription="carousel" aria-label={label}>
        {slides.map((s, i) => {
          const on = i === at;
          const leaving = i === prev;
          const cls = [
            "deck-slide",
            s.props.className ?? "",
            on ? "is-on" : "",
            leaving ? "is-leaving" : "",
            on && prev !== null ? (dir > 0 ? "enter-right" : "enter-left") : "",
            leaving ? (dir > 0 ? "leave-left" : "leave-right") : "",
            built === i ? "is-built" : "",
          ].join(" ");
          return (
            <section
              key={i}
              id={s.props.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={cls}
              style={s.props.style}
              data-tone={s.props.tone ?? "dark"}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${N}: ${s.props.name}`}
              aria-hidden={ready && !on && !leaving ? true : undefined}
              inert={ready && !on ? true : undefined}
            >
              <SlideCtx.Provider value={{ index: i, active: on }}>{s.props.children}</SlideCtx.Provider>
            </section>
          );
        })}
        {footer && at === N - 1 ? <div className="deck-foot">{footer}</div> : null}
      </main>
      <div className="deck-bar" data-tone={tone}>
        <nav className="deck-track" aria-label="Slides">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              aria-label={`${i + 1}: ${s.props.name}`}
              aria-current={i === at ? "step" : undefined}
              onClick={() => (takeOver(), go(i))}
            >
              <b style={{ transform: `scaleX(${i < at ? 1 : i > at ? 0 : held ? 1 : progress})` }} />
            </button>
          ))}
        </nav>
        <p className="deck-where" aria-live="polite">
          <span>{String(at + 1).padStart(2, "0")}</span> / {String(N).padStart(2, "0")} <em>{slides[at]?.props.name}</em>
        </p>
        <div className="deck-keys">
          {autoplay ? (
            <button type="button" className="deck-hold" aria-pressed={held} onClick={() => setHeld((h) => !h)}>
              {held ? "Play" : "Pause"}
            </button>
          ) : null}
          <button type="button" className="deck-prev" aria-label="Previous" disabled={at === 0} onClick={() => (takeOver(), back())}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button
            type="button"
            className={`deck-next ${at === N - 1 ? "is-again" : ""}`}
            aria-label={at === N - 1 ? "Back to the start" : `Next: ${slides[at + 1]?.props.name}`}
            onClick={() => (takeOver(), at === N - 1 ? go(0) : next())}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
