// Small pieces every Atlas page shares: the slide frame, the section eyebrow, the live dot, the "example data" tag,
// the POPIA consent line, and numbers that count up when their slide arrives.
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { BRAND } from "@/designs/shared";
import { useOnStage, reducedMotion } from "@/designs/atlas/hooks";
import { gutter, label, muted } from "@/designs/atlas/theme";

export type Tone = "night" | "paper" | "white";

/** One slide's ground: its colour, the room the header needs at the top, and the content centred in what's left. */
export function Frame({ tone = "paper", children, className = "", style, bleed }: { tone?: Tone; children: ReactNode; className?: string; style?: CSSProperties; bleed?: ReactNode }) {
  return (
    <div className={`atlas-frame t-${tone} relative flex min-h-full flex-col`} style={style}>
      {bleed}
      <div className={`atlas-in relative z-[1] mx-auto flex w-full flex-1 max-w-[1520px] flex-col justify-center ${gutter} pt-[88px] pb-8 md:pt-[96px] md:pb-10 ${className}`}>
        {children}
      </div>
    </div>
  );
}

/** A headline whose lines rise out of a mask when the slide arrives. Pass each line as a child (string or node). */
export function Lines({ as: Tag = "h2", className = "", lines, start = 0 }: { as?: "h1" | "h2" | "h3"; className?: string; lines: ReactNode[]; start?: number }) {
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="atlas-line"><span data-m="" style={{ ["--i" as string]: start + i }}>{l}</span></span>
      ))}
    </Tag>
  );
}

/** The small label every slide opens with: a brass rule and a line of mono. */
export function Eyebrow({ children, className = "", i = 0 }: { children: ReactNode; className?: string; i?: number }) {
  return (
    <span data-b="" style={{ ["--i" as string]: i }} className={`${label} atlas-brass flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="h-px w-8 bg-current" />{children}
    </span>
  );
}

/** Under a row of cards that scrolls sideways on phones (atlas.css, .atl-swipe): only shown there. */
/** With `short`, only on short phones, under a list that becomes a swipe row there (.atl-sp-swipe). */
export function SwipeHint({ short = false }: { short?: boolean }) {
  return <p aria-hidden="true" className={`${short ? "atl-hint-sp" : "atl-hint"} ${label} opacity-60`}>Swipe for more →</p>;
}

export function LiveDot({ colour = "#3FA472" }: { colour?: string }) {
  return (
    <span className="relative flex h-2 w-2 flex-none" aria-hidden="true">
      <span className="atlas-ping absolute inline-flex h-full w-full rounded-full" style={{ background: colour }} />
      <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: colour }} />
    </span>
  );
}

/** Marks a mock-up of the agency's side: the figures are examples, not read from TribeTravel. */
export function ExampleTag({ children = "Example data" }: { children?: ReactNode }) {
  return <span className={`${label} inline-flex items-center gap-2 border border-current/25 px-2.5 py-1 opacity-80`}><span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-current" />{children}</span>;
}

/** POPIA: consent before details are saved. */
export function Consent() {
  return (
    <label className={`flex items-start gap-2.5 text-xs leading-relaxed ${muted}`}>
      <input type="checkbox" required className="mt-0.5 h-4 w-4 flex-none accent-[#0C1B2A]" />
      <span>
        I agree that {BRAND.name} may use my details to plan and quote my trip (POPIA). We never share them with anyone else.
        {" "}<a href="/designs/atlas/privacy" className="font-semibold text-[#1F4E79] underline underline-offset-2">Privacy</a>
      </span>
    </label>
  );
}

/** A figure that counts up from zero each time its slide arrives. The prerendered page shows the final figure. */
export function CountUp({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string | undefined; suffix?: string | undefined; decimals?: number | undefined }) {
  const on = useOnStage(350);
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    if (reducedMotion()) { setShown(value); return; }
    if (!on) { setShown(0); return; }
    let frame = 0;
    const start = performance.now();
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / 1600);
      setShown(value * (1 - Math.pow(1 - t, 4)));
      if (t < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [on, value]);
  const n = shown ?? value;
  // South African style: a space between thousands and a point for decimals (R2.36m, 1 200).
  const [whole, part] = n.toFixed(decimals).split(".");
  const text = whole!.replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (part ? `.${part}` : "");
  return <span className="tabular-nums">{prefix}{text}{suffix}</span>;
}
